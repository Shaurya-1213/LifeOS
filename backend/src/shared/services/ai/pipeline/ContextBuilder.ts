import { ContextProviderRegistry } from '../registries/ContextProviderRegistry';
import { AIContext } from '../../../interfaces/ai/AI';
import { PromisePool } from '../../../utils/PromisePool';

export class ContextBuilder {
  static async build(userId: string, intentDomains: string[]): Promise<AIContext> {
    const registry = ContextProviderRegistry.getInstance();
    const providers = registry.getAllProviders();
    
    // Stub implementation: concurrently gather context
    const contextMap: any = {};
    const results = await PromisePool.mapSettled(
      providers,
      async (provider) => {
        return {
          name: provider.name,
          data: await provider.getContext(userId)
        };
      },
      { concurrency: 5 }
    );

    for (const result of results) {
      if (result.status === 'fulfilled') {
        contextMap[result.value.name] = result.value.data;
      }
    }

    return {
      conversation: contextMap['Conversation'] || {},
      graph: contextMap['Graph'] || {},
      dashboard: contextMap['Dashboard'] || {},
      timeline: contextMap['Timeline'] || {},
      notifications: contextMap['Notifications'] || {},
      search: contextMap['Search'] || {},
      explicitEntities: contextMap['ExplicitEntities'] || {}
    };
  }
}
