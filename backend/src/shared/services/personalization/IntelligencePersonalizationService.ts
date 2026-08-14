import { IInsight, IRecommendation } from '../../interfaces/intelligence';
import { PersonalizationPrivacyService } from './PersonalizationPrivacyService';

export class IntelligencePersonalizationService {
  
  public static async personalizeInsights(workspaceId: string, userId: string | undefined, insights: IInsight[]): Promise<(IInsight & { personalRelevanceScore: number })[]> {
    const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
    
    const personalized = insights.map(insight => {
      const affinity = context.domainAffinities.find((a: any) => a.domain === (insight as any).category.toLowerCase())?.score || 0;
      
      return {
        ...insight,
        personalRelevanceScore: insight.importance * (1.0 + (affinity * 0.2)) // Up to 20% relevance boost
      };
    });

    return personalized.sort((a, b) => b.personalRelevanceScore - a.personalRelevanceScore);
  }

  public static async personalizeRecommendations(workspaceId: string, userId: string | undefined, recs: IRecommendation[]): Promise<(IRecommendation & { personalRelevanceScore: number })[]> {
    const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
    
    const personalized = recs.map(rec => {
      const affinity = context.domainAffinities.find((a: any) => a.domain === (rec as any).category.toLowerCase())?.score || 0;
      
      return {
        ...rec,
        personalRelevanceScore: rec.importance * (1.0 + (affinity * 0.2))
      };
    });

    return personalized.sort((a, b) => b.personalRelevanceScore - a.personalRelevanceScore);
  }
}
