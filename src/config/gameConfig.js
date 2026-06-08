import { ACHIEVEMENTS } from './achievements.js';

export const GAME_CONFIG = {
  canvasWidth: 1080,
  canvasHeight: 600,
  backgroundColor: '#f5f0e8',

  gravity: 0.72,
  jumpForce: -15,
  doubleJumpForce: -13,
  maxJumps: 2,
  longJumpBonus: -3.6,
  longPressThreshold: 110,

  horseX: 120,
  horseGroundYOffset: 80,
  normalHorseSize: 48,
  bigHorseSize: 72,
  collisionMargin: 8,

  initialGameSpeed: 5,
  maxGameSpeed: 14,
  speedIncrement: 0.5,
  difficultyScoreThreshold: 200,

  obstacleMinInterval: 1050,
  obstacleMaxInterval: 1900,
  minObstacleInterval: 680,
  difficultyIntervalDecrease: 80,

  coinMinInterval: 750,
  coinMaxInterval: 1300,
  coinMaxCount: 18,
  coinScore: 10,

  powerUpMinInterval: 2600,
  powerUpMaxInterval: 4600,

  achievements: ACHIEVEMENTS,
};

export const OBSTACLE_TYPES = [
  { type: 'low', label: '低栏', width: 22, height: 42, color: '#8B4513', weight: 52 },
  { type: 'high', label: '高栏', width: 24, height: 72, color: '#4169E1', weight: 22 },
  { type: 'double', label: '双栏', width: 22, height: 42, color: '#8B4513', weight: 16 },
  { type: 'bird', label: '飞鸟', width: 42, height: 26, color: '#6b5b95', weight: 7 },
  { type: 'moving', label: '浮动栏', width: 28, height: 48, color: '#2f8f83', weight: 3 },
];

export const POWER_UPS = {
  speedBoost: { label: '加速', symbol: '⚡', duration: 5000, color: '#1a3a8a' },
  bigMode: { label: '变大', symbol: '大', duration: 4000, color: '#cc2200' },
  shield: { label: '护盾', symbol: '盾', duration: 6500, color: '#168a4a' },
  magnet: { label: '磁铁', symbol: '磁', duration: 6500, color: '#8a42d6' },
  doubleCoins: { label: '双倍', symbol: 'x2', duration: 6000, color: '#d98b00' },
  invincible: { label: '无敌', symbol: '星', duration: 3500, color: '#d8bf2f' },
};
