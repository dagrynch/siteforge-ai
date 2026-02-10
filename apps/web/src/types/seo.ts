export interface MetaData {
  title: string;
  description: string;
  keywords: string[];
  author: string;
  robots: string;
  canonical: string;
}

export interface OGData {
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
  ogType: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
}

export interface SEOData {
  meta: MetaData;
  og: OGData;
}

export type SEOTab = 'meta' | 'og' | 'preview';
