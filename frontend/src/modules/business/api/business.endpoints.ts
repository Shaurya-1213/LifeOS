import { apiClient } from '../../../core/api/client';
import {
  ICompany,
  IProject,
  IBusinessIdea,
  IClient,
  IMeeting,
  IBusinessDashboard,
  IBusinessAnalytics
} from '../types';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/business${url}`),
  post: <T>(url: string, data?: any) => apiClient.post<T>(`/business${url}`, data),
  put: <T>(url: string, data?: any) => apiClient.put<T>(`/business${url}`, data),
  delete: <T>(url: string) => apiClient.delete<T>(`/business${url}`),
};

export const businessApi = {
  // Dashboard & Analytics
  getDashboard: async () => {
    const response = await client.get<{ data: IBusinessDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IBusinessAnalytics }>('/analytics');
    return response.data.data;
  },

  // Company CRUD
  getCompanies: async () => {
    const response = await client.get<{ data: ICompany[] }>('/company');
    return response.data.data;
  },
  getCompanyById: async (id: string) => {
    const response = await client.get<{ data: ICompany }>(`/company/${id}`);
    return response.data.data;
  },
  createCompany: async (data: Partial<ICompany>) => {
    const response = await client.post<{ data: ICompany }>('/company', data);
    return response.data.data;
  },
  updateCompany: async (id: string, data: Partial<ICompany>) => {
    const response = await client.put<{ data: ICompany }>(`/company/${id}`, data);
    return response.data.data;
  },
  deleteCompany: async (id: string) => {
    const response = await client.delete(`/company/${id}`);
    return response.data;
  },

  // Project CRUD
  getProjects: async () => {
    const response = await client.get<{ data: IProject[] }>('/project');
    return response.data.data;
  },
  getProjectById: async (id: string) => {
    const response = await client.get<{ data: IProject }>(`/project/${id}`);
    return response.data.data;
  },
  createProject: async (data: Partial<IProject>) => {
    const response = await client.post<{ data: IProject }>('/project', data);
    return response.data.data;
  },
  updateProject: async (id: string, data: Partial<IProject>) => {
    const response = await client.put<{ data: IProject }>(`/project/${id}`, data);
    return response.data.data;
  },
  deleteProject: async (id: string) => {
    const response = await client.delete(`/project/${id}`);
    return response.data;
  },

  // BusinessIdea CRUD
  getIdeas: async () => {
    const response = await client.get<{ data: IBusinessIdea[] }>('/idea');
    return response.data.data;
  },
  getIdeaById: async (id: string) => {
    const response = await client.get<{ data: IBusinessIdea }>(`/idea/${id}`);
    return response.data.data;
  },
  createIdea: async (data: Partial<IBusinessIdea>) => {
    const response = await client.post<{ data: IBusinessIdea }>('/idea', data);
    return response.data.data;
  },
  updateIdea: async (id: string, data: Partial<IBusinessIdea>) => {
    const response = await client.put<{ data: IBusinessIdea }>(`/idea/${id}`, data);
    return response.data.data;
  },
  deleteIdea: async (id: string) => {
    const response = await client.delete(`/idea/${id}`);
    return response.data;
  },

  // Client CRUD
  getClients: async () => {
    const response = await client.get<{ data: IClient[] }>('/client');
    return response.data.data;
  },
  getClientById: async (id: string) => {
    const response = await client.get<{ data: IClient }>(`/client/${id}`);
    return response.data.data;
  },
  createClient: async (data: Partial<IClient>) => {
    const response = await client.post<{ data: IClient }>('/client', data);
    return response.data.data;
  },
  updateClient: async (id: string, data: Partial<IClient>) => {
    const response = await client.put<{ data: IClient }>(`/client/${id}`, data);
    return response.data.data;
  },
  deleteClient: async (id: string) => {
    const response = await client.delete(`/client/${id}`);
    return response.data;
  },

  // Meeting CRUD
  getMeetings: async () => {
    const response = await client.get<{ data: IMeeting[] }>('/meeting');
    return response.data.data;
  },
  getMeetingById: async (id: string) => {
    const response = await client.get<{ data: IMeeting }>(`/meeting/${id}`);
    return response.data.data;
  },
  createMeeting: async (data: Partial<IMeeting>) => {
    const response = await client.post<{ data: IMeeting }>('/meeting', data);
    return response.data.data;
  },
  updateMeeting: async (id: string, data: Partial<IMeeting>) => {
    const response = await client.put<{ data: IMeeting }>(`/meeting/${id}`, data);
    return response.data.data;
  },
  deleteMeeting: async (id: string) => {
    const response = await client.delete(`/meeting/${id}`);
    return response.data;
  },
};
