const KEYS = {
  highScore: 'ponyRunHighScore',
  achievements: 'ponyRunAchievements',
  settings: 'ponyRunSettings',
};

export function loadHighScore() {
  return Number.parseInt(localStorage.getItem(KEYS.highScore) || '0', 10);
}

export function saveHighScore(score) {
  localStorage.setItem(KEYS.highScore, String(Math.floor(score)));
}

export function loadUnlockedAchievements() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.achievements) || '[]');
  } catch {
    return [];
  }
}

export function saveUnlockedAchievements(achievements) {
  localStorage.setItem(KEYS.achievements, JSON.stringify([...new Set(achievements)]));
}

export function loadSettings() {
  try {
    return {
      musicEnabled: true,
      sfxEnabled: true,
      ...(JSON.parse(localStorage.getItem(KEYS.settings) || '{}')),
    };
  } catch {
    return { musicEnabled: true, sfxEnabled: true };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(KEYS.settings, JSON.stringify(settings));
}
