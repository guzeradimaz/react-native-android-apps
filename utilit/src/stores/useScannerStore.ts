import {create} from 'zustand';
import type {ScanPage, ScanFilter} from '@/types/scanner';

interface ScannerState {
  pages: ScanPage[];
  currentFilter: ScanFilter;

  addPage: (page: ScanPage) => void;
  removePage: (pageId: string) => void;
  updatePage: (pageId: string, updates: Partial<ScanPage>) => void;
  reorderPages: (pages: ScanPage[]) => void;
  setFilter: (filter: ScanFilter) => void;
  clearSession: () => void;
}

export const useScannerStore = create<ScannerState>()(set => ({
  pages: [],
  currentFilter: 'enhanced',

  addPage: page =>
    set(state => ({pages: [...state.pages, page]})),

  removePage: pageId =>
    set(state => ({
      pages: state.pages.filter(p => p.id !== pageId),
    })),

  updatePage: (pageId, updates) =>
    set(state => ({
      pages: state.pages.map(p =>
        p.id === pageId ? {...p, ...updates} : p,
      ),
    })),

  reorderPages: pages => set({pages}),

  setFilter: filter => set({currentFilter: filter}),

  clearSession: () => set({pages: [], currentFilter: 'enhanced'}),
}));
