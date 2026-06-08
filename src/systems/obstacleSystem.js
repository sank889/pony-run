import { OBSTACLE_TYPES } from '../config/gameConfig.js';
import { getHorseBox, rectsIntersect } from '../core/collision.js';
import { pickWeighted, random } from '../core/random.js';
import { addNotification, GAME_STATUS } from '../core/gameState.js';
import { createObstacle, getObstacleBoxes } from '../entities/obstacle.js';

export function updateObstacles(state, config, dt, { onDeath, audio }) {
  const speed = state.gameSpeed * dt * 60;
  const horseBox = getHorseBox(state, config);

  state.obstacles = state.obstacles.filter((obstacle) => {
    obstacle.x -= speed;
    if (obstacle.type === 'moving') obstacle.y = obstacle.baseY + Math.sin(performance.now() * 0.006 + obstacle.phase) * 28;
    if (obstacle.x + obstacle.width + 80 < 0) return false;

    if (state.status === GAME_STATUS.running) {
      const hit = getObstacleBoxes(obstacle).some((box) => rectsIntersect(horseBox, box));
      if (hit) {
        if (state.activePowerUps.shield.active || state.activePowerUps.invincible.active) {
          state.activePowerUps.shield.active = false;
          state.activePowerUps.shield.timeLeft = 0;
          addNotification(state, '护盾挡下一次碰撞', 'success');
          audio.powerUp();
          return false;
        }

        onDeath();
      }
    }

    return true;
  });
}

export function updateObstacleTimer(state, config, dt) {
  state.timers.obstacle += dt * 1000;
  if (state.timers.obstacle < state.timers.obstacleInterval) return;

  spawnObstacle(state, config);
  state.timers.obstacle = 0;
  state.timers.obstacleInterval = random(config.obstacleMinInterval, state.timers.obstacleInterval);
}

function spawnObstacle(state, config) {
  const definition = pickWeighted(OBSTACLE_TYPES);
  state.obstacles.push(createObstacle(definition, config.canvasWidth + 40, state.groundY));
}
