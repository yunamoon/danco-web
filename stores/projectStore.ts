import { create } from 'zustand';

interface Project {
  id: string;
  name: string;
  progress: number;
  memo: string;
}

interface ProjectStore {
  projects: Project[];
  addProject: (project: Project) => void;
  updateProgress: (id: string, progress: number) => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [],
  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  updateProgress: (id, progress) =>
    set((state) => ({
      projects: state.projects.map((p) => (p.id === id ? { ...p, progress } : p)),
    })),
}));
