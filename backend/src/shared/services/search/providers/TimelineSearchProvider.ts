import { ISearchProvider, SearchResult } from '../../../interfaces/search/Search';
import { TimelineEventModel } from '../../../modules/timeline/models/TimelineEvent';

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

    return events.map(e => ({
      id: e.eventId,
      type: 'TimelineEvent',
      title: e.title,
      subtitle: e.description || e.provider,
      metadata: e.metadata
    }));
  }
}
