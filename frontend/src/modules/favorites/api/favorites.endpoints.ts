import { apiClient } from '@/core/api/client';

export interface IFavoriteItem {
  _id: string;
  entityType: string;
  entityId: string;
  title: string;
  subtitle?: string;
  metadata?: {
    navigation?: any;
    [key: string]: any;
  };
  createdAt: string;
  updatedAt: string;
}

export const favoritesApi = {
  getFavorites: async (params?: { entityType?: string }): Promise<IFavoriteItem[]> => {
    const res = await apiClient.get('/favorites', { params });
    return res.data?.data || [];
  },

  toggleFavorite: async (payload: {
    entityType: string;
    entityId: string;
    title?: string;
    subtitle?: string;
    metadata?: any;
  }): Promise<{ isFavorite: boolean; favorite?: IFavoriteItem }> => {
    const res = await apiClient.post('/favorites/toggle', payload);
    return res.data?.data;
  },

  removeFavorite: async (id: string): Promise<any> => {
    const res = await apiClient.delete(`/favorites/${id}`);
    return res.data?.data;
  },
};
