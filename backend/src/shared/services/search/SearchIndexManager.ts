import { EntityRegistry } from '../EntityRegistry';
import { EventBus } from '../EventBus';
import { PromisePool } from '../../utils/PromisePool';

export class SearchIndexManager {
  static async validate(): Promise<boolean> {
    const providers = EntityRegistry.getInstance().getSearchProviders();
    for (const provider of providers) {
      const isHealthy = await provider.health();
      if (!isHealthy) return false;
    }
    return true;
  }

  static async statistics(): Promise<any> {
    const providers = EntityRegistry.getInstance().getSearchProviders();
    const stats: any = {};
    for (const provider of providers) {
      // Use constructor name or a specific ID if available. Simplification for demo.
      const name = provider.constructor.name;
      stats[name] = {
        count: await provider.entityCount(),
        lastIndexed: await provider.lastIndexed(),
      };
    }
    return stats;
  }

  static async reindexDocument(entityType: string, entityId: string, data: any): Promise<void> {
    const providers = EntityRegistry.getInstance().getSearchProviders();
    const targetProvider = providers.find(p => p.supports(entityType));
    
    if (targetProvider) {
      await targetProvider.index(entityId, data);
    }
  }

  static async reindexAll(): Promise<void> {
    EventBus.getInstance().publish('Search:ReindexStarted', { timestamp: new Date() });
    
    const providers = EntityRegistry.getInstance().getSearchProviders();
    await PromisePool.mapSettled(providers, p => p.reindex(), { concurrency: 2 });
    
    EventBus.getInstance().publish('Search:ReindexCompleted', { timestamp: new Date() });
  }
}
