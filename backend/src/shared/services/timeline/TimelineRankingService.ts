import { ITimelineEventData } from '../../../interfaces/timeline/Timeline';

export class TimelineRankingService {
  static rank(events: ITimelineEventData[]): ITimelineEventData[] {
    // Placeholder for future AI/Importance ranking
    // Currently just sorts strictly by chronology
    return events.sort((a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime());
  }
}
