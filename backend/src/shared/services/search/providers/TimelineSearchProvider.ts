import { ISearchProvider } from '../../../interfaces/Providers';
import { SearchResult, SearchOptions } from '../../../interfaces/Search';
import { TimelineEventModel } from '../../../../modules/timeline/models/TimelineEvent';

export class TimelineSearchProvider implements ISearchProvider {
  name = 'Timeline';

  async search(query: string, userId: string): Promise<SearchResult[]> {
    // Allows the Timeline to surface in Global Search Engine queries
    const events = await TimelineEventModel.find({
      userId,
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ]
    }).limit(10);

    return events.map((e: any) => ({
      id: e.eventId,
      type: 'TimelineEvent',
      title: e.title,
      subtitle: e.description || e.provider,
      score: 1.0,
      metadata: e.metadata
    }));
  }
  async suggest(query: string): Promise<string[]> { return []; }
  async index(entityId: string, data: any): Promise<void> {}
  async recent(userId: string): Promise<SearchResult[]> { return []; }
  async reindex(): Promise<void> {}
  async getEntity(entityId: string): Promise<any> { return null; }
  supports(entityType: string): boolean { return entityType === 'TimelineEvent'; }
  async health(): Promise<boolean> { return true; }
  async entityCount(): Promise<number> { return await TimelineEventModel.countDocuments(); }
  async lastIndexed(): Promise<Date> { return new Date(); }
}
