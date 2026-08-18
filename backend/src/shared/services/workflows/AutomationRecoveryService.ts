import { WorkflowExecutionModel } from '../../../modules/workflows/models/WorkflowExecution';
import { WorkflowModel } from '../../../modules/workflows/models/Workflow';
import { AutomationDeadLetterService } from './AutomationDeadLetterService';
import { AutomationEngine } from './AutomationEngine';
import { EventBus } from '../EventBus';

export class AutomationRecoveryService {
  private static instance: AutomationRecoveryService;

  private constructor() {}

  public static getInstance(): AutomationRecoveryService {
    if (!AutomationRecoveryService.instance) {
      AutomationRecoveryService.instance = new AutomationRecoveryService();
    }
    return AutomationRecoveryService.instance;
  }

  /**
   * Scans and reconciles stale RUNNING executions after crash or timeout.
   */
  public async reconcileStaleExecutions(): Promise<{ recovered: number; movedToDeadLetter: number }> {
    const now = Date.now();
    let recoveredCount = 0;
    let deadLetterCount = 0;

    // Find executions currently in RUNNING state
    const runningExecutions = await WorkflowExecutionModel.find({ status: 'RUNNING' });

    for (const execution of runningExecutions) {
      const lastHeartbeat = execution.lastHeartbeatAt ? new Date(execution.lastHeartbeatAt).getTime() : new Date(execution.startedAt).getTime();
      const timeoutMs = execution.timeoutMs || 900000; // 15 minutes default

      if (now - lastHeartbeat > timeoutMs) {
        // Stale execution detected
        const workflow = await WorkflowModel.findById(execution.workflowId);
        const currentStepIndex = execution.failedStepIndex || execution.stepLogs.length || 0;
        const currentAction = workflow?.actions?.[currentStepIndex];

        const isDestructive = currentAction?.isDestructive === true;
        const canRetry = (execution.attempt || 1) < (execution.maxAttempts || 3) && !isDestructive;

        if (canRetry) {
          // Increment attempt and apply backoff retry
          execution.attempt = (execution.attempt || 1) + 1;
          execution.lastHeartbeatAt = new Date();
          const backoffDelay = (currentAction?.retryPolicy?.backoffMs || 1000) * Math.pow(2, execution.attempt - 1);
          execution.nextRetryAt = new Date(Date.now() + backoffDelay);
          execution.status = 'QUEUED';
          await execution.save();

          EventBus.getInstance().publish('Workflow:ExecutionRequeuedAfterStale', {
            executionId: execution.executionId,
            workflowId: execution.workflowId,
            attempt: execution.attempt
          }, { source: 'SYSTEM' });

          recoveredCount++;
        } else {
          // Move to DEAD_LETTER queue to protect non-idempotent actions
          await AutomationDeadLetterService.moveToDeadLetter(
            execution.executionId,
            isDestructive 
              ? 'Execution became stale during non-idempotent/destructive action. User recovery decision required.' 
              : 'Execution exceeded timeout without heartbeat.'
          );
          deadLetterCount++;
        }
      }
    }

    return { recovered: recoveredCount, movedToDeadLetter: deadLetterCount };
  }
}
