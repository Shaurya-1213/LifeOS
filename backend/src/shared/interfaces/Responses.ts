export interface Widget {
  id: string;
  type: string;
  title: string;
  data: any;
  config?: any;
}

export interface DashboardResponse {
  summary: any;
  widgets: Widget[];
  recent: any[];
  favorites: any[];
  alerts: any[];
  timeline: any[];
  analytics: any;
  actions: any[];
  meta: any;
}

export interface AnalyticsResponse {
  overview: any;
  charts: any[];
  distribution: any;
  trends: any[];
  insights: string[];
  comparisons: any;
  recommendations: string[];
  meta: any;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: ApiError;
  meta?: any;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

export interface LogEvent {
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  context?: string;
  timestamp: Date;
  metadata?: any;
}
