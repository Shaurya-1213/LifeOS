import { WorkflowExecutionModel, IWorkflowExecution } from '../../../modules/workflows/models/WorkflowExecution';
import { EventBus } from '../EventBus';

export class AutomationDeadLetterService {
  /**
   * Moves a permanently failed workflow execution into the DEAD_LETTER queue.
   */
  public static async moveToDeadLetter(
    executionId: string,
    reason: string
  ): Promise<IWorkflowExecution | null> {
    const execution = await WorkflowExecutionModel.findOne({ executionId });
    if (!execution) return null;

    execution.status = 'DEAD_LETTER';
    execution.lastError = reason;
    execution.completedAt = new Date();
    await execution.save();

    EventBus.getInstance().publish('Workflow:MovedToDeadLetter', {
      executionId: execution.executionId,
      workflowId: execution.workflowId,
      workspaceId: execution.workspaceId,
      userId: execution.userId,
      reason,
      correlationId: execution.correlationId
    }, {
      source: 'SYSTEM',
      correlationId: execution.correlationId
    });

    return execution;
  }

  /**
   * Retrieves dead-letter executions for a user/workspace.
   */
  public static async getDeadLetters(
    userId: string,
    workspaceId: string
  ): Promise<IWorkflowExecution[]> {
    const query: any = { userId, status: 'DEAD_LETTER' };
    if (workspaceId !== 'default') {
      query.$or = [{ workspaceId }, { workspaceId: 'default' }];
    }
    return WorkflowExecutionModel.find(query).sort({ completedAt: -1 }).limit(50).lean();
  }

  /**
   * Recovers a dead-letter execution.
   */
  public static async recover(
    executionId: string,
    userId: string,
    workspaceId: string
  ): Promise<IWorkflowExecution | null> {
    const execution = await WorkflowExecutionModel.findOne({ executionId, userId });
    if (!execution) throw new Error('Dead-letter execution not found or unauthorized');

    if (execution.workspaceId !== workspaceId && workspaceId !== 'default' && execution.workspaceId !== 'default') {
      const err: any = new Error('Cross-workspace recovery forbidden');
      err.statusCode = 403;
      throw err;
    }

    // Reset attempts and status to QUEUED / RUNNING
    execution.status = 'RUNNING';
    execution.attempt = 1;
    execution.lastError = undefined;
    execution.lastHeartbeatAt = new Date();
    await execution.save();

    EventBus.getInstance().publish('Workflow:DeadLetterRecovered', {
      executionId: execution.executionId,
      workflowId: execution.workflowId,
      workspaceId: execution.workspaceId,
      userId
    }, {
      source: 'USER',
      correlationId: execution.correlationId
    });

    return execution;
  }
}
