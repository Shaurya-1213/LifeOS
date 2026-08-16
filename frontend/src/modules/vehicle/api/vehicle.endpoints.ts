import axios from 'axios';
import { IVehicle, IVehicleDashboard, IVehicleAnalytics } from '../types';

import { apiClient } from '../../../core/api/client';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/vehicle${url}`),
  post: <T>(url: string, data?: any, config?: any) => apiClient.post<T>(`/vehicle${url}`, data, config),
  put: <T>(url: string, data?: any, config?: any) => apiClient.put<T>(`/vehicle${url}`, data, config),
  delete: <T>(url: string) => apiClient.delete<T>(`/vehicle${url}`),
};

export const vehicleApi = {
  getDashboard: async () => {
    const response = await client.get<{ data: IVehicleDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IVehicleAnalytics }>('/analytics');
    return response.data.data;
  },
  getVehicles: async () => {
    const response = await client.get<{ data: IVehicle[] }>('/');
    return response.data.data;
  },
  getVehicleById: async (id: string) => {
    const response = await client.get<{ data: IVehicle }>(`/${id}`);
    return response.data.data;
  },
  createVehicle: async (data: Partial<IVehicle>) => {
    const response = await client.post<{ data: IVehicle }>('/', data);
    return response.data.data;
  },
  updateVehicle: async (id: string, data: Partial<IVehicle>) => {
    const response = await client.put<{ data: IVehicle }>(`/${id}`, data);
    return response.data.data;
  },
  deleteVehicle: async (id: string) => {
    const response = await client.delete(`/${id}`);
    return response.data;
  }
};
