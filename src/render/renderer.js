import { POWER_UPS } from '../config/gameConfig.js';
import { drawHorseSprite } from './horseSprite.js';

export function createRenderer(canvas, config) {
  const ctx = canvas.getContext('2d');

  function render(state) {
    clear(state);
    drawBackground(state);
    drawGround(state);
    drawGrass(state);
    drawObstacles(state);
    drawCoins(state);
    drawPowerUps(state);
    drawHorse(state);
    drawParticles(state);
    drawFloatingTexts(state);
    drawEffects(state);
    drawPowerBar(state);
  }

  function clear(state) {
    if (state.effects.bgFlash) {
      ctx.fillStyle = state.effects.bgFlash.color;
    } else {
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#87CEEB');
      gradient.addColorStop(0.62, '#d4e8f0');
      gradient.addColorStop(1, config.backgroundColor);
      ctx.fillStyle = gradient;
    }
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function drawBackground(state) {
    for (const cloud of state.background.clouds) {
      ctx.fillStyle = 'rgba(255,255,255,0.86)';
      ctx.beginPath();
      ctx.arc(cloud.x, cloud.y, cloud.size * 0.5, 0, Math.PI * 2);
      ctx.arc(cloud.x + cloud.size * 0.45, cloud.y - cloud.size * 0.1, cloud.size * 0.38, 0, Math.PI * 2);
      ctx.arc(cloud.x + cloud.size * 0.84, cloud.y, cloud.size * 0.44, 0, Math.PI * 2);
      ctx.arc(cloud.x + cloud.size * 0.36, cloud.y + cloud.size * 0.15, cloud.size * 0.34, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const hill of state.background.hills) {
      ctx.fillStyle = hill.color;
      ctx.beginPath();
      ctx.arc(hill.x, state.groundY + 22, hill.size, Math.PI, 0);
      ctx.fill();
    }

    if (state.effects.herd) {
      const alpha = Math.max(0, 1 - state.effects.herd.age / 2200);
      ctx.save();
      ctx.globalAlpha = alpha * 0.55;
      ctx.font = '42px serif';
      for (let i = 0; i < 8; i++) {
        ctx.fillText('🐎', 160 + i * 90, state.groundY - 110 + Math.sin(i) * 8);
      }
      ctx.restore();
    }
  }

  function drawGround(state) {
    ctx.strokeStyle = '#8B7355';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, state.groundY);
    ctx.lineTo(canvas.width, state.groundY);
    ctx.stroke();

    const groundGrad = ctx.createLinearGradient(0, state.groundY, 0, canvas.height);
    groundGrad.addColorStop(0, '#8B7355');
    groundGrad.addColorStop(0.18, '#6B5344');
    groundGrad.addColorStop(1, '#4a3728');
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, state.groundY, canvas.width, canvas.height - state.groundY);
  }

  function drawGrass(state) {
    ctx.strokeStyle = '#5a7a3a';
    ctx.lineWidth = 2;
    for (const blade of state.background.grass) {
      ctx.beginPath();
      ctx.moveTo(blade.x, state.groundY);
      ctx.lineTo(blade.x - 2, state.groundY - blade.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(blade.x + 4, state.groundY);
      ctx.lineTo(blade.x + 6, state.groundY - blade.height * 0.7);
      ctx.stroke();
    }
  }

  function drawObstacles(state) {
    for (const obstacle of state.obstacles) {
      if (obstacle.type === 'bird') {
        ctx.font = '34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🦅', obstacle.x + obstacle.width / 2, obstacle.y + obstacle.height / 2);
        continue;
      }

      drawObstacleBlock(obstacle.x, obstacle.y, obstacle.width, obstacle.height, obstacle.color);
      if (obstacle.type === 'double') {
        drawObstacleBlock(obstacle.x + obstacle.width + 62, obstacle.y, obstacle.width, obstacle.height, obstacle.color);
      }
    }
  }

  function drawObstacleBlock(x, y, width, height, color) {
    ctx.fillStyle = color;
    roundRect(ctx, x, y, width, height, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    roundRect(ctx, x - 3, y, width + 6, 7, 3);
    ctx.fill();
  }

  function drawCoins(state) {
    for (const coin of state.coins) {
      ctx.save();
      ctx.translate(coin.x, coin.y);
      ctx.scale(Math.max(0.18, Math.abs(Math.cos(performance.now() * 0.005 + coin.phase))), 1);
      ctx.fillStyle = '#FFD700';
      ctx.beginPath();
      ctx.arc(0, 0, coin.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#DAA520';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#fff9d6';
      ctx.font = 'bold 13px Microsoft YaHei';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★', 0, 0);
      ctx.restore();
    }
  }

  function drawPowerUps(state) {
    for (const powerUp of state.powerUps) {
      ctx.save();
      ctx.translate(powerUp.x, powerUp.y);
      ctx.rotate(Math.sin(performance.now() * 0.004 + powerUp.phase) * 0.08);
      ctx.fillStyle = powerUp.color;
      roundRect(ctx, -powerUp.size / 2, -powerUp.size / 2, powerUp.size, powerUp.size, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${powerUp.symbol.length > 1 ? 13 : 18}px Microsoft YaHei`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(powerUp.symbol, 0, 0);
      ctx.restore();
    }
  }

  function drawHorse(state) {
    const horse = state.horse;
    const size = state.activePowerUps.bigMode.active ? config.bigHorseSize : config.normalHorseSize;
    const shake = state.effects.screenShake;

    ctx.save();
    if (shake.active) ctx.translate(shake.offsetX, 0);

    for (const image of state.afterImages) {
      drawHorseSprite(ctx, {
        x: image.x,
        y: image.y,
        size: image.size || size,
        state: image.state || 'jumping',
        runFrame: image.runFrame || 0,
        flipFrame: image.flipFrame || 0,
        isUnicorn: image.isUnicorn,
        alpha: image.alpha,
      });
    }

    if (!horse.isOnGround) {
      const scale = Math.max(0.25, 1 - Math.abs(horse.y - state.groundY) / 210);
      ctx.fillStyle = `rgba(0,0,0,${scale * 0.28})`;
      ctx.beginPath();
      ctx.ellipse(horse.x, state.groundY + 6, size * 0.48 * scale, 6 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (state.activePowerUps.shield.active || state.activePowerUps.invincible.active || state.effects.halo) {
      const haloRadius = state.effects.halo ? state.effects.halo.radius : size * 0.8;
      ctx.strokeStyle = state.activePowerUps.invincible.active ? 'rgba(255,230,80,0.75)' : 'rgba(90,230,150,0.65)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(horse.x, horse.y, haloRadius, 0, Math.PI * 2);
      ctx.stroke();
    }

    drawHorseSprite(ctx, {
      x: horse.x,
      y: horse.y,
      size,
      state: horse.state,
      runFrame: horse.runFrame || 0,
      flipFrame: horse.flipFrame || 0,
      isUnicorn: horse.isUnicorn,
    });

    ctx.restore();
  }

  function drawParticles(state) {
    for (const particle of state.particles) {
      ctx.fillStyle = particle.type === 'dust'
        ? `rgba(139,115,85,${particle.alpha})`
        : alphaColor(particle.color || '#FFD700', particle.alpha);
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawFloatingTexts(state) {
    ctx.font = 'bold 22px Microsoft YaHei';
    ctx.textAlign = 'center';
    for (const text of state.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = text.alpha;
      ctx.fillStyle = '#FFD700';
      ctx.fillText(text.text, text.x, text.y);
      ctx.restore();
    }
  }

  function drawEffects(state) {
    if (state.effects.speedNotice) {
      ctx.font = 'bold 38px Microsoft YaHei';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255, 60, 60, 0.86)';
      ctx.fillText('提速！', canvas.width / 2, 96);
    }

    if (state.effects.easterEgg) {
      const effect = state.effects.easterEgg;
      ctx.save();
      ctx.globalAlpha = effect.alpha;
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.scale(effect.scale, effect.scale);
      ctx.font = 'bold 80px Microsoft YaHei';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 4;
      ctx.strokeText(effect.text, 0, 0);
      ctx.fillStyle = '#FFD700';
      ctx.fillText(effect.text, 0, 0);
      ctx.restore();
    }

    for (const notification of state.notifications) {
      const index = state.notifications.indexOf(notification);
      const alpha = notification.age < 1200 ? 1 : Math.max(0, 1 - (notification.age - 1200) / 400);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = notificationTone(notification.tone);
      roundRect(ctx, 18, 86 + index * 38, 230, 30, 8);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 15px Microsoft YaHei';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(notification.text, 30, 101 + index * 38);
      ctx.restore();
    }
  }

  function drawPowerBar(state) {
    const active = Object.entries(state.activePowerUps).filter(([, value]) => value.active);
    active.forEach(([type, value], index) => {
      const definition = POWER_UPS[type];
      const x = 28;
      const y = canvas.height - 36 - index * 38;
      const ratio = value.timeLeft / definition.duration;

      ctx.fillStyle = definition.color;
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${definition.symbol.length > 1 ? 10 : 14}px Microsoft YaHei`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(definition.symbol, x, y);

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      roundRect(ctx, x + 22, y - 6, 96, 12, 4);
      ctx.fill();
      ctx.fillStyle = definition.color;
      roundRect(ctx, x + 22, y - 6, 96 * Math.max(0, ratio), 12, 4);
      ctx.fill();
      ctx.fillStyle = '#49351f';
      ctx.font = '12px Microsoft YaHei';
      ctx.textAlign = 'left';
      ctx.fillText(`${Math.ceil(value.timeLeft / 1000)}s`, x + 124, y);
    });
  }

  return { render };
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function alphaColor(hex, alpha) {
  const value = hex.replace('#', '');
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function notificationTone(tone) {
  return {
    coin: '#d99a00',
    power: '#3056a8',
    achievement: '#8d5a00',
    success: '#278a51',
    info: '#777',
  }[tone] || '#777';
}
