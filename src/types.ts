export type ProjectCategory = 'Full Stack' | 'Frontend' | 'Backend' | 'Systems';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  tags: string[];
  liveUrl: string;
  company: string;
  region: string;
  role: string;
  year: string;
  features: string[];
  previewVariant:
    | 'headless-cms'
    | 'booking'
    | 'network'
    | 'directory'
    | 'corporate'
    | 'travel'
    | 'job-board'
    | 'ecommerce'
    | 'banking'
    | 'medical';
  relatedCount?: number;
}

export type WebsiteRegion =
  | 'UK Coach Network'
  | 'Flagship & Booking'
  | 'AU Bus Hire & Travel'
  | 'AU Regional Network'
  | 'Singapore (TINL)'
  | 'Myanmar (SSS & DataLink)'
  | 'Thailand (Phuket)';

export interface LiveWebsite {
  name: string;
  url: string;
  domain: string;
  region: WebsiteRegion;
  category: ProjectCategory;
  subGroup: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  author: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read?: boolean;
}

export interface Subscriber {
  id: string;
  email: string;
  date: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Frontend' | 'Backend' | 'DevOps & Cloud' | 'SEO & Core';
  icon: string;
  description: string;
}
