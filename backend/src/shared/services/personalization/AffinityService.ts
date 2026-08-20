import { BehaviorSignalModel } from '../../../modules/personalization/models/BehaviorSignal';
import { PersonalizationProfileModel } from '../../../modules/personalization/models/PersonalizationProfile';
import { BehaviorSignalProcessor } from './BehaviorSignalProcessor';

export class AffinityService {
  // Threshold to map unbounded scores into bounded 0.0 - 1.0 range
  private static readonly MAX_SCORE_THRESHOLD = 50.0;

  /**
   * Recalculates all domain affinities for a user based on decayed signal weights across activities.
   * Personalization remains user-global (keyed by userId), while workspace-specific contexts
   * are passed during recommendation resolution.
   */
  public async recalculateAffinities(workspaceId?: string, userId?: string): Promise<void> {
    const signalQuery = userId ? { userId } : (workspaceId ? { workspaceId } : {});
    const profileQuery = userId ? { userId } : { workspaceId: workspaceId || 'default' };

    // Bounded to last 90 days of signals
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const signals = await BehaviorSignalModel.find({
      ...signalQuery,
      timestamp: { $gte: ninetyDaysAgo }
    }).sort({ timestamp: -1 }).limit(500).lean();

    const now = new Date();
    const rawDomainScores: Record<string, number> = {};

    // 2. Aggregate decayed weights
    for (const signal of signals) {
      if (!(signal as any).entityType) continue;

      const domain = (signal as any).entityType.toLowerCase();
      const decayedWeight = BehaviorSignalProcessor.calculateDecayedWeight(signal as any, now);

      rawDomainScores[domain] = (rawDomainScores[domain] || 0) + decayedWeight;
    }

    // 3. Normalize into 0.0 - 1.0 range (bounded non-negative)
    const domainAffinities = Object.entries(rawDomainScores).map(([domain, score]) => {
      const normalizedScore = Math.min(Math.max(score / AffinityService.MAX_SCORE_THRESHOLD, 0.0), 1.0);
      return {
        domain,
        score: normalizedScore,
        lastUpdated: now
      };
    });

    // 4. Upsert into Profile
    const profile = await PersonalizationProfileModel.findOne(profileQuery);
    if (profile) {
      (profile as any).domainAffinities = domainAffinities;
      await profile.save();
    } else {
      const insertPayload: any = {
        workspaceId: workspaceId || 'default',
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
