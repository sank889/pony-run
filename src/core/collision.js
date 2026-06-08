export function rectsIntersect(a, b) {
  return a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y;
}

export function circlesIntersect(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const radius = a.radius + b.radius;
  return dx * dx + dy * dy < radius * radius;
}

export function getHorseBox(state, config) {
  const size = state.activePowerUps.bigMode.active ? config.bigHorseSize : config.normalHorseSize;
  const margin = config.collisionMargin;

  return {
    x: state.horse.x - size / 2 + margin,
    y: state.horse.y - size / 2 + margin,
    width: size - margin * 2,
    height: size - margin * 2,
  };
}
