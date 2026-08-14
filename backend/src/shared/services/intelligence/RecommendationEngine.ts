import { 
  IRecommendation, 
  RecommendationType, 
  IInsight, 
  ITrend, 
  IPattern, 
  IAnomaly 
} from '../../interfaces/intelligence';

export class RecommendationEngine {
  /**
   * Recommendations must be derived from existing Insights, Trends, Patterns, and Anomalies.
   */
  public generateRecommendationsFromIntelligence(
    insights: IInsight[],
    trends: ITrend[],
    patterns: IPattern[],
    anomalies: IAnomaly[]
  ): IRecommendation[] {
    const recommendations: IRecommendation[] = [];

    // Rule: For any high severity anomaly, generate a Review recommendation
    anomalies.filter(a => a.severity === 'HIGH' || a.severity === 'CRITICAL').forEach(anomaly => {
      recommendations.push({
        id: `rec-anomaly-${anomaly.id}`,
        type: RecommendationType.REVIEW,
        title: `Review ${anomaly.title}`,
        description: `An anomaly was detected (${anomaly.description}). It is recommended to review the associated data.`,
        priority: anomaly.severity === 'CRITICAL' ? 'CRITICAL' : 'HIGH',
        reason: `Generated due to ${anomaly.severity} severity anomaly: ${anomaly.title}`,
        action: 'Review',
        sourceDomain: anomaly.sourceDomain,
        importance: anomaly.importance,
        confidence: anomaly.confidence,
        createdAt: new Date(),
        relatedEntities: anomaly.relatedEntities,
        navigationMetadata: anomaly.navigationMetadata
      });
    });

    // Rule: For significant downward trends in positive metrics (or upward in negative metrics, though we lack context here, so this is generic)
    trends.filter(t => Math.abs(t.changePercentage) > 50).forEach(trend => {
      recommendations.push({
        id: `rec-trend-${trend.id}`,
        type: RecommendationType.OPTIMIZATION,
        title: `Optimize ${trend.metric}`,
        description: `There is a significant trend in ${trend.metric} (${trend.changePercentage.toFixed(2)}%). Consider actions to optimize this area.`,
        priority: 'MEDIUM',
        reason: `Significant trend detected: ${trend.title}`,
        action: 'Optimize',
        sourceDomain: trend.sourceDomain,
        importance: trend.importance,
        confidence: trend.confidence,
        createdAt: new Date(),
        relatedEntities: trend.relatedEntities,
        navigationMetadata: trend.navigationMetadata
      });
    });

    return recommendations;
  }
}
