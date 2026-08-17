import { apiClient } from '../../../core/api/client';

export const IntelligenceEndpoints = {
  getDashboard: async (): Promise<any> => {
    const res = await apiClient.get<any>('/intelligence/dashboard');
    return res.data?.data || res.data;
  },
  refresh: async (): Promise<any> => {
    const res = await apiClient.post<any>('/intelligence/refresh');
    return res.data?.data || res.data;
  },
  getInsights: async (): Promise<any> => {
    const res = await apiClient.get<any>('/intelligence/insights');
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  getRecommendations: async (): Promise<any> => {
    const res = await apiClient.get<any>('/intelligence/recommendations');
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  getTrends: async (): Promise<any> => {
    const res = await apiClient.get<any>('/intelligence/trends');
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  getPatterns: async (): Promise<any> => {
    const res = await apiClient.get<any>('/intelligence/patterns');
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  getAnomalies: async (): Promise<any> => {
    const res = await apiClient.get<any>('/intelligence/anomalies');
    return Array.isArray(res.data?.data) ? res.data.data : (Array.isArray(res.data) ? res.data : []);
  },
  dismiss: async (id: string): Promise<any> => {
    const res = await apiClient.patch<any>(`/intelligence/${id}/dismiss`);
    return res.data?.data || res.data;
  }
};
