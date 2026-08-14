import { NotificationFactory } from '../notifications/NotificationFactory';
import { IRecommendation, IAnomaly, IInsight } from '../../interfaces/intelligence';
import { Reminder } from '../../interfaces/notification/Notification';

export class IntelligenceNotificationService {
  public static async processNotifications(workspaceId: string, insights: IInsight[], recommendations: IRecommendation[], anomalies: IAnomaly[]) {
    // Only high confidence/severity
    const criticalAnomalies = anomalies.filter(a => a.severity === 'CRITICAL');
    const criticalRecommendations = recommendations.filter(r => r.priority === 'CRITICAL');
    const criticalInsights = insights.filter(i => i.severity === 'CRITICAL');

    for (const anomaly of criticalAnomalies) {
      await this.createNotification(workspaceId, `Anomaly: ${anomaly.title}`, anomaly.description, anomaly.id, 'anomaly');
    }

    for (const rec of criticalRecommendations) {
      await this.createNotification(workspaceId, `Recommendation: ${rec.title}`, rec.description, rec.id, 'recommendation');
    }

    for (const insight of criticalInsights) {
      await this.createNotification(workspaceId, `Insight: ${insight.title}`, insight.description, insight.id, 'insight');
    }
  }

  private static async createNotification(userId: string, title: string, description: string, entityId: string, type: string) {
    const reminder: Reminder = {
            providerName: 'IntelligenceEngine',
      entityId,
      entityType: type,
      notificationType: "SYSTEM" as any,
      title,
      description,
      priority: 1,
                  scheduledFor: new Date()
    };
    await NotificationFactory.createFromReminder(userId, reminder);
  }
}
