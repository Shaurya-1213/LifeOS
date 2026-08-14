import { IntelligenceProviderRegistry } from './IntelligenceProviderRegistry';
import { RecommendationEngine } from './RecommendationEngine';
import { 
  IntelligenceResponse, 
  IInsight, 
  ITrend, 
  IPattern, 
  IRecommendation, 
  IAnomaly 
} from '../../interfaces/intelligence';
import { PromisePool } from '../../utils/PromisePool';

export class IntelligenceEngine {
  private static instance: IntelligenceEngine;

  private constructor() {}

  public static getInstance(): IntelligenceEngine {
    if (!IntelligenceEngine.instance) {
      IntelligenceEngine.instance = new IntelligenceEngine();
    }
    return IntelligenceEngine.instance;
  }

  public async generateIntelligence(workspaceId: string): Promise<IntelligenceResponse> {
    const registry = IntelligenceProviderRegistry.getInstance();
    const startTime = Date.now();

    const insightProviders = registry.getInsightProviders();
    const trendProviders = registry.getTrendProviders();
    const patternProviders = registry.getPatternProviders();
    const recommendationProviders = registry.getRecommendationProviders();
    const anomalyProviders = registry.getAnomalyProviders();

    // Execute concurrently using PromisePool to handle failures gracefully
    const [
      insightResults,
      trendResults,
      patternResults,
      recommendationResults,
      anomalyResults
    ] = await Promise.all([
      PromisePool.mapSettled(insightProviders, p => p.generateInsights(workspaceId), { concurrency: 3 }),
      PromisePool.mapSettled(trendProviders, p => p.generateTrends(workspaceId), { concurrency: 3 }),
      PromisePool.mapSettled(patternProviders, p => p.generatePatterns(workspaceId), { concurrency: 3 }),
      PromisePool.mapSettled(recommendationProviders, p => p.generateRecommendations(workspaceId), { concurrency: 3 }),
      PromisePool.mapSettled(anomalyProviders, p => p.detectAnomalies(workspaceId), { concurrency: 3 })
    ]);

    let insights: IInsight[] = this.extractSettledResults(insightResults);
    let trends: ITrend[] = this.extractSettledResults(trendResults);
    let patterns: IPattern[] = this.extractSettledResults(patternResults);
    let recommendations: IRecommendation[] = this.extractSettledResults(recommendationResults);
    let anomalies: IAnomaly[] = this.extractSettledResults(anomalyResults);

    // Derived recommendations
    const recommendationEngine = new RecommendationEngine();
    const derivedRecommendations = recommendationEngine.generateRecommendationsFromIntelligence(
      insights, trends, patterns, anomalies
    );
    recommendations = [...recommendations, ...derivedRecommendations];

    // Filter rules
    insights = insights.filter(i => !i.isDismissed);
    recommendations = recommendations.filter(r => !r.isDismissed);

    // Deduplicate
    insights = this.deduplicateById(insights);
    trends = this.deduplicateById(trends);
    patterns = this.deduplicateById(patterns);
    recommendations = this.deduplicateById(recommendations);
    anomalies = this.deduplicateById(anomalies);

    // Sort by importance/confidence descending
    insights.sort((a, b) => b.importance * b.confidence - a.importance * a.confidence);
    trends.sort((a, b) => b.importance * b.confidence - a.importance * a.confidence);
    patterns.sort((a, b) => b.importance * b.confidence - a.importance * a.confidence);
    recommendations.sort((a, b) => b.importance * b.confidence - a.importance * a.confidence);
    anomalies.sort((a, b) => b.importance * b.confidence - a.importance * a.confidence);

    return {
      insights,
      trends,
      patterns,
      anomalies,
      recommendations,
      executionTime: Date.now() - startTime
    };
  }

  private extractSettledResults<T>(results: PromiseSettledResult<T[]>[]): T[] {
    const flattened: T[] = [];
    for (const result of results) {
      if (result.status === 'fulfilled') {
        flattened.push(...result.value);
      } else {
        console.error('[IntelligenceEngine] Provider failed:', result.reason);
      }
    }
    return flattened;
  }

  private deduplicateById<T extends { id: string }>(items: T[]): T[] {
    const seen = new Set<string>();
    return items.filter(item => {
      if (seen.has(item.id)) {
        return false;
      }
      seen.add(item.id);
      return true;
    });
  }
}
