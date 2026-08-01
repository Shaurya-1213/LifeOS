import { WorkflowModel } from '../../../modules/workflows/models/Workflow';
import { WorkflowExecutionModel } from '../../../modules/workflows/models/WorkflowExecution';
import { ExecutionContextModel } from '../../../modules/workflows/models/ExecutionContext';
import { ActionResolver } from './ActionResolver';
import { ConditionEvaluator } from './ConditionEvaluator';
import { EventBus } from '../EventBus';
import { v4 as uuidv4 } from 'uuid';

export class AutomationEngine {
  async executeWorkflow(workflowId: string, userId: string, triggerPayload: any): Promise<void> {
    const executionId = uuidv4();
    
    // 1. Fetch Workflow Definition
    const workflow = await WorkflowModel.findOne({ _id: workflowId, userId, isActive: true });
    if (!workflow) return;

    EventBus.getInstance().publish('Workflow:WorkflowStarted', { workflowId, executionId });

    // 2. Freeze Execution Context
    await ExecutionContextModel.create({
      executionId,
      workflowId: workflow._id,
      workflowVersion: workflow.version,
      resolvedActions: workflow.actions,
      evaluatedConditions: {}
    });

    // 3. Create Execution Record
    const execution = await WorkflowExecutionModel.create({
      executionId,
      userId,
      workflowId,
      status: 'Running',
      triggerPayload,
      actionLogs: [],
      metrics: { executionTimeMs: 0, actionsExecuted: 0, actionsFailed: 0, retries: 0, toolCalls: 0, eventsPublished: 0 }
    });

    const startTime = performance.now();
    let hasFailure = false;
    let variables = { triggerPayload };

    // 4. Sequence Execution
    for (const actionConfig of workflow.actions) {
      if (!ConditionEvaluator.evaluate(actionConfig.condition, variables)) {
        EventBus.getInstance().publish('Workflow:ActionSkipped', { executionId, actionId: actionConfig.id });
        continue;
      }

      try {
        const provider = ActionResolver.resolveProvider(actionConfig.domain);
        const result = await provider.executeAction(actionConfig.actionId, { executionId, workflowId, triggerPayload, variables });
        
        execution.actionLogs.push({ actionId: actionConfig.id, status: 'Success', result });
        execution.metrics.actionsExecuted += 1;
        EventBus.getInstance().publish('Workflow:ActionExecuted', { executionId, actionId: actionConfig.id });
      } catch (error: any) {
        hasFailure = true;
        execution.actionLogs.push({ actionId: actionConfig.id, status: 'Error', error: error.message });
        execution.metrics.actionsFailed += 1;
        if (workflow.executionPolicy?.stopOnFailure) break;
      }
    }

    // 5. Finalize Execution
    execution.status = hasFailure ? 'Failed' : 'Completed';
    execution.completedAt = new Date();
    execution.metrics.executionTimeMs = performance.now() - startTime;
    await execution.save();

    EventBus.getInstance().publish(hasFailure ? 'Workflow:WorkflowFailed' : 'Workflow:WorkflowCompleted', { workflowId, executionId });
  }
}
