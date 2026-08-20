import { create } from 'zustand';
import { apiClient } from '../api/client';

export type CaptureType = 'TASK' | 'EXPENSE' | 'MEMORY' | 'NOTE' | 'ACTIVITY' | 'CONTACT' | 'FOOD' | 'TRIP_ITEM';

export interface QuickCapturePayload {
  type: CaptureType;
  title: string;
  category?: string;
  amount?: number;
  notes?: string;
  priority?: string;
  dueDate?: string;
  workspaceId?: string;
}

interface QuickCaptureState {
  isOpen: boolean;
  activeType: CaptureType;
  isSubmitting: boolean;
  error: string | null;
  lastCapturedItem: any | null;
  open: (type?: CaptureType) => void;
  close: () => void;
  setType: (type: CaptureType) => void;
  submit: (payload: QuickCapturePayload) => Promise<boolean>;
}

export const useQuickCaptureStore = create<QuickCaptureState>((set, get) => ({
  isOpen: false,
  activeType: 'TASK',
  isSubmitting: false,
  error: null,
  lastCapturedItem: null,

  open: (type: CaptureType = 'TASK') => {
    set({ isOpen: true, activeType: type, error: null });
  },

  close: () => {
    set({ isOpen: false, isSubmitting: false, error: null });
  },

  setType: (type: CaptureType) => {
    set({ activeType: type, error: null });
  },

  submit: async (payload: QuickCapturePayload) => {
    const { isSubmitting } = get();
    if (isSubmitting) return false; // Duplicate submission protection

    try {
      set({ isSubmitting: true, error: null });

      let endpoint = '/productivity/tasks';
      let body: any = {};

      switch (payload.type) {
        case 'TASK':
          endpoint = '/productivity/tasks';
          body = {
            title: payload.title,
            category: payload.category || 'General',
            priority: payload.priority || 'MEDIUM',
            status: 'TODO',
            dueDate: payload.dueDate || new Date().toISOString(),
            notes: payload.notes
          };
          break;
        case 'EXPENSE':
          endpoint = '/finance/payments';
          body = {
            reason: payload.title,
            amount: payload.amount || 0,
            category: payload.category || 'General',
            paymentMethod: 'Cash',
            date: payload.dueDate || new Date().toISOString(),
            notes: payload.notes
          };
          break;
        case 'MEMORY':
          endpoint = '/memories/memory';
          body = {
            title: payload.title,
            description: payload.notes || payload.title,
            visibility: 'Private',
            date: new Date().toISOString()
          };
          break;
        case 'ACTIVITY':
          endpoint = '/activity';
          body = {
            action: 'CREATED',
            entityType: payload.category || 'QuickCapture',
            description: payload.title
          };
          break;
        default:
          endpoint = '/productivity/tasks';
          body = {
            title: payload.title,
            category: payload.category || 'General',
            priority: 'MEDIUM',
            status: 'TODO'
          };
      }

      const res = await apiClient.post<{ success: boolean; data: any }>(endpoint, body);
      if (res.data?.success) {
        set({ lastCapturedItem: res.data.data, isOpen: false, isSubmitting: false });
        return true;
      } else {
        set({ error: 'Failed to capture item', isSubmitting: false });
        return false;
      }
    } catch (err: any) {
      set({ error: err?.message || 'Error capturing item', isSubmitting: false });
      return false;
    }
  }
}));
