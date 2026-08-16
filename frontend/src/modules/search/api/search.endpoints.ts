import { GlobalSearchResponse } from '../types';
// In a real app this would be imported from a configured axios instance
// import api from '@/shared/api';

const api = {
  get: async <T>(url: string, config?: any): Promise<{ data: T }> => {
    // Mock implementation for architectural setup
    const response = await fetch(`http://localhost:5000/api/v1${url}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  }
};

export const SearchEndpoints = {
  executeGlobalSearch: async (query: string, options?: any): Promise<GlobalSearchResponse> => {
    const params = new URLSearchParams({ q: query });
    if (options?.limit) params.append('limit', options.limit.toString());
    if (options?.offset) params.append('offset', options.offset.toString());
    if (options?.favoritesOnly) params.append('favoritesOnly', 'true');
    if (options?.entityTypes) params.append('entityTypes', options.entityTypes.join(','));

    const response = await api.get<GlobalSearchResponse>(`/search?${params.toString()}`);
    return response.data;
  },
  
  getDiagnostics: async (): Promise<any[]> => {
    const response = await api.get<any[]>('/search/diagnostics');
    return response.data;
  }
};
