## 1. Architecture Design

```mermaid
graph TB
    subgraph Frontend
        A[React Components] --> B[Pages]
        B --> C[Layout]
        C --> D[Router]
        D --> E[App]
    end
    
    subgraph State Management
        F[React Context] --> A
        G[LocalStorage] --> F
    end
    
    subgraph External Services
        H[GitHub API] --> A
        I[Unity WebGL Builds] --> B
    end
    
    subgraph Data Sources
        J[Markdown Files] --> B
        K[JSON Config] --> F
    end
    
    E --> L[Static Hosting]
```

## 2. Technology Description

- **Frontend**: React@18 + TypeScript + Vite@6
- **Styling**: TailwindCSS@3 + CSS Modules
- **Routing**: React Router DOM@6
- **Icons**: Lucide React
- **3D Preview**: Three.js (@react-three/fiber, @react-three/drei)
- **Code Highlighting**: Prism.js / react-syntax-highlighter
- **GitHub API**: Octokit
- **Build Tool**: Vite
- **Hosting**: GitHub Pages / Vercel

## 3. Route Definitions

| Route | Purpose | Component |
|-------|---------|-----------|
| / | 首页 | HomePage |
| /works | 作品集页面 | WorksPage |
| /works/:id | 项目详情页面 | WorkDetailPage |
| /games | 游戏试玩页面 | GamesPage |
| /games/:id | 游戏试玩详情 | GameDetailPage |
| /articles | 技术文档页面 | ArticlesPage |
| /articles/:id | 文章详情页面 | ArticleDetailPage |
| /github | GitHub知识库页面 | GitHubPage |
| /github/:repo | 仓库详情页面 | RepoDetailPage |
| /about | 关于页面 | AboutPage |

## 4. API Definitions

### 4.1 GitHub API Integration
```typescript
interface Repository {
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

interface GetReposResponse {
  data: Repository[];
}
```

### 4.2 Local Data Models

```typescript
interface Project {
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

interface Game {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  webglUrl: string;
  controls: string;
  genre: string;
}

interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  readTime: number;
}
```

## 5. Server Architecture Diagram (None)

本项目为纯静态站点，无需后端服务器。数据通过以下方式获取：
- Markdown 文件存储文章内容
- JSON 配置文件存储项目和游戏数据
- GitHub API 获取仓库信息（客户端调用）

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
    PROJECT ||--o{ IMAGE : contains
    GAME ||--o{ SCREENSHOT : has
    ARTICLE ||--o{ TAG : has
    ARTICLE ||--|{ CATEGORY : belongs_to
    
    PROJECT {
        string id PK
        string title
        string description
        string type
        string thumbnail
        string[] techStack
        string githubUrl
        string demoUrl
    }
    
    IMAGE {
        string id PK
        string projectId FK
        string url
    }
    
    GAME {
        string id PK
        string title
        string description
        string thumbnail
        string webglUrl
        string controls
        string genre
    }
    
    ARTICLE {
        string id PK
        string title
        string description
        string content
        string category
        string[] tags
        string date
        number readTime
    }
    
    CATEGORY {
        string name PK
        string description
    }
    
    TAG {
        string name PK
    }
```

### 6.2 Data Structure

```
src/
├── data/
│   ├── projects.json
│   ├── games.json
│   ├── categories.json
│   └── articles/
│       ├── article-1.md
│       ├── article-2.md
│       └── ...
├── components/
│   ├── layout/
│   ├── hero/
│   ├── works/
│   ├── games/
│   ├── articles/
│   ├── github/
│   └── common/
├── pages/
│   ├── HomePage.tsx
│   ├── WorksPage.tsx
│   ├── WorkDetailPage.tsx
│   ├── GamesPage.tsx
│   ├── GameDetailPage.tsx
│   ├── ArticlesPage.tsx
│   ├── ArticleDetailPage.tsx
│   ├── GitHubPage.tsx
│   ├── RepoDetailPage.tsx
│   └── AboutPage.tsx
├── hooks/
├── utils/
└── App.tsx
```

### 6.3 Configuration

```typescript
interface SiteConfig {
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
```