import { ContextProviderRegistry } from '../registries/ContextProviderRegistry';
import { AIContext } from '../../../interfaces/ai/AI';
import { PromisePool } from '../../../utils/PromisePool';

export class ContextBuilder {
  static async build(userId: string, intentDomains: string[], workspaceId?: string): Promise<AIContext> {
    const registry = ContextProviderRegistry.getInstance();
    const providers = registry.getAllProviders();
    
    // Concurrently gather context with workspace boundary
    const contextMap: any = {};
    const results = await PromisePool.mapSettled(
      providers,
      async (provider) => {
        return {
          name: provider.name,
          data: await provider.getContext(userId, workspaceId)
        };
      },
      { concurrency: 5 }
    );

    for (const result of results) {
      if (result.status === 'fulfilled') {
        contextMap[result.value.name] = result.value.data;
      }
    }

    let personalState: any = null;
    let dailyPlan: any = null;
    try {
      const { PersonalStateService } = require('../../intelligence/PersonalStateService');
      const { DailyPlanService } = require('../../intelligence/DailyPlanService');
      personalState = await PersonalStateService.getPersonalState(userId, workspaceId || 'default');
      dailyPlan = await DailyPlanService.generateDailyPlan(userId, workspaceId || 'default');
    } catch {
      // Non-blocking fallback
    }

    return {
      conversation: contextMap['Conversation'] || {},
      graph: contextMap['Graph'] || {},
      dashboard: contextMap['Dashboard'] || {},
      timeline: contextMap['Timeline'] || {},
      notifications: contextMap['Notifications'] || {},
      search: contextMap['Search'] || {},
      explicitEntities: contextMap['ExplicitEntities'] || {},
      activity: contextMap['Activity'] || [],
      favorites: contextMap['Favorites'] || [],
      intelligence: contextMap['Intelligence'] || { insights: [], recommendations: [] },
      personalization: contextMap['Personalization'] || { topInterests: [] },
      personalState,
      dailyPlan
    } as any;
  }
}
