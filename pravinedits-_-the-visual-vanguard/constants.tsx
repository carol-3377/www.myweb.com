
import { SiteSettings, Service, PortfolioItem, BlogPost, TeamMember } from './types';

export const INITIAL_SETTINGS: SiteSettings = {
  siteName: 'pravinedits',
  tagline: 'Precision in Every Pixel. Power in Every Frame.',
  logoUrl: 'https://picsum.photos/200/50',
  faviconUrl: 'https://picsum.photos/32/32',
  primaryColor: '#3b82f6', // Electric Blue
  secondaryColor: '#121212', // Deep Charcoal
  darkModeDefault: true,
  footerText: 'The creative vanguard of AI-assisted visual production. We blend human artistry with machine intelligence to define the next era of content.',
  googleAnalyticsId: 'G-77XQ9L2P',
  metaPixelId: '1029384756',
  enableHeatmaps: false,
  enableButtonTracking: true,
  socialLinks: {
    instagram: 'https://instagram.com/pravinedits',
    youtube: 'https://youtube.com/@pravinedits',
    tiktok: 'https://tiktok.com/@pravinedits',
    facebook: 'https://facebook.com/pravinedits',
    linkedin: 'https://linkedin.com/company/pravinedits',
  },
};

export const INITIAL_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Neural Retouching (Standard)',
    description: 'Precision skin work and lighting matching for portraits.',
    longDescription: 'High-end professional retouching using bespoke AI-enhanced workflows to deliver flawless images for social media and basic corporate use.',
    icon: 'Wand2',
    price: '$49/image',
    features: ['High-Frequency Separation', 'Basic Color Grading', '24h Delivery', 'Object Removal'],
    category: 'Photo',
    order: 1,
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2000&auto=format&fit=crop',
  },
  {
    id: 's2',
    name: 'Editorial Masterclass',
    description: 'Magazine-grade retouching for high-fashion spreads.',
    longDescription: 'Our signature retouching service for commercial campaigns and high-fashion spreads. Includes full environment matching and complex generative fill restoration.',
    icon: 'Sparkles',
    price: '$199/image',
    features: ['Pore-Preserved Synthesis', 'Dynamic Environment Grading', 'Unlimited Revisions', 'PSD Deliverables'],
    category: 'Photo',
    order: 2,
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2076&auto=format&fit=crop',
  },
  {
    id: 's3',
    name: 'Generative Video Lab',
    description: 'Cinematic AI video production from scripts or images.',
    longDescription: 'Our creative lab uses state-of-the-art diffusion models like Veo 3.1 to generate realistic and artistic video content for brands.',
    icon: 'BrainCircuit',
    price: 'From $499',
    features: ['VEO-3 Motion Synthesis', 'Text-to-Cinematic 4K', 'Character Consistency', 'Dynamic Scene Extension'],
    category: 'Video',
    order: 3,
    imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 's4',
    name: 'AI Brand Concierge',
    description: 'Full-service AI content strategy and asset generation.',
    longDescription: 'A monthly retainer service providing your brand with a dedicated creative director and a full suite of AI-generated assets, from social reels to campaign hero shots.',
    icon: 'Zap',
    price: '$2,499/mo',
    features: ['Dedicated Account Lead', '60 Monthly Assets', 'Custom Model Training', 'Brand Voice Alignment'],
    category: 'Agency',
    order: 4,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
  }
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Neon Horizon',
    description: 'Experimental AI video for a sci-fi short.',
    longDescription: 'Synthesized using Veo-3.1-Fast to create a seamless journey through a neon-lit cyberpunk metropolis.',
    imageUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop',
    category: 'AI Video',
    tools: ['Gemini 3', 'Veo', 'DaVinci Resolve'],
    date: 'Dec 2024',
  },
  {
    id: 'p2',
    title: 'Luxe Editorial',
    description: 'Fashion shoot retouching for "Vogue Concept".',
    longDescription: 'Applied neural skin restoration and lighting normalization across 24 high-fashion spreads.',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2076&auto=format&fit=crop',
    category: 'Corporate',
    tools: ['Neural Filters', 'Photoshop'],
    date: 'Nov 2024',
  },
  {
    id: 'p3',
    title: 'Architectural Dreams',
    description: 'Generating unreal architectural concepts.',
    longDescription: 'Used text-to-image prompting to visualize impossible buildings for a modern architecture firm.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    category: 'Creative',
    tools: ['Gemini 3 Pro', 'Midjourney'],
    date: 'Oct 2024',
  }
];

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'How Veo 3.1 is Changing Video Marketing',
    slug: 'veo-marketing-future',
    excerpt: 'The barrier to cinematic content is dissolving. Discover how generative video is empowering brands.',
    content: 'Long form content exploring the impact of generative video on ROI and creative speed...',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop',
    author: 'Pravine K.',
    date: '2024-12-28',
    category: 'Industry',
    tags: ['AI', 'Video', 'Marketing'],
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 't1',
    name: 'Pravine K.',
    role: 'Creative Director & Founder',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
    bio: 'Merging high-end photography roots with deep-tech AI integration.',
    socials: {
      instagram: 'https://instagram.com/pravinedits',
      linkedin: 'https://linkedin.com/in/pravine',
      youtube: 'https://youtube.com/@pravinedits'
    }
  },
];
