import type { StateCreator } from 'zustand';
import type { Project, CreateProjectInput } from '@/types';
import type { StoreState } from './index';

export interface ProjectSlice {
  currentProject: Project | null;
  projects: Project[];
  projectsLoading: boolean;
  setCurrentProject: (project: Project | null) => void;
  setProjects: (projects: Project[]) => void;
  fetchProjects: () => Promise<void>;
  createProject: (input: CreateProjectInput) => Promise<void>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
}

export const createProjectSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  ProjectSlice
> = (set) => ({
  currentProject: null,
  projects: [],
  projectsLoading: false,
  setCurrentProject: (project) =>
    set((state) => {
      state.currentProject = project;
    }),
  setProjects: (projects) =>
    set((state) => {
      state.projects = projects;
    }),
  fetchProjects: async () => {
    set((state) => {
      state.projectsLoading = true;
    });
    // TODO: Supabase fetch
    set((state) => {
      state.projectsLoading = false;
    });
  },
  createProject: async (_input) => {
    // TODO: Supabase insert
  },
  updateProject: async (_id, _updates) => {
    // TODO: Supabase update
  },
  deleteProject: async (_id) => {
    // TODO: Supabase delete
  },
});
