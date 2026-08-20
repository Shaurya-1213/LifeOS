import mongoose from 'mongoose';
import { WorkflowModel } from '../../../modules/workflows/models/Workflow';
import { WorkflowExecutionModel, IWorkflowExecution } from '../../../modules/workflows/models/WorkflowExecution';
import { ActionResolver } from './ActionResolver';
import { SafeConditionEvaluator } from './SafeConditionEvaluator';
import { TemplateRenderer } from './TemplateRenderer';
import { ConfirmationGateService } from './ConfirmationGateService';
import { AutomationDeadLetterService } from './AutomationDeadLetterService';
import { EventBus } from '../EventBus';
import { AutomationControlService } from './AutomationControlService';
import { WorkflowContext, IWorkflowActionConfig, ExecutionStatus } from '../../interfaces/workflow/Workflow';
import { EventSource } from '../../interfaces/events/EventEnvelope';
import { v4 as uuidv4 } from 'uuid';

export interface ExecuteWorkflowOptions {
  triggerType?: string;
  triggerEventId?: string;
  idempotencyKey?: string;
  correlationId?: string;
  causationId?: string;
  source?: EventSource;
  depth?: number;
  workspaceId?: string;
  startStepIndex?: number;
  initialVariables?: Record<string, any>;
  entity?: { entityType: string; entityId: string; [key: string]: any };
  isOffline?: boolean;
}

export class AutomationEngine {
  /**
   * Executes a workflow definition across its multi-step action chain.
   */
  async executeWorkflow(
    workflowId: string,
    userId: string,
    triggerPayload: any = {},
    options: ExecuteWorkflowOptions = {}
  ): Promise<IWorkflowExecution | null> {
    const workspaceId = options.workspaceId || 'default';
    const triggerType = options.triggerType || 'MANUAL';
    const idempotencyKey = options.idempotencyKey || (options.triggerEventId ? `${workflowId}:${options.triggerEventId}` : undefined);
    const correlationId = options.correlationId || uuidv4();
    const causationId = options.causationId;
    const source = options.source || 'USER';
    const depth = typeof options.depth === 'number' ? options.depth : 0;

    // 0. Check Automation Operational State (ENABLED / PAUSED / DRAINING)
    const controlCheck = AutomationControlService.getInstance().canAcceptNewExecution(workspaceId);
    if (!controlCheck.allowed) {
      const errorMsg = controlCheck.reason || 'Automation execution disallowed by operational status';
      const executionId = `exec_${Date.now()}_${uuidv4().substring(0, 8)}`;
      let parsedWfId: any = workflowId;
      try {
        parsedWfId = new mongoose.Types.ObjectId(workflowId);
      } catch {}
      const rejectedExecution = await WorkflowExecutionModel.create({
        executionId,
        workflowId: parsedWfId,
        userId,
        workspaceId,
        status: 'FAILED',
        triggerType,
        correlationId,
        causationId,
        source,
        depth,
        lastError: errorMsg,
        stepLogs: []
      });
      return rejectedExecution;
    }

    // 1. Check Idempotency (prevent duplicate executions from retries/replays)
    if (idempotencyKey) {
      const existing = await WorkflowExecutionModel.findOne({ idempotencyKey, workspaceId });
      if (existing) {
        if (existing.status === 'COMPLETED' || existing.status === 'RUNNING' || existing.status === 'WAITING_CONFIRMATION') {
          EventBus.getInstance().publish('Workflow:ExecutionDuplicateSkipped', {
            workflowId,
            idempotencyKey,
            executionId: existing.executionId
          }, { source: 'SYSTEM', correlationId });
          return existing;
        }
      }
    }

    // 2. Fetch Workflow Definition scoped to Workspace
    const query: any = { _id: workflowId, userId, isActive: true };
    if (workspaceId !== 'default') {
      query.workspaceId = workspaceId;
    }
    const workflow = await WorkflowModel.findOne(query);
    if (!workflow) {
      return null;
    }

    const executionId = uuidv4();
    const startTime = performance.now();

    // 3. Create Execution Record with heartbeats and correlation tracking
    let execution: IWorkflowExecution;
    try {
      execution = await WorkflowExecutionModel.create({
        executionId,
        userId,
        workspaceId: workflow.workspaceId,
        workflowId: workflow._id,
        workflowName: workflow.name,
        idempotencyKey,
        correlationId,
        causationId,
        source,
        depth,
        status: 'RUNNING' as ExecutionStatus,
        triggerType,
        triggerPayload,
        actionLogs: [],
        stepLogs: [],
        variables: { ...(options.initialVariables || {}), triggerPayload },
        attempt: 1,
        maxAttempts: workflow.executionPolicy?.maxRetries ? workflow.executionPolicy.maxRetries + 1 : 3,
        lastHeartbeatAt: new Date(),
        timeoutMs: workflow.executionPolicy?.timeoutMs || 900000, // 15 minutes default
        metrics: {
          executionTimeMs: 0,
          actionsExecuted: 0,
          actionsFailed: 0,
          retries: 0,
          toolCalls: 0,
          eventsPublished: 0
        },
        startedAt: new Date()
      });
    } catch (err: any) {
      if (idempotencyKey && (err?.code === 11000 || err?.message?.includes('duplicate key') || err?.message?.includes('E11000'))) {
        const existing = await WorkflowExecutionModel.findOne({ idempotencyKey, workspaceId: workflow.workspaceId });
        if (existing) {
          EventBus.getInstance().publish('Workflow:ExecutionDuplicateSkipped', {
            workflowId,
            idempotencyKey,
            executionId: existing.executionId
          }, { source: 'SYSTEM', correlationId });
          return existing;
        }
      }
      throw err;
    }

    EventBus.getInstance().publish('Workflow:WorkflowStarted', {
      workflowId: workflow._id.toString(),
      executionId,
      workspaceId: workflow.workspaceId,
      triggerType,
      correlationId
    }, { source, correlationId, causationId, depth });

    return this.runActionChain(workflow, execution, startTime, options);
  }

  /**
   * Resumes an execution from a specific step (e.g. after approval or network recovery).
   */
  async resumeExecution(
    executionId: string,
    userId: string,
    workspaceId: string
  ): Promise<IWorkflowExecution | null> {
    const execution = await WorkflowExecutionModel.findOne({ executionId, userId });
    if (!execution) return null;

    const workflow = await WorkflowModel.findById(execution.workflowId);
    if (!workflow) return null;

    execution.status = 'RUNNING';
    execution.lastHeartbeatAt = new Date();
    await execution.save();

    const startTime = performance.now();
    const resumeStepIndex = execution.confirmationPayload?.stepIndex || execution.failedStepIndex || 0;

    return this.runActionChain(workflow, execution, startTime, {
      startStepIndex: resumeStepIndex,
      workspaceId: execution.workspaceId,
      correlationId: execution.correlationId,
      causationId: execution.executionId,
      source: 'USER'
    });
  }

  /**
   * Sequentially runs action chain with condition evaluation, confirmation checks, heartbeats, and retries.
   */
  private async runActionChain(
    workflow: any,
    execution: IWorkflowExecution,
    startTime: number,
    options: ExecuteWorkflowOptions
  ): Promise<IWorkflowExecution> {
    let hasFailure = false;
    let finalFailureReason = '';
    const actions: IWorkflowActionConfig[] = workflow.actions || [];
    const startIndex = options.startStepIndex || 0;

    // Runtime context container
    const runtimeContext: WorkflowContext = {
      executionId: execution.executionId,
      workflowId: workflow._id.toString(),
      userId: execution.userId,
      workspaceId: execution.workspaceId,
      triggerPayload: execution.triggerPayload,
      variables: execution.variables || {},
      entity: options.entity
    };

    for (let i = startIndex; i < actions.length; i++) {
      const actionConfig = actions[i];
      const stepStart = performance.now();

      // Update Heartbeat
      execution.lastHeartbeatAt = new Date();

      // A. Condition Evaluation
      const conditionContext = {
        ...runtimeContext.variables,
        triggerPayload: runtimeContext.triggerPayload,
        entity: runtimeContext.entity,
        stepIndex: i
      };

      if (!SafeConditionEvaluator.evaluate(actionConfig.condition, conditionContext)) {
        execution.stepLogs.push({
          stepIndex: i,
          actionId: actionConfig.actionId,
          domain: actionConfig.domain,
          status: 'Skipped',
          startedAt: new Date(),
          completedAt: new Date(),
          durationMs: performance.now() - stepStart
        });
        EventBus.getInstance().publish('Workflow:StepSkipped', { executionId: execution.executionId, stepIndex: i });
        continue;
      }

      // B. Human Confirmation Gate Check
      if (actionConfig.requiresConfirmation && (!execution.confirmationPayload || execution.confirmationPayload.stepIndex !== i || !execution.confirmationPayload.confirmedAt)) {
        const confirmation = {
          stepIndex: i,
          actionId: actionConfig.actionId,
          domain: actionConfig.domain,
          description: TemplateRenderer.render(actionConfig.confirmationMessage || `Action "${actionConfig.name || actionConfig.actionId}" requires confirmation.`, conditionContext),
          parameters: actionConfig.parameters || {},
          requestedAt: new Date()
        };
        await ConfirmationGateService.requestConfirmation(execution.executionId, confirmation);
        execution.status = 'WAITING_CONFIRMATION';
        execution.confirmationPayload = confirmation;
        execution.completedAt = undefined;
        await execution.save();
        return execution;
      }

      // C. Offline / Network Gate Check
      if (actionConfig.requiresOnline && options.isOffline) {
        execution.status = 'WAITING_FOR_NETWORK';
        execution.failedStepIndex = i;
        await execution.save();
        EventBus.getInstance().publish('Workflow:WaitingForNetwork', { executionId: execution.executionId, stepIndex: i });
        return execution;
      }

      // D. Action Execution with Bounded Exponential Backoff Retries
      const maxRetries = actionConfig.retryPolicy?.maxRetries ?? (workflow.executionPolicy?.maxRetries || 0);
      const backoffMs = actionConfig.retryPolicy?.backoffMs || 200;
      let attempt = 0;
      let stepSuccess = false;
      let lastStepError = '';
      let actionResult: any = null;

      while (attempt <= maxRetries && !stepSuccess) {
        try {
          if (attempt > 0) {
            execution.metrics.retries += 1;
            execution.lastHeartbeatAt = new Date();
            // Exponential backoff
            const delay = backoffMs * Math.pow(2, attempt - 1);
            await new Promise(res => setTimeout(res, delay));
          }

          // Interpolate parameters with safe TemplateRenderer
          const renderedParams = TemplateRenderer.render(actionConfig.parameters, conditionContext);
          runtimeContext.variables = { ...runtimeContext.variables, ...renderedParams };

          const provider = ActionResolver.resolveProvider(actionConfig.domain);
          actionResult = await provider.executeAction(actionConfig.actionId, {
            ...runtimeContext,
            variables: { ...runtimeContext.variables, ...renderedParams }
          });

          stepSuccess = true;
          execution.metrics.actionsExecuted += 1;

          // Merge result into context variables for subsequent steps
          if (actionResult.data) {
            runtimeContext.variables[`step_${i}_result`] = actionResult.data;
            runtimeContext.variables = { ...runtimeContext.variables, ...actionResult.data };
          }
        } catch (err: any) {
          attempt++;
          lastStepError = err.message || 'Action execution failed';
        }
      }

      const stepDuration = performance.now() - stepStart;

      if (stepSuccess) {
        execution.stepLogs.push({
          stepIndex: i,
          actionId: actionConfig.actionId,
          domain: actionConfig.domain,
          status: 'Success',
          startedAt: new Date(Date.now() - stepDuration),
          completedAt: new Date(),
          durationMs: stepDuration,
          result: actionResult?.data
        });
        execution.actionLogs.push({ stepIndex: i, actionId: actionConfig.actionId, status: 'Success', result: actionResult?.data });
        EventBus.getInstance().publish('Workflow:StepExecuted', { executionId: execution.executionId, stepIndex: i });
      } else {
        hasFailure = true;
        finalFailureReason = lastStepError;
        execution.metrics.actionsFailed += 1;
        execution.lastError = lastStepError;
        execution.failedStepIndex = i;

        execution.stepLogs.push({
          stepIndex: i,
          actionId: actionConfig.actionId,
          domain: actionConfig.domain,
          status: 'Error',
          startedAt: new Date(Date.now() - stepDuration),
          completedAt: new Date(),
          durationMs: stepDuration,
          error: lastStepError
        });
        execution.actionLogs.push({ stepIndex: i, actionId: actionConfig.actionId, status: 'Error', error: lastStepError });
        EventBus.getInstance().publish('Workflow:StepFailed', { executionId: execution.executionId, stepIndex: i, error: lastStepError });

        if (workflow.executionPolicy?.stopOnFailure !== false) {
          break;
        }
      }
    }

    // E. Finalize Execution (Categorize FAILED vs DEAD_LETTER)
    if (hasFailure) {
      const isExhausted = (execution.attempt || 1) >= (execution.maxAttempts || 3);
      if (isExhausted) {
        await AutomationDeadLetterService.moveToDeadLetter(execution.executionId, finalFailureReason || 'Exhausted retry attempts');
        return execution;
      }
      execution.status = 'FAILED';
    } else {
      execution.status = 'COMPLETED';
    }

    execution.completedAt = new Date();
    execution.metrics.executionTimeMs = performance.now() - startTime;
    execution.variables = runtimeContext.variables;
    await execution.save();

    EventBus.getInstance().publish(hasFailure ? 'Workflow:WorkflowFailed' : 'Workflow:WorkflowCompleted', {
      workflowId: workflow._id.toString(),
      executionId: execution.executionId,
      workspaceId: execution.workspaceId,
      status: execution.status,
      correlationId: execution.correlationId
    }, {
      source: execution.source as EventSource,
      correlationId: execution.correlationId,
      causationId: execution.executionId
    });

    return execution;
  }
}
