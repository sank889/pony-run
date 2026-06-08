import { random } from '../core/random.js';

export function createDust(x, y) {
  return {
    type: 'dust',
    x: x + random(-5, 5),
    y: y + random(-3, 3),
    vx: random(-2.2, -0.5),
    vy: random(-0.8, 0.9),
    size: random(3, 7),
    alpha: 0.58,
  };
}

export function createBurst(x, y, color = '#FFD700', count = 8) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2;
    const speed = random(1.2, 3.5);

    return {
      type: 'burst',
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: random(2, 5),
      alpha: 1,
      color,
    };
  });
}
