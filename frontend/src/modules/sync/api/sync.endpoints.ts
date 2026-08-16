const api = {
  get: async <T>(url: string): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  },
  post: async <T>(url: string, body: any): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  }
};

export const SyncEndpoints = {
  getStatus: async (): Promise<any> => {
    const response = await api.get<any>('/sync/status');
    return response.data;
  },
  pullChanges: async (deviceId: string): Promise<any> => {
    const response = await api.post<any>('/sync/pull', { deviceId });
    return response.data;
  },
  pushChanges: async (deviceId: string, operations: any[]): Promise<any> => {
    const response = await api.post<any>('/sync/push', { deviceId, operations });
    return response.data;
  },
  getConflicts: async (): Promise<any[]> => {
    const response = await api.get<any[]>('/sync/conflicts');
    return response.data;
  },
  resolveConflict: async (conflictId: string, resolutionPayload: any): Promise<any> => {
    const response = await api.post<any>(`/sync/resolve/${conflictId}`, resolutionPayload);
    return response.data;
  }
};
