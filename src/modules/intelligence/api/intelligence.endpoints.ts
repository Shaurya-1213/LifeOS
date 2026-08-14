const api = {
  get: async <T>(url: string): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  },
  post: async <T>(url: string, body?: any): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  },
  patch: async <T>(url: string, body?: any): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    });
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  }
};

export const IntelligenceEndpoints = {
  getDashboard: async (): Promise<any> => {
    const res = await api.get<any>('/intelligence/dashboard');
    return res.data;
  },
  refresh: async (): Promise<any> => {
    const res = await api.post<any>('/intelligence/refresh');
    return res.data;
  },
  getInsights: async (): Promise<any> => {
    const res = await api.get<any>('/intelligence/insights');
    return res.data;
  },
  getRecommendations: async (): Promise<any> => {
    const res = await api.get<any>('/intelligence/recommendations');
    return res.data;
  },
  getTrends: async (): Promise<any> => {
    const res = await api.get<any>('/intelligence/trends');
    return res.data;
  },
  getPatterns: async (): Promise<any> => {
    const res = await api.get<any>('/intelligence/patterns');
    return res.data;
  },
  getAnomalies: async (): Promise<any> => {
    const res = await api.get<any>('/intelligence/anomalies');
    return res.data;
  },
  dismiss: async (id: string): Promise<any> => {
    const res = await api.patch<any>(`/intelligence/${id}/dismiss`);
    return res.data;
  }
};
