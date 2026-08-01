import axios from 'axios';
import { ICompany, IProject, IBusinessIdea, IClient, IMeeting, IBusinessDashboard, IBusinessAnalytics } from '../types';

const BASE_URL = 'http://localhost:5000/api/v1/business';

const client = axios.create({ baseURL: BASE_URL, withCredentials: true });

export const businessApi = {
  getDashboard: async () => {
    const response = await client.get<{ data: IBusinessDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IBusinessAnalytics }>('/analytics');
    return response.data.data;
  },
  getCompanies: async () => {
    const response = await client.get<{ data: ICompany[] }>('/company');
    return response.data.data;
  },
  getProjects: async () => {
    const response = await client.get<{ data: IProject[] }>('/project');
    return response.data.data;
  },
  getIdeas: async () => {
    const response = await client.get<{ data: IBusinessIdea[] }>('/idea');
    return response.data.data;
  },
  getClients: async () => {
    const response = await client.get<{ data: IClient[] }>('/client');
    return response.data.data;
  },
  getMeetings: async () => {
    const response = await client.get<{ data: IMeeting[] }>('/meeting');
    return response.data.data;
  }
};
