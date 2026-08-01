import { INotificationProvider, Reminder, NotificationType, NotificationActionEnum } from '../../../shared/interfaces/notification/Notification';

export class ProductivityReminderProvider implements INotificationProvider {
  async getReminders(userId: string): Promise<Reminder[]> {
    return [
      {
        providerName: 'Productivity',
        entityType: 'Task',
        entityId: 'task_456',
        notificationType: NotificationType.Reminder,
        title: 'Submit Quarterly Report',
        description: 'This high-priority task is due today.',
        priority: 85,
        scheduledFor: new Date(),
        actions: [
          { label: 'Complete', actionType: NotificationActionEnum.Complete },
          { label: 'Snooze', actionType: NotificationActionEnum.Snooze }
        ]
      }
    ];
  }

  async health(): Promise<boolean> { return true; }
}
