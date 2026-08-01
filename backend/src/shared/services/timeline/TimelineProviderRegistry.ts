import { ITimelineProvider, TimelineCategory } from '../../../interfaces/timeline/Timeline';

export class TimelineProviderRegistry {
  private static instance: TimelineProviderRegistry;
  private providers: Map<TimelineCategory, ITimelineProvider> = new Map();

  private constructor() {}

  public static getInstance(): TimelineProviderRegistry {
    if (!TimelineProviderRegistry.instance) {
      TimelineProviderRegistry.instance = new TimelineProviderRegistry();
    }
    return TimelineProviderRegistry.instance;
  }

  public register(provider: ITimelineProvider): void {
    this.providers.set(provider.domain, provider);
  }

  public getProviders(): ITimelineProvider[] {
    return Array.from(this.providers.values());
  }
}
