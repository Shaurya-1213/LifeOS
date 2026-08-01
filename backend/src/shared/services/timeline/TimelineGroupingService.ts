import { ITimelineEventData } from '../../../interfaces/timeline/Timeline';

export class TimelineGroupingService {
  static groupByDay(events: ITimelineEventData[]): Record<string, ITimelineEventData[]> {
    const groups: Record<string, ITimelineEventData[]> = {};
    for (const event of events) {
      const dateKey = new Date(event.occurredAt).toISOString().split('T')[0];
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(event);
    }
    return groups;
  }
}
