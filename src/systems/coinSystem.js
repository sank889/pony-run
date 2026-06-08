import { circlesIntersect } from '../core/collision.js';
import { pickOne, random } from '../core/random.js';
import { addNotification, GAME_STATUS } from '../core/gameState.js';
import { createCoin } from '../entities/coin.js';
import { createBurst } from '../entities/particle.js';

const COIN_PATTERNS = ['line', 'arc', 'stair'];

export function updateCoins(state, config, dt, audio) {
  const speed = state.gameSpeed * dt * 60;
  const horseRadius = (state.activePowerUps.bigMode.active ? config.bigHorseSize : config.normalHorseSize) * 0.42;

  for (const coin of state.coins) {
    coin.x -= speed;

    if (state.activePowerUps.magnet.active) {
      const dx = state.horse.x - coin.x;
      const dy = state.horse.y - coin.y;
      const distance = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      if (distance < 190) {
        coin.x += (dx / distance) * 7;
        coin.y += (dy / distance) * 7;
      }
    }
  }

  state.coins = state.coins.filter((coin) => {
    if (coin.x + coin.radius < 0) return false;
    if (state.status !== GAME_STATUS.running) return true;

    const collected = circlesIntersect(
      { x: state.horse.x, y: state.horse.y, radius: horseRadius },
      { x: coin.x, y: coin.y, radius: coin.radius },
    );

    if (!collected) return true;

    const multiplier = state.activePowerUps.doubleCoins.active ? 2 : 1;
    const value = config.coinScore * multiplier;
    state.score += value;
    state.coinCount += multiplier;
    state.floatingTexts.push({ text: `+${value}`, x: coin.x, y: coin.y, alpha: 1, vy: -1.2 });
    state.particles.push(...createBurst(coin.x, coin.y, '#FFD700', 8));
    addNotification(state, multiplier > 1 ? '金币 +20' : '金币 +10', 'coin');
    audio.coin();
    return false;
  });
}

export function updateCoinTimer(state, config, dt) {
  state.timers.coin += dt * 1000;
  if (state.timers.coin < state.timers.coinInterval || state.coins.length >= config.coinMaxCount) return;

  spawnCoinPattern(state, config);
  state.timers.coin = 0;
  state.timers.coinInterval = random(config.coinMinInterval, config.coinMaxInterval);
}

function spawnCoinPattern(state, config) {
  const pattern = pickOne(COIN_PATTERNS);
  const startX = config.canvasWidth + 40;
  const baseY = state.groundY - random(55, 125);
  const count = pattern === 'line' ? 5 : 6;

  for (let i = 0; i < count; i++) {
    const x = startX + i * 34;
    let y = baseY;

    if (pattern === 'arc') y = baseY - Math.sin((i / (count - 1)) * Math.PI) * 52;
    if (pattern === 'stair') y = baseY - i * 12;

    state.coins.push(createCoin(x, y));
  }
}
