import type { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  title: 'Unity Dev Blog',
  subtitle: '游戏开发作品集与技术分享',
  description: 'Unity 游戏开发作品集、技术博客、GitHub知识库',
  author: 'JimryYchao',
  githubUsername: 'JimryYchao',
  socialLinks: {
    github: 'https://github.com/JimryYchao',
    twitter: 'https://twitter.com/JimryYchao',
    linkedin: 'https://linkedin.com/in/JimryYchao',
    email: 'mailto:jimry@example.com',
  },
  navLinks: [
    { name: '首页', href: '/' },
    { name: '作品集', href: '/works' },
    { name: '游戏试玩', href: '/games' },
    { name: '技术文档', href: '/articles' },
    { name: 'GitHub', href: '/github' },
    { name: '关于', href: '/about' },
  ],
};
