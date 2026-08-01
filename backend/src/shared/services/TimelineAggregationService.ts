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
    const eventPromises = this.providers.map(provider => provider.getEvents(userId, startDate, endDate));
    const eventsArrays = await Promise.all(eventPromises);
    
    // Flatten the arrays
    const allEvents = eventsArrays.flat();
    
    // Sort by date descending
    allEvents.sort((a, b) => b.date.getTime() - a.date.getTime());
    
    return allEvents;
  }
}
