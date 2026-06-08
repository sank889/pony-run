import { POWER_UPS } from '../config/gameConfig.js';

export function createScreens({ overlay, hud, hudScore, hudCoins, pauseButton, touchButton }) {
  function showStart(state, handlers) {
    hud.classList.remove('hud--visible');
    overlay.classList.add('screen--visible');
    overlay.innerHTML = `
      <div class="panel panel--top">
        <p class="eyebrow">Pony Run</p>
        <h1>小马快跑</h1>
        <p>跳过障碍、收集金币、触发成语彩蛋。<br>腾空时再按一次空格可以<strong>二段跳</strong>。</p>
        <div class="stats-row">
          <span>最高分：${state.highScore} 米</span>
          <span>已解锁成语：${state.unlockedAchievements.length}</span>
        </div>
        <div class="button-row">
          <button data-action="start" class="primary-button">开始游戏</button>
          <button data-action="guide" class="secondary-button">操作说明</button>
          <button data-action="settings" class="secondary-button">设置</button>
        </div>
      </div>
    `;
    bindOverlay(handlers);
  }

  function showGuide(handlers) {
    overlay.classList.add('screen--visible');
    overlay.innerHTML = `
      <div class="panel panel--compact">
        <h2>操作说明</h2>
        <p>空格 / 点击画面 / 手机端“跳跃”：开始、跳跃、重新开始。</p>
        <p><strong>腾空时再按一次可以二段跳。</strong></p>
        <p>长按空格或长按跳跃按钮可以跳得更高。按 P 或 Esc 可暂停。</p>
        <p>收集金币和道具，避开低栏、高栏、双栏、飞鸟和浮动栏。</p>
        <button data-action="back" class="primary-button">返回</button>
      </div>
    `;
    bindOverlay(handlers);
  }

  function showSettings(state, handlers) {
    overlay.classList.add('screen--visible');
    overlay.innerHTML = `
      <div class="panel panel--compact">
        <h2>设置</h2>
        <label class="setting-line">
          <span>背景音乐</span>
          <input data-action="toggleMusic" type="checkbox" ${state.settings.musicEnabled ? 'checked' : ''}>
        </label>
        <label class="setting-line">
          <span>游戏音效</span>
          <input data-action="toggleSfx" type="checkbox" ${state.settings.sfxEnabled ? 'checked' : ''}>
        </label>
        <button data-action="back" class="primary-button">返回</button>
      </div>
    `;
    bindOverlay(handlers);
  }

  function showPause(state, handlers) {
    overlay.classList.add('screen--visible');
    overlay.innerHTML = `
      <div class="panel panel--compact">
        <h2>已暂停</h2>
        <p>本局距离：${Math.floor(state.score)} 米，金币：${state.coinCount}</p>
        <div class="button-row">
          <button data-action="resume" class="primary-button">继续</button>
          <button data-action="restart" class="secondary-button">重新开始</button>
          <button data-action="settings" class="secondary-button">设置</button>
        </div>
      </div>
    `;
    bindOverlay(handlers);
  }

  function showGameOver(state, handlers) {
    hud.classList.remove('hud--visible');
    overlay.classList.add('screen--visible');
    overlay.innerHTML = `
      <div class="panel">
        <p class="eyebrow">马失前蹄</p>
        <h1>本次 ${Math.floor(state.score)} 米</h1>
        <div class="stats-row">
          <span>金币：${state.coinCount}</span>
          <span>最高分：${state.highScore} 米</span>
        </div>
        <p>本局成语：${state.achievedThisRun.length ? state.achievedThisRun.join(' / ') : '暂未解锁'}</p>
        <button data-action="restart" class="primary-button">再跑一次</button>
      </div>
    `;
    bindOverlay(handlers);
  }

  function hideOverlay() {
    overlay.classList.remove('screen--visible');
    overlay.innerHTML = '';
    hud.classList.add('hud--visible');
  }

  function updateHud(state) {
    hudScore.textContent = `${Math.floor(state.score)} 米`;
    hudCoins.textContent = `金币 ${state.coinCount}`;
    pauseButton.disabled = state.status !== 'running';
    touchButton.hidden = state.status === 'dead';
  }

  function bindOverlay(handlers) {
    overlay.querySelectorAll('[data-action]').forEach((node) => {
      const action = node.dataset.action;
      if (node.type === 'checkbox') {
        node.addEventListener('change', () => handlers[action]?.(node.checked));
      } else {
        node.addEventListener('click', () => handlers[action]?.());
      }
    });
  }

  function renderPowerUpLegend() {
    return Object.values(POWER_UPS)
      .map((power) => `${power.symbol} ${power.label}`)
      .join(' / ');
  }

  return {
    showStart,
    showGuide,
    showSettings,
    showPause,
    showGameOver,
    hideOverlay,
    updateHud,
    renderPowerUpLegend,
  };
}
