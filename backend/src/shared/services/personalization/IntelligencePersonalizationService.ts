import { IInsight, IRecommendation } from '../../interfaces/intelligence';
import { PersonalizationPrivacyService } from './PersonalizationPrivacyService';

export class IntelligencePersonalizationService {
  public static async personalizeInsights(
    workspaceId: string,
    userId: string | undefined,
    insights: IInsight[]
  ): Promise<(IInsight & { personalRelevanceScore: number })[]> {
    const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);

    const personalized = insights.map((insight) => {
      const domainName = (insight.sourceDomain || (insight as any).category || '').toLowerCase();
      const affinity = context.domainAffinities.find((a: any) => a.domain.toLowerCase() === domainName)?.score || 0;

      // Base importance boosted by user affinity and priority level
      const priorityBoost = (insight.priority || 3) * 0.1;
      const relevanceScore = insight.importance * (1.0 + affinity * 0.3) + priorityBoost;

      return {
        ...insight,
        personalRelevanceScore: relevanceScore,
      };
    });

    return personalized.sort((a, b) => b.personalRelevanceScore - a.personalRelevanceScore);
  }

  public static async personalizeRecommendations(
    workspaceId: string,
    userId: string | undefined,
    recs: IRecommendation[]
  ): Promise<(IRecommendation & { personalRelevanceScore: number })[]> {
    const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);

    const personalized = recs.map((rec) => {
      const domainName = (rec.sourceDomain || (rec as any).category || '').toLowerCase();
      const affinity = context.domainAffinities.find((a: any) => a.domain.toLowerCase() === domainName)?.score || 0;

      const priorityBoost = (rec.priorityLevel || 3) * 0.1;
      const relevanceScore = rec.importance * (1.0 + affinity * 0.3) + priorityBoost;

      return {
        ...rec,
        personalRelevanceScore: relevanceScore,
      };
    });

    return personalized.sort((a, b) => b.personalRelevanceScore - a.personalRelevanceScore);
  }
}
