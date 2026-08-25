import { apiClient } from '../../../core/api/client';
import { GlobalSearchResponse } from '../types';

export const SearchEndpoints = {
  executeGlobalSearch: async (query: string, options?: any): Promise<GlobalSearchResponse> => {
    const params = new URLSearchParams({ q: query });
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());
    if (options?.favoritesOnly) params.append('favoritesOnly', 'true');
    if (options?.entityTypes) params.append('entityTypes', options.entityTypes.join(','));

    const response = await apiClient.get<any>(`/search?${params.toString()}`);
    const data = response.data?.data || response.data;
    if (data?.results && Array.isArray(data.results)) {
      return data;
    }
    if (Array.isArray(data)) {
      return { results: data };
    }
    return { results: [] };
  },
  
  getDiagnostics: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/search/diagnostics');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  }
};
