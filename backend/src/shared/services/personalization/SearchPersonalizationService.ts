import { SearchResult } from '../../interfaces/Search';
import { PersonalizationPrivacyService } from './PersonalizationPrivacyService';

export class SearchPersonalizationService {
  // Maximum 10% personalization modifier per prompt
  private static readonly MAX_BOOST = 0.10;

  /**
   * Applies personalization modifier to search results.
   * Assumes normal search ranking has already been calculated.
   * NEVER overrides exact match (exact match should already have extremely high score).
   */
  public static async applyPersonalization(workspaceId: string, userId: string | undefined, results: SearchResult[]): Promise<SearchResult[]> {
    if (!results.length) return results;

    const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);

    for (const result of results) {
      if (!result.metadata || !result.metadata.entityType) continue;
      
      const domain = result.metadata.entityType.toLowerCase();
      
      // Find affinity for this domain
      const affinity = context.domainAffinities.find(a => a.domain === domain);
      
      if (affinity) {
        // Boost is proportional to affinity. E.g. 1.0 affinity = 10% boost.
        const boostMultiplier = 1.0 + (affinity.score * this.MAX_BOOST);
        result.score = result.score * boostMultiplier;
      }
    }

    // Re-sort after applying modifier
    return results.sort((a, b) => b.score - a.score);
  }
}
