import { INotificationProvider, Reminder, NotificationType, NotificationActionEnum } from '../../../shared/interfaces/notification/Notification';

export class FinanceReminderProvider implements INotificationProvider {
  async getReminders(userId: string): Promise<Reminder[]> {
    // In reality, this would query Finance repositories for due payments
    return [
      {
        providerName: 'Finance',
        entityType: 'Transaction',
        entityId: 'trans_123',
        notificationType: NotificationType.Warning,
        title: 'Credit Card Bill Due',
        subtitle: '$1,250.00',
        description: 'Your Chase Sapphire bill is due in 3 days.',
        priority: 90,
        scheduledFor: new Date(), // Now
        actions: [{ label: 'Pay Now', actionType: NotificationActionEnum.Pay }]
      }
    ];
  }

  async health(): Promise<boolean> { return true; }
}
