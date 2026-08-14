import { PromisePool } from '../utils/PromisePool';

export interface ITimelineEvent {
  id: string;
  type: string; // e.g., 'Memory', 'Achievement', 'Journal', 'Birthday'
  title: string;
  date: Date;
  description?: string;
  imageUrl?: string;
  meta?: any;
}

export interface ITimelineProvider {
  getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]>;
}

export class TimelineAggregationService {
  private providers: ITimelineProvider[] = [];

  registerProvider(provider: ITimelineProvider) {
    this.providers.push(provider);
  }

  async getTimeline(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const results = await PromisePool.mapSettled(
      this.providers,
      async (provider) => await provider.getEvents(userId, startDate, endDate),
      { concurrency: 5 }
    );
    
    // Flatten the arrays
    const allEvents: ITimelineEvent[] = [];
    for (const result of results) {
      if (result.status === 'fulfilled') {
        allEvents.push(...result.value);
      } else {
        console.error(`[TimelineAggregationService] Provider failed`, result.reason);
      }
    }
    
    // Sort by date descending
    allEvents.sort((a, b) => b.date.getTime() - a.date.getTime());
    
    return allEvents;
  }
}
