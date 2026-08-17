import { NotificationModel } from '../../../modules/notifications/models/Notification';
import { ReminderStatus } from '../../interfaces/notification/Notification';

export class NotificationQueryService {
  static async getUnreadSummary(userId: string, workspaceId?: string) {
    const filter: any = {
      userId,
      status: ReminderStatus.Pending,
    };

    if (workspaceId && workspaceId !== 'default') {
      filter.workspaceId = workspaceId;
    }

    const unread = await NotificationModel.find(filter)
      .sort({ priority: -1, scheduledFor: -1 })
      .limit(10);

    return {
      unreadCount: unread.length,
      topNotifications: unread.map((n) => ({
        id: n._id.toString(),
        title: n.title,
        subtitle: n.subtitle,
        priority: n.priority,
        category: n.providerName,
        scheduledFor: n.scheduledFor,
      })),
    };
  }
}
