import { PersonalizationProfileModel } from '../../../modules/personalization/models/PersonalizationProfile';
import { PersonalizationContext } from '../../interfaces/personalization/index';

/**
 * Acts as the centralized privacy boundary before personalization data is consumed by external engines (AI, Intelligence, etc.)
 */
export class PersonalizationPrivacyService {
  
  public static async getSanitizedContext(workspaceId: string, userId?: string): Promise<PersonalizationContext> {
    const query = userId ? { workspaceId, userId } : { workspaceId, userId: { $exists: false } };
    let profile: any = null;
    try {
      profile = await PersonalizationProfileModel.findOne(query).lean();
    } catch {
      profile = null;
    }

    if (!profile) {
      return {
        preferences: {},
        domainAffinities: [],
        dashboardPreferences: {},
        searchPreferences: {},
        notificationPreferences: {},
        intelligencePreferences: {},
        assistantPreferences: {}
      };
    }

    // Sanitize: Explicitly construct the context object, stripping any accidental sensitive mongo fields
    return {
      preferences: profile.preferences || {},
      domainAffinities: (profile.domainAffinities || []).map((da: any) => ({
        domain: da.domain,
        score: da.score,
        lastUpdated: da.lastUpdated
      })),
      dashboardPreferences: profile.dashboardPreferences || {},
      searchPreferences: profile.searchPreferences || {},
      notificationPreferences: profile.notificationPreferences || {},
      intelligencePreferences: profile.intelligencePreferences || {},
      assistantPreferences: profile.assistantPreferences || {}
    };
  }
}
