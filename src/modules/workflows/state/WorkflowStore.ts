import { create } from 'zustand';

interface WorkflowState {
  selectedCategory: string;
  setCategory: (category: string) => void;
}

export const useWorkflowStore = create<WorkflowState>((set: any) => ({
  selectedCategory: 'All',
  setCategory: (category: string) => set({ selectedCategory: category })
}));
