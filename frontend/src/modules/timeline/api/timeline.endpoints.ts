import { apiClient } from '../../../core/api/client';

export const TimelineEndpoints = {
  getTimeline: async (filter?: any): Promise<any> => {
    const query = filter ? new URLSearchParams(filter).toString() : '';
    const url = query ? `/timeline?${query}` : '/timeline';
    const response = await apiClient.get<any>(url);
    return response.data?.data || response.data;
  },
  getCollections: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/timeline/collections');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  }
};
