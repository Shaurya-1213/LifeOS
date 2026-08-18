import { NotificationFactory } from '../notifications/NotificationFactory';
import { IRecommendation, IAnomaly, IInsight } from '../../interfaces/intelligence';
import { Reminder } from '../../interfaces/notification/Notification';
import { EventDeduplicationService } from '../events/EventDeduplicationService';

export class IntelligenceNotificationService {
  private static readonly DEDUPLICATION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

  public static async processNotifications(
    workspaceId: string,
    insights: IInsight[],
    recommendations: IRecommendation[],
    anomalies: IAnomaly[],
    userId: string = 'system'
  ) {
    // Sprint 41/43 Standard: Only Priority 4 (Important) and Priority 5 (Critical) trigger notifications
    const notificationWorthyInsights = insights.filter(i => (i.priority && i.priority >= 4) || i.severity === 'CRITICAL');
    const notificationWorthyRecs = recommendations.filter(r => (r.priorityLevel && r.priorityLevel >= 4) || r.priority === 'CRITICAL' || r.priority === 'HIGH');
    const notificationWorthyAnomalies = anomalies.filter(a => a.severity === 'CRITICAL' || a.severity === 'HIGH');

    for (const anomaly of notificationWorthyAnomalies) {
      const dedupKey = `intelligence:anomaly:${anomaly.id}:${workspaceId}`;
      if (!EventDeduplicationService.getInstance().isDuplicate(dedupKey, this.DEDUPLICATION_TTL_MS)) {
        await this.createNotification(userId, workspaceId, `Anomaly: ${anomaly.title}`, anomaly.description, anomaly.id, 'anomaly', 5);
      }
    }

    for (const rec of notificationWorthyRecs) {
      const dedupKey = `intelligence:rec:${rec.id}:${workspaceId}`;
      if (!EventDeduplicationService.getInstance().isDuplicate(dedupKey, this.DEDUPLICATION_TTL_MS)) {
        await this.createNotification(userId, workspaceId, `Action Required: ${rec.title}`, rec.description, rec.id, 'recommendation', rec.priorityLevel || 4);
      }
    }

    for (const insight of notificationWorthyInsights) {
      const dedupKey = `intelligence:insight:${insight.id}:${workspaceId}`;
      if (!EventDeduplicationService.getInstance().isDuplicate(dedupKey, this.DEDUPLICATION_TTL_MS)) {
        await this.createNotification(userId, workspaceId, `Important: ${insight.title}`, insight.description, insight.id, 'insight', insight.priority || 4);
      }
    }
  }

  private static async createNotification(
    userId: string,
    workspaceId: string,
    title: string,
    description: string,
    entityId: string,
    type: string,
    priority: number
  ) {
    const reminder: Reminder = {
      providerName: 'IntelligenceEngine',
      entityId,
      entityType: type,
      notificationType: 'SYSTEM' as any,
      title,
      description,
      priority,
      scheduledFor: new Date(),
      workspaceId
    };
    await NotificationFactory.createFromReminder(userId, reminder);
  }
}
