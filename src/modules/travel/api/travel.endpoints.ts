import axios from 'axios';
import { 
  IPlace, ITrip, IBucketPlace, IVisitedPlace, IItinerary, ITravelDashboard 
} from '../types';

import { apiClient } from '../../../core/api/client';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/travel${url}`),
  post: <T>(url: string, data?: any, config?: any) => apiClient.post<T>(`/travel${url}`, data, config),
  put: <T>(url: string, data?: any, config?: any) => apiClient.put<T>(`/travel${url}`, data, config),
  delete: <T>(url: string) => apiClient.delete<T>(`/travel${url}`),
};

export const travelApi = {
  getDashboard: async () => {
    const response = await client.get<{ data: ITravelDashboard }>('/dashboard');
    return response.data.data;
  },
  
  getPlaces: async () => {
    const response = await client.get<{ data: IPlace[] }>('/place');
    return response.data.data;
  },
  createPlace: async (data: Partial<IPlace>) => {
    const response = await client.post<{ data: IPlace }>('/place', data);
    return response.data.data;
  },

  getTrips: async () => {
    const response = await client.get<{ data: ITrip[] }>('/trip');
    return response.data.data;
  },
  getTripById: async (id: string) => {
    const response = await client.get<{ data: ITrip }>(`/trip/${id}`);
    return response.data.data;
  },
  createTrip: async (data: Partial<ITrip>) => {
    const response = await client.post<{ data: ITrip }>('/trip', data);
    return response.data.data;
  },
  updateTrip: async (id: string, data: Partial<ITrip>) => {
    const response = await client.put<{ data: ITrip }>(`/trip/${id}`, data);
    return response.data.data;
  },
  deleteTrip: async (id: string) => {
    const response = await client.delete(`/trip/${id}`);
    return response.data;
  },

  getBucketPlaces: async () => {
    const response = await client.get<{ data: IBucketPlace[] }>('/bucket');
    return response.data.data;
  },
  createBucketPlace: async (data: Partial<IBucketPlace>) => {
    const response = await client.post<{ data: IBucketPlace }>('/bucket', data);
    return response.data.data;
  },

  getVisitedPlaces: async () => {
    const response = await client.get<{ data: IVisitedPlace[] }>('/visited');
    return response.data.data;
  },
  createVisitedPlace: async (data: Partial<IVisitedPlace>) => {
    const response = await client.post<{ data: IVisitedPlace }>('/visited', data);
    return response.data.data;
  },

  getItineraries: async () => {
    const response = await client.get<{ data: IItinerary[] }>('/itinerary');
    return response.data.data;
  }
};
