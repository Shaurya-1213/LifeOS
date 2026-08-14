import { Reminder } from '../../interfaces/notification/Notification';
import { NotificationModel, INotification } from '../../../modules/notifications/models/Notification';
import { EventBus } from '../EventBus';

export class NotificationFactory {
  static async createFromReminder(userId: string, reminder: Reminder): Promise<INotification | null> {
    try {
      // Upsert based on compound deduplication index
      const notification = await NotificationModel.findOneAndUpdate(
        {
          userId,
          providerName: reminder.providerName,
          entityType: reminder.entityType,
          entityId: reminder.entityId,
          notificationType: reminder.notificationType,
          scheduledFor: reminder.scheduledFor
        },
        {
          $setOnInsert: {
            title: reminder.title,
            subtitle: reminder.subtitle,
            description: reminder.description,
            priority: reminder.priority,
            actions: reminder.actions || [],
            deepLink: reminder.deepLink
          }
        },
        { upsert: true, new: true, rawResult: true }
      );

      // If it was newly inserted, publish event
      const rawNotification = notification as any;
      if (rawNotification.lastErrorObject?.updatedExisting === false) {
        EventBus.getInstance().publish('Notification:NotificationCreated', {
          notificationId: rawNotification.value?._id
        });
      }

      return rawNotification.value;
    } catch (error) {
      console.error('Failed to create notification from reminder', error);
      return null;
    }
  }
}
