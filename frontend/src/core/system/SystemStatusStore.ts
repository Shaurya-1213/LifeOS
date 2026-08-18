import { create } from 'zustand';

export interface SystemStatusState {
  isOnline: boolean;
  syncStatus: 'OPERATIONAL' | 'SYNCING' | 'CONFLICT' | 'OFFLINE';
  automationState: 'ENABLED' | 'PAUSED' | 'DRAINING';
  pendingConflictsCount: number;
  failedAutomationsCount: number;
  deadLetterCount: number;
  pendingConfirmationsCount: number;
  setOnline: (online: boolean) => void;
  setSyncStatus: (status: 'OPERATIONAL' | 'SYNCING' | 'CONFLICT' | 'OFFLINE') => void;
  setAutomationState: (state: 'ENABLED' | 'PAUSED' | 'DRAINING') => void;
  setCounts: (counts: {
    pendingConflicts?: number;
    failedAutomations?: number;
    deadLetter?: number;
    pendingConfirmations?: number;
  }) => void;
}

export const useSystemStatusStore = create<SystemStatusState>((set) => ({
  isOnline: true,
  syncStatus: 'OPERATIONAL',
  automationState: 'ENABLED',
  pendingConflictsCount: 0,
  failedAutomationsCount: 0,
  deadLetterCount: 0,
  pendingConfirmationsCount: 0,

  setOnline: (isOnline) => set({ isOnline }),
  setSyncStatus: (syncStatus) => set({ syncStatus }),
  setAutomationState: (automationState) => set({ automationState }),
  setCounts: (counts) =>
    set((state) => ({
      pendingConflictsCount: counts.pendingConflicts !== undefined ? counts.pendingConflicts : state.pendingConflictsCount,
      failedAutomationsCount: counts.failedAutomations !== undefined ? counts.failedAutomations : state.failedAutomationsCount,
      deadLetterCount: counts.deadLetter !== undefined ? counts.deadLetter : state.deadLetterCount,
      pendingConfirmationsCount: counts.pendingConfirmations !== undefined ? counts.pendingConfirmations : state.pendingConfirmationsCount,
    })),
}));
