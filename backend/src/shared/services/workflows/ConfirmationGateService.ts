import { WorkflowExecutionModel } from '../../../modules/workflows/models/WorkflowExecution';
import { EventBus } from '../EventBus';
import { ConfirmationPayload } from '../../interfaces/workflow/Workflow';

export class ConfirmationGateService {
  /**
   * Puts a workflow execution into a WAITING_CONFIRMATION state.
   */
  public static async requestConfirmation(
    executionId: string,
    confirmation: ConfirmationPayload
  ): Promise<void> {
    const execution = await WorkflowExecutionModel.findOne({ executionId });
    if (!execution) throw new Error(`Execution ${executionId} not found`);

    execution.status = 'WAITING_CONFIRMATION';
    execution.confirmationPayload = confirmation;
    await execution.save();

    EventBus.getInstance().publish('Workflow:WaitingConfirmation', {
      executionId,
      workflowId: execution.workflowId,
      workspaceId: execution.workspaceId,
      userId: execution.userId,
      confirmation
    });
  }

  /**
   * Approves a pending confirmation and returns the execution to resume.
   */
  public static async approve(
    executionId: string,
    userId: string,
    workspaceId: string
  ): Promise<any> {
    const execution = await WorkflowExecutionModel.findOne({ executionId, userId });
    if (!execution) throw new Error('Execution not found or unauthorized');

    if (execution.workspaceId !== workspaceId && workspaceId !== 'default' && execution.workspaceId !== 'default') {
      const err: any = new Error('Cross-workspace confirmation approval forbidden');
      err.statusCode = 403;
      throw err;
    }

    if (execution.status !== 'WAITING_CONFIRMATION') {
      throw new Error(`Execution is not in WAITING_CONFIRMATION state (current: ${execution.status})`);
    }

    if (execution.confirmationPayload) {
      execution.confirmationPayload.confirmedAt = new Date();
      execution.confirmationPayload.confirmedBy = userId;
    }

    execution.status = 'RUNNING';
    await execution.save();

    EventBus.getInstance().publish('Workflow:ConfirmationApproved', {
      executionId,
      workflowId: execution.workflowId,
      workspaceId: execution.workspaceId,
      userId
    });

    return execution;
  }

  /**
   * Rejects / cancels a pending confirmation.
   */
  public static async reject(
    executionId: string,
    userId: string,
    workspaceId: string,
    reason?: string
  ): Promise<any> {
    const execution = await WorkflowExecutionModel.findOne({ executionId, userId });
    if (!execution) throw new Error('Execution not found or unauthorized');

    if (execution.workspaceId !== workspaceId && workspaceId !== 'default' && execution.workspaceId !== 'default') {
      const err: any = new Error('Cross-workspace confirmation rejection forbidden');
      err.statusCode = 403;
      throw err;
    }

    if (execution.status !== 'WAITING_CONFIRMATION') {
      throw new Error(`Execution is not in WAITING_CONFIRMATION state (current: ${execution.status})`);
    }

    execution.status = 'CANCELLED';
    execution.lastError = reason || 'Cancelled by user';
    execution.completedAt = new Date();
    await execution.save();

    EventBus.getInstance().publish('Workflow:ConfirmationRejected', {
      executionId,
      workflowId: execution.workflowId,
      workspaceId: execution.workspaceId,
      userId,
      reason
    });

    return execution;
  }
}
