import { createBurst, createDust } from '../entities/particle.js';

export function startJump(state, config, audio) {
  const horse = state.horse;
  if (horse.state === 'dead') return;

  if (horse.isOnGround) {
    horse.vy = config.jumpForce;
    horse.isOnGround = false;
    horse.state = 'jumping';
    horse.jumpsUsed = 1;
    horse.jumpPressedAt = performance.now();
    horse.longJumpApplied = false;
    horse.flipFrame = 0;
    state.particles.push(...createBurst(horse.x - 4, state.groundY, '#b58a52', 6));
    audio.jump();
    return;
  }

  const maxJumps = config.maxJumps ?? 2;
  if ((horse.jumpsUsed ?? 1) < maxJumps) {
    horse.vy = config.doubleJumpForce ?? config.jumpForce * 0.85;
    horse.jumpsUsed = (horse.jumpsUsed ?? 1) + 1;
    horse.state = 'doubleJumping';
    horse.jumpPressedAt = performance.now();
    horse.longJumpApplied = false;
    horse.flipFrame = 0;
    state.particles.push(...createBurst(horse.x, horse.y + 14, '#7cd8ff', 14));
    audio.jump();
  }
}

export function endJump(state) {
  state.horse.jumpPressedAt = null;
}

export function updateHorse(state, config, dt) {
  const horse = state.horse;

  if (horse.state === 'idle') {
    horse.runFrame = (horse.runFrame || 0) + dt * 3;
  } else if (horse.state === 'running') {
    horse.runFrame = (horse.runFrame || 0) + dt * 14;
    if (state.frameCount % 4 === 0) {
      state.particles.push(createDust(horse.x - 22, state.groundY - 4));
    }
  }

  if (horse.state === 'jumping' || horse.state === 'doubleJumping') {
    horse.vy += config.gravity * dt * 60;
    horse.y += horse.vy * dt * 60;

    if (horse.state === 'doubleJumping') {
      horse.flipFrame = Math.min(1, (horse.flipFrame || 0) + dt * 2.6);
    }

    if (horse.jumpPressedAt !== null && !horse.longJumpApplied) {
      const pressDuration = performance.now() - horse.jumpPressedAt;
      if (pressDuration > config.longPressThreshold) {
        horse.vy += config.longJumpBonus;
        horse.longJumpApplied = true;
      }
    }

    if (state.frameCount % 5 === 0) {
      state.afterImages.push({
        x: horse.x,
        y: horse.y,
        size: state.activePowerUps.bigMode.active ? config.bigHorseSize : config.normalHorseSize,
        state: horse.state,
        runFrame: horse.runFrame,
        flipFrame: horse.flipFrame,
        isUnicorn: horse.isUnicorn,
        alpha: 0.35,
      });
      if (horse.isUnicorn) state.particles.push(...createBurst(horse.x - 16, horse.y + 8, '#d9b8ff', 2));
    }

    if (horse.y >= state.groundY) {
      horse.y = state.groundY;
      horse.vy = 0;
      horse.isOnGround = true;
      horse.state = 'running';
      horse.jumpsUsed = 0;
      horse.flipFrame = 0;
      state.particles.push(...createBurst(horse.x, state.groundY, '#8B7355', 6));
    }
  }

  state.afterImages = state.afterImages
    .map((image) => ({ ...image, alpha: image.alpha - 0.07 }))
    .filter((image) => image.alpha > 0);
}
