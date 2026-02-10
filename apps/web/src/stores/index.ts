import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { createProjectSlice, type ProjectSlice } from './project-slice';
import { createPagesSlice, type PagesSlice } from './pages-slice';
import { createSEOSlice, type SEOSlice } from './seo-slice';
import { createAssetsSlice, type AssetsSlice } from './assets-slice';
import { createUISlice, type UISlice } from './ui-slice';

export type StoreState = ProjectSlice & PagesSlice & SEOSlice & AssetsSlice & UISlice;

export const useStore = create<StoreState>()(
  devtools(
    immer(
      persist(
        (...a) => ({
          ...createProjectSlice(...a),
          ...createPagesSlice(...a),
          ...createSEOSlice(...a),
          ...createAssetsSlice(...a),
          ...createUISlice(...a),
        }),
        {
          name: 'siteforge-store',
          partialize: (state) => ({
            panelSizes: state.panelSizes,
            previewDevice: state.previewDevice,
            editorMode: state.editorMode,
            assetsViewMode: state.assetsViewMode,
          }),
        },
      ),
    ),
  ),
);
