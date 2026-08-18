import { apiClient } from '@/core/api/client';

export interface IActivityItem {
  _id: string;
  entityType: string;
  entityId: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'ARCHIVE' | 'RESTORE' | 'VIEW' | 'COMPLETE';
  description: string;
  metadata?: {
    entityTitle?: string;
    navigation?: any;
    [key: string]: any;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ActivityFilterParams {
  entityType?: string;
  action?: string;
  startDate?: string;
  endDate?: string;
  limit?: number;
  skip?: number;
}

export const activityApi = {
  getFeed: async (params?: ActivityFilterParams): Promise<IActivityItem[]> => {
    const res = await apiClient.get('/activity', { params });
    return res.data?.data || [];
  },

  recordView: async (payload: { entityType: string; entityId: string; title?: string; metadata?: any }) => {
    const res = await apiClient.post('/activity/view', payload);
    return res.data?.data;
  },
};
