const api = {
  get: async <T>(url: string): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  }
};

export const GraphEndpoints = {
  getEntity: async (id: string): Promise<any> => {
    const response = await api.get<any>(`/graph/entity/${id}`);
    return response.data;
  },
  getContext: async (id: string, hydrate: boolean = false): Promise<any> => {
    const response = await api.get<any>(`/graph/context/${id}?hydrate=${hydrate}`);
    return response.data;
  },
  getRelationships: async (id: string): Promise<any[]> => {
    const response = await api.get<any[]>(`/graph/relationships/${id}`);
    return response.data;
  },
  getStatistics: async (): Promise<any> => {
    const response = await api.get<any>('/graph/statistics');
    return response.data;
  }
};
