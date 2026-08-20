import { 
  IRecommendation, 
  RecommendationType, 
  IInsight, 
  ITrend, 
  IPattern, 
  IAnomaly 
} from '../../interfaces/intelligence';

export interface RankingWeights {
  urgencyWeight: number;       // default 2.0
  importanceWeight: number;    // default 1.5
  affinityWeight: number;      // default 1.0
  temporalWeight: number;      // default 0.8
  actionabilityWeight: number; // default 0.7
  dismissalPenalty: number;    // default 1.5
  repetitionPenalty: number;   // default 1.0
  stalenessPenalty: number;    // default 0.5
}

export const DEFAULT_RANKING_WEIGHTS: RankingWeights = {
  urgencyWeight: 2.0,
  importanceWeight: 1.5,
  affinityWeight: 1.0,
  temporalWeight: 0.8,
  actionabilityWeight: 0.7,
  dismissalPenalty: 1.5,
  repetitionPenalty: 1.0,
  stalenessPenalty: 0.5
};

export class RecommendationEngine {
  /**
   * Calculates deterministic ranking score for a recommendation.
   */
  public static calculateScore(
    rec: IRecommendation,
    domainAffinity: number = 0.5,
    temporalAffinity: number = 0.5,
    weights: RankingWeights = DEFAULT_RANKING_WEIGHTS
  ): number {
    const priorityLevel = rec.priorityLevel || (rec.priority === 'CRITICAL' ? 5 : rec.priority === 'HIGH' ? 4 : rec.priority === 'MEDIUM' ? 3 : 2);
    const importance = rec.importance || 0.5;
    const actionability = rec.action ? 1.0 : 0.5;

    const dismissCount = rec.dismissCount || 0;
    const ignoreCount = rec.ignoreCount || 0;
    
    // Staleness penalty based on age in days
    const ageDays = rec.createdAt ? Math.max(0, (Date.now() - new Date(rec.createdAt).getTime()) / (1000 * 60 * 60 * 24)) : 0;
    const staleness = Math.min(2.0, ageDays * 0.2);

    const score = 
      (weights.urgencyWeight * (priorityLevel / 5.0)) +
      (weights.importanceWeight * importance) +
      (weights.affinityWeight * domainAffinity) +
      (weights.temporalWeight * temporalAffinity) +
      (weights.actionabilityWeight * actionability) -
      (weights.dismissalPenalty * Math.min(2.0, dismissCount * 0.5)) -
      (weights.repetitionPenalty * Math.min(2.0, ignoreCount * 0.5)) -
      (weights.stalenessPenalty * staleness);

    return Math.round(Math.max(0, score) * 100) / 100;
  }

  /**
   * Deterministically ranks recommendations using Ranking 2.0 formula.
   */
  public rankRecommendations(
    recommendations: IRecommendation[],
    domainAffinities: Record<string, number> = {},
    temporalAffinities: Record<string, number> = {},
    weights: RankingWeights = DEFAULT_RANKING_WEIGHTS
  ): IRecommendation[] {
    const scored = recommendations.map(rec => {
      const dAffinity = domainAffinities[rec.sourceDomain] ?? 0.5;
      const tAffinity = temporalAffinities[rec.sourceDomain] ?? 0.5;
      const score = RecommendationEngine.calculateScore(rec, dAffinity, tAffinity, weights);
      return {
        ...rec,
        rankingScore: score
      };
    });

    return scored.sort((a, b) => (b.rankingScore || 0) - (a.rankingScore || 0));
  }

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

    return this.rankRecommendations(recommendations);
  }
}
