import { apiClient } from '../../../core/api/client';

export const GraphEndpoints = {
  getEntity: async (id: string): Promise<any> => {
    const response = await apiClient.get<any>(`/graph/entity/${id}`);
    return response.data?.data || response.data;
  },
  getContext: async (id: string, hydrate: boolean = false): Promise<any> => {
    const response = await apiClient.get<any>(`/graph/context/${id}?hydrate=${hydrate}`);
    return response.data?.data || response.data;
  },
  getRelationships: async (id: string): Promise<any[]> => {
    const response = await apiClient.get<any>(`/graph/relationships/${id}`);
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  getStatistics: async (): Promise<any> => {
    const response = await apiClient.get<any>('/graph/statistics');
    return response.data?.data || response.data;
  }
};
