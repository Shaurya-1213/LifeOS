import { apiClient } from '../../../core/api/client';
import { DashboardResponse } from '../types';

export const DashboardEndpoints = {
  getDashboard: async (forceRefresh: boolean = false): Promise<DashboardResponse> => {
    const response = await apiClient.get<{ data: DashboardResponse }>(`/dashboard?forceRefresh=${forceRefresh}`);
    return response.data.data;
  }
};
