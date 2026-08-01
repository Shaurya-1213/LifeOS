import axios from 'axios';
import { IFoodItem, IFoodExperience, ICuisine, IFoodDashboard, IFoodAnalytics } from '../types';

const BASE_URL = 'http://localhost:5000/api/v1/food';

const client = axios.create({ baseURL: BASE_URL, withCredentials: true });

export const foodApi = {
  getDashboard: async () => {
    const response = await client.get<{ data: IFoodDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IFoodAnalytics }>('/analytics');
    return response.data.data;
  },
  getFoodItems: async () => {
    const response = await client.get<{ data: IFoodItem[] }>('/item');
    return response.data.data;
  },
  getFoodExperiences: async () => {
    const response = await client.get<{ data: IFoodExperience[] }>('/experience');
    return response.data.data;
  }
};
