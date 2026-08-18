import { NotificationFactory } from '../notifications/NotificationFactory';
import { IRecommendation, IAnomaly, IInsight } from '../../interfaces/intelligence';
import { Reminder } from '../../interfaces/notification/Notification';

export class IntelligenceNotificationService {
  public static async processNotifications(
    workspaceId: string,
    insights: IInsight[],
    recommendations: IRecommendation[],
    anomalies: IAnomaly[]
  ) {
    // Sprint 41 Standard: Only Priority 4 (Important) and Priority 5 (Critical) trigger notifications
    const notificationWorthyInsights = insights.filter(i => (i.priority && i.priority >= 4) || i.severity === 'CRITICAL');
    const notificationWorthyRecs = recommendations.filter(r => (r.priorityLevel && r.priorityLevel >= 4) || r.priority === 'CRITICAL' || r.priority === 'HIGH');
    const notificationWorthyAnomalies = anomalies.filter(a => a.severity === 'CRITICAL' || a.severity === 'HIGH');

    for (const anomaly of notificationWorthyAnomalies) {
      await this.createNotification(workspaceId, `Anomaly: ${anomaly.title}`, anomaly.description, anomaly.id, 'anomaly', 5);
    }

    for (const rec of notificationWorthyRecs) {
      await this.createNotification(workspaceId, `Action Required: ${rec.title}`, rec.description, rec.id, 'recommendation', rec.priorityLevel || 4);
    }

    for (const insight of notificationWorthyInsights) {
      await this.createNotification(workspaceId, `Important: ${insight.title}`, insight.description, insight.id, 'insight', insight.priority || 4);
    }
  }

  private static async createNotification(userId: string, title: string, description: string, entityId: string, type: string, priority: number) {
    const reminder: Reminder = {
      providerName: 'IntelligenceEngine',
      entityId,
      entityType: type,
      notificationType: 'SYSTEM' as any,
      title,
      description,
      priority,
      scheduledFor: new Date()
    };
    await NotificationFactory.createFromReminder(userId, reminder);
  }
}
