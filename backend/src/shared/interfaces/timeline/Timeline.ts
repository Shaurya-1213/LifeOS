export enum TimelineEventType {
  Created = 'Created',
  Updated = 'Updated',
  Completed = 'Completed',
  Deleted = 'Deleted',
  Shared = 'Shared',
  StatusChanged = 'StatusChanged'
}

export enum TimelineCategory {
  Finance = 'Finance',
  Productivity = 'Productivity',
  Personal = 'Personal',
  Memories = 'Memories',
  Travel = 'Travel',
  Vehicle = 'Vehicle',
  Documents = 'Documents',
  Business = 'Business',
  Entertainment = 'Entertainment',
  Food = 'Food',
  Notifications = 'Notifications',
  Workflows = 'Workflows'
}

export enum TimelineImportance {
  Critical = 'Critical',
  High = 'High',
  Normal = 'Normal',
  Low = 'Low'
}

export enum TimelineVisibility {
  Private = 'Private',
  Shared = 'Shared',
  Public = 'Public'
}

export interface ITimelineProvider {
  domain: TimelineCategory;
  getTimelineEvents(userId: string, fromDate?: Date): Promise<ITimelineEventData[]>;
  health(): Promise<boolean>;
}

export interface ITimelineEventData {
  eventId: string; // Unique per domain event (e.g. "finance_trans_123_created")
  entityType: string;
  entityId: string;
  provider: TimelineCategory;
  eventType: TimelineEventType | string;
  occurredAt: Date;
  title: string;
  description?: string;
  importance: TimelineImportance;
  visibility: TimelineVisibility;
  metadata: any;
  preview?: any;
  navigation?: any;
}

// Future AI and Caching Interfaces
export interface TimelineSnapshot { }
export interface TimelineExpression { }
export interface TimelineCacheManager { }
export interface LifeStoryProvider { }
export interface ChapterBuilder { }
export interface ReflectionGenerator { }
export interface MemorySummarizer { }
export interface RelationshipTimelineBuilder { }

export interface TimelineFilter {
  people?: string[];
  places?: string[];
  projects?: string[];
  tags?: string[];
  moods?: string[];
  categories?: TimelineCategory[];
  favorites?: boolean;
  unread?: boolean;
  importance?: TimelineImportance[];
}
