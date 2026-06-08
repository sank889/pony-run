const COLORS = {
  bodyMain: '#ff8fc4',
  bodyDark: '#c5638f',
  bodyHi: 'rgba(255,255,255,0.55)',
  bodyShade: 'rgba(70,30,60,0.4)',

  headMain: '#7adcff',
  headShade: '#3fa6d9',
  neckMain: '#83e394',
  neckShade: '#3fa55a',
  rumpMain: '#b7a6ff',
  rumpShade: '#7a64d9',

  armorGold: '#ffd34d',
  armorGoldHi: '#ffe97a',
  armorGoldShade: '#c89720',
  armorPurple: '#9b4dff',
  armorPurpleDark: '#5d2da6',

  rainbow: ['#ff4d4d', '#ff9d2b', '#ffd34d', '#3ecf6f', '#4fa8ff', '#9b4dff'],
  legColors: [
    { main: '#ff5252', shade: '#a02828' },
    { main: '#ff9d2b', shade: '#a85f10' },
    { main: '#4fa8ff', shade: '#1e6db8' },
    { main: '#9b4dff', shade: '#5d2da6' },
  ],

  eyeRed: '#ff3030',
  eyeGlow: 'rgba(255,90,90,0.85)',
  hoof: '#2a1a10',
};

export function drawHorseSprite(ctx, options) {
  const {
    x,
    y,
    size = 48,
    state = 'running',
    runFrame = 0,
    flipFrame = 0,
    isUnicorn = false,
    alpha = 1,
  } = options;

  const scale = size / 38;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const pose = computePose(state, runFrame, flipFrame);
  ctx.translate(0, pose.bodyY);
  ctx.rotate(pose.bodyRotation);

  drawTail(ctx, runFrame, state);
  drawLeg(ctx, -10, pose.hindFar, false, COLORS.legColors[0]);
  drawLeg(ctx, 14, pose.foreFar, false, COLORS.legColors[1]);
  drawBody(ctx);
  drawBackArmor(ctx);
  drawBellySkirt(ctx);
  drawNeckAndHead(ctx, pose.neckTilt, state, isUnicorn);
  drawLeg(ctx, -13, pose.hindNear, true, COLORS.legColors[2]);
  drawLeg(ctx, 11, pose.foreNear, true, COLORS.legColors[3]);

  if (state === 'dead') drawDeathStars(ctx);

  ctx.restore();
}

function computePose(state, runFrame, flipFrame) {
  const phase = runFrame * Math.PI;

  if (state === 'idle') {
    const bob = Math.sin(runFrame * Math.PI * 0.5) * 0.8;
    return {
      bodyY: bob,
      bodyRotation: 0,
      foreNear: 5,
      foreFar: -3,
      hindNear: -5,
      hindFar: 3,
      neckTilt: 0,
    };
  }

  if (state === 'running') {
    return {
      bodyY: Math.abs(Math.sin(phase * 2)) * -1.6,
      bodyRotation: Math.sin(phase * 2) * 0.025,
      foreNear: Math.sin(phase) * 38,
      foreFar: Math.sin(phase + 0.9) * 34,
      hindNear: -Math.sin(phase) * 38,
      hindFar: -Math.sin(phase + 0.9) * 34,
      neckTilt: Math.sin(phase * 2) * 0.02,
    };
  }

  if (state === 'jumping') {
    return {
      bodyY: 0,
      bodyRotation: -0.18,
      foreNear: -42,
      foreFar: -34,
      hindNear: 42,
      hindFar: 34,
      neckTilt: -0.12,
    };
  }

  if (state === 'doubleJumping') {
    const flipRotation = -Math.PI * 2 * Math.min(1, flipFrame);
    return {
      bodyY: 0,
      bodyRotation: flipRotation,
      foreNear: -48,
      foreFar: -40,
      hindNear: 48,
      hindFar: 40,
      neckTilt: -0.18,
    };
  }

  if (state === 'dead') {
    return {
      bodyY: 10,
      bodyRotation: 0.5,
      foreNear: 70,
      foreFar: 65,
      hindNear: -65,
      hindFar: -60,
      neckTilt: 0.5,
    };
  }

  return {
    bodyY: 0,
    bodyRotation: 0,
    foreNear: 0,
    foreFar: 0,
    hindNear: 0,
    hindFar: 0,
    neckTilt: 0,
  };
}

function drawBody(ctx) {
  ctx.save();

  ctx.fillStyle = COLORS.bodyDark;
  ctx.beginPath();
  ctx.ellipse(0, -3, 20, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.bodyMain;
  ctx.beginPath();
  ctx.ellipse(0, -3.5, 19, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.bodyHi;
  ctx.beginPath();
  ctx.ellipse(-2, -8, 14, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.bodyShade;
  ctx.beginPath();
  ctx.ellipse(0, 1, 17, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.neckMain;
  ctx.beginPath();
  ctx.ellipse(15, -4, 5.5, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.rumpMain;
  ctx.beginPath();
  ctx.ellipse(-16, -4, 6, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBackArmor(ctx) {
  ctx.save();

  ctx.fillStyle = COLORS.armorPurple;
  ctx.beginPath();
  ctx.moveTo(-12, -9);
  ctx.lineTo(10, -10);
  ctx.lineTo(12, -6);
  ctx.lineTo(-14, -5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.beginPath();
  ctx.moveTo(-10, -9);
  ctx.lineTo(8, -9.6);
  ctx.lineTo(7, -7.5);
  ctx.lineTo(-9, -7);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = COLORS.armorGold;
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(-12, -9);
  ctx.lineTo(10, -10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-14, -5);
  ctx.lineTo(12, -6);
  ctx.stroke();

  ctx.fillStyle = COLORS.armorGold;
  ctx.beginPath();
  ctx.arc(-8, -7.2, 0.85, 0, Math.PI * 2);
  ctx.arc(-3, -7.6, 0.85, 0, Math.PI * 2);
  ctx.arc(3, -7.8, 0.85, 0, Math.PI * 2);
  ctx.arc(8, -7.6, 0.85, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.armorGold;
  ctx.beginPath();
  ctx.arc(13, -3, 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff3060';
  ctx.beginPath();
  ctx.arc(13, -3, 1.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawBellySkirt(ctx) {
  ctx.save();

  ctx.strokeStyle = COLORS.armorGold;
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(-14, 1);
  ctx.lineTo(12, 1);
  ctx.stroke();

  let colorIdx = 0;
  for (let i = -13; i <= 9; i += 4) {
    ctx.fillStyle = COLORS.rainbow[colorIdx % COLORS.rainbow.length];
    ctx.beginPath();
    ctx.moveTo(i, 1.5);
    ctx.lineTo(i + 3, 1.5);
    ctx.lineTo(i + 2.6, 5);
    ctx.lineTo(i + 0.4, 5);
    ctx.closePath();
    ctx.fill();
    colorIdx++;
  }

  ctx.strokeStyle = COLORS.armorGoldShade;
  ctx.lineWidth = 0.4;
  ctx.beginPath();
  ctx.moveTo(-14, 5);
  ctx.lineTo(12, 5);
  ctx.stroke();

  ctx.restore();
}

function drawTail(ctx, runFrame, state) {
  const wave = state === 'dead' ? -3 : Math.sin(runFrame * Math.PI * 0.9) * 4;

  ctx.save();
  ctx.translate(-17, -5);

  const gradient = ctx.createLinearGradient(0, 0, -16, 14);
  gradient.addColorStop(0, '#ff4d4d');
  gradient.addColorStop(0.2, '#ff9d2b');
  gradient.addColorStop(0.4, '#ffd34d');
  gradient.addColorStop(0.6, '#3ecf6f');
  gradient.addColorStop(0.8, '#4fa8ff');
  gradient.addColorStop(1, '#9b4dff');
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-5, 3 + wave, -10, 8 + wave);
  ctx.quadraticCurveTo(-14, 12 + wave, -14, 16 + wave);
  ctx.stroke();

  const tipWave = wave * 0.6;
  const tipBaseX = -14;
  const tipBaseY = 16;
  const tips = [
    { dx: -2.5, dy: 4, color: '#ff4d4d' },
    { dx: -1, dy: 5, color: '#ffd34d' },
    { dx: 1.5, dy: 4.5, color: '#3ecf6f' },
    { dx: 3, dy: 3, color: '#9b4dff' },
  ];
  ctx.lineWidth = 1.7;
  for (const tip of tips) {
    ctx.strokeStyle = tip.color;
    ctx.beginPath();
    ctx.moveTo(tipBaseX, tipBaseY + tipWave);
    ctx.quadraticCurveTo(
      tipBaseX + tip.dx * 0.4,
      tipBaseY + tipWave + tip.dy * 0.5,
      tipBaseX + tip.dx,
      tipBaseY + tipWave + tip.dy,
    );
    ctx.stroke();
  }

  ctx.restore();
}

function drawLeg(ctx, baseX, swingDegrees, isNear, color) {
  ctx.save();
  ctx.translate(baseX, 2);
  ctx.rotate((swingDegrees * Math.PI) / 180);

  ctx.fillStyle = isNear ? color.main : color.shade;
  ctx.fillRect(-2, 0, 4, 11);

  if (isNear) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.fillRect(-2, 1, 1, 9);
  }

  const goldGrad = ctx.createLinearGradient(0, 10, 0, 16);
  goldGrad.addColorStop(0, COLORS.armorGoldHi);
  goldGrad.addColorStop(0.45, COLORS.armorGold);
  goldGrad.addColorStop(1, COLORS.armorGoldShade);
  ctx.fillStyle = goldGrad;
  ctx.beginPath();
  ctx.moveTo(-3, 10);
  ctx.lineTo(3, 10);
  ctx.lineTo(2.6, 16);
  ctx.lineTo(-2.6, 16);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = COLORS.armorGoldShade;
  ctx.lineWidth = 0.4;
  ctx.beginPath();
  ctx.moveTo(-3, 13);
  ctx.lineTo(3, 13);
  ctx.stroke();

  ctx.fillStyle = COLORS.hoof;
  ctx.beginPath();
  ctx.moveTo(-3, 15.5);
  ctx.lineTo(3, 15.5);
  ctx.lineTo(2.5, 19);
  ctx.lineTo(-2.5, 19);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawNeckAndHead(ctx, tilt, state, isUnicorn) {
  ctx.save();
  ctx.translate(13, -8);
  ctx.rotate(tilt - 0.35);

  ctx.fillStyle = COLORS.neckShade;
  ctx.beginPath();
  ctx.moveTo(-3, 4);
  ctx.lineTo(3.5, 4);
  ctx.lineTo(4.5, -11);
  ctx.lineTo(-2, -11);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = COLORS.neckMain;
  ctx.beginPath();
  ctx.moveTo(-2, 4);
  ctx.lineTo(3, 4);
  ctx.lineTo(4, -11);
  ctx.lineTo(-1.5, -11);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(2, -10, 1, 13);

  drawMane(ctx);

  ctx.fillStyle = COLORS.armorPurple;
  ctx.beginPath();
  ctx.moveTo(-2.5, -2);
  ctx.lineTo(3.5, -2);
  ctx.lineTo(3, -6);
  ctx.lineTo(-2, -6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = COLORS.armorGold;
  ctx.lineWidth = 0.6;
  ctx.stroke();

  drawNeckSpikes(ctx);

  ctx.save();
  ctx.translate(2, -12);
  ctx.rotate(0.55);

  ctx.fillStyle = COLORS.headShade;
  ctx.beginPath();
  ctx.ellipse(0, 0, 7.6, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.headMain;
  ctx.beginPath();
  ctx.ellipse(0, -0.4, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.bodyMain;
  ctx.beginPath();
  ctx.ellipse(5.5, 2, 3.6, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3a1530';
  ctx.beginPath();
  ctx.arc(7, 2.4, 0.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.headShade;
  ctx.beginPath();
  ctx.moveTo(-3, -4);
  ctx.lineTo(-1, -10);
  ctx.lineTo(1, -4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = COLORS.armorPurple;
  ctx.beginPath();
  ctx.moveTo(-1.6, -5);
  ctx.lineTo(-0.6, -9);
  ctx.lineTo(0.5, -5);
  ctx.closePath();
  ctx.fill();

  drawHeadCrest(ctx);

  ctx.fillStyle = COLORS.eyeGlow;
  ctx.beginPath();
  ctx.arc(2.2, -1, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.eyeRed;
  ctx.beginPath();
  ctx.arc(2.4, -1.2, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.armorGoldHi;
  ctx.beginPath();
  ctx.arc(2.7, -1.6, 0.45, 0, Math.PI * 2);
  ctx.fill();

  if (state === 'dead') {
    ctx.fillStyle = '#0d0805';
    ctx.beginPath();
    ctx.arc(2.4, -1.2, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isUnicorn) drawHorn(ctx);

  ctx.restore();
  ctx.restore();
}

function drawNeckSpikes(ctx) {
  ctx.save();
  const positions = [[-1, 3], [0, -1], [1, -6]];
  for (const [px, py] of positions) {
    const grad = ctx.createLinearGradient(px - 4, py, px, py);
    grad.addColorStop(0, COLORS.armorGoldHi);
    grad.addColorStop(1, COLORS.armorGoldShade);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - 4.5, py + 1);
    ctx.lineTo(px - 1.5, py + 2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawHeadCrest(ctx) {
  ctx.save();
  ctx.translate(-1, -4);

  const spikes = [
    { x: -2.5, y: 0, h: 5 },
    { x: 0, y: -1, h: 7.5 },
    { x: 2.5, y: 0, h: 5.5 },
  ];
  for (const spike of spikes) {
    const grad = ctx.createLinearGradient(spike.x, spike.y - spike.h, spike.x, spike.y);
    grad.addColorStop(0, COLORS.armorGoldHi);
    grad.addColorStop(1, COLORS.armorGoldShade);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(spike.x, spike.y);
    ctx.lineTo(spike.x + 1.3, spike.y - spike.h);
    ctx.lineTo(spike.x - 1.3, spike.y - spike.h);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = COLORS.armorGold;
  ctx.fillRect(-3.6, -0.4, 7.2, 1.4);
  ctx.fillStyle = '#ff3060';
  ctx.beginPath();
  ctx.arc(0, 0.5, 0.85, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawMane(ctx) {
  ctx.save();

  const gradient = ctx.createLinearGradient(0, -11, 0, 5);
  gradient.addColorStop(0, '#ff4d4d');
  gradient.addColorStop(0.2, '#ff9d2b');
  gradient.addColorStop(0.4, '#ffd34d');
  gradient.addColorStop(0.6, '#3ecf6f');
  gradient.addColorStop(0.8, '#4fa8ff');
  gradient.addColorStop(1, '#9b4dff');
  ctx.fillStyle = gradient;

  ctx.beginPath();
  ctx.moveTo(-2, -10);
  ctx.lineTo(-5.5, -6);
  ctx.lineTo(-3, -5);
  ctx.lineTo(-6.5, -1);
  ctx.lineTo(-3.5, 0);
  ctx.lineTo(-7, 4);
  ctx.lineTo(-2.5, 4);
  ctx.lineTo(-1, -8);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.moveTo(-2, -9);
  ctx.lineTo(-3.5, -5);
  ctx.lineTo(-4.5, -1);
  ctx.lineTo(-5, 3);
  ctx.lineTo(-3, 3);
  ctx.lineTo(-2, -1);
  ctx.lineTo(-1, -8);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawHorn(ctx) {
  ctx.save();
  ctx.translate(-0.5, -5);
  ctx.rotate(-0.4);
  const gradient = ctx.createLinearGradient(0, -10, 0, 0);
  gradient.addColorStop(0, '#fff3a0');
  gradient.addColorStop(1, '#d99323');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(2, -10);
  ctx.lineTo(-2, -10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawDeathStars(ctx) {
  ctx.save();
  ctx.translate(2, -24);
  ctx.fillStyle = '#ffd54f';
  drawStar(ctx, 0, 0, 3);
  drawStar(ctx, -7, 4, 2);
  drawStar(ctx, 8, 3, 2.4);
  ctx.restore();
}

function drawStar(ctx, x, y, radius) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + i * (Math.PI * 2) / 5;
    const xx = x + Math.cos(angle) * radius;
    const yy = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(xx, yy);
    else ctx.lineTo(xx, yy);
    const innerAngle = angle + Math.PI / 5;
    ctx.lineTo(x + Math.cos(innerAngle) * radius * 0.45, y + Math.sin(innerAngle) * radius * 0.45);
  }
  ctx.closePath();
  ctx.fill();
}
