import {create }from 'zustand';
import { persist } from 'zustand/middleware';


export const useUiStore = create(persist( (set)=>({

    mode: 'salah',
    setMode: (mode) => set({ mode }),

    }), { name: 'deenlog-ui' }));