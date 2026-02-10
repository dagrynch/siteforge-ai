export interface Project {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  domain: string | null;
  favicon: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProjectInput {
  name: string;
  description?: string;
}
