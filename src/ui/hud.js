export function formatHud(score, coins) {
  return {
    scoreText: `${Math.floor(score)} 米`,
    coinText: `金币 ${coins}`,
  };
}
