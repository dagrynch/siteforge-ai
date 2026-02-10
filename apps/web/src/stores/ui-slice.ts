import type { StateCreator } from 'zustand';
import type { StoreState } from './index';

export type PreviewDevice = 'desktop' | 'tablet' | 'mobile';
export type EditorMode = 'visual' | 'code';

export interface UISlice {
  panelSizes: [number, number, number];
  activeTab: string;
  previewDevice: PreviewDevice;
  editorMode: EditorMode;
  modals: Record<string, boolean>;
  setPanelSizes: (sizes: [number, number, number]) => void;
  setActiveTab: (tab: string) => void;
  setPreviewDevice: (device: PreviewDevice) => void;
  setEditorMode: (mode: EditorMode) => void;
  openModal: (id: string) => void;
  closeModal: (id: string) => void;
}

export const createUISlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  UISlice
> = (set) => ({
  panelSizes: [25, 50, 25],
  activeTab: 'meta',
  previewDevice: 'desktop',
  editorMode: 'visual',
  modals: {},
  setPanelSizes: (sizes) =>
    set((state) => {
      state.panelSizes = sizes;
    }),
  setActiveTab: (tab) =>
    set((state) => {
      state.activeTab = tab;
    }),
  setPreviewDevice: (device) =>
    set((state) => {
      state.previewDevice = device;
    }),
  setEditorMode: (mode) =>
    set((state) => {
      state.editorMode = mode;
    }),
  openModal: (id) =>
    set((state) => {
      state.modals[id] = true;
    }),
  closeModal: (id) =>
    set((state) => {
      state.modals[id] = false;
    }),
});
