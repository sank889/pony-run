import { random } from '../core/random.js';

export function updateBackground(state, config, dt) {
  const speed = state.gameSpeed * dt * 60;

  for (const cloud of state.background.clouds) {
    cloud.x -= speed * cloud.speed;
    if (cloud.x + cloud.size < 0) {
      cloud.x = config.canvasWidth + cloud.size;
      cloud.y = random(35, 145);
    }
  }

  for (const hill of state.background.hills) {
    hill.x -= speed * 0.45;
    if (hill.x + hill.size < 0) {
      hill.x = config.canvasWidth + hill.size;
      hill.size = random(100, 260);
    }
  }

  for (const blade of state.background.grass) {
    blade.x -= speed;
    if (blade.x < -10) {
      blade.x = config.canvasWidth + random(0, 60);
      blade.height = random(8, 22);
    }
  }
}
