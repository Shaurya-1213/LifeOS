import { create } from 'zustand';

interface SyncState {
  isOnline: boolean;
  setOnline: (status: boolean) => void;
  pendingOperations: any[];
  addOperation: (op: any) => void;
  clearOperations: () => void;
}

export const useSyncStore = create<SyncState>((set: any) => ({
  isOnline: true, // Stub
  setOnline: (status) => set({ isOnline: status }),
  pendingOperations: [],
  addOperation: (op) => set((state: any) => ({ pendingOperations: [...state.pendingOperations, op] })),
  clearOperations: () => set({ pendingOperations: [] })
}));
