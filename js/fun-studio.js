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

  let snowEnabled = true;
  let snowRaf = null;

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

  function startSnowLoop() {
    if (snowRaf) return;
    const canvas = document.getElementById('snowfall-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const FLAKES = [];
    const COUNT = 44;

    function syncSize() {
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 800;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (!FLAKES.length) {
        for (let i = 0; i < COUNT; i++) {
          FLAKES.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1.2 + Math.random() * 2.5,
            vy: 0.42 + Math.random() * 0.85,
            vx: (Math.random() - 0.5) * 0.38,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.25 + Math.random() * 0.5
          });
        }
      }
    }

    function tick() {
      if (!snowEnabled) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        snowRaf = null;
        return;
      }
      if (document.hidden || document.body.classList.contains('exam-room-fullscreen')) {
        snowRaf = requestAnimationFrame(tick);
        return;
      }
      syncSize();
      const w = canvas.width;
      const h = canvas.height;
      const isSnowDay = getTheme() === 'snow';
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < FLAKES.length; i++) {
        const f = FLAKES[i];
        f.phase += 0.015;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.26;
        if (f.y > h + 8) {
          f.y = -8;
          f.x = Math.random() * w;
        }
        if (f.x > w + 8) f.x = -8;
        else if (f.x < -8) f.x = w + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = isSnowDay
          ? 'rgba(16, 135, 115, ' + (f.alpha * 0.42).toFixed(3) + ')'
          : 'rgba(244, 250, 248, ' + f.alpha.toFixed(3) + ')';
        ctx.fill();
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

    // Interactive 3D Geometric Christmas Tree in E³ (Conical Pine Tiers + Helical Garland + Octahedral Star)
    const ORNAMENTS = [
      { h: -0.58, r: 0.92, a: 0.4,  col: '#f04d58' },
      { h: -0.52, r: 0.88, a: 2.0,  col: '#f5c463' },
      { h: -0.55, r: 0.90, a: 3.6,  col: '#5eead4' },
      { h: -0.50, r: 0.86, a: 5.1,  col: '#f04d58' },
      { h: -0.05, r: 0.68, a: 1.1,  col: '#f5c463' },
      { h:  0.02, r: 0.64, a: 2.8,  col: '#f04d58' },
      { h: -0.02, r: 0.66, a: 4.5,  col: '#5eead4' },
      { h:  0.46, r: 0.44, a: 0.6,  col: '#5eead4' },
      { h:  0.50, r: 0.42, a: 2.5,  col: '#f5c463' },
      { h:  0.48, r: 0.43, a: 4.4,  col: '#f04d58' }
    ];

    function drawNoelTree3DScene(ctx, w, h, isSnow) {
      const cx = w * 0.5;
      const cy = h * 0.50;
      const scale = Math.min(w, h) * 0.325;

      const gold = isSnow ? '#c27b14' : '#f5c463';
      const ringCol = isSnow ? 'rgba(15, 138, 95, 0.25)' : 'rgba(94, 234, 212, 0.25)';
      const axisCol = isSnow ? 'rgba(12, 35, 27, 0.16)' : 'rgba(244, 250, 247, 0.15)';

      // 1. Snow-Crystal Equatorial Base Circle in plane y = -0.82
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const pt = project(Math.cos(a) * 1.28, -0.82, Math.sin(a) * 1.28, cx, cy, scale);
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = ringCol;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Subtle Euclidean Axes from base origin
      const baseO = project(0, -0.82, 0, cx, cy, scale);
      [[1.38, -0.82, 0], [0, 1.42, 0], [0, -0.82, 1.38]].forEach(function (ax) {
        const p = project(ax[0], ax[1], ax[2], cx, cy, scale);
        ctx.beginPath();
        ctx.moveTo(baseO.x, baseO.y);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = axisCol;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Trunk segment
      const tr0 = project(0, -0.82, 0, cx, cy, scale);
      const tr1 = project(0, -0.58, 0, cx, cy, scale);
      ctx.beginPath();
      ctx.moveTo(tr0.x, tr0.y);
      ctx.lineTo(tr1.x, tr1.y);
      ctx.strokeStyle = isSnow ? '#8c5828' : '#b87d4b';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.stroke();

      // 2. Three Polyhedral Evergreen Conical Tiers (8 facets each, Z-sorted)
      const tiers = [
        { yBot: -0.62, yTop:  0.02, rBot: 1.02, fillA: 'rgba(16, 185, 129, 0.24)', fillB: 'rgba(5, 150, 105, 0.34)', edge: isSnow ? '#0f8a5f' : '#34d399' },
        { yBot: -0.14, yTop:  0.52, rBot: 0.78, fillA: 'rgba(52, 211, 153, 0.25)', fillB: 'rgba(16, 185, 129, 0.35)', edge: isSnow ? '#0f8a5f' : '#4ade80' },
        { yBot:  0.34, yTop:  1.02, rBot: 0.52, fillA: 'rgba(94, 234, 212, 0.22)', fillB: 'rgba(52, 211, 153, 0.34)', edge: isSnow ? '#0d8585' : '#5eead4' }
      ];

      const facets = [];
      const SIDES = 8;
      tiers.forEach(function (tr, tIdx) {
        const apex = project(0, tr.yTop, 0, cx, cy, scale);
        for (let k = 0; k < SIDES; k++) {
          const a0 = (k / SIDES) * Math.PI * 2 + tIdx * 0.38;
          const a1 = ((k + 1) / SIDES) * Math.PI * 2 + tIdx * 0.38;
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
        ctx.strokeStyle = fc.edge;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      });

      // 3. Helical Golden Affine Garland Curve spiraling around the tree
      ctx.beginPath();
      for (let s = 0; s <= 54; s++) {
        const u = s / 54;
        const yy = -0.58 + u * 1.48;
        const rr = (1 - u * 0.82) * 0.98;
        const ang = u * Math.PI * 5.2 + t * 0.9;
        const gp = project(Math.cos(ang) * rr, yy, Math.sin(ang) * rr, cx, cy, scale);
        if (s === 0) ctx.moveTo(gp.x, gp.y); else ctx.lineTo(gp.x, gp.y);
      }
      ctx.strokeStyle = isSnow ? 'rgba(194, 123, 20, 0.55)' : 'rgba(245, 196, 99, 0.62)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4. Twinkling 3D Ornaments
      ORNAMENTS.forEach(function (orn, idx) {
        const op = project(Math.cos(orn.a) * orn.r, orn.h, Math.sin(orn.a) * orn.r, cx, cy, scale);
        const rPulse = 3.1 + Math.sin(t * 3.4 + idx * 1.3) * 0.9;
        ctx.beginPath();
        ctx.arc(op.x, op.y, rPulse, 0, Math.PI * 2);
        ctx.fillStyle = orn.col;
        ctx.fill();
      });

      // 5. Crowning Golden Star at Apex (0, 1.14, 0)
      const starP = project(0, 1.15 + Math.sin(t * 2.4) * 0.04, 0, cx, cy, scale);
      const outerR = 9.2 + Math.sin(t * 3) * 1.1;
      const innerR = outerR * 0.42;
      ctx.save();
      ctx.translate(starP.x, starP.y);
      ctx.rotate(Math.sin(t * 0.8) * 0.18);
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const sx = Math.cos(a) * rad;
        const sy = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fillStyle = gold;
      ctx.shadowColor = '#f5c463';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.restore();

      // 6. Orbiting 3D Snow Sparkles
      for (let p = 0; p < 7; p++) {
        const ang = t * 0.75 + p * 0.9;
        const ox = Math.cos(ang) * (1.15 + (p % 3) * 0.16);
        const oz = Math.sin(ang) * (1.15 + (p % 3) * 0.16);
        const oy = -0.4 + ((p * 0.31 - t * 0.25) % 1.5 + 1.5) % 1.5;
        const sp = project(ox, oy, oz, cx, cy, scale);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 1.9, 0, Math.PI * 2);
        ctx.fillStyle = isSnow ? 'rgba(13, 133, 133, 0.55)' : 'rgba(255, 255, 255, 0.75)';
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

      t += 0.016;
      if (!dragging) {
        yaw += velYaw;
        velYaw += (0.006 - velYaw) * 0.04;
      }

      drawNoelTree3DScene(ctx, w, h, getTheme() === 'snow');
      ctx.restore();
      heroRaf = requestAnimationFrame(frame);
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

  function init() {
    mountFloatingDock();
    mountSnowfall();
    const snowBtn = document.getElementById('toggle-snow-btn');
    if (snowBtn) {
      snowBtn.addEventListener('click', function () {
        if (App.SoundFX) App.SoundFX.play('click');
        toggleSnowfall();
      });
    }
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
    isSnowEnabled: function () { return snowEnabled; },
    spawnXPFloat: spawnXPFloat
  };
})();
