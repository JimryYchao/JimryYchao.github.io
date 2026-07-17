import type { Game } from './types';

export const games: Game[] = [
  {
    id: 'space-shooter',
    title: '太空射击',
    description: '驾驶飞船在浩瀚宇宙中战斗，击败敌人获取高分！',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=space%20shooter%20game%20cover%20art%20with%20spaceship&image_size=landscape_16_9',
    webglUrl: 'https://play.unity.com/mg/other/space-shooter-demo',
    controls: 'WASD/方向键移动，鼠标左键射击，空格键技能',
    genre: '射击',
  },
  {
    id: 'pixel-adventure',
    title: '像素冒险',
    description: '探索神秘的像素世界，收集金币，击败怪物！',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=pixel%20art%20platformer%20game%20cover%20retro%20style&image_size=landscape_16_9',
    webglUrl: 'https://play.unity.com/mg/other/pixel-adventure-demo',
    controls: '方向键移动，空格跳跃，X键攻击',
    genre: '冒险',
  },
  {
    id: 'racing-game',
    title: '极速狂飙',
    description: '在赛道上极速飞驰，超越对手，赢得冠军！',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=racing%20game%20cover%20art%20with%20sports%20car&image_size=landscape_16_9',
    webglUrl: 'https://play.unity.com/mg/other/racing-game-demo',
    controls: 'WASD控制方向，空格键加速，Shift键漂移',
    genre: '竞速',
  },
  {
    id: 'puzzle-game',
    title: '方块消除',
    description: '经典的方块消除游戏，挑战你的反应速度！',
    thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=puzzle%20game%20cover%20with%20colorful%20blocks&image_size=landscape_16_9',
    webglUrl: 'https://play.unity.com/mg/other/puzzle-game-demo',
    controls: '方向键移动，空格旋转，下键加速下落',
    genre: '益智',
  },
];
