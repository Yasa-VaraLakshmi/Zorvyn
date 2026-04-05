import { create } from 'zustand';
import { fetchRecords, createRecord, updateRecord, deleteRecord } from '../api/records';

const defaultFilters = {
  page: 1,
  limit: 10,
  type: '',
  category: '',
  startDate: '',
  endDate: '',
  search: '',
  sort: 'latest'
};

export const useRecordsStore = create((set, get) => ({
  records: [],
  pagination: { page: 1, pages: 1, total: 0, limit: 10 },
  summary: { filteredIncome: 0, filteredExpense: 0, count: 0 },
  filters: defaultFilters,
  loading: false,
  error: null,
  fetch: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await fetchRecords(get().filters);
      set({
        records: data.data,
        pagination: data.pagination,
        summary: data.summary,
        loading: false
      });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to load records', loading: false });
    }
  },
  setFilters: (updates) => set({ filters: { ...get().filters, ...updates } }),
  resetFilters: () => set({ filters: defaultFilters }),
  add: async (payload) => {
    await createRecord(payload);
    await get().fetch();
  },
  edit: async (id, payload) => {
    await updateRecord(id, payload);
    await get().fetch();
  },
  remove: async (id) => {
    await deleteRecord(id);
    await get().fetch();
  }
}));
