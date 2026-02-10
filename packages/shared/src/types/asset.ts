export interface Asset {
  id: string;
  projectId: string;
  name: string;
  url: string;
  type: 'image' | 'video' | 'document' | 'other';
  size: number;
  createdAt: string;
}
