import type { StateCreator } from 'zustand';
import type { SEOData, MetaData, OGData, SEOTab } from '@/types';
import type { StoreState } from './index';

const defaultSEOData: SEOData = {
  meta: {
    title: '',
    description: '',
    keywords: [],
    author: '',
    robots: 'index, follow',
    canonical: '',
  },
  og: {
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    ogUrl: '',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
  },
};

export interface SEOSlice {
  seoData: SEOData;
  seoScore: number;
  seoTab: SEOTab;
  setSEOData: (data: SEOData) => void;
  updateMeta: (meta: Partial<MetaData>) => void;
  updateOG: (og: Partial<OGData>) => void;
  setSEOScore: (score: number) => void;
  setSEOTab: (tab: SEOTab) => void;
}

export const createSEOSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  SEOSlice
> = (set) => ({
  seoData: defaultSEOData,
  seoScore: 0,
  seoTab: 'meta',
  setSEOData: (data) =>
    set((state) => {
      state.seoData = data;
    }),
  updateMeta: (meta) =>
    set((state) => {
      Object.assign(state.seoData.meta, meta);
    }),
  updateOG: (og) =>
    set((state) => {
      Object.assign(state.seoData.og, og);
    }),
  setSEOScore: (score) =>
    set((state) => {
      state.seoScore = score;
    }),
  setSEOTab: (tab) =>
    set((state) => {
      state.seoTab = tab;
    }),
});
