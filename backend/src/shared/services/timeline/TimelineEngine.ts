import { TimelineProviderRegistry } from './TimelineProviderRegistry';
import { TimelineCache } from './TimelineCache';
import { TimelineNormalizer } from './TimelineNormalizer';
import { TimelineContextBuilder } from './TimelineContextBuilder';
import { TimelineRankingService } from './TimelineRankingService';
import { TimelineGroupingService } from './TimelineGroupingService';
import { EventBus } from '../EventBus';

export class TimelineEngine {
  /**
   * Syncs latest events from all providers into the TimelineCache.
   * This is called on-demand to rebuild the user's timeline.
   */
  static async buildTimeline(userId: string): Promise<void> {
    const providers = TimelineProviderRegistry.getInstance().getProviders();
    let allEvents: any[] = [];
    
    // Concurrently fetch from all providers
    await Promise.all(providers.map(async (provider) => {
      try {
        const events = await provider.getTimelineEvents(userId);
        allEvents = [...allEvents, ...events];
      } catch (err) {
        console.error(`Provider ${provider.domain} failed:`, err);
      }
    }));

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
