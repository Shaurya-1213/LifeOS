import { create } from 'zustand';

interface SecurityState {
  isLockScreenVisible: boolean;
  lastActiveTimestamp: number;
  requireBiometrics: boolean;
  setLockScreenVisible: (visible: boolean) => void;
  updateActivity: () => void;
  setRequireBiometrics: (required: boolean) => void;
}

export const useSecurityStore = create<SecurityState>((set: any) => ({
  isLockScreenVisible: false,
  lastActiveTimestamp: Date.now(),
  requireBiometrics: false,

  setLockScreenVisible: (visible) => set({ isLockScreenVisible: visible }),
  updateActivity: () => set({ lastActiveTimestamp: Date.now() }),
  setRequireBiometrics: (required) => set({ requireBiometrics: required }),
}));
