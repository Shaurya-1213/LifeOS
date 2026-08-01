import { create } from 'zustand';

interface WorkflowState {
  selectedCategory: string;
  setCategory: (category: string) => void;
}

export const useWorkflowStore = create<WorkflowState>((set) => ({
  selectedCategory: 'All',
  setCategory: (category) => set({ selectedCategory: category })
}));
