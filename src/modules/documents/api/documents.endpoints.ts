import axios from 'axios';
import { IDocument, IDocumentDashboard, IDocumentAnalytics, IDocumentVersion } from '../types';

const BASE_URL = 'http://localhost:5000/api/v1/documents';

const client = axios.create({ baseURL: BASE_URL, withCredentials: true });

export const documentApi = {
  getDashboard: async () => {
    const response = await client.get<{ data: IDocumentDashboard }>('/dashboard');
    return response.data.data;
  },
  getAnalytics: async () => {
    const response = await client.get<{ data: IDocumentAnalytics }>('/analytics');
    return response.data.data;
  },
  getDocuments: async () => {
    const response = await client.get<{ data: IDocument[] }>('/');
    return response.data.data;
  },
  getVersions: async () => {
    const response = await client.get<{ data: IDocumentVersion[] }>('/version');
    return response.data.data;
  }
};
