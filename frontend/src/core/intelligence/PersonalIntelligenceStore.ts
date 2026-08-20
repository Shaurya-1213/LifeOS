import { create } from 'zustand';
import { apiClient } from '../api/client';

export interface FocusItem {
  id: string;
  category: string;
  title: string;
  reason: string;
  priority: string;
  dueAt?: string;
  action?: string;
  deepLink?: string;
}

export interface DailyPlan {
  date: string;
  greeting: string;
  summary: string;
  items: FocusItem[];
  completedCount: number;
  totalCount: number;
  completionRate: number;
}

export interface AutomationOpportunityItem {
  id: string;
  title: string;
  description: string;
  triggerType: string;
  suggestedAction: string;
  confidence: number;
  requiresConfirmation: boolean;
  domain: string;
}

export interface PersonalIntelligenceState {
  personalState: any | null;
  dailyPlan: DailyPlan | null;
  focusItems: FocusItem[];
  attentionItems: any | null;
  opportunities: AutomationOpportunityItem[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: number | null;
  fetchPersonalState: () => Promise<void>;
  fetchDailyPlan: () => Promise<void>;
  fetchFocusItems: () => Promise<void>;
  fetchOpportunities: () => Promise<void>;
  fetchAttention: () => Promise<void>;
  invalidate: () => void;
}

export const usePersonalIntelligenceStore = create<PersonalIntelligenceState>((set, get) => ({
  personalState: null,
  dailyPlan: null,
  focusItems: [],
  attentionItems: null,
  opportunities: [],
  isLoading: false,
  error: null,
  lastUpdated: null,

  fetchPersonalState: async () => {
    try {
      set({ isLoading: true, error: null });
      const res = await apiClient.get<{ success: boolean; data: any }>('/intelligence/personal-state');
      if (res.data?.success) {
        set({ personalState: res.data.data, lastUpdated: Date.now() });
      }
    } catch (err: any) {
      set({ error: err?.message || 'Failed to load personal state' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchDailyPlan: async () => {
    try {
      set({ isLoading: true, error: null });
      const res = await apiClient.get<{ success: boolean; data: DailyPlan }>('/intelligence/daily-plan');
      if (res.data?.success) {
        set({ dailyPlan: res.data.data, lastUpdated: Date.now() });
      }
    } catch (err: any) {
      set({ error: err?.message || 'Failed to load daily plan' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchFocusItems: async () => {
    try {
      set({ isLoading: true, error: null });
      const res = await apiClient.get<{ success: boolean; data: { focusItems: FocusItem[] } }>('/intelligence/focus');
      if (res.data?.success) {
        set({ focusItems: res.data.data.focusItems || [], lastUpdated: Date.now() });
      }
    } catch (err: any) {
      set({ error: err?.message || 'Failed to load focus items' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchOpportunities: async () => {
    try {
      set({ isLoading: true, error: null });
      const res = await apiClient.get<{ success: boolean; data: AutomationOpportunityItem[] }>('/intelligence/opportunities');
      if (res.data?.success) {
        set({ opportunities: res.data.data || [], lastUpdated: Date.now() });
      }
    } catch (err: any) {
      set({ error: err?.message || 'Failed to load automation opportunities' });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchAttention: async () => {
    try {
      set({ isLoading: true, error: null });
      const res = await apiClient.get<{ success: boolean; data: any }>('/intelligence/attention');
      if (res.data?.success) {
        set({ attentionItems: res.data.data, lastUpdated: Date.now() });
      }
    } catch (err: any) {
      set({ error: err?.message || 'Failed to load attention items' });
    } finally {
      set({ isLoading: false });
    }
  },

  invalidate: () => {
    set({ lastUpdated: null });
  }
}));
