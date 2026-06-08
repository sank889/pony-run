export function createCoin(x, y) {
  return {
    x,
    y,
    radius: 12,
    phase: Math.random() * Math.PI * 2,
  };
}
