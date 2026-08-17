import { apiClient } from '../../../core/api/client';

export const AssistantEndpoints = {
  chat: async (prompt: string, conversationId?: string): Promise<any> => {
    const response = await apiClient.post<any>('/assistant/chat', { prompt, conversationId });
    return response.data?.data || response.data;
  },
  getConversations: async (): Promise<any[]> => {
    const response = await apiClient.get<any>('/assistant/conversations');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  getMessages: async (conversationId: string): Promise<any[]> => {
    const response = await apiClient.get<any>(`/assistant/conversations/${conversationId}/messages`);
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  }
};
