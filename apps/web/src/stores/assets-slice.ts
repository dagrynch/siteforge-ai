import type { StateCreator } from 'zustand';
import type { Asset } from '@/types';
import type { StoreState } from './index';

export type AssetViewMode = 'grid' | 'list';

export interface AssetsSlice {
  assets: Asset[];
  assetsViewMode: AssetViewMode;
  assetsLoading: boolean;
  setAssets: (assets: Asset[]) => void;
  setAssetsViewMode: (mode: AssetViewMode) => void;
  fetchAssets: (projectId: string) => Promise<void>;
  uploadAsset: (projectId: string, file: File) => Promise<void>;
  deleteAsset: (id: string) => Promise<void>;
}

export const createAssetsSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  AssetsSlice
> = (set) => ({
  assets: [],
  assetsViewMode: 'grid',
  assetsLoading: false,
  setAssets: (assets) =>
    set((state) => {
      state.assets = assets;
    }),
  setAssetsViewMode: (mode) =>
    set((state) => {
      state.assetsViewMode = mode;
    }),
  fetchAssets: async (_projectId) => {
    set((state) => {
      state.assetsLoading = true;
    });
    // TODO: Supabase fetch
    set((state) => {
      state.assetsLoading = false;
    });
  },
  uploadAsset: async (_projectId, _file) => {
    // TODO: Supabase storage upload
  },
  deleteAsset: async (_id) => {
    // TODO: Supabase delete
  },
});
