import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * UI preferences, saved in localStorage under 'deenlog-ui'.
 * theme: 'dark' (default) or 'light'.
 */
export const useUiStore = create(
  persist(
    (set) => ({
      mode: 'salah',
      setMode: (mode) => set({ mode }),
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'deenlog-ui' },
  ),
);