import { create } from 'zustand';

export interface RecentlyViewedItem {
  entityType: string;
  entityId: string;
  title: string;
  subtitle?: string;
  workspaceId: string;
  viewedAt: string;
}

interface RecentlyViewedState {
  historyByWorkspace: Record<string, RecentlyViewedItem[]>;
  recordView: (item: Omit<RecentlyViewedItem, 'viewedAt'>) => void;
  getRecentForWorkspace: (workspaceId: string) => RecentlyViewedItem[];
  clearWorkspaceHistory: (workspaceId: string) => void;
}

const MAX_RECENT_ITEMS = 20;
const EMPTY_ITEMS: RecentlyViewedItem[] = [];

export const useRecentlyViewedStore = create<RecentlyViewedState>((set, get) => ({
  historyByWorkspace: {},

  recordView: ({ entityType, entityId, title, subtitle, workspaceId }) => {
    const ws = workspaceId || 'default';
    const current = get().historyByWorkspace[ws] || EMPTY_ITEMS;

    // Deduplicate existing entry for this entity
    const filtered = current.filter(
      (item) => !(item.entityType.toLowerCase() === entityType.toLowerCase() && item.entityId === entityId)
    );

    const newItem: RecentlyViewedItem = {
      entityType,
      entityId,
      title: title || `${entityType} item`,
      subtitle,
      workspaceId: ws,
      viewedAt: new Date().toISOString(),
    };

    const updated = [newItem, ...filtered].slice(0, MAX_RECENT_ITEMS);

    set((state) => ({
      historyByWorkspace: {
        ...state.historyByWorkspace,
        [ws]: updated,
      },
    }));
  },

  getRecentForWorkspace: (workspaceId: string) => {
    const ws = workspaceId || 'default';
    return get().historyByWorkspace[ws] || EMPTY_ITEMS;
  },

  clearWorkspaceHistory: (workspaceId: string) => {
    const ws = workspaceId || 'default';
    set((state) => ({
      historyByWorkspace: {
        ...state.historyByWorkspace,
        [ws]: EMPTY_ITEMS,
      },
    }));
  },
}));
