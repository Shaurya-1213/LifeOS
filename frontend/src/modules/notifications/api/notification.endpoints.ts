import { apiClient } from '../../../core/api/client';

export const NotificationEndpoints = {
  getNotifications: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/notifications');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  markAsRead: async (id: string): Promise<any> => {
    const response = await apiClient.patch<any>(`/notifications/${id}/read`);
    return response.data?.data || response.data;
  },
  dismiss: async (id: string): Promise<any> => {
    const response = await apiClient.patch<any>(`/notifications/${id}/dismiss`);
    return response.data?.data || response.data;
  },
  complete: async (id: string): Promise<any> => {
    const response = await apiClient.patch<any>(`/notifications/${id}/complete`);
    return response.data?.data || response.data;
  }
};
