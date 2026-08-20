import { ActivityModel } from '../../../modules/activity/models/Activity';

export interface TemporalPattern {
  domain: string;
  preferredTimeWindow: string; // '06:00-12:00' | '12:00-18:00' | '18:00-24:00' | '00:00-06:00'
  preferredDay?: string;       // 'Weekday' | 'Weekend' | 'Sunday' | etc.
  occurrenceCount: number;
  confidence: number;
  lastObserved: Date;
}

export class TemporalPatternService {
  private static readonly MIN_THRESHOLD = 3; // Minimum events required to infer a temporal pattern

  /**
   * Analyzes activity timestamps to compute deterministic temporal patterns.
   */
  public static async analyzeTemporalPatterns(userId: string, workspaceId?: string): Promise<TemporalPattern[]> {
    const ws = workspaceId || 'default';
    
    // Sample recent activities (bounded to latest 100 entries)
    const activities = await ActivityModel.find({ workspaceId: ws })
      .sort({ timestamp: -1 })
      .limit(100)
      .lean()
      .catch(() => []);

    if (activities.length < this.MIN_THRESHOLD) {
      return [];
    }

    // Group by entityType (domain) and time-window
    const buckets: Record<string, { morning: number; afternoon: number; evening: number; night: number; weekday: number; weekend: number; total: number; lastDate: Date }> = {};

    activities.forEach((act: any) => {
      const domain = act.entityType || 'General';
      const date = act.timestamp ? new Date(act.timestamp) : new Date();
      const hour = date.getHours();
      const day = date.getDay(); // 0 = Sunday, 6 = Saturday

      if (!buckets[domain]) {
        buckets[domain] = { morning: 0, afternoon: 0, evening: 0, night: 0, weekday: 0, weekend: 0, total: 0, lastDate: date };
      }

      buckets[domain].total += 1;
      if (date > buckets[domain].lastDate) {
        buckets[domain].lastDate = date;
      }

      if (hour >= 6 && hour < 12) buckets[domain].morning += 1;
      else if (hour >= 12 && hour < 18) buckets[domain].afternoon += 1;
      else if (hour >= 18 && hour < 24) buckets[domain].evening += 1;
      else buckets[domain].night += 1;

      if (day === 0 || day === 6) buckets[domain].weekend += 1;
      else buckets[domain].weekday += 1;
    });

    const patterns: TemporalPattern[] = [];

    for (const [domain, stats] of Object.entries(buckets)) {
      if (stats.total < this.MIN_THRESHOLD) continue;

      let preferredWindow = '12:00-18:00';
      let maxCount = stats.afternoon;

      if (stats.morning > maxCount) {
        preferredWindow = '06:00-12:00';
        maxCount = stats.morning;
      }
      if (stats.evening > maxCount) {
        preferredWindow = '18:00-24:00';
        maxCount = stats.evening;
      }
      if (stats.night > maxCount) {
        preferredWindow = '00:00-06:00';
        maxCount = stats.night;
      }

      const windowRatio = maxCount / stats.total;
      const confidence = Math.min(1.0, Math.round((windowRatio * 0.7 + Math.min(stats.total / 10, 1.0) * 0.3) * 100) / 100);

      const preferredDay = stats.weekend > stats.weekday ? 'Weekend' : 'Weekday';

      patterns.push({
        domain,
        preferredTimeWindow: preferredWindow,
        preferredDay,
        occurrenceCount: stats.total,
        confidence,
        lastObserved: stats.lastDate
      });
    }

    return patterns.sort((a, b) => b.confidence - a.confidence);
  }
}
