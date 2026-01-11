
export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  icon: string;
  price: string;
  features: string[];
  category: string;
  order: number;
  imageUrl?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  category: 'Weddings' | 'Corporate' | 'Social Media' | 'YouTube' | 'AI Video' | 'Creative';
  tools: string[];
  client?: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  metaTitle?: string;
  metaDescription?: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string;
  secondaryColor: string;
  darkModeDefault: boolean;
  footerText: string;
  googleAnalyticsId: string;
  metaPixelId: string;
  enableHeatmaps: boolean;
  enableButtonTracking: boolean;
  socialLinks: {
    instagram: string;
    youtube: string;
    tiktok: string;
    facebook: string;
    linkedin: string;
  };
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  serviceType?: string;
  timestamp: string;
  attachedFile?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
  socials?: {
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
}

export interface MediaFile {
  id: string;
  name: string;
  type: 'image' | 'video';
  size: string;
  url: string;
  uploadDate: string;
  isAIProcessed: boolean;
  status: 'Queued' | 'Uploading' | 'Processing' | 'Complete' | 'Failed';
  progress: number;
  tags: string[];
}
