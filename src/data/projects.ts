import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 'space-shooter',
    title: '太空射击游戏',
    description: '一款基于 Unity 的3D太空射击游戏，包含完整的游戏循环、敌人生成系统、武器升级系统和排行榜功能。',
    type: '3d',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=space%20shooter%20game%20screenshot%20with%20spaceships%20and%20stars&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=space%20shooter%20game%20screenshot%20with%20spaceships%20and%20stars&image_size=landscape_16_9',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=space%20game%20ui%20hud%20with%20health%20bars&image_size=landscape_16_9',
    ],
    techStack: ['Unity', 'C#', 'ScriptableObjects', 'UI Toolkit'],
    githubUrl: 'https://github.com/example/space-shooter',
    demoUrl: '/games/space-shooter',
  },
  {
    id: 'pixel-adventure',
    title: '像素冒险游戏',
    description: '2D像素风格冒险游戏，拥有精美的像素艺术、流畅的动画和丰富的关卡设计。',
    type: '2d',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20art%20adventure%20game%20screenshot%20with%20character%20and%20platforms&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20art%20adventure%20game%20screenshot&image_size=landscape_16_9',
    ],
    techStack: ['Unity', 'C#', '2D Physics', 'Tilemap'],
    githubUrl: 'https://github.com/example/pixel-adventure',
    demoUrl: '/games/pixel-adventure',
  },
  {
    id: 'vr-experience',
    title: 'VR 展览馆',
    description: '基于 Unity 的虚拟现实展览馆项目，支持 VR 设备交互，展示3D模型和多媒体内容。',
    type: 'vr',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vr%20museum%20exhibition%20virtual%20reality%20experience&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vr%20museum%20exhibition&image_size=landscape_16_9',
    ],
    techStack: ['Unity', 'C#', 'Oculus SDK', 'VR Interaction'],
    githubUrl: 'https://github.com/example/vr-museum',
  },
  {
    id: 'game-framework',
    title: '游戏框架',
    description: '一个轻量级的 Unity 游戏框架，包含状态机、事件系统、资源管理和对象池等核心模块。',
    type: 'tool',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=software%20framework%20architecture%20diagram%20code%20structure&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=software%20framework%20code%20structure&image_size=landscape_16_9',
    ],
    techStack: ['Unity', 'C#', 'Design Patterns', 'Architecture'],
    githubUrl: 'https://github.com/example/game-framework',
  },
  {
    id: 'racing-game',
    title: '竞速游戏',
    description: '3D赛车竞速游戏，包含多个赛道、车辆自定义和多人联机功能。',
    type: '3d',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=racing%20game%20screenshot%20with%20cars%20on%20track&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=racing%20game%20cars%20on%20track&image_size=landscape_16_9',
    ],
    techStack: ['Unity', 'C#', 'Vehicle Physics', 'Networking'],
    githubUrl: 'https://github.com/example/racing-game',
    demoUrl: '/games/racing-game',
  },
  {
    id: 'procedural-world',
    title: '程序化世界生成',
    description: '基于噪声算法的程序化地形生成系统，支持无限世界和动态加载。',
    type: '3d',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=procedural%20terrain%20generation%20game%20world%20mountains&image_size=landscape_16_9',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=procedural%20terrain%20mountains%20world&image_size=landscape_16_9',
    ],
    techStack: ['Unity', 'C#', 'Perlin Noise', 'Mesh Generation'],
    githubUrl: 'https://github.com/example/procedural-world',
  },
];
