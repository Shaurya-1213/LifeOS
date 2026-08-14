export interface NavigationMetadata {
  deepLink?: string;
  screen: string;
  params?: any;
  stack?: string;
  tab?: string;
  webRoute?: string;
  mobileRoute?: string;
}

export interface PreviewCard {
  title: string;
  subtitle?: string;
  thumbnail?: string;
  tags?: string[];
  primaryAction?: string;
  secondaryAction?: string;
}

export interface EntityMetadata {
  entityType: string;
  entityName: string;
  displayTitle: string;
  displaySubtitle?: string;
  icon?: string;
  color?: string;
  navigation: NavigationMetadata;
  preview?: PreviewCard;
  searchText: string;
  keywords: string[];
  favorite: boolean;
  previewImage?: string;
  lastUpdated: Date;
}

export interface SearchResult {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  score: number;
  data?: any;
  metadata: EntityMetadata;
  highlights?: HighlightRange[];
  previewSegment?: PreviewSegment;
}

export interface HighlightRange {
  start: number;
  end: number;
  field: string;
  matchedText: string;
}

export interface PreviewSegment {
  before: string;
  match: string;
  after: string;
}

export interface SearchSuggestion {
  text: string;
  type: 'recent' | 'favorites' | 'related' | 'pinned' | 'history' | 'entity';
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

export interface SearchOptions {
  filters?: SearchFilter[];
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
  groupBy?: string;
  tags?: string[];
  place?: string;
  person?: string;
  owner?: string;
  category?: string;
  status?: string;
  favoritesOnly?: boolean;
  dateRange?: { start: Date; end: Date };
  includeArchived?: boolean;
  entityTypes?: string[];
}

export interface GlobalSearchResponse {
  query: string;
  normalizedQuery: string;
  executionTime: number;
  totalResults: number;
  topResults: SearchResult[];
  groups: SearchGroup[];
  suggestions: SearchSuggestion[];
  filters: any;
  metadata: any;
}

export interface SearchAnalytics {
  query: string;
  normalizedQuery: string;
  executionTime: number;
  resultsCount: number;
  providerMetrics: any;
  timestamp: Date;
  providerCount: number;
  clickedResult?: string;
  clickPosition?: number;
  strategy: string;
  cacheHit: boolean;
}

// Strategies
export interface IExactSearch { executeExact(query: string): Promise<SearchResult[]>; }
export interface IPartialSearch { executePartial(query: string): Promise<SearchResult[]>; }
export interface IFuzzySearch { executeFuzzy(query: string): Promise<SearchResult[]>; }
export interface IAISearch { executeAI(query: string): Promise<SearchResult[]>; }

// Cache
export interface ISearchCache {
  get(key: string): Promise<any>;
  set(key: string, value: any, ttl?: number): Promise<void>;
  invalidate(key: string): Promise<void>;
}
export interface IMemoryCache extends ISearchCache {}
export interface IMMKVCache extends ISearchCache {}
export interface IRedisCache extends ISearchCache {}
export interface ICloudCache extends ISearchCache {}

// Permissions
export interface SearchPermissionStrategy {
  canSearch(userId: string, entityType: string): boolean;
}

export interface SearchReindexJob {
  jobId: string;
  provider: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  startedAt: Date;
  completedAt?: Date;
  documentsIndexed: number;
  errors: string[];
}

export interface AIContext {
  intent: string;
  entities: any[];
  confidence: number;
  suggestedFollowUps: string[];
}
