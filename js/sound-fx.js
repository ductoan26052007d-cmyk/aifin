/* =========================================================
   Interactive Sound FX Synthesizer (Pure Web Audio API)
   Festive Christmas Celesta & Sleigh-Bell Chime Profile
   Contract: window.AfinApp.SoundFX = { init, isEnabled, toggle, setEnabled, play }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const SOUND_STORAGE_KEY = 'afin_sound_fx_v1';
  let enabled = true;
  let audioCtx = null;

  function loadPref() {
    try {
      const raw = localStorage.getItem(SOUND_STORAGE_KEY);
      if (raw === '0' || raw === 'false') return false;
      return true;
    } catch (e) {
      return true;
    }
  }

  function savePref() {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, enabled ? '1' : '0');
    } catch (e) { /* ignore */ }
  }

  function getCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try {
        audioCtx = new Ctx();
      } catch (e) {
        return null;
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) { /* ignore */ }
    }
    return audioCtx;
  }

  function tone(ctx, freq, startOffset, duration, type, volume, freqEnd) {
    try {
      const now = ctx.currentTime + (startOffset || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.08, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) { /* ignore audio scheduling issues */ }
  }

  function play(kind) {
    if (!enabled) return;
    const ctx = getCtx();
    if (!ctx) return;

    if (kind === 'click') {
      tone(ctx, 540, 0, 0.042, 'sine', 0.045, 420);
      tone(ctx, 1080, 0, 0.022, 'triangle', 0.015, 860);
    } else if (kind === 'correct' || kind === 'xp') {
      // Crystalline Christmas celesta bell chime
      tone(ctx, 659.25, 0, 0.14, 'sine', 0.06);
      tone(ctx, 987.77, 0.06, 0.22, 'sine', 0.055);
      tone(ctx, 1318.5, 0.09, 0.18, 'triangle', 0.025);
    } else if (kind === 'wrong') {
      tone(ctx, 220, 0, 0.14, 'triangle', 0.055, 150);
    } else if (kind === 'tick') {
      tone(ctx, 820, 0, 0.022, 'sine', 0.028, 620);
    } else if (kind === 'pop') {
      tone(ctx, 440, 0, 0.065, 'sine', 0.055, 660);
    } else if (kind === 'levelup') {
      // Festive 4-note Christmas carol bell fanfare
      [523.25, 659.25, 783.99, 1046.5].forEach(function (n, idx) {
        tone(ctx, n, idx * 0.08, 0.25, 'sine', 0.06);
        tone(ctx, n * 2, idx * 0.08, 0.16, 'triangle', 0.022);
      });
    } else if (kind === 'bell') {
      // Authentic examination hall brass chime (double resonant harmonic strike)
      const strikes = [0, 0.34];
      strikes.forEach(function (offset) {
        tone(ctx, 784, offset, 0.48, 'sine', 0.075);
        tone(ctx, 1568, offset, 0.32, 'triangle', 0.025);
        tone(ctx, 1174.66, offset + 0.01, 0.28, 'sine', 0.02);
      });
    } else if (kind === 'warn') {
      tone(ctx, 520, 0, 0.14, 'triangle', 0.06, 420);
      tone(ctx, 420, 0.14, 0.18, 'triangle', 0.06, 330);
    }
  }

  function updateButtonUI() {
    const btn = document.getElementById('sound-toggle-btn');
    if (!btn) return;
    btn.classList.toggle('muted', !enabled);
    btn.setAttribute('aria-pressed', String(enabled));
    btn.title = enabled ? 'Âm thanh hiệu ứng: Đang bật (nhấn để tắt)' : 'Âm thanh hiệu ứng: Đang tắt (nhấn để bật)';
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    savePref();
    updateButtonUI();
    if (enabled) play('click');
  }

  function toggle() {
    setEnabled(!enabled);
  }

  function init() {
    enabled = loadPref();
    updateButtonUI();
    const btn = document.getElementById('sound-toggle-btn');
    if (btn && !btn.dataset.sfxBound) {
      btn.dataset.sfxBound = '1';
      btn.addEventListener('click', toggle);
    }
  }

  App.SoundFX = {
    init: init,
    isEnabled: function () { return enabled; },
    toggle: toggle,
    setEnabled: setEnabled,
    play: play
  };
})();
