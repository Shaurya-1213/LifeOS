import axios from 'axios';
import { 
  IMemory, IAlbum, IJournal, IAchievement, IQuote, IReflection, IMemoryDashboard
} from '../types';

import { apiClient } from '../../../core/api/client';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/memories${url}`),
  post: <T>(url: string, data?: any, config?: any) => apiClient.post<T>(`/memories${url}`, data, config),
  put: <T>(url: string, data?: any, config?: any) => apiClient.put<T>(`/memories${url}`, data, config),
  delete: <T>(url: string) => apiClient.delete<T>(`/memories${url}`),
};

export const memoriesApi = {
  getDashboard: async () => {
    const response = await client.get<{ data: IMemoryDashboard }>('/dashboard');
    return response.data.data;
  },
  
  // Memory
  getMemories: async () => {
    const response = await client.get<{ data: IMemory[] }>('/memory');
    return response.data.data;
  },
  getMemoryById: async (id: string) => {
    const response = await client.get<{ data: IMemory }>(`/memory/${id}`);
    return response.data.data;
  },
  createMemory: async (data: Partial<IMemory>) => {
    const response = await client.post<{ data: IMemory }>('/memory', data);
    return response.data.data;
  },
  updateMemory: async (id: string, data: Partial<IMemory>) => {
    const response = await client.put<{ data: IMemory }>(`/memory/${id}`, data);
    return response.data.data;
  },
  deleteMemory: async (id: string) => {
    const response = await client.delete(`/memory/${id}`);
    return response.data;
  },

  // Album
  getAlbums: async () => {
    const response = await client.get<{ data: IAlbum[] }>('/album');
    return response.data.data;
  },
  createAlbum: async (data: Partial<IAlbum>) => {
    const response = await client.post<{ data: IAlbum }>('/album', data);
    return response.data.data;
  },
  updateAlbum: async (id: string, data: Partial<IAlbum>) => {
    const response = await client.put<{ data: IAlbum }>(`/album/${id}`, data);
    return response.data.data;
  },
  deleteAlbum: async (id: string) => {
    const response = await client.delete(`/album/${id}`);
    return response.data;
  },

  // Journal
  getJournals: async () => {
    const response = await client.get<{ data: IJournal[] }>('/journal');
    return response.data.data;
  },
  createJournal: async (data: Partial<IJournal>) => {
    const response = await client.post<{ data: IJournal }>('/journal', data);
    return response.data.data;
  },
  updateJournal: async (id: string, data: Partial<IJournal>) => {
    const response = await client.put<{ data: IJournal }>(`/journal/${id}`, data);
    return response.data.data;
  },
  deleteJournal: async (id: string) => {
    const response = await client.delete(`/journal/${id}`);
    return response.data;
  },

  // Achievement
  getAchievements: async () => {
    const response = await client.get<{ data: IAchievement[] }>('/achievement');
    return response.data.data;
  },
  createAchievement: async (data: Partial<IAchievement>) => {
    const response = await client.post<{ data: IAchievement }>('/achievement', data);
    return response.data.data;
  },
  updateAchievement: async (id: string, data: Partial<IAchievement>) => {
    const response = await client.put<{ data: IAchievement }>(`/achievement/${id}`, data);
    return response.data.data;
  },
  deleteAchievement: async (id: string) => {
    const response = await client.delete(`/achievement/${id}`);
    return response.data;
  },

  // Quote
  getQuotes: async () => {
    const response = await client.get<{ data: IQuote[] }>('/quote');
    return response.data.data;
  },
  createQuote: async (data: Partial<IQuote>) => {
    const response = await client.post<{ data: IQuote }>('/quote', data);
    return response.data.data;
  },
  updateQuote: async (id: string, data: Partial<IQuote>) => {
    const response = await client.put<{ data: IQuote }>(`/quote/${id}`, data);
    return response.data.data;
  },
  deleteQuote: async (id: string) => {
    const response = await client.delete(`/quote/${id}`);
    return response.data;
  },

  // Reflection
  getReflections: async () => {
    const response = await client.get<{ data: IReflection[] }>('/reflection');
    return response.data.data;
  },
  createReflection: async (data: Partial<IReflection>) => {
    const response = await client.post<{ data: IReflection }>('/reflection', data);
    return response.data.data;
  },
  updateReflection: async (id: string, data: Partial<IReflection>) => {
    const response = await client.put<{ data: IReflection }>(`/reflection/${id}`, data);
    return response.data.data;
  },
  deleteReflection: async (id: string) => {
    const response = await client.delete(`/reflection/${id}`);
    return response.data;
  }
};
