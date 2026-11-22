import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * UI choices that should survive a reload. Server data stays in TanStack Query.
 * - mode: what the heatmap shows ('salah' | 'quran' | 'sadaqah')
 * - theme: 'system' follows the computer's setting, or 'light' | 'dark'
 */
export const useUiStore = create(
  persist(
    (set) => ({
      mode: 'salah',
      setMode: (mode) => set({ mode }),

      theme: 'system',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'deenlog-ui' }
  )
);