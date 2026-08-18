import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { NotificationQueryService } from '../../notifications/NotificationQueryService';

export class NotificationTool implements IAITool {
  name = 'NotificationTool';
  description = 'Provides read-only summaries of unread notifications, pending reminders, sync conflicts, and critical security alerts.';
  parametersSchema = {};
  permissions: 'read' | 'write' | 'none' = 'read';

  async execute(args: any, context?: any): Promise<ToolResult> {
    const start = performance.now();
    const userId = context?.userId || args?.userId;

    if (!userId) {
      return {
        toolName: this.name,
        status: 'error',
        executionTime: performance.now() - start,
        confidence: 0,
        data: null,
        errors: ['Authentication context required for NotificationTool'],
      };
    }

    const summary = await NotificationQueryService.getUnreadSummary(userId);

    return {
      toolName: this.name,
      status: 'success',
      executionTime: performance.now() - start,
      confidence: 1.0,
      data: {
        unreadCount: summary.unreadCount,
        notifications: summary.topNotifications,
        message:
          summary.unreadCount > 0
            ? `You have ${summary.unreadCount} unread notification(s). Top item: "${summary.topNotifications[0]?.title}".`
            : 'You have no unread notifications.',
      },
    };
  }
}
