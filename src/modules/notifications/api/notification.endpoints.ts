import { apiClient } from '../../../core/api/client';

const api = {
  get: <T>(url: string) => apiClient.get<T>(url),
  patch: <T>(url: string) => apiClient.patch<T>(url)
};

export const NotificationEndpoints = {
  getNotifications: async (): Promise<any[]> => {
    const response = await api.get<any[]>('/notifications');
    return response.data;
  },
  markAsRead: async (id: string): Promise<any> => {
    const response = await api.patch<any>(`/notifications/${id}/read`);
    return response.data;
  },
  dismiss: async (id: string): Promise<any> => {
    const response = await api.patch<any>(`/notifications/${id}/dismiss`);
    return response.data;
  },
  complete: async (id: string): Promise<any> => {
    const response = await api.patch<any>(`/notifications/${id}/complete`);
    return response.data;
  }
};
