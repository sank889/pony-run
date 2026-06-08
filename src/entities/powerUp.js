import { POWER_UPS } from '../config/gameConfig.js';

export function createPowerUp(type, x, y) {
  const definition = POWER_UPS[type];

  return {
    type,
    x,
    y,
    size: 30,
    label: definition.label,
    symbol: definition.symbol,
    color: definition.color,
    phase: Math.random() * Math.PI * 2,
  };
}
