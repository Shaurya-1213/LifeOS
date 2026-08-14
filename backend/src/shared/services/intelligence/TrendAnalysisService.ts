import { ITrend, TrendDirection } from '../../interfaces/intelligence';

export class TrendAnalysisService {
  /**
   * Evaluates historical data points to produce a Trend if sufficient data exists.
   */
  public static calculateTrend(
    metric: string,
    currentValue: number,
    previousValue: number,
    period: 'daily' | 'weekly' | 'monthly' | 'yearly',
    sourceDomain: string,
    title: string,
    description: string,
    relatedEntities: { entityId: string, entityType: string }[] = []
  ): ITrend | null {
    // Avoid producing trends where insufficient historical data exists (e.g., both 0 or null)
    if (previousValue === 0 && currentValue === 0) {
      return null;
    }

    const change = currentValue - previousValue;
    const changePercentage = previousValue !== 0 ? (change / previousValue) * 100 : 100;
    
    let direction = TrendDirection.FLAT;
    if (change > 0) direction = TrendDirection.UP;
    else if (change < 0) direction = TrendDirection.DOWN;

    // We only care about trends that have a significant movement (> 5%)
    if (Math.abs(changePercentage) < 5) {
      return null;
    }

    return {
      id: `trend-${sourceDomain}-${metric}-${period}-${Date.now()}`,
      metric,
      currentValue,
      previousValue,
      change,
      changePercentage,
      direction,
      period,
      sourceDomain,
      title,
      description,
      importance: Math.min(1, Math.abs(changePercentage) / 100),
      confidence: 0.8, // Deterministic historical comparison has high confidence
      createdAt: new Date(),
      relatedEntities
    };
  }
}
