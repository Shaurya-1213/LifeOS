import { ITimelineEventData } from '../../../interfaces/timeline/Timeline';

export class TimelineNormalizer {
  static normalize(events: ITimelineEventData[]): ITimelineEventData[] {
    // Ensure data structures are consistent across providers.
    // e.g. enforcing ISO date strings, default metadata objects
    return events.map(e => ({
      ...e,
      metadata: e.metadata || {},
      schemaVersion: '1.0'
    }));
  }
}
