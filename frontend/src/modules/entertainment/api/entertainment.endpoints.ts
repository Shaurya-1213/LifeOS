import { apiClient } from '../../../core/api/client';
import { IMediaItem, IGenre, IPlatform, IEntertainmentDashboard, IEntertainmentAnalytics } from '../types';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/entertainment${url}`),
  post: <T>(url: string, data?: any) => apiClient.post<T>(`/entertainment${url}`, data),
  put: <T>(url: string, data?: any) => apiClient.put<T>(`/entertainment${url}`, data),
  delete: <T>(url: string) => apiClient.delete<T>(`/entertainment${url}`),
};

export const entertainmentApi = {
  // Dashboard & Analytics
  getDashboard: async () => {
    const response = await client.get<{ data: IEntertainmentDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IEntertainmentAnalytics }>('/analytics');
    return response.data.data;
  },

  // MediaItem CRUD
  getMediaItems: async () => {
    const response = await client.get<{ data: IMediaItem[] }>('/media');
    return response.data.data;
  },
  getMediaItemById: async (id: string) => {
    const response = await client.get<{ data: IMediaItem }>(`/media/${id}`);
    return response.data.data;
  },
  createMediaItem: async (data: Partial<IMediaItem>) => {
    const response = await client.post<{ data: IMediaItem }>('/media', data);
    return response.data.data;
  },
  updateMediaItem: async (id: string, data: Partial<IMediaItem>) => {
    const response = await client.put<{ data: IMediaItem }>(`/media/${id}`, data);
    return response.data.data;
  },
  deleteMediaItem: async (id: string) => {
    const response = await client.delete(`/media/${id}`);
    return response.data;
  },

  // Genre
  getGenres: async () => {
    const response = await client.get<{ data: IGenre[] }>('/genre');
    return response.data.data;
  },

  // Platform
  getPlatforms: async () => {
    const response = await client.get<{ data: IPlatform[] }>('/platform');
    return response.data.data;
  },
};
