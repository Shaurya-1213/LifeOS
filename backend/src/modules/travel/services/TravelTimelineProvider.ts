import { ITimelineProvider, ITimelineEventData, TimelineCategory, TimelineEventType, TimelineImportance, TimelineVisibility } from '../../../shared/interfaces/timeline/Timeline';

export class TravelTimelineProvider implements ITimelineProvider {
  domain = TimelineCategory.Travel;

  async getTimelineEvents(userId: string, fromDate?: Date): Promise<ITimelineEventData[]> {
    return [
      {
        eventId: 'travel_trip_111',
        entityType: 'Trip',
        entityId: 'trip_111',
        provider: this.domain,
        eventType: TimelineEventType.Completed,
        occurredAt: new Date(Date.now() - 86400000), // Yesterday
        title: 'Trip to Japan Completed',
        importance: TimelineImportance.High,
        visibility: TimelineVisibility.Shared,
        metadata: { destination: 'Tokyo', durationDays: 14 }
      }
    ];
  }

  async health(): Promise<boolean> { return true; }
}
