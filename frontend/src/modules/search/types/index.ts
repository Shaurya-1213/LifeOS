export interface EntityMetadata {
  entityType: string;
  entityName: string;
  displayTitle: string;
  displaySubtitle?: string;
  icon?: string;
  color?: string;
  navigationRoute: { screen: string; params?: any };
  searchText: string;
  keywords: string[];
  favorite: boolean;
  previewImage?: string;
  lastUpdated: string;
}

export interface SearchResult {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  score: number;
  highlights?: any[];
  previewSegment?: any;
  data?: any;
  metadata: EntityMetadata;
}

export interface SearchSuggestion {
  text: string;
  type: string;
}

export interface RecentSearch {
  query: string;
  timestamp: string;
}

export interface SearchFilter {
  field: string;
  operator: 'eq' | 'contains' | 'gt' | 'lt';
  value: any;
}

export interface SearchGroup {
  name: string;
  results: SearchResult[];
}

export interface NavigationMetadata {
  screen?: string;
  params?: any;
  stack?: string;
  deepLink?: string;
  entityType?: string;
  entityId?: string;
}

export interface GlobalSearchResponse { results: any[]; }

export interface SearchOptions {
  filters?: SearchFilter[];
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
  groupBy?: string;
}
