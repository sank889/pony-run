import { addNotification } from '../core/gameState.js';
import { saveUnlockedAchievements } from '../core/storage.js';
import { createBurst } from '../entities/particle.js';

export function updateAchievements(state, config, audio) {
  const score = Math.floor(state.score);

  for (const achievement of config.achievements) {
    if (score < achievement.threshold || state.achievedThisRun.includes(achievement.text)) continue;

    state.achievedThisRun.push(achievement.text);
    if (!state.unlockedAchievements.includes(achievement.text)) {
      state.unlockedAchievements.push(achievement.text);
      saveUnlockedAchievements(state.unlockedAchievements);
    }

    triggerAchievement(state, config, achievement);
    addNotification(state, `${achievement.text} ${achievement.emoji}`, 'achievement');
    audio.achievement();
  }
}

function triggerAchievement(state, config, achievement) {
  state.effects.easterEgg = {
    text: `${achievement.text} ${achievement.emoji}`,
    age: 0,
    scale: 0.4,
    alpha: 1,
  };

  switch (achievement.effect) {
    case 'goldFlash':
      state.effects.bgFlash = { color: '#FFD700', age: 0 };
      state.particles.push(...createBurst(state.horse.x, state.horse.y - 20, '#FFD700', 18));
      break;
    case 'halo':
      state.effects.halo = { radius: 28, age: 0 };
      break;
    case 'slowdown':
      state.gameSpeed = Math.max(config.initialGameSpeed * 0.7, state.gameSpeed * 0.65);
      break;
    case 'speedUp':
      state.gameSpeed = Math.min(config.maxGameSpeed, state.gameSpeed + 1.8);
      state.effects.herd = { age: 0 };
      break;
    case 'unicorn':
      state.horse.emoji = '🦄';
      state.horse.isUnicorn = true;
      break;
    default:
      break;
  }
}

export function updateAchievementEffects(state, dt) {
  if (state.effects.easterEgg) {
    const effect = state.effects.easterEgg;
    effect.age += dt * 1000;
    effect.scale = Math.min(1, effect.scale + dt * 2.8);
    if (effect.age > 850) effect.alpha = Math.max(0, 1 - (effect.age - 850) / 380);
    if (effect.age > 1250) state.effects.easterEgg = null;
  }

  if (state.effects.halo) {
    state.effects.halo.age += dt * 1000;
    state.effects.halo.radius += dt * 120;
    if (state.effects.halo.age > 700) state.effects.halo = null;
  }

  if (state.effects.bgFlash) {
    state.effects.bgFlash.age += dt * 1000;
    if (state.effects.bgFlash.age > 280) state.effects.bgFlash = null;
  }

  if (state.effects.herd) {
    state.effects.herd.age += dt * 1000;
    if (state.effects.herd.age > 2200) state.effects.herd = null;
  }
}
