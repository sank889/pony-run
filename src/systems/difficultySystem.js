export function updateDifficulty(state, config, dt) {
  const level = Math.floor(state.score / config.difficultyScoreThreshold);
  const nextSpeed = Math.min(
    config.initialGameSpeed + level * config.speedIncrement,
    config.maxGameSpeed,
  );

  if (!state.activePowerUps.speedBoost.active && nextSpeed > state.gameSpeed) {
    state.gameSpeed = nextSpeed;
    state.effects.speedNotice = { age: 0 };
  }

  state.timers.obstacleInterval = Math.max(
    config.obstacleMaxInterval - level * config.difficultyIntervalDecrease,
    config.minObstacleInterval,
  );

  if (state.effects.speedNotice) {
    state.effects.speedNotice.age += dt * 1000;
    if (state.effects.speedNotice.age > 1200) state.effects.speedNotice = null;
  }
}
