import { apiClient } from '../../../core/api/client';

export const WorkflowEndpoints = {
  getWorkflows: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/workflows');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  getWorkflow: async (id: string): Promise<any> => {
    const response = await apiClient.get<any>(`/workflows/${id}`);
    return response.data?.data || response.data;
  },
  getExecutions: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/workflows/executions');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  getTemplates: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/workflows/templates');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  executeWorkflow: async (id: string, payload: any): Promise<any> => {
    const response = await apiClient.post<any>(`/workflows/${id}/execute`, { payload });
    return response.data?.data || response.data;
  }
};
