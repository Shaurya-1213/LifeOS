import { TimelineEventModel, ITimelineEvent } from '../../../modules/timeline/models/TimelineEvent';
import { ITimelineEventData } from '../../../interfaces/timeline/Timeline';

export class TimelineCache {
  /**
   * Persists normalized events from providers into MongoDB for fast, paginated querying.
   * Upserts on eventId to prevent duplication.
   */
  static async syncEvents(userId: string, events: ITimelineEventData[]): Promise<void> {
    const ops = events.map(event => ({
      updateOne: {
        filter: { eventId: event.eventId, userId },
        update: { $set: { ...event, userId } },
        upsert: true
      }
    }));
    
    if (ops.length > 0) {
      await TimelineEventModel.bulkWrite(ops);
    }
  }

  static async getEvents(userId: string, filter: any, limit = 50, skip = 0): Promise<ITimelineEvent[]> {
    return await TimelineEventModel.find({ userId, ...filter })
      .sort({ occurredAt: -1 })
      .skip(skip)
      .limit(limit);
  }
}
