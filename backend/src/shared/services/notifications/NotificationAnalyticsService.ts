export class NotificationAnalyticsService {
  static async logAction(notificationId: string, action: string, userId: string): Promise<void> {
    // Stub for tracking notification interactions
    console.log(`[NotificationAnalytics] User ${userId} performed ${action} on ${notificationId}`);
  }
}
