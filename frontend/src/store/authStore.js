import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { loginApi, meApi } from '../api/auth';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      loading: false,
      error: null,
      login: async (credentials) => {
        set({ loading: true, error: null });
        try {
          const { data } = await loginApi(credentials);
          set({ user: data.user, token: data.token, loading: false });
          return { success: true };
        } catch (error) {
          set({ error: error.response?.data?.message || 'Login failed', loading: false });
          return { success: false };
        }
      },
      fetchMe: async () => {
        try {
          const { data } = await meApi();
          set({ user: data.user });
        } catch (error) {
          set({ user: null, token: null });
        }
      },
      logout: () => set({ user: null, token: null })
    }),
    { name: 'auth-storage' }
  )
);
