import { apiClient } from '../../../core/api/client';

export const SyncEndpoints = {
  getStatus: async (): Promise<any> => {
    const response = await apiClient.get<any>('/sync/status');
    return response.data?.data || response.data;
  },
  pullChanges: async (deviceId: string): Promise<any> => {
    const response = await apiClient.post<any>('/sync/pull', { deviceId });
    return response.data?.data || response.data;
  },
  pushChanges: async (deviceId: string, operations: any[]): Promise<any> => {
    const response = await apiClient.post<any>('/sync/push', { deviceId, operations });
    return response.data?.data || response.data;
  },
  getConflicts: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/sync/conflicts');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  resolveConflict: async (conflictId: string, resolutionPayload: any): Promise<any> => {
    const response = await apiClient.post<any>(`/sync/resolve/${conflictId}`, resolutionPayload);
    return response.data?.data || response.data;
  }
};
