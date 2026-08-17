import { create } from 'zustand';
import { SyncQueue } from './SyncQueue';

interface SyncState {
  isOnline: boolean;
  isSyncing: boolean;
  pendingCount: number;
  failedCount: number;
  lastSyncAt: string | null;
  lastSyncError: string | null;
  unresolvedConflictCount: number;

  setOnline: (status: boolean) => void;
  setSyncing: (status: boolean) => void;
  updateCounts: () => void;
  setLastSync: (time: string, error?: string | null) => void;
  setConflictCount: (count: number) => void;
}

export const useSyncStore = create<SyncState>((set) => ({
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  isSyncing: false,
  pendingCount: 0,
  failedCount: 0,
  lastSyncAt: null,
  lastSyncError: null,
  unresolvedConflictCount: 0,

  setOnline: (status) => set({ isOnline: status }),
  setSyncing: (status) => set({ isSyncing: status }),
  updateCounts: () => {
    const counts = SyncQueue.getCount();
    set({ pendingCount: counts.pending, failedCount: counts.failed });
  },
  setLastSync: (time, error = null) => set({ lastSyncAt: time, lastSyncError: error }),
  setConflictCount: (count) => set({ unresolvedConflictCount: count }),
}));
