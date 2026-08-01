import { INotification } from '../../../modules/notifications/models/Notification';

export class NotificationDispatcher {
  static async dispatch(notification: INotification): Promise<void> {
    // Architecture stub for future push notification providers
    // e.g. Firebase, APNS, Expo Push
    console.log(`[NotificationDispatcher] Future dispatch for: ${notification.title}`);
  }
}
