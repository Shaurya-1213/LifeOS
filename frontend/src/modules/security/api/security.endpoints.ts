import { apiClient } from '../../../core/api/client';
import { SecurityHealth, UserSession, ApiKey, AuditLog } from '../types';

export const securityEndpoints = {
  getHealth: async (): Promise<SecurityHealth> => {
    const response = await apiClient.get<{ data: SecurityHealth }>('/security/health');
    return response.data.data;
  },

  getSessions: async (): Promise<UserSession[]> => {
    const response = await apiClient.get<{ data: UserSession[] }>('/security/sessions');
    return response.data.data;
  },

  revokeSession: async (id: string): Promise<void> => {
    await apiClient.delete(`/security/sessions/${id}`);
  },

  revokeAllSessions: async (): Promise<void> => {
    await apiClient.post('/security/sessions/revoke-all');
  },

  getAuditLogs: async (): Promise<AuditLog[]> => {
    const response = await apiClient.get<{ data: AuditLog[] }>('/security/audit');
    return response.data.data;
  },

  getApiKeys: async (): Promise<ApiKey[]> => {
    const response = await apiClient.get<{ data: ApiKey[] }>('/security/api-keys');
    return response.data.data;
  },

  createApiKey: async (data: { name: string, type: string, expiresAt?: string }): Promise<{ key: string }> => {
    const response = await apiClient.post<{ data: { key: string } }>('/security/api-keys', data);
    return response.data.data;
  },

  revokeApiKey: async (id: string): Promise<void> => {
    await apiClient.delete(`/security/api-keys/${id}`);
  }
};
