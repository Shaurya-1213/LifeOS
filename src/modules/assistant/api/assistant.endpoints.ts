const api = {
  get: async <T>(url: string): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  },
  post: async <T>(url: string, body: any): Promise<{ data: T }> => {
    const response = await fetch(`http://localhost:5000/api/v1${url}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return { data: data.data };
  }
};

export const AssistantEndpoints = {
  chat: async (prompt: string, conversationId?: string): Promise<any> => {
    const response = await api.post<any>('/assistant/chat', { prompt, conversationId });
    return response.data;
  },
  getConversations: async (): Promise<any[]> => {
    const response = await api.get<any[]>('/assistant/conversations');
    return response.data;
  }
};
