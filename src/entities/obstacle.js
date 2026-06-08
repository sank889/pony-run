export function createObstacle(definition, x, groundY) {
  const baseY = definition.type === 'bird'
    ? groundY - 120
    : groundY - definition.height;

  return {
    type: definition.type,
    label: definition.label,
    x,
    y: baseY,
    baseY,
    width: definition.width,
    height: definition.height,
    color: definition.color,
    phase: Math.random() * Math.PI * 2,
  };
}

export function getObstacleBoxes(obstacle) {
  if (obstacle.type !== 'double') {
    return [toBox(obstacle.x, obstacle.y, obstacle.width, obstacle.height)];
  }

  return [
    toBox(obstacle.x, obstacle.y, obstacle.width, obstacle.height),
    toBox(obstacle.x + obstacle.width + 62, obstacle.y, obstacle.width, obstacle.height),
  ];
}

function toBox(x, y, width, height) {
  return {
    x: x + 2,
    y: y + 4,
    width: Math.max(6, width - 4),
    height: Math.max(6, height - 4),
  };
}
