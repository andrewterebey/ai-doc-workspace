import { create } from 'zustand';

interface WorkspaceState {
  text: string;
  result: string;
  isLoading: boolean;
  setText: (text: string) => void;
  setResult: (result: string) => void;
  setLoading: (loading: boolean) => void;
}

export const useWorkspace = create<WorkspaceState>((set) => ({
  text: '',
  result: '',
  isLoading: false,
  setText: (text) => set({ text }),
  setResult: (result) => set({ result }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
