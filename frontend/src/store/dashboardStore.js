import { create } from 'zustand';
import { fetchSummary } from '../api/dashboard';

export const useDashboardStore = create((set) => ({
  summary: null,
  loading: false,
  error: null,
  load: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await fetchSummary();
      set({ summary: data, loading: false });
    } catch (error) {
      set({ error: 'Failed to load summary', loading: false });
    }
  }
}));
