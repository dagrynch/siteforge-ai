export type PageType =
  | 'home'
  | 'about'
  | 'contact'
  | 'blog'
  | 'blog-post'
  | 'portfolio'
  | 'services'
  | 'pricing'
  | 'faq'
  | 'testimonials'
  | 'team'
  | 'gallery'
  | 'landing'
  | 'custom';

export interface Page {
  id: string;
  projectId: string;
  name: string;
  slug: string;
  pageType: PageType;
  htmlContent: string | null;
  cssContent: string | null;
  isHomepage: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePageInput {
  projectId: string;
  name: string;
  slug: string;
  pageType: PageType;
  isHomepage?: boolean;
}
