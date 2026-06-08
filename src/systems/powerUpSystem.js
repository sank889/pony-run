import { POWER_UPS } from '../config/gameConfig.js';
import { circlesIntersect } from '../core/collision.js';
import { pickOne, random } from '../core/random.js';
import { addNotification, GAME_STATUS } from '../core/gameState.js';
import { createPowerUp } from '../entities/powerUp.js';
import { createBurst } from '../entities/particle.js';

export function updatePowerUps(state, config, dt, audio) {
  const speed = state.gameSpeed * dt * 60;
  const horseRadius = (state.activePowerUps.bigMode.active ? config.bigHorseSize : config.normalHorseSize) * 0.42;

  state.powerUps = state.powerUps.filter((powerUp) => {
    powerUp.x -= speed;
    powerUp.y += Math.sin(performance.now() * 0.006 + powerUp.phase) * 0.45;

    if (powerUp.x + powerUp.size < 0) return false;
    if (state.status !== GAME_STATUS.running) return true;

    const collected = circlesIntersect(
      { x: state.horse.x, y: state.horse.y, radius: horseRadius },
      { x: powerUp.x, y: powerUp.y, radius: powerUp.size / 2 },
    );

    if (!collected) return true;

    activatePowerUp(state, config, powerUp.type);
    state.particles.push(...createBurst(powerUp.x, powerUp.y, powerUp.color, 12));
    addNotification(state, `${powerUp.label}模式！`, 'power');
    audio.powerUp();
    return false;
  });
}

export function updatePowerUpTimer(state, config, dt) {
  state.timers.powerUp += dt * 1000;
  if (state.timers.powerUp < state.timers.powerUpInterval) return;

  spawnPowerUp(state, config);
  state.timers.powerUp = 0;
  state.timers.powerUpInterval = random(config.powerUpMinInterval, config.powerUpMaxInterval);
}

export function updateActivePowerUps(state, config, dt) {
  for (const [type, active] of Object.entries(state.activePowerUps)) {
    if (!active.active) continue;
    active.timeLeft -= dt * 1000;

    if (active.timeLeft <= 0) {
      active.active = false;
      active.timeLeft = 0;
      if (type === 'speedBoost') state.gameSpeed = Math.max(config.initialGameSpeed, state.gameSpeed - 3);
      addNotification(state, `${POWER_UPS[type].label}结束`, 'info');
    }
  }
}

function spawnPowerUp(state, config) {
  const type = pickOne(Object.keys(POWER_UPS));
  const y = state.groundY - random(55, 130);
  state.powerUps.push(createPowerUp(type, config.canvasWidth + 45, y));
}

function activatePowerUp(state, config, type) {
  const power = POWER_UPS[type];
  state.activePowerUps[type].active = true;
  state.activePowerUps[type].timeLeft = power.duration;

  if (type === 'speedBoost') {
    state.gameSpeed = Math.min(config.maxGameSpeed, state.gameSpeed + 3);
  }
}
