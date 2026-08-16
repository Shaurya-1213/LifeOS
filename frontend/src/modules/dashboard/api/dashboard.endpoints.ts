import { DashboardResponse } from '../types';

const api = {
  get: async <T>(url: string): Promise<{ data: T }> => {
    // Mock implementation for architectural setup
    const response = await fetch(`http://localhost:5000/api/v1${url}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  }
};

export const DashboardEndpoints = {
  getDashboard: async (forceRefresh: boolean = false): Promise<DashboardResponse> => {
    const response = await api.get<DashboardResponse>(`/dashboard?forceRefresh=${forceRefresh}`);
    return response.data;
  }
};
