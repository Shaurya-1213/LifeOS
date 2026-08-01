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

export const WorkflowEndpoints = {
  getWorkflows: async (): Promise<any[]> => {
    const response = await api.get<any[]>('/workflows');
    return response.data;
  },
  getWorkflow: async (id: string): Promise<any> => {
    const response = await api.get<any>(`/workflows/${id}`);
    return response.data;
  },
  getExecutions: async (): Promise<any[]> => {
    const response = await api.get<any[]>('/workflows/executions');
    return response.data;
  },
  getTemplates: async (): Promise<any[]> => {
    const response = await api.get<any[]>('/workflows/templates');
    return response.data;
  },
  executeWorkflow: async (id: string, payload: any): Promise<any> => {
    const response = await api.post<any>(`/workflows/${id}/execute`, { payload });
    return response.data;
  }
};
