import { IWorkflowProvider, IWorkflowAction, ActionCategory, WorkflowContext, WorkflowResult } from '../../../interfaces/workflow/Workflow';
import { TemplateRenderer } from '../TemplateRenderer';
import { NotificationFactory } from '../../../services/notifications/NotificationFactory';
import { NotificationType } from '../../../interfaces/notification/Notification';

export class ReminderActionProvider implements IWorkflowProvider {
  domain = 'Reminder';

  getActions(): IWorkflowAction[] {
    return [
      {
        id: 'create_reminder',
        name: 'Create Reminder',
        description: 'Schedules a proactive reminder for an entity or action',
        category: ActionCategory.Notify,
        requiredPermissions: ['reminders:write'],
        parametersSchema: {
          title: 'string',
          scheduledFor: 'string'
        }
      }
    ];
  }

  async executeAction(actionId: string, context: WorkflowContext): Promise<WorkflowResult> {
    const start = performance.now();
    if (actionId === 'create_reminder') {
      const renderedTitle = TemplateRenderer.render(
        context.variables.title || 'Scheduled Reminder',
        context
      );
      const scheduledFor = context.variables.scheduledFor ? new Date(context.variables.scheduledFor) : new Date();

      const reminder = await NotificationFactory.createFromReminder(context.userId, {
        providerName: 'AutomationEngine',
        entityType: context.entity?.entityType || 'Workflow',
        entityId: context.entity?.entityId || context.workflowId,
        notificationType: NotificationType.Reminder,
        scheduledFor,
        title: renderedTitle,
        subtitle: 'Automated workflow reminder',
        description: context.variables.description || 'Proactive scheduled notification',
        priority: 3,
        actions: []
      });

      return {
        success: true,
        executionTimeMs: performance.now() - start,
        data: { reminderId: reminder?._id?.toString(), title: renderedTitle }
      };
    }
    throw new Error(`Action ${actionId} not supported by ReminderActionProvider`);
  }

  async health(): Promise<boolean> { return true; }
}
