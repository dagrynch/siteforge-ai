import type { StateCreator } from 'zustand';
import type { Page, CreatePageInput } from '@/types';
import type { StoreState } from './index';

export interface PagesSlice {
  pages: Page[];
  currentPage: Page | null;
  generatedHTML: string;
  generatedCSS: string;
  pagesLoading: boolean;
  setCurrentPage: (page: Page | null) => void;
  setPages: (pages: Page[]) => void;
  setGeneratedHTML: (html: string) => void;
  setGeneratedCSS: (css: string) => void;
  fetchPages: (projectId: string) => Promise<void>;
  createPage: (input: CreatePageInput) => Promise<void>;
  updatePage: (id: string, updates: Partial<Page>) => Promise<void>;
  deletePage: (id: string) => Promise<void>;
}

export const createPagesSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  PagesSlice
> = (set) => ({
  pages: [],
  currentPage: null,
  generatedHTML: '',
  generatedCSS: '',
  pagesLoading: false,
  setCurrentPage: (page) =>
    set((state) => {
      state.currentPage = page;
    }),
  setPages: (pages) =>
    set((state) => {
      state.pages = pages;
    }),
  setGeneratedHTML: (html) =>
    set((state) => {
      state.generatedHTML = html;
    }),
  setGeneratedCSS: (css) =>
    set((state) => {
      state.generatedCSS = css;
    }),
  fetchPages: async (_projectId) => {
    set((state) => {
      state.pagesLoading = true;
    });
    // TODO: Supabase fetch
    set((state) => {
      state.pagesLoading = false;
    });
  },
  createPage: async (_input) => {
    // TODO: Supabase insert
  },
  updatePage: async (_id, _updates) => {
    // TODO: Supabase update
  },
  deletePage: async (_id) => {
    // TODO: Supabase delete
  },
});
