const api = {
  get: async <T>(url: string): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  },
  patch: async <T>(url: string): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`, { method: 'PATCH' });
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  }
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
