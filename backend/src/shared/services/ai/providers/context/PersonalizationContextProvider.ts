import { IContextProvider } from '../../../../interfaces/ai/AI';
import { PersonalizationPrivacyService } from '../../../personalization/PersonalizationPrivacyService';

export class PersonalizationContextProvider implements IContextProvider {
  name = 'Personalization';
  priority = 80;

  async getContext(userId: string, workspaceId?: string): Promise<any> {
    try {
      const sanitized = await PersonalizationPrivacyService.getSanitizedContext(workspaceId || 'default', userId);
      // Return top user domain affinities without internal formulas or weights
      const sortedAffinities = (sanitized.domainAffinities || [])
        .filter((a: any) => a.score > 0.1)
        .sort((a: any, b: any) => b.score - a.score)
        .slice(0, 5)
        .map((a: any) => a.domain);

      return {
        topInterests: sortedAffinities
      };
    } catch {
      return { topInterests: [] };
    }
  }

  async health(): Promise<boolean> {
    return true;
  }
}
