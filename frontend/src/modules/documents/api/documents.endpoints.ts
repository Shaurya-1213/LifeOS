import { apiClient } from '../../../core/api/client';
import {
  IDocument,
  IDocumentDashboard,
  IDocumentAnalytics,
  IDocumentVersion,
  IDocumentCategory,
  IDocumentTag
} from '../types';

const client = {
  get: <T>(url: string) => apiClient.get<T>(`/documents${url}`),
  post: <T>(url: string, data?: any) => apiClient.post<T>(`/documents${url}`, data),
  put: <T>(url: string, data?: any) => apiClient.put<T>(`/documents${url}`, data),
  delete: <T>(url: string) => apiClient.delete<T>(`/documents${url}`),
};

export const documentApi = {
  // Dashboard & Analytics
  getDashboard: async () => {
    const response = await client.get<{ data: IDocumentDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IDocumentAnalytics }>('/analytics');
    return response.data.data;
  },

  // Document CRUD
  getDocuments: async () => {
    const response = await client.get<{ data: IDocument[] }>('/');
    return response.data.data;
  },
  getDocumentById: async (id: string) => {
    const response = await client.get<{ data: IDocument }>(`/${id}`);
    return response.data.data;
  },
  createDocument: async (data: Partial<IDocument>) => {
    const response = await client.post<{ data: IDocument }>('/', data);
    return response.data.data;
  },
  updateDocument: async (id: string, data: Partial<IDocument>) => {
    const response = await client.put<{ data: IDocument }>(`/${id}`, data);
    return response.data.data;
  },
  deleteDocument: async (id: string) => {
    const response = await client.delete(`/${id}`);
    return response.data;
  },

  // Category
  getCategories: async () => {
    const response = await client.get<{ data: IDocumentCategory[] }>('/category');
    return response.data.data;
  },
  createCategory: async (data: Partial<IDocumentCategory>) => {
    const response = await client.post<{ data: IDocumentCategory }>('/category', data);
    return response.data.data;
  },
  updateCategory: async (id: string, data: Partial<IDocumentCategory>) => {
    const response = await client.put<{ data: IDocumentCategory }>(`/category/${id}`, data);
    return response.data.data;
  },
  deleteCategory: async (id: string) => {
    const response = await client.delete(`/category/${id}`);
    return response.data;
  },

  // Tag
  getTags: async () => {
    const response = await client.get<{ data: IDocumentTag[] }>('/tag');
    return response.data.data;
  },
  createTag: async (data: Partial<IDocumentTag>) => {
    const response = await client.post<{ data: IDocumentTag }>('/tag', data);
    return response.data.data;
  },
  updateTag: async (id: string, data: Partial<IDocumentTag>) => {
    const response = await client.put<{ data: IDocumentTag }>(`/tag/${id}`, data);
    return response.data.data;
  },
  deleteTag: async (id: string) => {
    const response = await client.delete(`/tag/${id}`);
    return response.data;
  },

  // Document Version
  getVersions: async () => {
    const response = await client.get<{ data: IDocumentVersion[] }>('/version');
    return response.data.data;
  },
  getVersionById: async (id: string) => {
    const response = await client.get<{ data: IDocumentVersion }>(`/version/${id}`);
    return response.data.data;
  },
  createVersion: async (data: Partial<IDocumentVersion>) => {
    const response = await client.post<{ data: IDocumentVersion }>('/version', data);
    return response.data.data;
  },
  updateVersion: async (id: string, data: Partial<IDocumentVersion>) => {
    const response = await client.put<{ data: IDocumentVersion }>(`/version/${id}`, data);
    return response.data.data;
  },
  deleteVersion: async (id: string) => {
    const response = await client.delete(`/version/${id}`);
    return response.data;
  },
};
