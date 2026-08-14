import { TimelineProviderRegistry } from './TimelineProviderRegistry';
import { TimelineCache } from './TimelineCache';
import { TimelineNormalizer } from './TimelineNormalizer';
import { TimelineContextBuilder } from './TimelineContextBuilder';
import { TimelineRankingService } from './TimelineRankingService';
import { TimelineGroupingService } from './TimelineGroupingService';
import { EventBus } from '../EventBus';
import { PromisePool } from '../../utils/PromisePool';

export class TimelineEngine {
  /**
   * Syncs latest events from all providers into the TimelineCache.
   * This is called on-demand to rebuild the user's timeline.
   */
  static async buildTimeline(userId: string): Promise<void> {
    const providers = TimelineProviderRegistry.getInstance().getProviders();
    let allEvents: any[] = [];
    
    // Concurrently fetch from all providers
    const results = await PromisePool.mapSettled(providers, async (provider) => {
      const events = await provider.getTimelineEvents(userId);
      return events;
    }, { concurrency: 3 });

    for (const result of results) {
      if (result.status === 'fulfilled') {
        allEvents = [...allEvents, ...result.value];
      } else {
        console.error(`Provider execution failed:`, result.reason);
      }
    }

    // Normalize
    const normalized = TimelineNormalizer.normalize(allEvents);

    // Enrich with Context (restricted depth)
    const enriched = await Promise.all(normalized.map(e => TimelineContextBuilder.enrich(userId, e)));

    // Store in normalized cache
    await TimelineCache.syncEvents(userId, enriched);

    EventBus.getInstance().publish('Timeline:TimelineCacheUpdated', { userId, count: enriched.length });
  }

  /**
   * Retrieves the unified activity feed. Grouping is computed dynamically here.
   */
  static async queryTimeline(userId: string, filter: any = {}) {
    const events = await TimelineCache.getEvents(userId, filter);
    const ranked = TimelineRankingService.rank(events as any);
    const grouped = TimelineGroupingService.groupByDay(ranked);

    return { events: ranked, grouped };
  }
}
