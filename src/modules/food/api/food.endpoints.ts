import { apiClient } from '../../../core/api/client';
import { IFoodItem, IFoodExperience, ICuisine, IFoodDashboard, IFoodAnalytics } from '../types';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/food${url}`),
  post: <T>(url: string, data?: any) => apiClient.post<T>(`/food${url}`, data),
  put: <T>(url: string, data?: any) => apiClient.put<T>(`/food${url}`, data),
  delete: <T>(url: string) => apiClient.delete<T>(`/food${url}`),
};

export const foodApi = {
  // Dashboard & Analytics
  getDashboard: async () => {
    const response = await client.get<{ data: IFoodDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IFoodAnalytics }>('/analytics');
    return response.data.data;
  },

  // FoodItem CRUD
  getFoodItems: async () => {
    const response = await client.get<{ data: IFoodItem[] }>('/item');
    return response.data.data;
  },
  getFoodItemById: async (id: string) => {
    const response = await client.get<{ data: IFoodItem }>(`/item/${id}`);
    return response.data.data;
  },
  createFoodItem: async (data: Partial<IFoodItem>) => {
    const response = await client.post<{ data: IFoodItem }>('/item', data);
    return response.data.data;
  },
  updateFoodItem: async (id: string, data: Partial<IFoodItem>) => {
    const response = await client.put<{ data: IFoodItem }>(`/item/${id}`, data);
    return response.data.data;
  },
  deleteFoodItem: async (id: string) => {
    const response = await client.delete(`/item/${id}`);
    return response.data;
  },

  // FoodExperience CRUD
  getFoodExperiences: async () => {
    const response = await client.get<{ data: IFoodExperience[] }>('/experience');
    return response.data.data;
  },
  getFoodExperienceById: async (id: string) => {
    const response = await client.get<{ data: IFoodExperience }>(`/experience/${id}`);
    return response.data.data;
  },
  createFoodExperience: async (data: Partial<IFoodExperience>) => {
    const response = await client.post<{ data: IFoodExperience }>('/experience', data);
    return response.data.data;
  },
  updateFoodExperience: async (id: string, data: Partial<IFoodExperience>) => {
    const response = await client.put<{ data: IFoodExperience }>(`/experience/${id}`, data);
    return response.data.data;
  },
  deleteFoodExperience: async (id: string) => {
    const response = await client.delete(`/experience/${id}`);
    return response.data;
  },

  // Cuisine
  getCuisines: async () => {
    const response = await client.get<{ data: ICuisine[] }>('/cuisine');
    return response.data.data;
  },
};
