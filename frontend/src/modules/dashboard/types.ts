// This file mirrors the backend types for frontend usage
export interface DashboardWidget {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  color?: string;
  category: string;
  priority: number;
  lastUpdated: string;
  supportsPin: boolean;
  supportsCollapse: boolean;
  data: any;
}

export interface DashboardResponse {
  summary: any;
  widgets: DashboardWidget[];
  timeline: any[];
  quickActions: any[];
  notifications: any[];
  metadata: any;
}
