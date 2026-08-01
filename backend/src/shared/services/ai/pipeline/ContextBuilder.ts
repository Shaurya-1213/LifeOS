import { ContextProviderRegistry } from '../registries/ContextProviderRegistry';
import { AIContext } from '../../../interfaces/ai/AI';

export class ContextBuilder {
  static async build(userId: string, intentDomains: string[]): Promise<AIContext> {
    const registry = ContextProviderRegistry.getInstance();
    const providers = registry.getAllProviders();
    
    // Stub implementation: concurrently gather context
    const contextMap: any = {};
    await Promise.all(providers.map(async (provider) => {
      try {
        contextMap[provider.name] = await provider.getContext(userId);
      } catch (error) {
        console.error(`Context provider ${provider.name} failed`, error);
      }
    }));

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
