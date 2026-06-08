import './styles/global.css';

import { GAME_CONFIG } from './config/gameConfig.js';
import { GAME_STATUS, addNotification, createGameState, resetRun } from './core/gameState.js';
import { setupInput } from './core/input.js';
import { saveHighScore, saveSettings } from './core/storage.js';
import { createRenderer } from './render/renderer.js';
import { createScreens } from './ui/screens.js';
import { createAudioSystem } from './systems/audioSystem.js';
import { updateAchievementEffects, updateAchievements } from './systems/achievementSystem.js';
import { updateBackground } from './systems/backgroundSystem.js';
import { updateCoins, updateCoinTimer } from './systems/coinSystem.js';
import { updateDifficulty } from './systems/difficultySystem.js';
import { updateObstacles, updateObstacleTimer } from './systems/obstacleSystem.js';
import { updateParticles } from './systems/particleSystem.js';
import { endJump, startJump, updateHorse } from './systems/physicsSystem.js';
import { updateActivePowerUps, updatePowerUps, updatePowerUpTimer } from './systems/powerUpSystem.js';

const canvas = document.getElementById('gameCanvas');
const overlay = document.getElementById('screenOverlay');
const hud = document.getElementById('hud');
const hudScore = document.getElementById('hudScore');
const hudCoins = document.getElementById('hudCoins');
const pauseButton = document.getElementById('pauseButton');
const touchButton = document.getElementById('touchJumpButton');

canvas.width = GAME_CONFIG.canvasWidth;
canvas.height = GAME_CONFIG.canvasHeight;

const state = createGameState(GAME_CONFIG);
const renderer = createRenderer(canvas, GAME_CONFIG);
const audio = createAudioSystem(state.settings);
const screens = createScreens({ overlay, hud, hudScore, hudCoins, pauseButton, touchButton });

const screenHandlers = {
  start,
  resume,
  restart,
  guide: () => screens.showGuide(screenHandlers),
  settings: () => screens.showSettings(state, screenHandlers),
  back: () => {
    if (state.status === GAME_STATUS.paused) screens.showPause(state, screenHandlers);
    else screens.showStart(state, screenHandlers);
  },
  toggleMusic(enabled) {
    state.settings.musicEnabled = enabled;
    saveSettings(state.settings);
    audio.syncMusic();
  },
  toggleSfx(enabled) {
    state.settings.sfxEnabled = enabled;
    saveSettings(state.settings);
  },
};

setupInput({
  canvas,
  touchButton,
  pauseButton,
  onPrimary: handlePrimary,
  onPrimaryEnd: () => endJump(state),
  onPause: togglePause,
});

screens.showStart(state, screenHandlers);
requestAnimationFrame(gameLoop);

function gameLoop(timestamp) {
  const dt = Math.min((timestamp - state.lastTime) / 1000, 0.05);
  state.lastTime = timestamp;
  state.frameCount++;

  if (state.status === GAME_STATUS.running) {
    updateRunning(dt);
  } else if (state.status === GAME_STATUS.dead) {
    updateDeathOverlay(dt);
  }

  updateAchievementEffects(state, dt);
  updateParticles(state);
  updateScreenShake();
  screens.updateHud(state);
  renderer.render(state);
  requestAnimationFrame(gameLoop);
}

function updateRunning(dt) {
  state.score += 10 * dt;

  updateHorse(state, GAME_CONFIG, dt);
  updateObstacles(state, GAME_CONFIG, dt, { onDeath: die, audio });
  updateCoins(state, GAME_CONFIG, dt, audio);
  updatePowerUps(state, GAME_CONFIG, dt, audio);
  updateActivePowerUps(state, GAME_CONFIG, dt);
  updateBackground(state, GAME_CONFIG, dt);
  updateAchievements(state, GAME_CONFIG, audio);
  updateDifficulty(state, GAME_CONFIG, dt);
  updateObstacleTimer(state, GAME_CONFIG, dt);
  updateCoinTimer(state, GAME_CONFIG, dt);
  updatePowerUpTimer(state, GAME_CONFIG, dt);
}

function start() {
  audio.unlock();
  audio.syncMusic();
  state.status = GAME_STATUS.running;
  state.horse.state = 'running';
  screens.hideOverlay();
}

function resume() {
  state.status = GAME_STATUS.running;
  state.lastTime = performance.now();
  screens.hideOverlay();
  audio.syncMusic();
}

function restart() {
  resetRun(state, GAME_CONFIG);
  start();
}

function handlePrimary() {
  if (state.status === GAME_STATUS.idle) {
    start();
    return;
  }

  if (state.status === GAME_STATUS.dead) {
    restart();
    return;
  }

  if (state.status === GAME_STATUS.running) {
    startJump(state, GAME_CONFIG, audio);
  }
}

function togglePause() {
  if (state.status === GAME_STATUS.running) {
    state.status = GAME_STATUS.paused;
    audio.stopMusic();
    screens.showPause(state, screenHandlers);
    return;
  }

  if (state.status === GAME_STATUS.paused) {
    resume();
  }
}

function die() {
  if (state.status === GAME_STATUS.dead) return;

  state.status = GAME_STATUS.dead;
  state.horse.state = 'dead';
  state.horse.emoji = '💥';
  state.effects.screenShake = { active: true, frames: 10, offsetX: 0 };
  audio.hit();
  audio.stopMusic();

  if (state.score > state.highScore) {
    state.highScore = Math.floor(state.score);
    saveHighScore(state.highScore);
    addNotification(state, '刷新最高分！', 'achievement');
  }

  window.setTimeout(() => {
    screens.showGameOver(state, screenHandlers);
  }, 700);
}

function updateDeathOverlay(dt) {
  state.effects.deathOverlayAlpha = Math.min(0.7, state.effects.deathOverlayAlpha + dt * 1.5);
}

function updateScreenShake() {
  const shake = state.effects.screenShake;
  if (!shake.active) return;

  shake.frames -= 1;
  shake.offsetX = (shake.frames % 2 === 0 ? 1 : -1) * 10;
  if (shake.frames <= 0) {
    shake.active = false;
    shake.offsetX = 0;
  }
}
