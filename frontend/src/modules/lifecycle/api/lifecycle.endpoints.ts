import { apiClient } from '@/core/api/client';

export interface ILifecycleItem {
  _id: string;
  entityType: string;
  title: string;
  description?: string;
  workspaceId: string;
  archivedAt?: string;
  deletedAt?: string;
}

export const lifecycleApi = {
  getArchived: async (): Promise<ILifecycleItem[]> => {
    const res = await apiClient.get('/lifecycle/archived');
    return res.data?.data || [];
  },

  getRecentlyDeleted: async (): Promise<ILifecycleItem[]> => {
    const res = await apiClient.get('/lifecycle/recently-deleted');
    return res.data?.data || [];
  },

  archive: async (entityType: string, id: string): Promise<any> => {
    const res = await apiClient.post(`/lifecycle/archive/${entityType}/${id}`);
    return res.data?.data;
  },

  restore: async (entityType: string, id: string): Promise<any> => {
    const res = await apiClient.post(`/lifecycle/restore/${entityType}/${id}`);
    return res.data?.data;
  },

  permanentDelete: async (entityType: string, id: string): Promise<any> => {
    const res = await apiClient.delete(`/lifecycle/permanent/${entityType}/${id}`);
    return res.data?.data;
  },
};
