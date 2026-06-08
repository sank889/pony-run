export function createAudioSystem(settings) {
  let audioContext = null;
  let bgmOscillator = null;
  let bgmGain = null;

  function ensureContext() {
    if (!audioContext) {
      audioContext = new AudioContext();
    }

    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }

    return audioContext;
  }

  function playTone({ frequency = 440, duration = 0.08, type = 'sine', gain = 0.04, slideTo = null }) {
    if (!settings.sfxEnabled) return;

    const ctx = ensureContext();
    const oscillator = ctx.createOscillator();
    const volume = ctx.createGain();
    const now = ctx.currentTime;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    volume.gain.setValueAtTime(gain, now);
    volume.gain.exponentialRampToValueAtTime(0.001, now + duration);

    oscillator.connect(volume);
    volume.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  return {
    unlock() {
      ensureContext();
    },
    startMusic() {
      if (!settings.musicEnabled || bgmOscillator) return;

      const ctx = ensureContext();
      bgmOscillator = ctx.createOscillator();
      bgmGain = ctx.createGain();
      bgmOscillator.type = 'triangle';
      bgmOscillator.frequency.value = 110;
      bgmGain.gain.value = 0.012;
      bgmOscillator.connect(bgmGain);
      bgmGain.connect(ctx.destination);
      bgmOscillator.start();
    },
    stopMusic() {
      if (!bgmOscillator) return;
      bgmOscillator.stop();
      bgmOscillator.disconnect();
      bgmGain.disconnect();
      bgmOscillator = null;
      bgmGain = null;
    },
    syncMusic() {
      if (settings.musicEnabled) this.startMusic();
      else this.stopMusic();
    },
    jump() {
      playTone({ frequency: 360, slideTo: 620, duration: 0.12, type: 'square', gain: 0.035 });
    },
    coin() {
      playTone({ frequency: 900, slideTo: 1200, duration: 0.08, type: 'sine', gain: 0.045 });
    },
    hit() {
      playTone({ frequency: 150, slideTo: 70, duration: 0.2, type: 'sawtooth', gain: 0.05 });
    },
    powerUp() {
      playTone({ frequency: 520, slideTo: 900, duration: 0.16, type: 'triangle', gain: 0.045 });
    },
    achievement() {
      playTone({ frequency: 660, slideTo: 990, duration: 0.18, type: 'sine', gain: 0.05 });
      window.setTimeout(() => playTone({ frequency: 880, duration: 0.14, type: 'sine', gain: 0.04 }), 90);
    },
  };
}
