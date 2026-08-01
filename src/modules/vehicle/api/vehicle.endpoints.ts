import axios from 'axios';
import { IVehicle, IVehicleDashboard, IVehicleAnalytics } from '../types';

const BASE_URL = 'http://localhost:5000/api/v1/vehicle';

const client = axios.create({ baseURL: BASE_URL, withCredentials: true });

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
  }
};
