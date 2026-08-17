import {
  IVehicle,
  IVehicleDashboard,
  IVehicleAnalytics,
  IServiceRecord,
  IFuelLog,
  IRepairRecord,
  IPollutionCertificate,
  IChallan
} from '../types';
import { apiClient } from '../../../core/api/client';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/vehicle${url}`),
  post: <T>(url: string, data?: any, config?: any) => apiClient.post<T>(`/vehicle${url}`, data, config),
  put: <T>(url: string, data?: any, config?: any) => apiClient.put<T>(`/vehicle${url}`, data, config),
  delete: <T>(url: string) => apiClient.delete<T>(`/vehicle${url}`),
};

export const vehicleApi = {
  // Dashboard & Analytics
  getDashboard: async () => {
    const response = await client.get<{ data: IVehicleDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IVehicleAnalytics }>('/analytics');
    return response.data.data;
  },

  // Vehicle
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
  },

  // Service Records
  getServiceRecords: async () => {
    const response = await client.get<{ data: IServiceRecord[] }>('/service');
    return response.data.data;
  },
  createServiceRecord: async (data: Partial<IServiceRecord>) => {
    const response = await client.post<{ data: IServiceRecord }>('/service', data);
    return response.data.data;
  },

  // Fuel Logs
  getFuelLogs: async () => {
    const response = await client.get<{ data: IFuelLog[] }>('/fuel');
    return response.data.data;
  },
  createFuelLog: async (data: Partial<IFuelLog>) => {
    const response = await client.post<{ data: IFuelLog }>('/fuel', data);
    return response.data.data;
  },

  // Repair Records
  getRepairRecords: async () => {
    const response = await client.get<{ data: IRepairRecord[] }>('/repair');
    return response.data.data;
  },
  createRepairRecord: async (data: Partial<IRepairRecord>) => {
    const response = await client.post<{ data: IRepairRecord }>('/repair', data);
    return response.data.data;
  },

  // Pollution Certificates
  getPollutionCertificates: async () => {
    const response = await client.get<{ data: IPollutionCertificate[] }>('/pollution');
    return response.data.data;
  },
  createPollutionCertificate: async (data: Partial<IPollutionCertificate>) => {
    const response = await client.post<{ data: IPollutionCertificate }>('/pollution', data);
    return response.data.data;
  },

  // Challans
  getChallans: async () => {
    const response = await client.get<{ data: IChallan[] }>('/challan');
    return response.data.data;
  },
  createChallan: async (data: Partial<IChallan>) => {
    const response = await client.post<{ data: IChallan }>('/challan', data);
    return response.data.data;
  }
};
