import { create } from 'zustand';
import { storageAdapter } from '../storage/StorageAdapter';

interface FeedbackPreferenceState {
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  criticalAlertsOverride: boolean;

  setHapticsEnabled: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  initialize: () => Promise<void>;
}

const STORAGE_KEY = 'lifeos_feedback_preferences';

export const useFeedbackPreferenceStore = create<FeedbackPreferenceState>((set, get) => ({
  hapticsEnabled: true,
  soundEnabled: false, // Default off per user guidelines
  criticalAlertsOverride: true,

  setHapticsEnabled: (enabled) => {
    set({ hapticsEnabled: enabled });
    storageAdapter.set(STORAGE_KEY, {
      hapticsEnabled: enabled,
      soundEnabled: get().soundEnabled,
      criticalAlertsOverride: get().criticalAlertsOverride,
    });
  },

  setSoundEnabled: (enabled) => {
    set({ soundEnabled: enabled });
    storageAdapter.set(STORAGE_KEY, {
      hapticsEnabled: get().hapticsEnabled,
      soundEnabled: enabled,
      criticalAlertsOverride: get().criticalAlertsOverride,
    });
  },

  initialize: async () => {
    const saved = await storageAdapter.get<{
      hapticsEnabled?: boolean;
      soundEnabled?: boolean;
      criticalAlertsOverride?: boolean;
    }>(STORAGE_KEY);
    if (saved) {
      set({
        hapticsEnabled: saved.hapticsEnabled ?? true,
        soundEnabled: saved.soundEnabled ?? false,
        criticalAlertsOverride: saved.criticalAlertsOverride ?? true,
      });
    }
  },
}));
