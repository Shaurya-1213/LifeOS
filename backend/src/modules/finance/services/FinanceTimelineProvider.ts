import { ITimelineProvider, ITimelineEventData, TimelineCategory, TimelineEventType, TimelineImportance, TimelineVisibility } from '../../../shared/interfaces/timeline/Timeline';

export class FinanceTimelineProvider implements ITimelineProvider {
  domain = TimelineCategory.Finance;

  async getTimelineEvents(userId: string, fromDate?: Date): Promise<ITimelineEventData[]> {
    // Stub: Usually queries the internal Finance MongoDB collections to map transactions into timeline events
    return [
      {
        eventId: 'fin_trans_999',
        entityType: 'Transaction',
        entityId: 'trans_999',
        provider: this.domain,
        eventType: TimelineEventType.Created,
        occurredAt: new Date(),
        title: 'Bought Groceries',
        description: 'Spent $120.50 at Whole Foods',
        importance: TimelineImportance.Normal,
        visibility: TimelineVisibility.Private,
        metadata: { amount: 120.50, currency: 'USD' }
      }
    ];
  }

  async health(): Promise<boolean> { return true; }
}
