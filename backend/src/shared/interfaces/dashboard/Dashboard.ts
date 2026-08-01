export enum WidgetCategory {
  FINANCE = 'Finance',
  PRODUCTIVITY = 'Productivity',
  PERSONAL = 'Personal',
  MEMORY = 'Memory',
  TRAVEL = 'Travel',
  VEHICLE = 'Vehicle',
  DOCUMENTS = 'Documents',
  BUSINESS = 'Business',
  ENTERTAINMENT = 'Entertainment',
  FOOD = 'Food',
  SYSTEM = 'System'
}

export enum WidgetPriority {
  LOW = 10,
  MEDIUM = 50,
  HIGH = 80,
  CRITICAL = 100
}

export interface DashboardAction {
  label: string;
  icon?: string;
  actionType: 'navigate' | 'modal' | 'api';
  payload: any;
}

export interface DashboardWidget {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  color?: string;
  category: WidgetCategory;
  priority: WidgetPriority | number;
  refreshInterval?: number; // ms
  lastUpdated: Date;
  actions?: DashboardAction[];
  supportsPin: boolean;
  supportsCollapse: boolean;
  data: any; // Flexible payload depending on widget type
}

export interface IDashboardWidgetProvider {
  getWidget(): Promise<DashboardWidget | null>;
  refresh(): Promise<DashboardWidget | null>;
  priority(): number;
  health(): Promise<boolean>;
  visibility(userId: string): Promise<boolean>;
  supportsPin(): boolean;
  supportsCollapse(): boolean;
}

export interface DashboardSummary {
  activeWidgets: number;
  criticalAlerts: number;
  lastSync: Date;
}

export interface DashboardLayout {
  pinned: string[]; // Widget IDs
  hidden: string[];
  order: string[];
  collapsed: string[];
}

export interface DashboardResponse {
  summary: DashboardSummary;
  widgets: DashboardWidget[];
  timeline: any[]; // Merged from TimelineAggregationService
  quickActions: DashboardAction[];
  notifications: any[];
  recentSearches: any[];
  suggestions: any[];
  metadata: any;
  performance: {
    executionTime: number;
    providerCount: number;
    failedProviders: string[];
  };
}
