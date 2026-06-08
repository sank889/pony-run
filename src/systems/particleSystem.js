export function updateParticles(state) {
  for (const particle of state.particles) {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.alpha -= particle.type === 'dust' ? 0.03 : 0.045;
  }

  state.particles = state.particles.filter((particle) => particle.alpha > 0);

  for (const text of state.floatingTexts) {
    text.y += text.vy;
    text.alpha -= 0.025;
  }

  state.floatingTexts = state.floatingTexts.filter((text) => text.alpha > 0);

  for (const notification of state.notifications) {
    notification.age += 16;
  }

  state.notifications = state.notifications.filter((notification) => notification.age < 1600);
}
