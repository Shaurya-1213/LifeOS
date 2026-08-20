import { create } from 'zustand';
import { storageAdapter } from '../storage/StorageAdapter';
import { apiClient } from '../api/client';

export interface WorkspaceItem {
  id: string;
  name: string;
  type: string;
  description?: string;
  isDefault?: boolean;
  role?: string;
}

interface ActiveWorkspaceState {
  activeWorkspaceId: string;
  availableWorkspaces: WorkspaceItem[];
  isLoading: boolean;
  error: string | null;
  setActiveWorkspaceId: (id: string) => void;
  switchWorkspace: (id: string) => Promise<void>;
  fetchWorkspaces: () => Promise<void>;
  initialize: () => Promise<void>;
  addWorkspace: (workspace: WorkspaceItem) => void;
}

const WORKSPACE_STORAGE_KEY = 'lifeos_active_workspace_id';

export const useActiveWorkspaceStore = create<ActiveWorkspaceState>((set, get) => ({
  activeWorkspaceId: 'default',
  availableWorkspaces: [{ id: 'default', name: 'Personal Workspace', type: 'Personal', isDefault: true, role: 'OWNER' }],
  isLoading: false,
  error: null,

  setActiveWorkspaceId: (id: string) => {
    set({ activeWorkspaceId: id });
    storageAdapter.set(WORKSPACE_STORAGE_KEY, id);
  },

  switchWorkspace: async (id: string) => {
    const { activeWorkspaceId, setActiveWorkspaceId } = get();
    if (id === activeWorkspaceId) return;

    setActiveWorkspaceId(id);
    try {
      const { usePersonalIntelligenceStore } = require('../intelligence/PersonalIntelligenceStore');
      usePersonalIntelligenceStore.getState().invalidate();
    } catch {
      // Non-blocking
    }
  },

  fetchWorkspaces: async () => {
    try {
      set({ isLoading: true, error: null });
      const res = await apiClient.get<{ success: boolean; data: WorkspaceItem[] }>('/workspaces');
      if (res.data?.success && Array.isArray(res.data.data)) {
        set({ availableWorkspaces: res.data.data });
      }
    } catch (err: any) {
      set({ error: err?.message || 'Failed to load workspaces' });
    } finally {
      set({ isLoading: false });
    }
  },

  initialize: async () => {
    const saved = await storageAdapter.get<string>(WORKSPACE_STORAGE_KEY);
    if (saved) {
      set({ activeWorkspaceId: saved });
    }
    await get().fetchWorkspaces();
  },

  addWorkspace: (workspace: WorkspaceItem) => {
    set((state) => ({
      availableWorkspaces: [...state.availableWorkspaces, workspace],
    }));
  },
}));
