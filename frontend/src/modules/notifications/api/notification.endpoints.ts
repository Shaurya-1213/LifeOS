import { apiClient } from '../../../core/api/client';

export interface NotificationQueryParams {
  unreadOnly?: boolean;
  status?: string;
  provider?: string;
}

export const NotificationEndpoints = {
  getNotifications: async (params?: NotificationQueryParams): Promise<any[]> => {
    const response = await apiClient.get<any>('/notifications', { params });
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  markAsRead: async (id: string): Promise<any> => {
    const response = await apiClient.patch<any>(`/notifications/${id}/read`);
    return response.data?.data || response.data;
  },
  markAllAsRead: async (): Promise<any> => {
    const response = await apiClient.post<any>('/notifications/read-all');
    return response.data?.data || response.data;
  },
  dismiss: async (id: string): Promise<any> => {
    const response = await apiClient.patch<any>(`/notifications/${id}/dismiss`);
    return response.data?.data || response.data;
  },
  complete: async (id: string): Promise<any> => {
    const response = await apiClient.patch<any>(`/notifications/${id}/complete`);
    return response.data?.data || response.data;
  },
  deleteNotification: async (id: string): Promise<any> => {
    const response = await apiClient.delete<any>(`/notifications/${id}`);
    return response.data?.data || response.data;
  }
};
