const api = {
  get: async <T>(url: string): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  }
};

export const TimelineEndpoints = {
  getTimeline: async (filter?: any): Promise<any> => {
    const query = new URLSearchParams(filter).toString();
    const response = await api.get<any>(`/timeline?${query}`);
    return response.data;
  },
  getCollections: async (): Promise<any[]> => {
    const response = await api.get<any[]>('/timeline/collections');
    return response.data;
  }
};
