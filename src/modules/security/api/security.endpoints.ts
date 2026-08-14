import api from 'axios';
import { SecurityHealth, UserSession, ApiKey, AuditLog } from '../types';

export const securityEndpoints = {
  getHealth: async (): Promise<SecurityHealth> => {
    const response = await api.get('/security/health');
    return response.data.data;
  },

  getSessions: async (): Promise<UserSession[]> => {
    const response = await api.get('/security/sessions');
    return response.data.data;
  },

  revokeSession: async (id: string): Promise<void> => {
    await api.delete(`/security/sessions/${id}`);
  },

  revokeAllSessions: async (): Promise<void> => {
    await api.post('/security/sessions/revoke-all');
  },

  getAuditLogs: async (): Promise<AuditLog[]> => {
    const response = await api.get('/security/audit');
    return response.data.data;
  },

  getApiKeys: async (): Promise<ApiKey[]> => {
    const response = await api.get('/security/api-keys');
    return response.data.data;
  },

  createApiKey: async (data: { name: string, type: string, expiresAt?: string }): Promise<{ key: string }> => {
    const response = await api.post('/security/api-keys', data);
    return response.data.data;
  },

  revokeApiKey: async (id: string): Promise<void> => {
    await api.delete(`/security/api-keys/${id}`);
  }
};
