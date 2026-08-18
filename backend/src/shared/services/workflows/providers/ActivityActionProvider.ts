import { IWorkflowProvider, IWorkflowAction, ActionCategory, WorkflowContext, WorkflowResult } from '../../../interfaces/workflow/Workflow';
import { ActivityService } from '../../../../modules/activity/services/ActivityService';
import { TemplateRenderer } from '../TemplateRenderer';

export class ActivityActionProvider implements IWorkflowProvider {
  domain = 'Activity';

  getActions(): IWorkflowAction[] {
    return [
      {
        id: 'record_activity',
        name: 'Record Activity',
        description: 'Records a workspace-scoped audit activity entry',
        category: ActionCategory.Write,
        requiredPermissions: ['activity:write'],
        parametersSchema: {
          action: 'string',
          description: 'string',
          entityType: 'string',
          entityId: 'string'
        }
      }
    ];
  }

  async executeAction(actionId: string, context: WorkflowContext): Promise<WorkflowResult> {
    const start = performance.now();
    if (actionId === 'record_activity') {
      const renderedDesc = TemplateRenderer.render(
        context.variables.description || 'Workflow automated activity record',
        context
      );

      const entityType = context.variables.entityType || context.entity?.entityType || 'Workflow';
      const entityId = context.variables.entityId || context.entity?.entityId || context.workflowId;
      const action = context.variables.action || 'CREATE';

      const activity = await ActivityService.getInstance().record({
        userId: context.userId,
        workspaceId: context.workspaceId,
        entityType,
        entityId,
        action,
        description: renderedDesc,
        metadata: {
          workflowId: context.workflowId,
          executionId: context.executionId
        }
      });

      return {
        success: true,
        executionTimeMs: performance.now() - start,
        data: { activityId: activity?._id?.toString(), description: renderedDesc }
      };
    }
    throw new Error(`Action ${actionId} not supported by ActivityActionProvider`);
  }

  async health(): Promise<boolean> { return true; }
}
