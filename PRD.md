## 1. Product Overview

一个面向 Unity 游戏开发者的个人技术博客网站，用于展示游戏开发作品集、提供小游戏试玩入口、分享技术文档、集成 GitHub 知识库浏览功能。目标用户为游戏开发同行、潜在雇主、技术爱好者。

- 核心价值：打造个人技术品牌，展示专业能力，促进技术交流
- 差异化：融合 Unity 3D 作品展示与游戏试玩体验，集成 GitHub 知识体系

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| 访客 | 无需注册 | 浏览所有内容、试玩小游戏、查看 GitHub 仓库 |
| 管理员 | 本地配置 | 更新内容、管理作品展示 |

### 2.2 Feature Module
1. **首页**: Hero 区域、导航栏、精选作品集、最新文章、快速入口
2. **作品集页面**: Unity 项目卡片展示、项目详情、3D 模型预览
3. **游戏试玩页面**: 小游戏 iframe 嵌入、游戏列表、试玩统计
4. **技术文档页面**: 文章列表、分类筛选、文章详情、代码高亮
5. **GitHub 知识库页面**: 仓库列表、仓库详情、README 预览
6. **关于页面**: 个人简介、技能栈、联系方式、社交链接

### 2.3 Page Details

| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| 首页 | Hero Section | 动态背景、个人标签、CTA 按钮引导到作品集 |
| 首页 | Featured Works | 3-4 个精选 Unity 项目卡片，带封面图和简述 |
| 首页 | Latest Articles | 最近发布的 5 篇技术文章列表 |
| 首页 | Quick Links | 作品集、游戏试玩、技术文档、GitHub 四个快捷入口 |
| 作品集页面 | Project Grid | 瀑布流/网格布局展示所有 Unity 项目 |
| 作品集页面 | Project Filter | 按类型筛选（2D/3D/VR/工具） |
| 作品集页面 | Project Detail | 项目详情弹窗/页面，含介绍、技术栈、截图、视频链接 |
| 游戏试玩页面 | Game List | 可试玩小游戏列表，带封面和玩法说明 |
| 游戏试玩页面 | Game Player | iframe 嵌入 WebGL 游戏，支持全屏切换 |
| 技术文档页面 | Article List | 文章卡片列表，按分类/标签筛选 |
| 技术文档页面 | Article Detail | 文章阅读页，代码高亮、目录导航 |
| GitHub 知识库页面 | Repo List | GitHub 仓库列表，按星标排序 |
| GitHub 知识库页面 | Repo Detail | 仓库详情，README 渲染、统计信息 |
| 关于页面 | About Section | 个人介绍、职业经历、技术栈展示 |
| 关于页面 | Contact | 联系方式、社交平台链接、邮箱 |

## 3. Core Process

### 3.1 User Flow
1. 用户访问首页 → 浏览 Hero 和精选内容 → 点击感兴趣的项目/文章
2. 用户进入作品集页面 → 筛选项目类型 → 查看项目详情
3. 用户进入游戏试玩页面 → 选择游戏 → 进入试玩界面
4. 用户进入技术文档页面 → 筛选分类 → 阅读文章
5. 用户进入 GitHub 页面 → 浏览仓库 → 查看 README

### 3.2 Mermaid Flowchart
```mermaid
graph TD
    A[用户访问首页] --> B[浏览 Hero/精选作品/文章]
    B --> C{选择入口}
    C --> D[作品集页面]
    C --> E[游戏试玩页面]
    C --> F[技术文档页面]
    C --> G[GitHub知识库页面]
    
    D --> H[筛选项目类型]
    H --> I[查看项目详情]
    
    E --> J[选择小游戏]
    J --> K[进入试玩界面]
    
    F --> L[筛选分类/标签]
    L --> M[阅读文章详情]
    
    G --> N[浏览仓库列表]
    N --> O[查看仓库README]
```

## 4. User Interface Design

### 4.1 Design Style
- **主色调**: 深色主题 (#0d1117)，科技感蓝紫渐变 (#6366f1 → #8b5cf6)
- **强调色**: Unity 橙色 (#ff6b35) 作为点缀
- **按钮风格**: 圆角 (8px)、渐变背景、悬停发光效果
- **字体**: 无衬线字体 (Inter/Noto Sans)，代码使用等宽字体
- **布局**: 卡片式设计，分层阴影，深度感强
- **图标**: 线性图标 (Lucide React)，简洁现代

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| 首页 | Hero Section | 动态粒子背景、大标题、副标题、CTA按钮 |
| 首页 | Featured Works | 卡片式项目展示、hover缩放效果、标签分类 |
| 作品集页面 | Project Grid | 响应式网格布局、图片懒加载、加载动画 |
| 游戏试玩页面 | Game Player | iframe容器、全屏按钮、加载状态提示 |
| 技术文档页面 | Article Detail | 目录侧边栏、代码高亮块、阅读进度条 |
| GitHub 知识库页面 | Repo List | 仓库卡片、星标数、语言标签、描述 |

### 4.3 Responsiveness
- **Desktop-first** 设计，1200px+ 宽度
- **Tablet**: 768px-1199px，网格列数减少
- **Mobile**: <768px，单列布局，汉堡菜单导航
- **Touch优化**: 按钮最小点击区域 44px，手势支持

### 4.4 3D Scene Guidance (Optional)
- **作品集展示**: 可使用 three.js 渲染简单的 3D 模型预览
- **交互**: 模型旋转、缩放控制
- **性能**: 低多边形模型，纹理压缩
- **回退**: 不支持 WebGL 时显示静态图片