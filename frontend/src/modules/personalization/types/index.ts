export enum PreferenceType {
  DASHBOARD = 'DASHBOARD',
  SEARCH = 'SEARCH',
  NOTIFICATION = 'NOTIFICATION',
  INTELLIGENCE = 'INTELLIGENCE',
  ASSISTANT = 'ASSISTANT',
  SYSTEM = 'SYSTEM'
}

export enum SignalType {
  SearchPerformed = 'SearchPerformed',
  SearchResultOpened = 'SearchResultOpened',
  WidgetOpened = 'WidgetOpened',
  WidgetPinned = 'WidgetPinned',
  WidgetUnpinned = 'WidgetUnpinned',
  WidgetCollapsed = 'WidgetCollapsed',
  NotificationOpened = 'NotificationOpened',
  NotificationDismissed = 'NotificationDismissed',
  InsightOpened = 'InsightOpened',
  InsightDismissed = 'InsightDismissed',
  RecommendationOpened = 'RecommendationOpened',
  RecommendationDismissed = 'RecommendationDismissed',
  RecommendationAccepted = 'RecommendationAccepted',
  ScreenVisited = 'ScreenVisited',
  QuickActionUsed = 'QuickActionUsed',
  AssistantToolUsed = 'AssistantToolUsed',
  PreferenceChanged = 'PreferenceChanged'
}

export interface DomainAffinity {
  domain: string;
  score: number;
  lastUpdated: string;
}

export interface PersonalizationPreferences {
  [key: string]: any;
}

export interface PersonalizationProfile {
  id: string;
  userId?: string;
  workspaceId: string;
  preferences: PersonalizationPreferences;
  domainAffinities: DomainAffinity[];
  dashboardPreferences: Record<string, any>;
  searchPreferences: Record<string, any>;
  notificationPreferences: Record<string, any>;
  intelligencePreferences: Record<string, any>;
  assistantPreferences: Record<string, any>;
  updatedAt: string;
}

export interface BehaviorSignal {
  id: string;
  userId?: string;
  workspaceId: string;
  signalType: SignalType;
  source: string;
  entityType?: string;
  entityId?: string;
  metadata?: Record<string, any>;
  timestamp: string;
  weight: number;
}
