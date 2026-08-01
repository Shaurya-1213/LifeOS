import axios from 'axios';
import { IMediaItem, IGenre, IPlatform, IEntertainmentDashboard, IEntertainmentAnalytics } from '../types';

const BASE_URL = 'http://localhost:5000/api/v1/entertainment';

const client = axios.create({ baseURL: BASE_URL, withCredentials: true });

export const entertainmentApi = {
  getDashboard: async () => {
    const response = await client.get<{ data: IEntertainmentDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IEntertainmentAnalytics }>('/analytics');
    return response.data.data;
  },
  getMediaItems: async () => {
    const response = await client.get<{ data: IMediaItem[] }>('/media');
    return response.data.data;
  }
};
