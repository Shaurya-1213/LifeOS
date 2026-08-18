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
  createWorkflow: async (payload: any): Promise<any> => {
    const response = await apiClient.post<any>('/workflows', payload);
    return response.data?.data || response.data;
  },
  updateWorkflow: async (id: string, payload: any): Promise<any> => {
    const response = await apiClient.put<any>(`/workflows/${id}`, payload);
    return response.data?.data || response.data;
  },
  toggleWorkflow: async (id: string): Promise<any> => {
    const response = await apiClient.patch<any>(`/workflows/${id}/toggle`);
    return response.data?.data || response.data;
  },
  getExecutions: async (status?: string): Promise<any[]> => {
    const url = status ? `/workflows/executions?status=${status}` : '/workflows/executions';
    const response = await apiClient.get<any>(url);
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  getExecution: async (id: string): Promise<any> => {
    const response = await apiClient.get<any>(`/workflows/executions/${id}`);
    return response.data?.data || response.data;
  },
  getExecutionMetrics: async (): Promise<any> => {
    const response = await apiClient.get<any>('/workflows/executions/metrics');
    return response.data?.data || response.data;
  },
  getFailedExecutions: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/workflows/executions/failed');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  getWaitingExecutions: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/workflows/executions/waiting');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  getDeadLetterExecutions: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/workflows/executions/dead-letter');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  recoverExecution: async (id: string): Promise<any> => {
    const response = await apiClient.post<any>(`/workflows/executions/${id}/recover`);
    return response.data?.data || response.data;
  },
  approveExecution: async (id: string): Promise<any> => {
    const response = await apiClient.post<any>(`/workflows/executions/${id}/approve`);
    return response.data?.data || response.data;
  },
  rejectExecution: async (id: string, reason?: string): Promise<any> => {
    const response = await apiClient.post<any>(`/workflows/executions/${id}/reject`, { reason });
    return response.data?.data || response.data;
  },
  retryExecution: async (id: string): Promise<any> => {
    const response = await apiClient.post<any>(`/workflows/executions/${id}/retry`);
    return response.data?.data || response.data;
  },
  getTemplates: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/workflows/templates');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  executeWorkflow: async (id: string, payload: any = {}, variables?: any): Promise<any> => {
    const response = await apiClient.post<any>(`/workflows/${id}/execute`, { payload, variables });
    return response.data?.data || response.data;
  }
};
