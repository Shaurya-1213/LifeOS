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
  PreferenceChanged = 'PreferenceChanged',
  ActivityCreated = 'ActivityCreated',
  ActivityViewed = 'ActivityViewed',
  FavoriteAdded = 'FavoriteAdded',
  FavoriteRemoved = 'FavoriteRemoved',
  TimelineInteracted = 'TimelineInteracted'
}

export enum AffinityType {
  DOMAIN = 'DOMAIN',
  ENTITY = 'ENTITY',
  ACTION = 'ACTION'
}

export enum PersonalizationScope {
  USER = 'USER',
  WORKSPACE = 'WORKSPACE',
  GLOBAL = 'GLOBAL'
}
