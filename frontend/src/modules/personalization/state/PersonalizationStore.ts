import { create } from 'zustand';

interface PersonalizationState {
  isPersonalizationEnabled: boolean;
  temporaryOverrides: Record<string, any>;
  setPersonalizationEnabled: (enabled: boolean) => void;
  setTemporaryOverride: (key: string, value: any) => void;
  clearOverrides: () => void;
}

export const usePersonalizationStore = create<PersonalizationState>((set) => ({
  isPersonalizationEnabled: true,
  temporaryOverrides: {},
  setPersonalizationEnabled: (enabled) => set({ isPersonalizationEnabled: enabled }),
  setTemporaryOverride: (key, value) => set((state) => ({ 
    temporaryOverrides: { ...state.temporaryOverrides, [key]: value } 
  })),
  clearOverrides: () => set({ temporaryOverrides: {} })
}));
