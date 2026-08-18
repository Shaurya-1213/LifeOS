import { IWorkflowProvider, IWorkflowAction, ActionCategory, WorkflowContext, WorkflowResult } from '../../../interfaces/workflow/Workflow';
import { NotificationModel } from '../../../../modules/notifications/models/Notification';
import { NotificationType } from '../../../interfaces/notification/Notification';
import { TemplateRenderer } from '../TemplateRenderer';

export class NotificationActionProvider implements IWorkflowProvider {
  domain = 'Notification';

  getActions(): IWorkflowAction[] {
    return [
      {
        id: 'create_notification',
        name: 'Create Notification',
        description: 'Sends an in-app workspace-scoped notification to the user',
        category: ActionCategory.Notify,
        requiredPermissions: ['notifications:write'],
        parametersSchema: {
          title: 'string',
          description: 'string',
          priority: 'number'
        }
      }
    ];
  }

  async executeAction(actionId: string, context: WorkflowContext): Promise<WorkflowResult> {
    const start = performance.now();
    if (actionId === 'create_notification') {
      const renderedTitle = TemplateRenderer.render(context.variables.title || context.triggerPayload?.title || 'Workflow Notification', context);
      const renderedDesc = TemplateRenderer.render(context.variables.description || context.triggerPayload?.description || '', context);

      const notif: any = await NotificationModel.create({
        userId: context.userId,
        workspaceId: context.workspaceId,
        providerName: 'AutomationEngine',
        entityType: context.entity?.entityType || 'Workflow',
        entityId: context.entity?.entityId || context.workflowId,
        notificationType: NotificationType.Information,
        title: renderedTitle,
        subtitle: 'Automated workflow notification',
        description: renderedDesc,
        priority: typeof context.variables.priority === 'number' ? context.variables.priority : 3,
        scheduledFor: new Date()
      });

      return {
        success: true,
        executionTimeMs: performance.now() - start,
        data: { notificationId: notif._id.toString(), title: renderedTitle }
      };
    }
    throw new Error(`Action ${actionId} not supported by NotificationActionProvider`);
  }

  async health(): Promise<boolean> { return true; }
}
