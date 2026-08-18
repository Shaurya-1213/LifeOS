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
   * Recommendations derived from Insights, Trends, Patterns, and Anomalies.
   */
  public generateRecommendationsFromIntelligence(
    insights: IInsight[],
    trends: ITrend[],
    patterns: IPattern[],
    anomalies: IAnomaly[]
  ): IRecommendation[] {
    const recommendations: IRecommendation[] = [];

    // 1. Recommendations derived from Actionable Insights
    insights.forEach(ins => {
      if (ins.action) {
        recommendations.push({
          id: `rec-ins-${ins.id}`,
          type: RecommendationType.ACTION,
          title: ins.title,
          description: ins.description,
          explanation: ins.explanation || `Derived from ${ins.sourceDomain} insight.`,
          priority: ins.priority >= 4 ? 'HIGH' : (ins.priority === 3 ? 'MEDIUM' : 'LOW'),
          priorityLevel: ins.priority || 3,
          reason: ins.explanation || ins.description,
          action: ins.action,
          status: 'ACTIVE',
          sourceDomain: ins.sourceDomain,
          importance: ins.importance,
          confidence: ins.confidence,
          createdAt: new Date(),
          relatedEntities: ins.relatedEntities || [],
          navigationMetadata: ins.navigationMetadata,
          deepLink: ins.deepLink
        });
      }
    });

    // 2. High severity anomalies -> Review recommendation
    anomalies.filter(a => a.severity === 'HIGH' || a.severity === 'CRITICAL').forEach(anomaly => {
      recommendations.push({
        id: `rec-anomaly-${anomaly.id}`,
        type: RecommendationType.REVIEW,
        title: `Review ${anomaly.title}`,
        description: `An anomaly was detected (${anomaly.description}). It is recommended to review the associated data.`,
        explanation: `Why: Detected high-severity anomaly in ${anomaly.sourceDomain}.`,
        priority: anomaly.severity === 'CRITICAL' ? 'CRITICAL' : 'HIGH',
        priorityLevel: anomaly.severity === 'CRITICAL' ? 5 : 4,
        reason: `Generated due to ${anomaly.severity} severity anomaly: ${anomaly.title}`,
        action: 'Review',
        status: 'ACTIVE',
        sourceDomain: anomaly.sourceDomain,
        importance: anomaly.importance,
        confidence: anomaly.confidence,
        createdAt: new Date(),
        relatedEntities: anomaly.relatedEntities || [],
        navigationMetadata: anomaly.navigationMetadata
      });
    });

    // 3. Significant trends -> Optimization recommendation
    trends.filter(t => Math.abs(t.changePercentage) > 50).forEach(trend => {
      recommendations.push({
        id: `rec-trend-${trend.id}`,
        type: RecommendationType.OPTIMIZATION,
        title: `Optimize ${trend.metric}`,
        description: `There is a significant trend in ${trend.metric} (${trend.changePercentage.toFixed(2)}%). Consider actions to optimize this area.`,
        explanation: `Why: Detected >50% variance in ${trend.metric} metric over current period.`,
        priority: 'MEDIUM',
        priorityLevel: 3,
        reason: `Significant trend detected: ${trend.title}`,
        action: 'Optimize',
        status: 'ACTIVE',
        sourceDomain: trend.sourceDomain,
        importance: trend.importance,
        confidence: trend.confidence,
        createdAt: new Date(),
        relatedEntities: trend.relatedEntities || [],
        navigationMetadata: trend.navigationMetadata
      });
    });

    return recommendations;
  }
}
