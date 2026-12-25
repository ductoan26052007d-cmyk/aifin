/* =========================================================
   Fun Studio — Interactive Kinetic UI & Study Delights
   1. Live Interactive 3D Hero Canvas (Simplex / Minecraft Voxel)
   2. Daily Geometry Challenge + Canvas Roulette Wheel
   3. Minimal Floating Utility Dock: Pomodoro + Offline Web Audio
      Ambient Soundscapes + Zen Focus Mode + Geometry Scratchpad
   4. Micro-Interactions: Pointer Spotlight, Reading Progress, +XP Float
   Contract: window.AfinApp.FunStudio
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const DAILY_STORAGE_KEY = 'afin_daily_challenge_v1';
  const ZEN_STORAGE_KEY = 'afin_zen_mode_v1';
  const SNOW_STORAGE_KEY = 'afin_noel_snow_v1';
  const PERF_STORAGE_KEY = 'afin_perf_mode_v1';

  let snowEnabled = true;
  let perfMode = false;
  let snowRaf = null;
  let snowMouseVx = 0;
  let snowMouseLastX = null;
  let sparkleBursts = [];
  let carolEnabled = false;
  let carolTimer = null;
  let carolCtx = null;
  let carolStep = 0;
  let carolSongIdx = 0;

  /* =========================================================
     HELPERS
     ========================================================= */
  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function loadDaily() {
    try {
      const raw = localStorage.getItem(DAILY_STORAGE_KEY);
      if (!raw) return { lastDone: '', streak: 0, spins: 0 };
      return Object.assign({ lastDone: '', streak: 0, spins: 0 }, JSON.parse(raw));
    } catch (e) {
      return { lastDone: '', streak: 0, spins: 0 };
    }
  }

  function saveDaily(d) {
    try { localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(d)); } catch (e) {}
  }

  function isDailyCompletedToday() {
    return loadDaily().lastDone === todayKey();
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'noel';
  }

  /* =========================================================
     0. GENTLE CHRISTMAS SNOWFALL ENGINE (60FPS PARALLAX)
     ========================================================= */
  function loadSnowPref() {
    try {
      const raw = localStorage.getItem(SNOW_STORAGE_KEY);
      if (raw === '0' || raw === 'false') return false;
      return true;
    } catch (e) {
      return true;
    }
  }

  function updateSnowToggleButtons() {
    document.querySelectorAll('#toggle-snow-btn, [data-toggle-snow]').forEach(function (btn) {
      btn.classList.toggle('active', snowEnabled);
      btn.setAttribute('aria-pressed', String(snowEnabled));
    });
  }

  function toggleSnowfall(forceVal) {
    snowEnabled = typeof forceVal === 'boolean' ? forceVal : !snowEnabled;
    document.body.classList.toggle('snow-off', !snowEnabled);
    try { localStorage.setItem(SNOW_STORAGE_KEY, snowEnabled ? '1' : '0'); } catch (e) {}
    updateSnowToggleButtons();
    if (snowEnabled) startSnowLoop();
    return snowEnabled;
  }

  function mountSnowfall() {
    snowEnabled = loadSnowPref();
    document.body.classList.toggle('snow-off', !snowEnabled);
    updateSnowToggleButtons();
    if (snowEnabled) startSnowLoop();
  }

  /* =========================================================
     0A. CHRISTMAS MUSIC BOX (OFFLINE WEB AUDIO CELESTA)
     ========================================================= */
  const CAROL_SONGS = [
    // Jingle Bells (chorus) — [freqHz (0=rest), beats]
    [
      [659.25,1],[659.25,1],[659.25,2],
      [659.25,1],[659.25,1],[659.25,2],
      [659.25,1],[783.99,1],[523.25,1.5],[587.33,0.5],[659.25,3.5],[0,0.5],
      [698.46,1],[698.46,1],[698.46,1.5],[698.46,0.5],
      [698.46,1],[659.25,1],[659.25,1],[659.25,0.5],[659.25,0.5],
      [659.25,1],[587.33,1],[587.33,1],[659.25,1],[587.33,2],[783.99,2],
      [659.25,1],[659.25,1],[659.25,2],
      [659.25,1],[659.25,1],[659.25,2],
      [659.25,1],[783.99,1],[523.25,1.5],[587.33,0.5],[659.25,3.5],[0,0.5],
      [698.46,1],[698.46,1],[698.46,1.5],[698.46,0.5],
      [698.46,1],[659.25,1],[659.25,1],[659.25,0.5],[659.25,0.5],
      [783.99,1],[783.99,1],[698.46,1],[587.33,1],[523.25,3.5],[0,1.5]
    ],
    // We Wish You a Merry Christmas (first half)
    [
      [523.25,1],[698.46,1],[698.46,0.5],[783.99,0.5],[698.46,0.5],[659.25,0.5],
      [587.33,1],[587.33,1],[587.33,1],
      [783.99,1],[783.99,0.5],[880.00,0.5],[783.99,0.5],[698.46,0.5],
      [659.25,1],[523.25,1],[523.25,1],
      [880.00,1],[880.00,0.5],[932.33,0.5],[880.00,0.5],[783.99,0.5],
      [698.46,1],[587.33,1],[523.25,0.5],[523.25,0.5],
      [587.33,1],[783.99,1],[659.25,1],[698.46,2.5],[0,1.5]
    ]
  ];

  function playCelestaNote(freq, durSec) {
    if (!freq || !carolCtx) return;
    try {
      const now = carolCtx.currentTime;
      const osc = carolCtx.createOscillator();
      const harm = carolCtx.createOscillator();
      const g = carolCtx.createGain();
      const gh = carolCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      harm.type = 'triangle';
      harm.frequency.setValueAtTime(freq * 2, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.042, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.28, durSec * 1.45));
      gh.gain.setValueAtTime(0.0001, now);
      gh.gain.exponentialRampToValueAtTime(0.012, now + 0.01);
      gh.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.18, durSec * 0.9));
      osc.connect(g);
      harm.connect(gh);
      g.connect(carolCtx.destination);
      gh.connect(carolCtx.destination);
      osc.start(now);
      harm.start(now);
      osc.stop(now + Math.max(0.32, durSec * 1.5));
      harm.stop(now + Math.max(0.22, durSec * 1.0));
    } catch (e) {}
  }

  function updateCarolButtons() {
    document.querySelectorAll('#toggle-carol-btn, [data-toggle-carol]').forEach(function (btn) {
      btn.classList.toggle('active', carolEnabled);
      btn.setAttribute('aria-pressed', String(carolEnabled));
    });
  }

  function scheduleCarolStep() {
    if (!carolEnabled) return;
    const song = CAROL_SONGS[carolSongIdx];
    const item = song[carolStep];
    const beatMs = carolSongIdx === 0 ? 275 : 330;
    const durMs = item[1] * beatMs;
    if (!document.hidden && item[0] > 0) {
      playCelestaNote(item[0], durMs / 1000);
    }
    carolStep++;
    if (carolStep >= song.length) {
      carolStep = 0;
      carolSongIdx = (carolSongIdx + 1) % CAROL_SONGS.length;
    }
    carolTimer = setTimeout(scheduleCarolStep, durMs);
  }

  function toggleCarol(forceVal) {
    carolEnabled = typeof forceVal === 'boolean' ? forceVal : !carolEnabled;
    if (carolTimer) { clearTimeout(carolTimer); carolTimer = null; }
    updateCarolButtons();
    if (carolEnabled) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        if (!carolCtx) carolCtx = new Ctx();
        if (carolCtx.state === 'suspended') {
          try { carolCtx.resume(); } catch (e) {}
        }
        carolStep = 0;
        scheduleCarolStep();
      }
      if (App.SoundFX) App.SoundFX.play('xp');
    }
    return carolEnabled;
  }

  function spawnClickSparkles(x, y, count) {
    if (!snowEnabled) return;
    const n = count || 8;
    const colors = ['#f8cf6e', '#ffffff', '#7af7e8', '#ff6b78'];
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.4;
      const spd = 0.8 + Math.random() * 2.1;
      sparkleBursts.push({
        x: x,
        y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.6,
        life: 1,
        decay: 0.025 + Math.random() * 0.02,
        size: 3.5 + Math.random() * 4,
        rot: Math.random() * Math.PI,
        col: colors[i % colors.length]
      });
    }
    if (!snowRaf) startSnowLoop();
  }

  /* =========================================================
     0B. MAGICAL 3-LAYER CHRISTMAS SNOWFALL & CRYSTAL ENGINE
     ========================================================= */
  function startSnowLoop() {
    if (snowRaf) return;
    const canvas = document.getElementById('snowfall-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const FLAKES = [];
    const COUNT = 86;

    function makeFlake(w, h, randomY) {
      const layer = Math.random(); // 0..0.45 far, 0.45..0.82 mid, 0.82..1 crystal hero
      const isCrystal = layer > 0.82;
      const isGoldMote = !isCrystal && Math.random() < 0.09;
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -14 - Math.random() * 40,
        r: isCrystal ? (4.8 + Math.random() * 4.2) : (layer > 0.45 ? 2.1 + Math.random() * 2.1 : 1.0 + Math.random() * 1.1),
        vy: isCrystal ? (0.65 + Math.random() * 0.72) : (0.35 + layer * 0.72 + Math.random() * 0.35),
        vx: (Math.random() - 0.5) * 0.34,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.018,
        alpha: isCrystal ? (0.55 + Math.random() * 0.38) : (0.22 + layer * 0.48),
        crystal: isCrystal,
        gold: isGoldMote
      };
    }

    function drawCrystalFlake(cx, cy, radius, rot, strokeStyle) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = Math.max(0.85, radius * 0.14);
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -radius);
        ctx.moveTo(0, -radius * 0.56);
        ctx.lineTo(-radius * 0.28, -radius * 0.78);
        ctx.moveTo(0, -radius * 0.56);
        ctx.lineTo(radius * 0.28, -radius * 0.78);
        ctx.stroke();
      }
      ctx.restore();
    }

    function syncSize() {
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 800;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (!FLAKES.length) {
        for (let i = 0; i < COUNT; i++) FLAKES.push(makeFlake(w, h, true));
      }
    }

    function tick() {
      if (!snowEnabled && !sparkleBursts.length) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        snowRaf = null;
        return;
      }
      if (document.hidden || perfMode || document.body.classList.contains('exam-room-fullscreen') || document.body.classList.contains('slv-presenting') || document.body.classList.contains('slv-nb-split') || document.body.classList.contains('nb-is-open')) {
        if (perfMode) ctx.clearRect(0, 0, canvas.width, canvas.height);
        snowRaf = requestAnimationFrame(tick);
        return;
      }
      syncSize();
      const w = canvas.width;
      const h = canvas.height;
      const isSnowDay = getTheme() === 'snow';
      ctx.clearRect(0, 0, w, h);

      // Decay gentle pointer wind
      snowMouseVx *= 0.94;

      if (snowEnabled) {
        for (let i = 0; i < FLAKES.length; i++) {
          const f = FLAKES[i];
          f.phase += 0.016;
          f.rot += f.vrot;
          const depthScale = f.crystal ? 1.25 : 0.75;
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.phase) * 0.34 + snowMouseVx * depthScale;
          if (f.y > h + 18) {
            FLAKES[i] = makeFlake(w, h, false);
            continue;
          }
          if (f.x > w + 18) f.x = -18;
          else if (f.x < -18) f.x = w + 18;

          if (f.crystal) {
            const col = isSnowDay
              ? 'rgba(130, 178, 218, ' + (f.alpha * 0.78).toFixed(3) + ')'
              : 'rgba(228, 248, 255, ' + (f.alpha * 0.85).toFixed(3) + ')';
            drawCrystalFlake(f.x, f.y, f.r, f.rot, col);
          } else if (f.gold) {
            const tw = 0.55 + Math.sin(f.phase * 3.2) * 0.45;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 1.15, 0, Math.PI * 2);
            ctx.fillStyle = isSnowDay
              ? 'rgba(218, 152, 34, ' + (f.alpha * tw * 0.65).toFixed(3) + ')'
              : 'rgba(255, 224, 130, ' + (f.alpha * tw * 0.92).toFixed(3) + ')';
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = isSnowDay
              ? 'rgba(255, 255, 255, ' + Math.min(0.95, f.alpha * 1.25).toFixed(3) + ')'
              : 'rgba(240, 250, 255, ' + f.alpha.toFixed(3) + ')';
            ctx.fill();
            if (isSnowDay && f.r > 2.2) {
              ctx.strokeStyle = 'rgba(148, 194, 226, 0.35)';
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }
      }

      // Click sparkle star bursts
      for (let i = sparkleBursts.length - 1; i >= 0; i--) {
        const p = sparkleBursts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life -= p.decay;
        p.rot += 0.08;
        if (p.life <= 0) {
          sparkleBursts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        const s = p.size * (0.4 + p.life * 0.6);
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.28, -s * 0.28);
        ctx.lineTo(s, 0);
        ctx.lineTo(s * 0.28, s * 0.28);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.28, s * 0.28);
        ctx.lineTo(-s, 0);
        ctx.lineTo(-s * 0.28, -s * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      snowRaf = requestAnimationFrame(tick);
    }
    snowRaf = requestAnimationFrame(tick);
  }

  /* =========================================================
     1. LIVE INTERACTIVE 3D HERO CANVAS
     ========================================================= */
  let heroRaf = null;
  let heroCanvasRef = null;

  function unmountHero3D() {
    if (heroRaf) {
      cancelAnimationFrame(heroRaf);
      heroRaf = null;
    }
    heroCanvasRef = null;
  }

  function mountHero3D(canvas) {
    unmountHero3D();
    if (!canvas) return;
    heroCanvasRef = canvas;

    let yaw = 0.68;
    let pitch = -0.46;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velYaw = 0.0055;
    let t = 0;

    function project(x, y, z, cx, cy, scale) {
      const cyw = Math.cos(yaw), syw = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = x * cyw - z * syw;
      const z1 = x * syw + z * cyw;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const fov = 5.4;
      const persp = fov / (fov + z2);
      return { x: cx + x1 * scale * persp, y: cy - y2 * scale * persp, z: z2 };
    }

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      yaw += dx * 0.014;
      pitch = Math.max(-1.05, Math.min(1.05, pitch + dy * 0.012));
      velYaw = dx * 0.002;
    });
    const endDrag = function () { dragging = false; };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    // Lush Interactive 3D Snow-Globe Christmas Tree in E³ (4 Shaded Pine Tiers + Gifts + Fairy Lights + Star Rays)
    const ORNAMENTS = [
      { h: -0.58, r: 0.96, a: 0.35, col: '#ff5263' },
      { h: -0.54, r: 0.93, a: 1.55, col: '#f8cf6e' },
      { h: -0.56, r: 0.95, a: 2.85, col: '#6ff7e6' },
      { h: -0.52, r: 0.92, a: 4.15, col: '#ff5263' },
      { h: -0.57, r: 0.95, a: 5.35, col: '#f8cf6e' },
      { h: -0.18, r: 0.77, a: 0.85, col: '#f8cf6e' },
      { h: -0.12, r: 0.74, a: 2.15, col: '#ff5263' },
      { h: -0.16, r: 0.76, a: 3.45, col: '#6ff7e6' },
      { h: -0.14, r: 0.75, a: 4.95, col: '#f8cf6e' },
      { h:  0.22, r: 0.56, a: 0.50, col: '#6ff7e6' },
      { h:  0.26, r: 0.54, a: 2.30, col: '#f8cf6e' },
      { h:  0.24, r: 0.55, a: 4.10, col: '#ff5263' },
      { h:  0.60, r: 0.33, a: 1.15, col: '#f8cf6e' },
      { h:  0.62, r: 0.31, a: 3.90, col: '#ff5263' }
    ];

    const GIFTS = [
      { x: -0.68, z: 0.56, s: 0.22, body: '#d62f42', lid: '#ef4457', rib: '#f8cf6e' },
      { x:  0.66, z: 0.42, s: 0.20, body: '#12855f', lid: '#19a974', rib: '#fff0c4' },
      { x:  0.08, z: 0.78, s: 0.17, body: '#2563a8', lid: '#3b82d6', rib: '#f8cf6e' }
    ];

    function drawGiftBox(ctx, g, cx, cy, scale) {
      const s = g.s;
      const y0 = -0.82;
      const y1 = y0 + s * 1.15;
      const corners = [
        [g.x - s, y0, g.z - s], [g.x + s, y0, g.z - s],
        [g.x + s, y0, g.z + s], [g.x - s, y0, g.z + s],
        [g.x - s, y1, g.z - s], [g.x + s, y1, g.z - s],
        [g.x + s, y1, g.z + s], [g.x - s, y1, g.z + s]
      ].map(function (c) { return project(c[0], c[1], c[2], cx, cy, scale); });
      const faces = [
        { idx: [0,1,5,4], col: g.body },
        { idx: [1,2,6,5], col: g.body },
        { idx: [2,3,7,6], col: g.body },
        { idx: [3,0,4,7], col: g.body },
        { idx: [4,5,6,7], col: g.lid, isTop: true }
      ];
      faces.forEach(function (fc) {
        fc.z = (corners[fc.idx[0]].z + corners[fc.idx[1]].z + corners[fc.idx[2]].z + corners[fc.idx[3]].z) / 4;
      });
      faces.sort(function (a, b) { return b.z - a.z; });
      faces.forEach(function (fc) {
        ctx.beginPath();
        fc.idx.forEach(function (vi, k) {
          if (k === 0) ctx.moveTo(corners[vi].x, corners[vi].y);
          else ctx.lineTo(corners[vi].x, corners[vi].y);
        });
        ctx.closePath();
        ctx.fillStyle = fc.col;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
        if (fc.isTop) {
          const m0 = project(g.x - s, y1, g.z, cx, cy, scale);
          const m1 = project(g.x + s, y1, g.z, cx, cy, scale);
          const m2 = project(g.x, y1, g.z - s, cx, cy, scale);
          const m3 = project(g.x, y1, g.z + s, cx, cy, scale);
          ctx.strokeStyle = g.rib;
          ctx.lineWidth = 2.1;
          ctx.beginPath();
          ctx.moveTo(m0.x, m0.y); ctx.lineTo(m1.x, m1.y);
          ctx.moveTo(m2.x, m2.y); ctx.lineTo(m3.x, m3.y);
          ctx.stroke();
        }
      });
    }

    function drawNoelTree3DScene(ctx, w, h, isSnow) {
      const cx = w * 0.5;
      const cy = h * 0.465;
      const scale = Math.min(w, h) * 0.305;
      const gold = isSnow ? '#d48814' : '#f8cf6e';

      // 0. Cozy Ambient Backdrop Glow Behind Tree
      const halo = ctx.createRadialGradient(cx, cy - scale * 0.1, scale * 0.15, cx, cy, scale * 1.48);
      if (isSnow) {
        halo.addColorStop(0, 'rgba(255, 244, 204, 0.58)');
        halo.addColorStop(0.55, 'rgba(182, 224, 246, 0.25)');
        halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else {
        halo.addColorStop(0, 'rgba(52, 211, 153, 0.26)');
        halo.addColorStop(0.45, 'rgba(248, 207, 110, 0.12)');
        halo.addColorStop(1, 'rgba(6, 18, 24, 0)');
      }
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // 1. Snow-Mound Ground Disc & Glowing Frost Ring in y = -0.82
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const pt = project(Math.cos(a) * 1.24, -0.82, Math.sin(a) * 1.24, cx, cy, scale);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.fillStyle = isSnow ? 'rgba(255, 255, 255, 0.85)' : 'rgba(218, 244, 248, 0.14)';
      ctx.fill();
      ctx.strokeStyle = isSnow ? 'rgba(130, 180, 215, 0.65)' : 'rgba(111, 247, 230, 0.34)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Trunk segment
      const tr0 = project(0, -0.82, 0, cx, cy, scale);
      const tr1 = project(0, -0.58, 0, cx, cy, scale);
      ctx.beginPath();
      ctx.moveTo(tr0.x, tr0.y);
      ctx.lineTo(tr1.x, tr1.y);
      ctx.strokeStyle = isSnow ? '#7d4d25' : '#9c6638';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.stroke();

      // 2. Four Lush Evergreen Conical Tiers with Frosted Snow-Dusted Rims
      const tiers = isSnow ? [
        { yBot: -0.64, yTop: -0.08, rBot: 1.06, fillA: 'rgba(18, 128, 92, 0.86)', fillB: 'rgba(12, 98, 72, 0.90)', edge: '#e6f6ff' },
        { yBot: -0.26, yTop:  0.28, rBot: 0.86, fillA: 'rgba(24, 148, 106, 0.88)', fillB: 'rgba(14, 114, 82, 0.92)', edge: '#eef9ff' },
        { yBot:  0.10, yTop:  0.64, rBot: 0.66, fillA: 'rgba(30, 168, 120, 0.90)', fillB: 'rgba(16, 128, 92, 0.92)', edge: '#f5fbff' },
        { yBot:  0.46, yTop:  0.98, rBot: 0.44, fillA: 'rgba(46, 188, 136, 0.92)', fillB: 'rgba(22, 142, 102, 0.94)', edge: '#ffffff' }
      ] : [
        { yBot: -0.64, yTop: -0.08, rBot: 1.06, fillA: 'rgba(14, 120, 88, 0.72)', fillB: 'rgba(8, 86, 66, 0.80)', edge: '#7efce8' },
        { yBot: -0.26, yTop:  0.28, rBot: 0.86, fillA: 'rgba(20, 152, 110, 0.74)', fillB: 'rgba(10, 108, 80, 0.82)', edge: '#8fffe6' },
        { yBot:  0.10, yTop:  0.64, rBot: 0.66, fillA: 'rgba(34, 182, 130, 0.75)', fillB: 'rgba(16, 128, 94, 0.82)', edge: '#c6fff3' },
        { yBot:  0.46, yTop:  0.98, rBot: 0.44, fillA: 'rgba(56, 206, 152, 0.78)', fillB: 'rgba(24, 148, 108, 0.84)', edge: '#e6fffb' }
      ];

      const facets = [];
      const SIDES = 10;
      tiers.forEach(function (tr, tIdx) {
        const apex = project(0, tr.yTop, 0, cx, cy, scale);
        for (let k = 0; k < SIDES; k++) {
          const a0 = (k / SIDES) * Math.PI * 2 + tIdx * 0.31;
          const a1 = ((k + 1) / SIDES) * Math.PI * 2 + tIdx * 0.31;
          const p0 = project(Math.cos(a0) * tr.rBot, tr.yBot, Math.sin(a0) * tr.rBot, cx, cy, scale);
          const p1 = project(Math.cos(a1) * tr.rBot, tr.yBot, Math.sin(a1) * tr.rBot, cx, cy, scale);
          facets.push({
            pts: [apex, p0, p1],
            z: (apex.z + p0.z + p1.z) / 3,
            fill: k % 2 === 0 ? tr.fillA : tr.fillB,
            edge: tr.edge
          });
        }
      });

      facets.sort(function (a, b) { return b.z - a.z; });
      facets.forEach(function (fc) {
        ctx.beginPath();
        ctx.moveTo(fc.pts[0].x, fc.pts[0].y);
        ctx.lineTo(fc.pts[1].x, fc.pts[1].y);
        ctx.lineTo(fc.pts[2].x, fc.pts[2].y);
        ctx.closePath();
        ctx.fillStyle = fc.fill;
        ctx.fill();
        ctx.strokeStyle = isSnow ? 'rgba(255,255,255,0.45)' : 'rgba(111,247,230,0.22)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
        // Snow-dusted bottom lip on each pine facet
        ctx.beginPath();
        ctx.moveTo(fc.pts[1].x, fc.pts[1].y);
        ctx.lineTo(fc.pts[2].x, fc.pts[2].y);
        ctx.strokeStyle = fc.edge;
        ctx.lineWidth = isSnow ? 2.2 : 1.5;
        ctx.stroke();
      });

      // 3. Wrapped 3D Gift Boxes under the Tree
      GIFTS.slice().sort(function (a, b) {
        return project(b.x, -0.8, b.z, cx, cy, scale).z - project(a.x, -0.8, a.z, cx, cy, scale).z;
      }).forEach(function (g) { drawGiftBox(ctx, g, cx, cy, scale); });

      // 4. Spiral Golden Fairy-Light Garland
      ctx.beginPath();
      const fairyLights = [];
      for (let s = 0; s <= 64; s++) {
        const u = s / 64;
        const yy = -0.60 + u * 1.48;
        const rr = (1 - u * 0.83) * 1.05;
        const ang = u * Math.PI * 6.0 + t * 0.45;
        const gp = project(Math.cos(ang) * rr, yy, Math.sin(ang) * rr, cx, cy, scale);
        if (s === 0) ctx.moveTo(gp.x, gp.y); else ctx.lineTo(gp.x, gp.y);
        if (s % 4 === 0) fairyLights.push({ p: gp, idx: s });
      }
      ctx.strokeStyle = isSnow ? 'rgba(212, 136, 20, 0.78)' : 'rgba(248, 207, 110, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      fairyLights.forEach(function (fl) {
        const pulse = 0.65 + Math.sin(t * 4.2 + fl.idx) * 0.35;
        ctx.beginPath();
        ctx.arc(fl.p.x, fl.p.y, 2.3 + pulse * 1.1, 0, Math.PI * 2);
        ctx.fillStyle = fl.idx % 8 === 0 ? '#ffeaa7' : '#ff7b89';
        ctx.shadowColor = fl.idx % 8 === 0 ? '#f8cf6e' : '#ff5263';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // 5. Twinkling Jewel Ornaments
      ORNAMENTS.forEach(function (orn, idx) {
        const op = project(Math.cos(orn.a) * orn.r, orn.h, Math.sin(orn.a) * orn.r, cx, cy, scale);
        if (op.z > 0.35) return; // keep front side luminous & clean
        const rPulse = 3.4 + Math.sin(t * 3.1 + idx * 1.2) * 0.8;
        ctx.beginPath();
        ctx.arc(op.x, op.y, rPulse, 0, Math.PI * 2);
        ctx.fillStyle = orn.col;
        ctx.shadowColor = orn.col;
        ctx.shadowBlur = 7;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(op.x - 1, op.y - 1, rPulse * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fill();
      });

      // 6. Radiant Crowning Star of Bethlehem with Rotating Rays
      const starP = project(0, 1.13 + Math.sin(t * 2.2) * 0.035, 0, cx, cy, scale);
      ctx.save();
      ctx.translate(starP.x, starP.y);
      // Soft radial flare
      const sGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 26);
      sGlow.addColorStop(0, 'rgba(255, 244, 190, 0.9)');
      sGlow.addColorStop(1, 'rgba(248, 207, 110, 0)');
      ctx.fillStyle = sGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fill();
      // Rotating thin light rays
      ctx.save();
      ctx.rotate(t * 0.35);
      ctx.strokeStyle = 'rgba(255, 236, 168, 0.58)';
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 8; r++) {
        ctx.rotate(Math.PI / 4);
        const len = r % 2 === 0 ? 19 : 13;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(0, -len);
        ctx.stroke();
      }
      ctx.restore();
      const outerR = 10.5 + Math.sin(t * 3.0) * 1.1;
      const innerR = outerR * 0.42;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fillStyle = gold;
      ctx.fill();
      ctx.restore();

      // 7. Mini Snowfall Orbiting Inside the Snow Globe
      for (let p = 0; p < 18; p++) {
        const ang = t * 0.48 + p * 0.7;
        const rad = 0.85 + (p % 4) * 0.22;
        const ox = Math.cos(ang) * rad;
        const oz = Math.sin(ang) * rad;
        const oy = -0.8 + ((p * 0.29 - t * 0.35) % 2.1 + 2.1) % 2.1;
        const sp = project(ox, oy, oz, cx, cy, scale);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, p % 3 === 0 ? 2.1 : 1.35, 0, Math.PI * 2);
        ctx.fillStyle = isSnow ? 'rgba(255, 255, 255, 0.92)' : (p % 5 === 0 ? 'rgba(255, 224, 130, 0.85)' : 'rgba(240, 252, 255, 0.78)');
        ctx.fill();
      }
    }

    function frame() {
      if (!heroCanvasRef || !document.body.contains(heroCanvasRef)) {
        unmountHero3D();
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(180, Math.round(rect.width || 240));
      const h = Math.max(140, Math.round(rect.height || 196));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      if (!perfMode) {
        t += 0.016;
        if (!dragging) {
          yaw += velYaw;
          velYaw += (0.006 - velYaw) * 0.04;
        }
      }

      drawNoelTree3DScene(ctx, w, h, getTheme() === 'snow');
      ctx.restore();
      heroRaf = perfMode ? null : requestAnimationFrame(frame);
    }
    heroRaf = requestAnimationFrame(frame);
  }

  /* =========================================================
     2. DAILY CHALLENGE + CHRISTMAS GIFT ROULETTE WHEEL MODAL
     ========================================================= */
  const WHEEL_SLICES = [
    { label: 'Bất biến Afin',       color: '#e13946', text: '#ffffff', action: 'game',   target: 'invariants', desc: 'Luyện phản xạ phân loại bất biến trong 60 giây!' },
    { label: 'Xưởng Biến Hình',     color: '#10b981', text: '#062118', action: 'game',   target: 'transform',  desc: 'Ghép phép dời hình & trượt Afin khớp bóng hình!' },
    { label: 'Đơn hình 3D',         color: '#f5c463', text: '#1f1605', action: 'model',  target: 'simplex3d',  desc: 'Xoay 360° khối đơn hình và trọng tâm trong Bảo tàng 3D.' },
    { label: 'Hộp Quà +30 XP',      color: '#c82333', text: '#ffffff', action: 'xp',     target: 30,           desc: 'Mở hộp quà Giáng Sinh nhận ngay +30 XP thưởng!' },
    { label: 'Trực giao E³',        color: '#2dd4bf', text: '#062220', action: 'model',  target: 'vectors3d',  desc: 'Trực quan hóa trực giao hóa Gram-Schmidt trong E³.' },
    { label: 'Khối Tọa độ E³',      color: '#34d399', text: '#062016', action: 'model',  target: 'voxel3d',    desc: 'Khám phá khoảng cách Euclid & Manhattan trong không gian 3D!' },
    { label: 'Tốc độ Tọa độ',       color: '#f59e0b', text: '#1c1103', action: 'game',   target: 'speedrun',   desc: 'Thử thách Bác Sĩ Tọa Độ 60 giây!' },
    { label: 'Siêu mặt Bậc 2',      color: '#38bdf8', text: '#071d29', action: 'model',  target: 'quadrics3d', desc: 'Phân loại mặt bậc hai 3D bằng dạng toàn phương.' }
  ];

  let dailyModalEl = null;
  let dailyTab = 'daily';
  let dailyQuestionOffset = 0;
  let dailyChosenIdx = null;
  let wheelAngle = 0;
  let wheelSpinning = false;
  let wheelLastResult = null;
  let wheelRaf = null;

  function pickDailyQuestion(offset) {
    const bank = App.QUIZ_BANK || [];
    if (!bank.length) return null;
    const key = todayKey();
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0;
    }
    const idx = (Math.abs(hash) + (offset || 0)) % bank.length;
    return bank[idx];
  }

  function ensureDailyModal() {
    if (dailyModalEl) return dailyModalEl;
    const wrap = document.createElement('div');
    wrap.className = 'modal-overlay';
    wrap.id = 'daily-studio-modal';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = [
      '<div class="modal-card modal-daily" role="dialog" aria-label="Thử thách hằng ngày và Vòng quay định lý">',
      '  <div class="modal-header">',
      '    <div class="segmented-control" id="daily-modal-tabs">',
      '      <button class="seg-btn active" data-dtab="daily">Thử thách hôm nay</button>',
      '      <button class="seg-btn" data-dtab="wheel">Vòng quay Định lý</button>',
      '    </div>',
      '    <button class="icon-btn" id="close-daily-modal-btn" aria-label="Đóng">',
      '      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><path d="M18 6L6 18M6 6l12 12"/></svg>',
      '    </button>',
      '  </div>',
      '  <div class="modal-body" id="daily-modal-body"></div>',
      '</div>'
    ].join('');
    document.body.appendChild(wrap);
    dailyModalEl = wrap;

    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) closeDailyModal();
    });
    wrap.querySelector('#close-daily-modal-btn').addEventListener('click', closeDailyModal);
    wrap.querySelectorAll('[data-dtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (App.SoundFX) App.SoundFX.play('click');
        dailyTab = btn.dataset.dtab;
        renderDailyModal();
      });
    });
    return wrap;
  }

  function closeDailyModal() {
    if (wheelRaf) { cancelAnimationFrame(wheelRaf); wheelRaf = null; wheelSpinning = false; }
    if (!dailyModalEl) return;
    dailyModalEl.classList.remove('open');
    dailyModalEl.setAttribute('aria-hidden', 'true');
  }

  function openDailyModal(tab) {
    ensureDailyModal();
    dailyTab = tab === 'wheel' ? 'wheel' : 'daily';
    dailyChosenIdx = null;
    dailyQuestionOffset = 0;
    dailyModalEl.classList.add('open');
    dailyModalEl.setAttribute('aria-hidden', 'false');
    renderDailyModal();
  }

  function drawWheelCanvas(canvas, angle) {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 280;
    if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
      canvas.width = size * dpr;
      canvas.height = size * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2, cy = size / 2, r = size / 2 - 12;
    const n = WHEEL_SLICES.length;
    const arc = (Math.PI * 2) / n;

    // Outer subtle glow ring
    ctx.beginPath();
    ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(214, 173, 106, 0.35)';
    ctx.lineWidth = 3;
    ctx.stroke();

    for (let i = 0; i < n; i++) {
      const start = angle + i * arc;
      const end = start + arc;
      const sl = WHEEL_SLICES[i];

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = sl.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(16, 16, 15, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Label along slice radius
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + arc / 2);
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = sl.text;
      ctx.font = '700 10.5px "Be Vietnam Pro", sans-serif';
      ctx.fillText(sl.label, r - 10, 0);
      ctx.restore();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.fillStyle = getTheme() === 'snow' ? '#ffffff' : '#0b1c17';
    ctx.fill();
    ctx.strokeStyle = '#f5c463';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = getTheme() === 'snow' ? '#d62f3d' : '#f5c463';
    ctx.font = '700 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NOEL', cx, cy);

    // Top Pointer Arrow
    ctx.beginPath();
    ctx.moveTo(cx - 10, 2);
    ctx.lineTo(cx + 10, 2);
    ctx.lineTo(cx, 20);
    ctx.closePath();
    ctx.fillStyle = '#f4f0e8';
    ctx.fill();
    ctx.strokeStyle = '#141311';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }

  function renderDailyModal() {
    if (!dailyModalEl) return;
    dailyModalEl.querySelectorAll('[data-dtab]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.dtab === dailyTab);
    });
    const body = dailyModalEl.querySelector('#daily-modal-body');
    if (!body) return;

    const dState = loadDaily();
    const doneToday = dState.lastDone === todayKey();

    if (dailyTab === 'daily') {
      const q = pickDailyQuestion(dailyQuestionOffset);
      if (!q) {
        body.innerHTML = '<div class="readout-box">Chưa có dữ liệu câu hỏi.</div>';
        return;
      }
      const letters = ['A', 'B', 'C', 'D'];
      let h = '';
      h += '<div class="daily-top-meta">';
      h += '  <span class="tag tag-amber">' + (dailyQuestionOffset === 0 ? 'Câu vàng ' + todayKey() : 'Câu luyện thêm') + '</span>';
      if (doneToday) {
        h += '  <span class="tag tag-emerald">Đã chinh phục hôm nay · Chuỗi ' + Math.max(1, dState.streak) + ' ngày</span>';
      } else {
        h += '  <span class="tag tag-cyan">Thưởng +35 XP</span>';
      }
      h += '</div>';

      h += '<div class="daily-question-box">' + q.question + '</div>';
      h += '<div class="mcq-mini-list">';
      (q.options || []).forEach(function (opt, idx) {
        let cls = 'mcq-mini-btn';
        if (dailyChosenIdx !== null) {
          if (idx === q.answerIndex) cls += ' correct';
          else if (idx === dailyChosenIdx) cls += ' wrong';
        }
        h += '<button class="' + cls + '" data-daily-opt="' + idx + '" ' + (dailyChosenIdx !== null ? 'disabled' : '') + '>';
        h += '  <span class="option-letter">' + letters[idx] + '</span>';
        h += '  <span>' + opt + '</span>';
        h += '</button>';
      });
      h += '</div>';

      if (dailyChosenIdx !== null) {
        const ok = dailyChosenIdx === q.answerIndex;
        h += '<div class="daily-explain ' + (ok ? 'ok' : 'err') + '">';
        h += '  <strong>' + (ok ? 'Chính xác!' : 'Đáp án đúng là ' + letters[q.answerIndex]) + '</strong>';
        if (q.explanation) h += '  <div style="margin-top:6px">' + q.explanation + '</div>';
        h += '</div>';
        h += '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">';
        h += '  <button class="btn btn-sm" id="daily-spin-shortcut">Quay Vòng Quay Định Lý</button>';
        h += '  <button class="btn btn-sm btn-primary" id="daily-next-bonus">Câu ngẫu nhiên khác →</button>';
        h += '</div>';
      }

      body.innerHTML = h;
      App.renderMath(body);

      body.querySelectorAll('[data-daily-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (dailyChosenIdx !== null) return;
          dailyChosenIdx = Number(btn.dataset.dailyOpt);
          const ok = dailyChosenIdx === q.answerIndex;
          if (ok) {
            if (dailyQuestionOffset === 0 && !isDailyCompletedToday()) {
              const cur = loadDaily();
              cur.lastDone = todayKey();
              cur.streak = (cur.streak || 0) + 1;
              saveDaily(cur);
              if (App.addXP) App.addXP(35, 'Hoàn thành Thử thách Hôm nay');
              if (App.unlockBadge) App.unlockBadge('daily_challenger');
              const heroBtn = document.getElementById('dash-daily-btn');
              if (heroBtn) heroBtn.classList.add('daily-done');
            } else if (App.addXP) {
              App.addXP(10, 'Đúng câu thử thách nhanh');
            }
          } else {
            if (App.SoundFX) App.SoundFX.play('wrong');
            if (App.SmartStudy && typeof App.SmartStudy.recordMistake === 'function') {
              App.SmartStudy.recordMistake({
                id: 'quiz-' + q.id,
                source: 'quiz',
                chapter: q.chapter || 1,
                lessonId: q.lessonId || '',
                title: 'Thử thách: ' + String(q.topic || 'Hình học'),
                prompt: q.question,
                options: q.options,
                answerIndex: q.answerIndex,
                chosenIndex: dailyChosenIdx,
                explanation: q.explanation || ''
              });
            }
          }
          renderDailyModal();
        });
      });

      const nextBtn = body.querySelector('#daily-next-bonus');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          dailyQuestionOffset += 7;
          dailyChosenIdx = null;
          renderDailyModal();
        });
      }
      const spinShortcut = body.querySelector('#daily-spin-shortcut');
      if (spinShortcut) {
        spinShortcut.addEventListener('click', function () {
          dailyTab = 'wheel';
          renderDailyModal();
        });
      }
    } else {
      // Tab 2: Roulette Wheel
      let h = '';
      h += '<div class="wheel-layout">';
      h += '  <div class="wheel-canvas-col">';
      h += '    <canvas id="roulette-canvas" width="280" height="280" style="width:280px;height:280px;display:block"></canvas>';
      h += '    <button class="btn btn-primary" id="wheel-spin-btn" ' + (wheelSpinning ? 'disabled' : '') + '>' + (wheelSpinning ? 'Đang quay...' : 'Quay ngay!') + '</button>';
      h += '  </div>';
      h += '  <div class="wheel-result-col">';
      if (wheelLastResult) {
        h += '    <span class="tag tag-amber">Kết quả vòng quay</span>';
        h += '    <h3 class="wheel-res-title">' + escapeHtml(wheelLastResult.label) + '</h3>';
        h += '    <p class="wheel-res-desc">' + escapeHtml(wheelLastResult.desc) + '</p>';
        if (wheelLastResult.action !== 'xp') {
          h += '    <button class="btn btn-primary" id="wheel-go-btn">Khám phá ngay →</button>';
        } else {
          h += '    <span class="tag tag-emerald">Đã cộng +25 XP vào tài khoản!</span>';
        }
      } else {
        h += '    <span class="tag">Ngẫu hứng ôn tập</span>';
        h += '    <h3 class="wheel-res-title">Hôm nay học gì?</h3>';
        h += '    <p class="wheel-res-desc">Quay bánh xe để nhận thử thách 3D, Mini-Game hoặc rương XP bất ngờ.</p>';
      }
      h += '  </div>';
      h += '</div>';

      body.innerHTML = h;
      const cvs = body.querySelector('#roulette-canvas');
      drawWheelCanvas(cvs, wheelAngle);

      const spinBtn = body.querySelector('#wheel-spin-btn');
      if (spinBtn) {
        spinBtn.addEventListener('click', function () {
          if (wheelSpinning) return;
          wheelSpinning = true;
          wheelLastResult = null;
          spinBtn.disabled = true;
          spinBtn.textContent = 'Đang quay...';

          const startAngle = wheelAngle;
          const totalRot = Math.PI * 2 * (5 + Math.random() * 3) + Math.random() * Math.PI * 2;
          const duration = 3600;
          const t0 = performance.now();
          let lastSliceIndex = -1;
          const arc = (Math.PI * 2) / WHEEL_SLICES.length;

          function step(now) {
            const elapsed = now - t0;
            const p = Math.min(1, elapsed / duration);
            // Smooth cubic-out
            const ease = 1 - Math.pow(1 - p, 3);
            wheelAngle = startAngle + totalRot * ease;
            drawWheelCanvas(cvs, wheelAngle);

            // Calculate slice under top pointer (-PI/2)
            const norm = (((-Math.PI / 2 - wheelAngle) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
            const curSlice = Math.floor(norm / arc) % WHEEL_SLICES.length;
            if (curSlice !== lastSliceIndex) {
              lastSliceIndex = curSlice;
              if (App.SoundFX) App.SoundFX.play('tick');
            }

            if (p < 1) {
              wheelRaf = requestAnimationFrame(step);
            } else {
              wheelSpinning = false;
              wheelRaf = null;
              wheelLastResult = WHEEL_SLICES[curSlice];
              const d = loadDaily();
              d.spins = (d.spins || 0) + 1;
              saveDaily(d);
              if (wheelLastResult.action === 'xp') {
                if (App.addXP) App.addXP(wheelLastResult.target, 'Rương Vòng Quay Định Lý');
              } else if (App.SoundFX) {
                App.SoundFX.play('correct');
              }
              renderDailyModal();
            }
          }
          wheelRaf = requestAnimationFrame(step);
        });
      }

      const goBtn = body.querySelector('#wheel-go-btn');
      if (goBtn && wheelLastResult) {
        goBtn.addEventListener('click', function () {
          const res = wheelLastResult;
          closeDailyModal();
          if (res.action === 'game') App.navigate('games', { gameId: res.target });
          else if (res.action === 'model') App.navigate('models3d', { modelId: res.target });
        });
      }
    }
  }

  /* =========================================================
     3. FLOATING UTILITY DOCK: POMODORO + AMBIENT AUDIO + ZEN + SCRATCHPAD
     ========================================================= */
  let pomoDuration = 25 * 60;
  let pomoLeft = 25 * 60;
  let pomoRunning = false;
  let pomoInterval = null;
  let pomoOpen = false;

  // Offline Web Audio Ambient Sound Engine
  let ambCtx = null;
  let ambMode = 'off'; // 'off' | 'rain' | 'fire' | 'cave'
  let ambGain = null;
  let ambNodes = [];
  let ambTimer = null;
  let ambVolume = 0.35;

  function stopAmbient() {
    if (ambTimer) { clearInterval(ambTimer); ambTimer = null; }
    ambNodes.forEach(function (n) {
      try { n.stop && n.stop(); } catch (e) {}
      try { n.disconnect && n.disconnect(); } catch (e) {}
    });
    ambNodes = [];
  }

  function startAmbient(mode) {
    stopAmbient();
    ambMode = mode;
    if (mode === 'off') return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!ambCtx) ambCtx = new Ctx();
    if (ambCtx.state === 'suspended') { try { ambCtx.resume(); } catch (e) {} }

    const master = ambCtx.createGain();
    master.gain.value = ambVolume;
    master.connect(ambCtx.destination);
    ambGain = master;
    ambNodes.push(master);

    if (mode === 'rain' || mode === 'fire') {
      const len = ambCtx.sampleRate * 3;
      const buf = ambCtx.createBuffer(1, len, ambCtx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.015) * 0.9;
      }
      const src = ambCtx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const filter = ambCtx.createBiquadFilter();
      if (mode === 'rain') {
        filter.type = 'bandpass';
        filter.frequency.value = 720;
        filter.Q.value = 0.55;
      } else {
        filter.type = 'lowpass';
        filter.frequency.value = 210;
      }
      src.connect(filter);
      filter.connect(master);
      src.start();
      ambNodes.push(src, filter);

      if (mode === 'fire') {
        // Gentle occasional crackle pops
        ambTimer = setInterval(function () {
          if (ambMode !== 'fire' || !ambCtx || Math.random() > 0.45) return;
          try {
            const osc = ambCtx.createOscillator();
            const g = ambCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = 180 + Math.random() * 240;
            const now = ambCtx.currentTime;
            g.gain.setValueAtTime(0.0001, now);
            g.gain.exponentialRampToValueAtTime(0.06 * ambVolume, now + 0.006);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
            osc.connect(g);
            g.connect(ambCtx.destination);
            osc.start(now);
            osc.stop(now + 0.06);
          } catch (e) {}
        }, 420);
      }
    } else if (mode === 'cave') {
      // Gentle Christmas Celesta Music-Box Chimes (Winter Pentatonic & Major 7th Bells)
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.50, 783.99, 659.25, 587.33];
      let noteIdx = 0;
      function playNote() {
        if (ambMode !== 'cave' || !ambCtx) return;
        try {
          const freq = notes[noteIdx % notes.length];
          noteIdx++;
          const now = ambCtx.currentTime;
          const osc = ambCtx.createOscillator();
          const overtone = ambCtx.createOscillator();
          const g = ambCtx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          overtone.type = 'triangle';
          overtone.frequency.value = freq * 2;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.075 * ambVolume, now + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
          osc.connect(g);
          overtone.connect(g);
          g.connect(ambCtx.destination);
          osc.start(now);
          overtone.start(now);
          osc.stop(now + 2.7);
          overtone.stop(now + 2.7);
        } catch (e) {}
      }
      playNote();
      ambTimer = setInterval(playNote, 1850);
    }
  }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function updatePomoUI() {
    const pillTime = document.getElementById('dock-pomo-time');
    const pillBtn = document.getElementById('dock-pomo-btn');
    if (pillTime) pillTime.textContent = formatMMSS(pomoLeft);
    if (pillBtn) pillBtn.classList.toggle('running', pomoRunning);

    const bigTime = document.getElementById('pomo-big-time');
    const ring = document.getElementById('pomo-ring-fg');
    const toggleBtn = document.getElementById('pomo-toggle-btn');
    if (bigTime) bigTime.textContent = formatMMSS(pomoLeft);
    if (ring) {
      const circ = 2 * Math.PI * 36;
      const pct = pomoDuration > 0 ? (pomoLeft / pomoDuration) : 1;
      ring.style.strokeDasharray = String(circ);
      ring.style.strokeDashoffset = String(circ * (1 - pct));
    }
    if (toggleBtn) toggleBtn.textContent = pomoRunning ? 'Tạm dừng' : 'Bắt đầu';
  }

  function togglePomoTimer() {
    if (pomoRunning) {
      pomoRunning = false;
      clearInterval(pomoInterval);
      pomoInterval = null;
    } else {
      if (pomoLeft <= 0) pomoLeft = pomoDuration;
      pomoRunning = true;
      pomoInterval = setInterval(function () {
        pomoLeft = Math.max(0, pomoLeft - 1);
        updatePomoUI();
        if (pomoLeft === 0) {
          pomoRunning = false;
          clearInterval(pomoInterval);
          pomoInterval = null;
          updatePomoUI();
          if (pomoDuration >= 15 * 60 && App.addXP) {
            App.addXP(30, 'Hoàn thành phiên tập trung Pomodoro');
          } else if (App.SoundFX) {
            App.SoundFX.play('levelup');
          }
        }
      }, 1000);
    }
    if (App.SoundFX) App.SoundFX.play('click');
    updatePomoUI();
  }

  function setPomoMinutes(mins) {
    pomoRunning = false;
    if (pomoInterval) { clearInterval(pomoInterval); pomoInterval = null; }
    pomoDuration = mins * 60;
    pomoLeft = pomoDuration;
    updatePomoUI();
  }

  /* =========================================================
     4. INTERACTIVE GEOMETRY SCRATCHPAD
     ========================================================= */
  let scratchModalEl = null;
  let scratchTool = 'pen'; // 'pen' | 'line' | 'vector' | 'eraser'
  let scratchColor = '#d6ad6a';
  let scratchHistory = [];

  function openScratchpad() {
    if (!scratchModalEl) buildScratchpadModal();
    scratchModalEl.classList.add('open');
    scratchModalEl.setAttribute('aria-hidden', 'false');
    resizeScratchCanvas();
  }

  function closeScratchpad() {
    if (!scratchModalEl) return;
    scratchModalEl.classList.remove('open');
    scratchModalEl.setAttribute('aria-hidden', 'true');
  }

  function resizeScratchCanvas() {
    if (!scratchModalEl) return;
    const cvs = scratchModalEl.querySelector('#scratch-canvas');
    if (!cvs) return;
    const rect = cvs.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || 680));
    const h = Math.max(260, Math.round(rect.height || 380));
    if (cvs.width !== w || cvs.height !== h) {
      let prev = null;
      if (cvs.width > 0 && cvs.height > 0) {
        prev = document.createElement('canvas');
        prev.width = cvs.width;
        prev.height = cvs.height;
        prev.getContext('2d').drawImage(cvs, 0, 0);
      }
      cvs.width = w;
      cvs.height = h;
      if (prev) cvs.getContext('2d').drawImage(prev, 0, 0);
    }
  }

  function drawArrowHead(ctx, x1, y1, x2, y2) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = 11;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(ang - 0.42), y2 - len * Math.sin(ang - 0.42));
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(ang + 0.42), y2 - len * Math.sin(ang + 0.42));
    ctx.stroke();
  }

  function buildScratchpadModal() {
    const wrap = document.createElement('div');
    wrap.className = 'modal-overlay';
    wrap.id = 'scratchpad-modal';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = [
      '<div class="modal-card modal-scratch" role="dialog" aria-label="Bảng nháp hình học">',
      '  <div class="modal-header">',
      '    <div class="scratch-toolbar">',
      '      <button class="seg-btn active" data-stool="pen">Bút</button>',
      '      <button class="seg-btn" data-stool="line">Đoạn</button>',
      '      <button class="seg-btn" data-stool="vector">Vectơ →</button>',
      '      <button class="seg-btn" data-stool="eraser">Tẩy</button>',
      '      <span class="scratch-sep"></span>',
      '      <button class="swatch active" data-scol="#d6ad6a" style="background:#d6ad6a" aria-label="Vàng"></button>',
      '      <button class="swatch" data-scol="#5eb5a6" style="background:#5eb5a6" aria-label="Ngọc"></button>',
      '      <button class="swatch" data-scol="#5ec749" style="background:#5ec749" aria-label="Lục"></button>',
      '      <button class="swatch" data-scol="#e07660" style="background:#e07660" aria-label="Đỏ cam"></button>',
      '      <button class="swatch" data-scol="#f4f0e8" style="background:#f4f0e8" aria-label="Trắng"></button>',
      '      <span class="scratch-sep"></span>',
      '      <button class="btn btn-sm btn-ghost" id="scratch-axes-btn">+ Trục Oxy</button>',
      '      <button class="btn btn-sm btn-ghost" id="scratch-undo-btn">Hoàn tác</button>',
      '      <button class="btn btn-sm btn-ghost" id="scratch-clear-btn">Xóa</button>',
      '    </div>',
      '    <button class="icon-btn" id="close-scratch-btn" aria-label="Đóng bảng nháp">',
      '      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><path d="M18 6L6 18M6 6l12 12"/></svg>',
      '    </button>',
      '  </div>',
      '  <div class="scratch-canvas-stage">',
      '    <canvas id="scratch-canvas"></canvas>',
      '  </div>',
      '</div>'
    ].join('');
    document.body.appendChild(wrap);
    scratchModalEl = wrap;

    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeScratchpad(); });
    wrap.querySelector('#close-scratch-btn').addEventListener('click', closeScratchpad);

    wrap.querySelectorAll('[data-stool]').forEach(function (b) {
      b.addEventListener('click', function () {
        scratchTool = b.dataset.stool;
        wrap.querySelectorAll('[data-stool]').forEach(function (x) { x.classList.toggle('active', x === b); });
      });
    });
    wrap.querySelectorAll('[data-scol]').forEach(function (b) {
      b.addEventListener('click', function () {
        scratchColor = b.dataset.scol;
        wrap.querySelectorAll('[data-scol]').forEach(function (x) { x.classList.toggle('active', x === b); });
        if (scratchTool === 'eraser') {
          scratchTool = 'pen';
          wrap.querySelectorAll('[data-stool]').forEach(function (x) { x.classList.toggle('active', x.dataset.stool === 'pen'); });
        }
      });
    });

    const cvs = wrap.querySelector('#scratch-canvas');
    const ctx = cvs.getContext('2d');
    let drawing = false;
    let startX = 0, startY = 0;
    let snapshot = null;

    function pushUndo() {
      try {
        scratchHistory.push(ctx.getImageData(0, 0, cvs.width, cvs.height));
        if (scratchHistory.length > 24) scratchHistory.shift();
      } catch (e) {}
    }

    function getPos(e) {
      const r = cvs.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    cvs.addEventListener('pointerdown', function (e) {
      drawing = true;
      cvs.setPointerCapture && cvs.setPointerCapture(e.pointerId);
      pushUndo();
      const p = getPos(e);
      startX = p.x; startY = p.y;
      if (scratchTool === 'line' || scratchTool === 'vector') {
        snapshot = ctx.getImageData(0, 0, cvs.width, cvs.height);
      } else {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
      }
    });

    cvs.addEventListener('pointermove', function (e) {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (scratchTool === 'pen' || scratchTool === 'eraser') {
        ctx.globalCompositeOperation = scratchTool === 'eraser' ? 'destination-out' : 'source-over';
        ctx.strokeStyle = scratchColor;
        ctx.lineWidth = scratchTool === 'eraser' ? 18 : 2.6;
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else if (snapshot) {
        ctx.putImageData(snapshot, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = scratchColor;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        if (scratchTool === 'vector') drawArrowHead(ctx, startX, startY, p.x, p.y);
      }
    });

    const stopDraw = function () {
      drawing = false;
      snapshot = null;
      ctx.globalCompositeOperation = 'source-over';
    };
    cvs.addEventListener('pointerup', stopDraw);
    cvs.addEventListener('pointercancel', stopDraw);

    wrap.querySelector('#scratch-axes-btn').addEventListener('click', function () {
      pushUndo();
      const cx = Math.round(cvs.width / 2);
      const cy = Math.round(cvs.height / 2);
      ctx.save();
      ctx.strokeStyle = 'rgba(186, 178, 165, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(24, cy); ctx.lineTo(cvs.width - 24, cy);
      ctx.moveTo(cx, cvs.height - 20); ctx.lineTo(cx, 20);
      ctx.stroke();
      drawArrowHead(ctx, 24, cy, cvs.width - 24, cy);
      drawArrowHead(ctx, cx, cvs.height - 20, cx, 20);
      ctx.fillStyle = '#bab2a5';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillText('O', cx - 15, cy + 15);
      ctx.fillText('x', cvs.width - 20, cy - 8);
      ctx.fillText('y', cx + 10, 26);
      ctx.restore();
      if (App.SoundFX) App.SoundFX.play('pop');
    });

    wrap.querySelector('#scratch-undo-btn').addEventListener('click', function () {
      if (!scratchHistory.length) return;
      const img = scratchHistory.pop();
      ctx.putImageData(img, 0, 0);
    });

    wrap.querySelector('#scratch-clear-btn').addEventListener('click', function () {
      pushUndo();
      ctx.clearRect(0, 0, cvs.width, cvs.height);
    });
  }

  /* =========================================================
     5. FLOATING UTILITY DOCK + MICRO-POLISH (SPOTLIGHT / PROGRESS / +XP)
     ========================================================= */
  function toggleZenMode(forceVal) {
    const next = typeof forceVal === 'boolean' ? forceVal : !document.body.classList.contains('zen-focus-mode');
    document.body.classList.toggle('zen-focus-mode', next);
    try { localStorage.setItem(ZEN_STORAGE_KEY, next ? '1' : '0'); } catch (e) {}
    const btn = document.getElementById('dock-zen-btn');
    if (btn) btn.classList.toggle('active', next);
  }

  function mountFloatingDock() {
    if (document.getElementById('studio-float-dock')) return;

    // Top 2px Reading Progress Hairline
    const bar = document.createElement('div');
    bar.id = 'reading-progress-bar';
    bar.className = 'reading-progress-bar';
    document.body.appendChild(bar);

    let scrollTick = false;
    window.addEventListener('scroll', function () {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(function () {
        scrollTick = false;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 40 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        bar.style.width = pct + '%';
      });
    }, { passive: true });

    // Compact Bottom-Right Utility Dock
    const dock = document.createElement('div');
    dock.id = 'studio-float-dock';
    dock.className = 'studio-float-dock';
    dock.innerHTML = [
      '<div class="pomo-popover" id="pomo-popover" aria-hidden="true">',
      '  <div class="pomo-ring-wrap">',
      '    <svg viewBox="0 0 84 84" width="84" height="84">',
      '      <circle class="pomo-ring-bg" cx="42" cy="42" r="36" />',
      '      <circle class="pomo-ring-fg" id="pomo-ring-fg" cx="42" cy="42" r="36" />',
      '    </svg>',
      '    <span class="pomo-big-time" id="pomo-big-time">25:00</span>',
      '  </div>',
      '  <div class="pomo-presets">',
      '    <button class="seg-btn" data-pmin="15">15p</button>',
      '    <button class="seg-btn active" data-pmin="25">25p</button>',
      '    <button class="seg-btn" data-pmin="45">45p</button>',
      '    <button class="seg-btn" data-pmin="5">Nghỉ 5p</button>',
      '  </div>',
      '  <div class="pomo-controls">',
      '    <button class="btn btn-sm btn-primary" id="pomo-toggle-btn" style="flex:1">Bắt đầu</button>',
      '    <button class="btn btn-sm btn-ghost" id="pomo-reset-btn">Đặt lại</button>',
      '  </div>',
      '  <div class="pomo-ambient-block">',
      '    <span class="pomo-amb-label">Âm nền tập trung</span>',
      '    <div class="pomo-amb-grid">',
      '      <button class="seg-btn active" data-amb="off">Tắt</button>',
      '      <button class="seg-btn" data-amb="rain">Gió tuyết</button>',
      '      <button class="seg-btn" data-amb="fire">Lò sưởi</button>',
      '      <button class="seg-btn" data-amb="cave">Chuông Noel</button>',
      '    </div>',
      '  </div>',
      '</div>',
      '<div class="dock-pill">',
      '  <button class="dock-btn" id="dock-pomo-btn" title="Đồng hồ Pomodoro &amp; Nhạc nền tập trung">',
      '    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="1.8" fill="none"><circle cx="12" cy="13" r="8"/><polyline points="12 9 12 13 15 15"/><line x1="9" y1="2" x2="15" y2="2"/></svg>',
      '    <span id="dock-pomo-time">25:00</span>',
      '  </button>',
      '  <span class="dock-div"></span>',
      '  <button class="dock-btn" id="dock-scratch-btn" title="Bảng nháp hình học (Alt+S)">',
      '    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="1.8" fill="none"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
      '  </button>',
      '  <button class="dock-btn" id="dock-zen-btn" title="Chế độ Tập trung ẩn Sidebar (Alt+Z)">',
      '    <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="1.8" fill="none"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
      '  </button>',
      '</div>'
    ].join('');
    document.body.appendChild(dock);

    const pop = dock.querySelector('#pomo-popover');
    dock.querySelector('#dock-pomo-btn').addEventListener('click', function () {
      pomoOpen = !pomoOpen;
      pop.classList.toggle('open', pomoOpen);
      pop.setAttribute('aria-hidden', String(!pomoOpen));
      updatePomoUI();
    });

    dock.querySelector('#dock-scratch-btn').addEventListener('click', openScratchpad);
    dock.querySelector('#dock-zen-btn').addEventListener('click', function () {
      if (App.SoundFX) App.SoundFX.play('click');
      toggleZenMode();
    });

    dock.querySelector('#pomo-toggle-btn').addEventListener('click', togglePomoTimer);
    dock.querySelector('#pomo-reset-btn').addEventListener('click', function () {
      setPomoMinutes(Math.round(pomoDuration / 60));
    });

    dock.querySelectorAll('[data-pmin]').forEach(function (b) {
      b.addEventListener('click', function () {
        dock.querySelectorAll('[data-pmin]').forEach(function (x) { x.classList.toggle('active', x === b); });
        setPomoMinutes(Number(b.dataset.pmin));
      });
    });

    dock.querySelectorAll('[data-amb]').forEach(function (b) {
      b.addEventListener('click', function () {
        dock.querySelectorAll('[data-amb]').forEach(function (x) { x.classList.toggle('active', x === b); });
        startAmbient(b.dataset.amb);
      });
    });

    // Keyboard shortcuts: Alt+S (Scratchpad), Alt+Z (Zen Focus)
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (dailyModalEl && dailyModalEl.classList.contains('open')) closeDailyModal();
        if (scratchModalEl && scratchModalEl.classList.contains('open')) closeScratchpad();
        if (pomoOpen) {
          pomoOpen = false;
          pop.classList.remove('open');
        }
      }
      if (e.altKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        openScratchpad();
      }
      if (e.altKey && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault();
        toggleZenMode();
      }
    });

    // Spotlight cursor tracking on key interactive cards
    document.addEventListener('pointermove', function (e) {
      const card = e.target && e.target.closest && e.target.closest('.quick-card, .roadmap-node, .hero-banner, .review-lesson-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });

    updatePomoUI();
  }

  function spawnXPFloat(points) {
    if (!points || points <= 0) return;
    const el = document.createElement('div');
    el.className = 'xp-float-pop';
    el.textContent = '+' + points + ' XP';
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1250);
  }

  function loadPerfPref() {
    try {
      const raw = localStorage.getItem(PERF_STORAGE_KEY);
      return raw === '1' || raw === 'true';
    } catch (e) {
      return false;
    }
  }

  function syncPerfUI() {
    document.body.classList.toggle('perf-mode', perfMode);
    document.querySelectorAll('#toggle-perf-btn, [data-toggle-perf]').forEach(function (btn) {
      btn.classList.toggle('active', perfMode);
      btn.setAttribute('aria-pressed', String(perfMode));
    });
  }

  function togglePerfMode(forceVal, silent) {
    perfMode = typeof forceVal === 'boolean' ? forceVal : !perfMode;
    try { localStorage.setItem(PERF_STORAGE_KEY, perfMode ? '1' : '0'); } catch (e) {}
    syncPerfUI();
    if (perfMode) {
      const sc = document.getElementById('snowfall-canvas');
      if (sc) {
        const sctx = sc.getContext('2d');
        if (sctx) sctx.clearRect(0, 0, sc.width, sc.height);
      }
      if (heroRaf) { cancelAnimationFrame(heroRaf); heroRaf = null; }
      if (!silent && App.showToast) App.showToast('Đã bật Giảm lag (N) — tạm tắt hiệu ứng để viết & học siêu mượt');
    } else {
      if (snowEnabled && !snowRaf) startSnowLoop();
      if (heroCanvasRef && document.body.contains(heroCanvasRef)) mountHero3D(heroCanvasRef);
      if (!silent && App.showToast) App.showToast('Đã tắt Giảm lag (N) — khôi phục đầy đủ hiệu ứng Giáng Sinh');
    }
    // Notify active canvas tools (like StudyNotebook) to recalculate optimal DPR
    if (!silent) window.dispatchEvent(new Event('resize'));
    return perfMode;
  }

  function init() {
    perfMode = loadPerfPref();
    syncPerfUI();
    mountFloatingDock();
    mountSnowfall();
    updateCarolButtons();
    const perfBtn = document.getElementById('toggle-perf-btn');
    if (perfBtn) {
      perfBtn.addEventListener('click', function () {
        if (App.SoundFX) App.SoundFX.play('click');
        togglePerfMode();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const tgt = e.target;
      const tag = (tgt && tgt.tagName) ? tgt.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (tgt && tgt.isContentEditable)) return;
      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        if (App.SoundFX) App.SoundFX.play('click');
        togglePerfMode();
      }
    });
    const snowBtn = document.getElementById('toggle-snow-btn');
    if (snowBtn) {
      snowBtn.addEventListener('click', function (e) {
        if (App.SoundFX) App.SoundFX.play('click');
        const on = toggleSnowfall();
        if (on && !perfMode && e.clientX) spawnClickSparkles(e.clientX, e.clientY, 10);
      });
    }
    const carolBtn = document.getElementById('toggle-carol-btn');
    if (carolBtn) {
      carolBtn.addEventListener('click', function (e) {
        const on = toggleCarol();
        if (on && !perfMode && e.clientX) spawnClickSparkles(e.clientX, e.clientY, 12);
      });
    }
    // Gentle pointer wind sway for snow & festive click sparkles on interactive buttons
    document.addEventListener('pointermove', function (e) {
      if (!snowEnabled || perfMode) return;
      if (snowMouseLastX !== null) {
        const dx = e.clientX - snowMouseLastX;
        snowMouseVx = Math.max(-2.2, Math.min(2.2, snowMouseVx + dx * 0.015));
      }
      snowMouseLastX = e.clientX;
    }, { passive: true });
    document.addEventListener('click', function (e) {
      if (!snowEnabled || perfMode) return;
      if (document.body.classList.contains('exam-room-fullscreen') || document.body.classList.contains('slv-presenting')) return;
      const target = e.target && e.target.closest && e.target.closest('#dash-daily-btn, #dash-continue-btn, .theme-opt-btn, .quick-card');
      if (target && e.clientX > 0 && e.clientY > 0) {
        spawnClickSparkles(e.clientX, e.clientY, 9);
      }
    });
  }

  App.FunStudio = {
    init: init,
    mountHero3D: mountHero3D,
    unmountHero3D: unmountHero3D,
    openDailyModal: openDailyModal,
    closeDailyModal: closeDailyModal,
    isDailyCompletedToday: isDailyCompletedToday,
    openScratchpad: openScratchpad,
    toggleZenMode: toggleZenMode,
    toggleSnowfall: toggleSnowfall,
    toggleCarol: toggleCarol,
    togglePerfMode: togglePerfMode,
    isPerfMode: function () { return perfMode; },
    isCarolEnabled: function () { return carolEnabled; },
    isSnowEnabled: function () { return snowEnabled; },
    spawnXPFloat: spawnXPFloat
  };
})();
