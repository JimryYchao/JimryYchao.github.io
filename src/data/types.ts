export interface Project {
  id: string;
  title: string;
  description: string;
  type: '2d' | '3d' | 'vr' | 'tool';
  thumbnail: string;
  images: string[];
  videoUrl?: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  webglUrl: string;
  controls: string;
  genre: string;
}

export interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  readTime: number;
}

export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  language: string;
  topics: string[];
  updated_at: string;
}

export interface SiteConfig {
  title: string;
  subtitle: string;
  description: string;
  author: string;
  githubUsername: string;
  socialLinks: {
    github: string;
    twitter: string;
    linkedin: string;
    email: string;
  };
  navLinks: {
    name: string;
    href: string;
  }[];
}
