import { BehaviorSignalModel } from '../../../modules/personalization/models/BehaviorSignal';
import { PersonalizationProfileModel } from '../../../modules/personalization/models/PersonalizationProfile';
import { BehaviorSignalProcessor } from './BehaviorSignalProcessor';

export class AffinityService {
  // Thresholds to map unbounded scores into a bounded 0.0 - 1.0 range
  // Let's assume a score of ~50 over 30 days is "extremely strong affinity" (1.0).
  private static readonly MAX_SCORE_THRESHOLD = 50.0;

  /**
   * Recalculates all domain affinities for a user/workspace based on decayed signal weights.
   */
  public async recalculateAffinities(workspaceId: string, userId?: string): Promise<void> {
    const query = userId ? { workspaceId, userId } : { workspaceId, userId: { $exists: false } };
    
    // 1. Get all behavior signals for this user (we could bound this to last 90 days to save compute, 
    // since older signals decay to ~0 anyway)
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
    
    const signals = await BehaviorSignalModel.find({
      ...query,
      timestamp: { $gte: ninetyDaysAgo }
    }).lean();

    const now = new Date();
    const rawDomainScores: Record<string, number> = {};

    // 2. Aggregate decayed weights
    for (const signal of signals) {
      if (!(signal as any).entityType) continue; // For domain affinity, entityType usually stores the domain
      
      const domain = (signal as any).entityType.toLowerCase();
      const decayedWeight = BehaviorSignalProcessor.calculateDecayedWeight(signal as any, now);
      
      rawDomainScores[domain] = (rawDomainScores[domain] || 0) + decayedWeight;
    }

    // 3. Normalize into 0.0 - 1.0 range
    const domainAffinities = Object.entries(rawDomainScores).map(([domain, score]) => {
      // Bounded normalization
      const normalizedScore = Math.min(Math.max(score / AffinityService.MAX_SCORE_THRESHOLD, 0.0), 1.0);
      return {
        domain,
        score: normalizedScore,
        lastUpdated: now
      };
    });

    // 4. Upsert into Profile
    const profile = await PersonalizationProfileModel.findOne(query);
    if (profile) {
      // Merge new affinities, preserving old ones that might not have recent signals but keeping them at 0 if they do exist
      // Since we aggregated all signals in last 90 days, if it's missing, it's basically 0.
      (profile as any).domainAffinities = domainAffinities;
      await profile.save();
    } else {
      
      const insertPayload: any = {
        workspaceId,
        domainAffinities,
        preferences: {},
        dashboardPreferences: {},
        searchPreferences: {},
        notificationPreferences: {},
        intelligencePreferences: {},
        assistantPreferences: {}
      };
      if (userId) insertPayload.userId = userId;
      await PersonalizationProfileModel.create(insertPayload);

    }
  }
}
