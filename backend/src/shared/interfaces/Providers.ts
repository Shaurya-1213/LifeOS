export interface SearchResult {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  score: number;
  data?: any;
}

export interface ISearchProvider {
  search(query: string, options?: any): Promise<SearchResult[]>;
  suggest(query: string): Promise<string[]>;
  index(entityId: string, data: any): Promise<void>;
  recent(userId: string): Promise<SearchResult[]>;
  reindex(): Promise<void>;
  getEntity(entityId: string): Promise<any>;
  supports(entityType: string): boolean;
  
  // Diagnostics
  health(): Promise<boolean>;
  entityCount(): Promise<number>;
  lastIndexed(): Promise<Date>;
  indexVersion?: string;
}

export interface ITimelineEvent {
  id: string;
  type: string;
  title: string;
  date: Date;
  imageUrl?: string;
  meta?: any;
}

export interface ITimelineProvider {
  getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]>;
}
