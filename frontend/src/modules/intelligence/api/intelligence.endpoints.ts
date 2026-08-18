import { apiClient } from '../../../core/api/client';

export interface IDailyBriefData {
  date: string;
  greeting: string;
  timelineCount: number;
  timelineHighlights: string[];
  unreadNotificationCount: number;
  urgentNotifications: any[];
  topRecommendation?: {
    id: string;
    title: string;
    description: string;
    explanation: string;
    action: string;
    domain: string;
    navigationMetadata?: any;
  };
  unfinishedPrioritiesCount: number;
  unfinishedTasks: string[];
}

export const IntelligenceEndpoints = {
  getDailyBrief: async (): Promise<IDailyBriefData> => {
    const res = await apiClient.get<any>('/intelligence/daily-brief');
    return res.data?.data || res.data;
  },
  getDashboard: async (): Promise<any> => {
    const res = await apiClient.get<any>('/intelligence/dashboard');
    return res.data?.data || res.data;
  },
  refresh: async (): Promise<any> => {
    const res = await apiClient.post<any>('/intelligence/refresh');
    return res.data?.data || res.data;
  },
  getInsights: async (params?: { status?: string; domain?: string }): Promise<any[]> => {
    const res = await apiClient.get<any>('/intelligence/insights', { params });
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  getRecommendations: async (params?: { status?: string; domain?: string }): Promise<any[]> => {
    const res = await apiClient.get<any>('/intelligence/recommendations', { params });
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  getTrends: async (): Promise<any[]> => {
    const res = await apiClient.get<any>('/intelligence/trends');
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  getPatterns: async (params?: { domain?: string }): Promise<any[]> => {
    const res = await apiClient.get<any>('/intelligence/patterns', { params });
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  getAnomalies: async (): Promise<any[]> => {
    const res = await apiClient.get<any>('/intelligence/anomalies');
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  dismiss: async (id: string): Promise<any> => {
    const res = await apiClient.patch<any>(`/intelligence/${id}/dismiss`);
    return res.data?.data || res.data;
  },
  snooze: async (id: string, days: number = 3): Promise<any> => {
    const res = await apiClient.patch<any>(`/intelligence/${id}/snooze`, { days });
    return res.data?.data || res.data;
  }
};
