import { POWER_UPS } from '../config/gameConfig.js';
import { loadHighScore, loadSettings, loadUnlockedAchievements } from './storage.js';
import { random } from './random.js';

export const GAME_STATUS = {
  idle: 'idle',
  running: 'running',
  paused: 'paused',
  dead: 'dead',
};

export function createGameState(config) {
  const groundY = config.canvasHeight - config.horseGroundYOffset;
  const state = {
    status: GAME_STATUS.idle,
    score: 0,
    coinCount: 0,
    highScore: loadHighScore(),
    gameSpeed: config.initialGameSpeed,
    lastTime: performance.now(),
    frameCount: 0,
    groundY,
    settings: loadSettings(),
    unlockedAchievements: loadUnlockedAchievements(),

    horse: createHorse(config, groundY),
    obstacles: [],
    coins: [],
    powerUps: [],
    particles: [],
    floatingTexts: [],
    afterImages: [],
    notifications: [],
    achievedThisRun: [],

    timers: {
      obstacle: 0,
      obstacleInterval: config.obstacleMaxInterval,
      coin: 0,
      coinInterval: 1000,
      powerUp: 0,
      powerUpInterval: 3200,
    },

    activePowerUps: Object.fromEntries(
      Object.keys(POWER_UPS).map((type) => [type, { active: false, timeLeft: 0 }]),
    ),

    effects: {
      screenShake: { active: false, frames: 0, offsetX: 0 },
      easterEgg: null,
      halo: null,
      speedNotice: null,
      bgFlash: null,
      deathOverlayAlpha: 0,
      herd: null,
    },

    background: createBackground(config),
  };

  return state;
}

export function resetRun(state, config) {
  const highScore = state.highScore;
  const settings = state.settings;
  const unlockedAchievements = state.unlockedAchievements;
  const fresh = createGameState(config);

  Object.assign(state, fresh, {
    highScore,
    settings,
    unlockedAchievements,
  });
}

export function addNotification(state, text, tone = 'info') {
  if (state.notifications.length >= 3) state.notifications.shift();
  state.notifications.push({ text, tone, age: 0 });
}

function createHorse(config, groundY) {
  return {
    x: config.horseX,
    y: groundY,
    vy: 0,
    isOnGround: true,
    state: 'idle',
    jumpsUsed: 0,
    jumpPressedAt: null,
    longJumpApplied: false,
    runFrame: 0,
    flipFrame: 0,
    isUnicorn: false,
  };
}

function createBackground(config) {
  return {
    clouds: Array.from({ length: 6 }, () => ({
      x: random(0, config.canvasWidth),
      y: random(35, 145),
      size: random(35, 95),
      speed: random(0.16, 0.36),
    })),
    hills: Array.from({ length: 4 }, (_, index) => ({
      x: index * (config.canvasWidth / 3),
      size: random(100, 260),
      color: ['#c5b8a5', '#b8a894', '#a89880', '#bca98b'][index % 4],
    })),
    grass: Array.from({ length: 36 }, () => ({
      x: random(0, config.canvasWidth),
      height: random(8, 22),
    })),
  };
}
