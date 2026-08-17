import { apiClient } from '@/core/api/client';

export interface CreateWorkspacePayload {
  name: string;
  description?: string;
  type?: string;
}

export interface WorkspaceMember {
  userId: string;
  role: string;
  assignedAt: string;
}

export interface UpdateWorkspacePayload {
  name?: string;
  description?: string;
}

export const WorkspaceEndpoints = {
  createWorkspace: async (payload: CreateWorkspacePayload) => {
    const res = await apiClient.post('/workspaces', payload);
    return res.data;
  },

  getMembers: async (workspaceId: string) => {
    const res = await apiClient.get(`/workspaces/${workspaceId}/members`);
    return res.data;
  },

  updateWorkspace: async (workspaceId: string, payload: UpdateWorkspacePayload) => {
    const res = await apiClient.patch(`/workspaces/${workspaceId}`, payload);
    return res.data;
  },
};
