/* =========================================================
   Interactive Self-Study Studio (Tự học Tương tác)
   - Guided Step-by-Step Micro-Units (Chặng học)
   - 18 Bespoke Interactive Visual Canvas Widgets (1 per lesson!)
   - Interactive Step-by-Step Worked Examples ("Tại sao?" notes)
   - Micro-Check Comprehension Quiz after every small concept (+10 XP)
   - Final Mastery Summary -> 1-Click Launch Targeted Lesson MCQ Quiz
   Contract: window.AfinApp.SelfStudy = { mount, unmount, getLessonProgress }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const PROGRESS_KEY = 'afin_selfstudy_progress_v1';
  const MODEL_VIS_KEY = 'afin_ss_show_model_v1';
  const FONT_SCALE_KEY = 'afin_ss_font_scale_v1';
  const FONT_STEPS = [0.9, 1, 1.12, 1.24, 1.36];

  function loadFontScale() {
    try {
      const v = Number(localStorage.getItem(FONT_SCALE_KEY));
      if (FONT_STEPS.indexOf(v) !== -1) return v;
      return 1;
    } catch (e) {
      return 1;
    }
  }

  function saveFontScale(val) {
    try {
      localStorage.setItem(FONT_SCALE_KEY, String(val));
    } catch (e) { /* ignore quota */ }
  }

  function loadShowModelPref() {
    try {
      const v = localStorage.getItem(MODEL_VIS_KEY);
      if (v === '0' || v === 'false') return false;
      return true;
    } catch (e) {
      return true;
    }
  }

  function saveShowModelPref(show) {
    try {
      localStorage.setItem(MODEL_VIS_KEY, show ? '1' : '0');
    } catch (e) { /* ignore quota */ }
  }

  /* =========================================================
     1. PERSISTENT SELF-STUDY PROGRESS
     ========================================================= */
  function loadAllProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveAllProgress(obj) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(obj));
    } catch (e) { /* ignore quota */ }
  }

  function getLessonRecord(lessonId) {
    const all = loadAllProgress();
    if (!all[lessonId]) {
      all[lessonId] = { passedUnits: [], lastStep: 0 };
    }
    return all[lessonId];
  }

  function markUnitPassed(lessonId, unitId) {
    const all = loadAllProgress();
    if (!all[lessonId]) all[lessonId] = { passedUnits: [], lastStep: 0 };
    if (all[lessonId].passedUnits.indexOf(unitId) === -1) {
      all[lessonId].passedUnits.push(unitId);
      saveAllProgress(all);
      return true;
    }
    return false;
  }

  function saveLessonStep(lessonId, stepIdx) {
    const all = loadAllProgress();
    if (!all[lessonId]) all[lessonId] = { passedUnits: [], lastStep: 0 };
    all[lessonId].lastStep = stepIdx;
    saveAllProgress(all);
  }

  function getLessonProgress(lessonId) {
    const ss = (App.SELF_STUDY || {})[lessonId];
    const total = ss && Array.isArray(ss.units) ? ss.units.length : 0;
    const rec = getLessonRecord(lessonId);
    const passed = (rec.passedUnits || []).length;
    return { passed: passed, total: total, pct: total ? Math.round((passed / total) * 100) : 0 };
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getThemePalette() {
    const th = document.documentElement.getAttribute('data-theme') || 'noel';
    if (th === 'snow') {
      return {
        bg: '#edf5f2',
        grid: 'rgba(13,56,42,0.08)',
        axis: 'rgba(13,56,42,0.34)',
        text: '#0c231b',
        muted: '#5f7e73',
        gold: '#c27b14',
        goldSoft: 'rgba(194,123,20,0.16)',
        cyan: '#0d8585',
        cyanSoft: 'rgba(13,133,133,0.16)',
        emerald: '#0f8a5f',
        emeraldSoft: 'rgba(15,138,95,0.18)',
        rose: '#d62f3d',
        roseSoft: 'rgba(214,47,61,0.16)',
        violet: '#7c4dff'
      };
    }
    return {
      bg: '#0a1814',
      grid: 'rgba(212,245,229,0.07)',
      axis: 'rgba(212,245,229,0.28)',
      text: '#f4faf7',
      muted: '#7ea192',
      gold: '#f5c463',
      goldSoft: 'rgba(245,196,99,0.18)',
      cyan: '#5eead4',
      cyanSoft: 'rgba(94,234,212,0.18)',
      emerald: '#34d399',
      emeraldSoft: 'rgba(52,211,153,0.20)',
      rose: '#f04d58',
      roseSoft: 'rgba(240,77,88,0.18)',
      violet: '#c084fc'
    };
  }

  /* =========================================================
     2. CANVAS 2D HELPER PRIMITIVES
     ========================================================= */
  function setupHiDPICanvas(canvas, targetH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width || 560));
    const cssH = Math.round(rect.height || 0);
    const h = cssH >= 180 ? cssH : (targetH || 260);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  }

  function drawStudioBackdrop(ctx, w, h) {
    var isDark = document.documentElement.getAttribute('data-theme') !== 'snow';
    var bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.42, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    if (isDark) {
      bgGrad.addColorStop(0, '#103028');
      bgGrad.addColorStop(1, '#040c0a');
    } else {
      bgGrad.addColorStop(0, '#f8fdfb');
      bgGrad.addColorStop(1, '#d7ebe3');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    var bloom = ctx.createRadialGradient(w * 0.22, h * 0.18, 4, w * 0.22, h * 0.18, Math.max(w, h) * 0.48);
    bloom.addColorStop(0, isDark ? 'rgba(94,234,212,0.11)' : 'rgba(13,148,136,0.08)');
    bloom.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, w, h);
    var bloom2 = ctx.createRadialGradient(w * 0.82, h * 0.84, 4, w * 0.82, h * 0.84, Math.max(w, h) * 0.44);
    bloom2.addColorStop(0, isDark ? 'rgba(245,196,99,0.08)' : 'rgba(217,119,6,0.06)');
    bloom2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bloom2;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function drawGrid(ctx, w, h, cx, cy, step, pal) {
    drawStudioBackdrop(ctx, w, h);

    ctx.lineWidth = 1;
    ctx.strokeStyle = pal.grid;
    for (let x = cx % step; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = cy % step; y < h; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.strokeStyle = pal.axis;
    ctx.lineWidth = 1.35;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width) {
    var isDark = document.documentElement.getAttribute('data-theme') !== 'snow';
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (isDark && (width || 2.2) >= 1.8) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 7;
    }
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = 9.5 + Math.max(0, (width || 2.2) - 2) * 1.4;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(ang - 0.36), y2 - len * Math.sin(ang - 0.36));
    ctx.lineTo(x2 - (len * 0.72) * Math.cos(ang), y2 - (len * 0.72) * Math.sin(ang));
    ctx.lineTo(x2 - len * Math.cos(ang + 0.36), y2 - len * Math.sin(ang + 0.36));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawDot(ctx, x, y, r, color, label, pal, dx, dy) {
    var rad = r || 5;
    var isDark = document.documentElement.getAttribute('data-theme') !== 'snow';
    ctx.save();
    // Ambient halo glow
    var haloR = rad * 2.7;
    var halo = ctx.createRadialGradient(x, y, rad * 0.4, x, y, haloR);
    halo.addColorStop(0, isDark ? color : color);
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = isDark ? 0.30 : 0.18;
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, haloR, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Main orb
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.65)' : '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Glossy specular pinpoint
    ctx.beginPath();
    ctx.arc(x - rad * 0.3, y - rad * 0.3, Math.max(1.1, rad * 0.32), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.fill();

    if (label) {
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      var lx = x + (dx == null ? 9 : dx);
      var ly = y + (dy == null ? -8 : dy);
      var tw = ctx.measureText(label).width;
      var px = lx - 4, py = ly - 11.5, pw = tw + 8, ph = 15.5;
      ctx.fillStyle = isDark ? 'rgba(4,16,13,0.72)' : 'rgba(255,255,255,0.82)';
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(px, py, pw, ph, 5);
      } else {
        ctx.rect(px, py, pw, ph);
      }
      ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.10)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = pal.text;
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  function drawRightAngle(ctx, vx, vy, ux, uy, wx, wy, size, color) {
    const uLen = Math.hypot(ux, uy) || 1;
    const wLen = Math.hypot(wx, wy) || 1;
    const ax = (ux / uLen) * size, ay = (uy / uLen) * size;
    const bx = (wx / wLen) * size, by = (wy / wLen) * size;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(vx + ax, vy + ay);
    ctx.lineTo(vx + ax + bx, vy + ay + by);
    ctx.lineTo(vx + bx, vy + by);
    ctx.stroke();
    ctx.restore();
  }

  /* Direct Mouse / Touch 2D Drag Helper */
  function bindDrag2D(canvas, getHandles, onMove) {
    if (!canvas) return function () {};
    canvas.classList.add('ss-vis-draggable');
    let activeId = null;

    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function onDown(e) {
      const p = getPos(e);
      const handles = getHandles() || [];
      let best = null, bestD = 24;
      for (let i = 0; i < handles.length; i++) {
        const d = Math.hypot(p.x - handles[i].x, p.y - handles[i].y);
        if (d < bestD) { bestD = d; best = handles[i]; }
      }
      if (best) {
        activeId = best.id;
        canvas.classList.add('dragging');
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        }
        e.preventDefault();
      }
    }

    function onPointerMove(e) {
      const p = getPos(e);
      if (activeId != null) {
        onMove(activeId, p.x, p.y);
        e.preventDefault();
      } else {
        const handles = getHandles() || [];
        let hover = false;
        for (let i = 0; i < handles.length; i++) {
          if (Math.hypot(p.x - handles[i].x, p.y - handles[i].y) < 20) { hover = true; break; }
        }
        canvas.style.cursor = hover ? 'grab' : 'default';
      }
    }

    function onUp() {
      if (activeId != null) {
        activeId = null;
        canvas.classList.remove('dragging');
      }
    }

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    return function () {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }

  /* Drag-to-Rotate 3D Orbit Helper (momentum inertia, wheel zoom, auto-spin) */
  function createOrbit3D(canvas, initYaw, initPitch, drawFrame) {
    if (!canvas) return { destroy: function () {}, redraw: function () {} };
    canvas.classList.add('ss-vis-3d');
    const baseYaw = initYaw != null ? initYaw : 0.65;
    const basePitch = initPitch != null ? initPitch : -0.42;
    let yaw = baseYaw;
    let pitch = basePitch;
    let zoom = 1.0;
    let velYaw = 0;
    let velPitch = 0;
    let dragging = false;
    let lastX = 0, lastY = 0;
    let rafId = null;
    let destroyed = false;

    function project(x, y, z, cx, cy, scale) {
      const effScale = (scale || 80) * zoom;
      const cyw = Math.cos(yaw), syw = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = x * cyw - z * syw;
      const z1 = x * syw + z * cyw;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const fov = 6.2;
      const persp = fov / (fov + z2);
      return { x: cx + x1 * effScale * persp, y: cy - y2 * effScale * persp, z: z2, s: persp };
    }

    function drawAxes3D(ctx, cx, cy, scale, pal, len) {
      const L = len || 1.6;
      const isDark = document.documentElement.getAttribute('data-theme') !== 'snow';
      // Subtle polar studio ring on horizontal plane (y=0 in orbit coords)
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(94,234,212,0.16)' : 'rgba(15,118,110,0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      const ringR = L * 0.85;
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const rp = project(Math.cos(a) * ringR, 0, Math.sin(a) * ringR, cx, cy, scale);
        if (i === 0) ctx.moveTo(rp.x, rp.y); else ctx.lineTo(rp.x, rp.y);
      }
      ctx.stroke();

      // Faint dashed negative axis extensions
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = isDark ? 'rgba(226,232,240,0.18)' : 'rgba(30,41,59,0.16)';
      const o = project(0, 0, 0, cx, cy, scale);
      const negs = [
        project(-L * 0.65, 0, 0, cx, cy, scale),
        project(0, -L * 0.55, 0, cx, cy, scale),
        project(0, 0, -L * 0.65, cx, cy, scale)
      ];
      for (let k = 0; k < negs.length; k++) {
        ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(negs[k].x, negs[k].y); ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();

      const ax = project(L, 0, 0, cx, cy, scale);
      const ay = project(0, L, 0, cx, cy, scale);
      const az = project(0, 0, L, cx, cy, scale);
      const colX = isDark ? '#fb7185' : '#e11d48';
      const colZ = isDark ? '#34d399' : '#059669';
      const colY = isDark ? '#5eead4' : '#0284c7';
      drawArrow(ctx, o.x, o.y, ax.x, ax.y, colX, 1.65);
      drawArrow(ctx, o.x, o.y, ay.x, ay.y, colZ, 1.65);
      drawArrow(ctx, o.x, o.y, az.x, az.y, colY, 1.65);
      ctx.save();
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = colX; ctx.fillText('x', ax.x + 5, ax.y + 3);
      ctx.fillStyle = colZ; ctx.fillText('z', ay.x + 4, ay.y - 4);
      ctx.fillStyle = colY; ctx.fillText('y', az.x + 5, az.y + 3);
      ctx.restore();
    }

    function renderOnce() {
      if (destroyed || !document.body.contains(canvas)) return;
      drawFrame({ project: project, drawAxes3D: drawAxes3D, yaw: yaw, pitch: pitch, zoom: zoom });
    }

    function onDown(e) {
      dragging = true;
      velYaw = 0;
      velPitch = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.classList.add('dragging');
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      }
      e.preventDefault();
    }
    function onMove(e) {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dYaw = dx * 0.013;
      const dPitch = dy * 0.011;
      yaw += dYaw;
      pitch = Math.max(-1.25, Math.min(1.25, pitch + dPitch));
      velYaw = dYaw * 0.65;
      velPitch = dPitch * 0.55;
      lastX = e.clientX;
      lastY = e.clientY;
      renderOnce();
    }
    function onUp() {
      dragging = false;
      canvas.classList.remove('dragging');
    }
    function onWheel(e) {
      e.preventDefault();
      zoom = Math.max(0.58, Math.min(1.85, zoom * (e.deltaY > 0 ? 0.92 : 1.09)));
      renderOnce();
    }
    function onDblClick() {
      yaw = baseYaw;
      pitch = basePitch;
      zoom = 1.0;
      velYaw = 0;
      velPitch = 0;
      renderOnce();
    }

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('dblclick', onDblClick);

    function tick() {
      if (destroyed || !document.body.contains(canvas)) return;
      if (!dragging) {
        if (Math.abs(velYaw) > 0.0004 || Math.abs(velPitch) > 0.0004) {
          yaw += velYaw;
          pitch = Math.max(-1.25, Math.min(1.25, pitch + velPitch));
          velYaw *= 0.91;
          velPitch *= 0.91;
        } else {
          yaw += 0.0042;
        }
      }
      renderOnce();
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    return {
      project: project,
      redraw: renderOnce,
      destroy: function () {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        canvas.removeEventListener('pointerdown', onDown);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerup', onUp);
        canvas.removeEventListener('pointercancel', onUp);
        canvas.removeEventListener('wheel', onWheel);
        canvas.removeEventListener('dblclick', onDblClick);
      }
    };
  }

  App.SelfStudyHelpers = {
    getThemePalette: getThemePalette,
    setupHiDPICanvas: setupHiDPICanvas,
    drawStudioBackdrop: drawStudioBackdrop,
    drawGrid: drawGrid,
    drawArrow: drawArrow,
    drawDot: drawDot,
    drawRightAngle: drawRightAngle,
    bindDrag2D: bindDrag2D,
    createOrbit3D: createOrbit3D
  };
  App.SELF_STUDY_VISUALS = App.SELF_STUDY_VISUALS || {};

  /* =========================================================
     3. 18 BESPOKE INTERACTIVE VISUAL LABS (1 PER LESSON!)
     ========================================================= */
  let activeVisualCleanup = null;

  function clearActiveVisual() {
    if (typeof activeVisualCleanup === 'function') {
      try { activeVisualCleanup(); } catch (e) {}
      activeVisualCleanup = null;
    }
  }

  function declutterVisualDOM(container, onOpen3D, onHideModel) {
    if (!container) return;
    const head = container.querySelector('.ss-vis-head');
    if (head) {
      const st = head.querySelector('strong');
      if (st) {
        Array.prototype.forEach.call(st.childNodes, function (nd) {
          if (nd.nodeType === 3 && nd.nodeValue) {
            nd.nodeValue = nd.nodeValue
              .replace(/^Minh\s+họa\s+(?:trực\s+quan\s+|3D\s+)?§?\d+(?:\.\d+)?\s*:\s*/i, '')
              .trim();
          }
        });
      }
      if (!head.querySelector('.ss-vis-head-actions')) {
        const acts = document.createElement('div');
        acts.className = 'ss-vis-head-actions';
        if (typeof onOpen3D === 'function') {
          const btn3d = document.createElement('button');
          btn3d.type = 'button';
          btn3d.className = 'ss-vis-open3d-inline';
          btn3d.title = 'Mở không gian 3D toàn khung';
          btn3d.textContent = '3D ↗';
          btn3d.addEventListener('click', onOpen3D);
          acts.appendChild(btn3d);
        }
        if (typeof onHideModel === 'function') {
          const hideBtn = document.createElement('button');
          hideBtn.type = 'button';
          hideBtn.className = 'ss-vis-hide-inline';
          hideBtn.title = 'Ẩn mô hình để phóng rộng bài học (M)';
          hideBtn.setAttribute('aria-label', 'Ẩn mô hình');
          hideBtn.innerHTML = '×';
          hideBtn.addEventListener('click', onHideModel);
          acts.appendChild(hideBtn);
        }
        head.appendChild(acts);
      }
    }
  }

  function mountVisualWidget(container, visualId, onOpen3D, onHideModel) {
    clearActiveVisual();
    if (!container || !visualId) return;

    const specs = {
      /* --- 1.1: Chasles & Hệ điểm độc lập --- */
      'vis-1.1': function (el) {
        let a2y = 2.0;
        let a2x = 1.0;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §1.1: Hệ 3 điểm độc lập &amp; Định thức</strong><span class="ss-vis-hint">Trượt tọa độ điểm A₂ để thấy lúc nào 3 điểm thẳng hàng (phụ thuộc)</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Hoành độ x(A₂): <strong id="v11-x">1.0</strong><input type="range" id="v11-sx" min="-2" max="4" step="0.5" value="1" /></label>' +
          '  <label>Tung độ y(A₂): <strong id="v11-y">2.0</strong><input type="range" id="v11-sy" min="-2" max="3" step="0.5" value="2" /></label>' +
          '  <button class="btn btn-sm btn-ghost" id="v11-col">Thử thẳng hàng</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v11-out"></div>';

        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v11-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 225);
          const cx = w * 0.36, cy = h * 0.68, u = 42;
          drawGrid(ctx, w, h, cx, cy, u, pal);

          // A0 = (0,0), A1 = (3, 1.5), A2 = (a2x, a2y)
          const A0 = [0, 0], A1 = [3, 1.5], A2 = [a2x, a2y];
          const p0 = [cx + A0[0] * u, cy - A0[1] * u];
          const p1 = [cx + A1[0] * u, cy - A1[1] * u];
          const p2 = [cx + A2[0] * u, cy - A2[1] * u];

          const det = A1[0] * A2[1] - A1[1] * A2[0];
          const indep = Math.abs(det) > 0.05;

          // Triangle fill
          ctx.beginPath();
          ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.closePath();
          ctx.fillStyle = indep ? pal.goldSoft : pal.roseSoft;
          ctx.fill();

          // Line through A0A1
          ctx.save();
          ctx.strokeStyle = pal.muted;
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(cx - 2 * u, cy + 1 * u); ctx.lineTo(cx + 5 * u, cy - 2.5 * u); ctx.stroke();
          ctx.restore();

          drawArrow(ctx, p0[0], p0[1], p1[0], p1[1], pal.gold, 2.4);
          drawArrow(ctx, p0[0], p0[1], p2[0], p2[1], indep ? pal.cyan : pal.rose, 2.4);
          // Chasles vector A1A2
          ctx.save(); ctx.setLineDash([4, 3]);
          drawArrow(ctx, p1[0], p1[1], p2[0], p2[1], pal.emerald, 1.6);
          ctx.restore();

          drawDot(ctx, p0[0], p0[1], 5, pal.text, 'A0(0,0)', pal, -58, 16);
          drawDot(ctx, p1[0], p1[1], 5, pal.gold, 'A1(3, 1.5)', pal, 10, 6);
          drawDot(ctx, p2[0], p2[1], 6, indep ? pal.cyan : pal.rose, 'A2(' + a2x + ', ' + a2y + ')', pal, indep ? 8 : -72, -12);

          out.innerHTML =
            '<span class="tag ' + (indep ? 'tag-emerald' : 'tag-rose') + '">' +
            (indep ? 'Hệ 3 điểm ĐỘC LẬP (tạo 2-đơn hình)' : 'Hệ 3 điểm PHỤ THUỘC (thẳng hàng!)') +
            '</span>' +
            '<span>det = ' + det.toFixed(2) + ' · Chasles: A0A1 + A1A2 = A0A2</span>';
        }
        el.querySelector('#v11-sx').addEventListener('input', function (e) { a2x = Number(e.target.value); el.querySelector('#v11-x').textContent = a2x.toFixed(1); draw(); });
        el.querySelector('#v11-sy').addEventListener('input', function (e) { a2y = Number(e.target.value); el.querySelector('#v11-y').textContent = a2y.toFixed(1); draw(); });
        el.querySelector('#v11-col').addEventListener('click', function () {
          a2x = 2; a2y = 1;
          el.querySelector('#v11-sx').value = 2; el.querySelector('#v11-sy').value = 1;
          el.querySelector('#v11-x').textContent = '2.0'; el.querySelector('#v11-y').textContent = '1.0';
          draw();
        });
        draw();
      },

      /* --- 1.2: Đổi mục tiêu afin [x] = C*[x'] + [a0] --- */
      'vis-1.2': function (el) {
        let ox = 1, oy = 1, shear = 0.5;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §1.2: Mục tiêu cũ vs Mục tiêu mới</strong><span class="ss-vis-hint">Cùng 1 điểm X nhưng tọa độ (x₁, x₂) và (x\'₁, x\'₂) đổi theo công thức [x] = C*[x\'] + [a₀]</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Gốc mới E\'₀(x): <strong id="v12-ox">1</strong><input type="range" id="v12-sox" min="-1" max="2" step="0.5" value="1" /></label>' +
          '  <label>Độ nghiêng e\'₂: <strong id="v12-sh">0.5</strong><input type="range" id="v12-ssh" min="-1" max="1.5" step="0.5" value="0.5" /></label>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v12-out"></div>';

        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v12-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 225);
          const cx = w * 0.34, cy = h * 0.72, u = 42;
          drawGrid(ctx, w, h, cx, cy, u, pal);

          // Old frame: E0(0,0), e1=(1,0), e2=(0,1)
          // New frame: E'0(ox, oy), e'1=(1,0), e'2=(shear, 1) -> C rows = [(1,0),(shear,1)], C* cols = [(1,0),(shear,1)]
          // Fixed point X = (3, 2)
          const X = [3, 2];
          // Solve [x] = C*[x'] + [a0] => x1 = x'1 + shear*x'2 + ox, x2 = x'2 + oy
          const xp2 = X[1] - oy;
          const xp1 = X[0] - ox - shear * xp2;

          // Draw skewed grid for new frame
          ctx.save();
          ctx.strokeStyle = pal.cyanSoft;
          ctx.lineWidth = 1;
          for (let k = -2; k <= 4; k++) {
            const sx1 = cx + (ox + k + shear * -2) * u, sy1 = cy - (oy - 2) * u;
            const sx2 = cx + (ox + k + shear * 4) * u, sy2 = cy - (oy + 4) * u;
            ctx.beginPath(); ctx.moveTo(sx1, sy1); ctx.lineTo(sx2, sy2); ctx.stroke();

            const hx1 = cx + (ox - 2 + shear * k) * u, hy1 = cy - (oy + k) * u;
            const hx2 = cx + (ox + 5 + shear * k) * u, hy2 = cy - (oy + k) * u;
            ctx.beginPath(); ctx.moveTo(hx1, hy1); ctx.lineTo(hx2, hy2); ctx.stroke();
          }
          ctx.restore();

          // Old basis
          drawArrow(ctx, cx, cy, cx + u, cy, pal.muted, 2);
          drawArrow(ctx, cx, cy, cx, cy - u, pal.muted, 2);
          // New basis
          const n0x = cx + ox * u, n0y = cy - oy * u;
          drawArrow(ctx, n0x, n0y, n0x + u, n0y, pal.cyan, 2.4);
          drawArrow(ctx, n0x, n0y, n0x + shear * u, n0y - u, pal.cyan, 2.4);
          drawDot(ctx, n0x, n0y, 5, pal.cyan, "E'0(" + ox + "," + oy + ")", pal, -54, 16);

          // Point X
          const px = cx + X[0] * u, py = cy - X[1] * u;
          drawArrow(ctx, n0x, n0y, px, py, pal.gold, 2);
          drawDot(ctx, px, py, 6, pal.gold, 'X', pal, 8, -6);

          out.innerHTML =
            '<span class="tag tag-amber">Tọa độ cũ: X(3, 2)</span>' +
            '<span class="tag tag-cyan">Tọa độ mới: X\'(' + xp1.toFixed(1) + ', ' + xp2.toFixed(1) + ')</span>' +
            '<span>Cột của C* là e\'₁(1,0) và e\'₂(' + shear + ',1)</span>';
        }
        el.querySelector('#v12-sox').addEventListener('input', function (e) { ox = Number(e.target.value); el.querySelector('#v12-ox').textContent = ox; draw(); });
        el.querySelector('#v12-ssh').addEventListener('input', function (e) { shear = Number(e.target.value); el.querySelector('#v12-sh').textContent = shear; draw(); });
        draw();
      },

      /* --- 1.3: Vị trí tương đối & Công thức dim(alpha + beta) --- */
      'vis-1.3': function (el) {
        let mode = 'intersect';
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §1.3: Vị trí tương đối &amp; Công thức dim(α + β)</strong><span class="ss-vis-hint">Bấm 4 trường hợp để thấy khi nào cộng thêm "+1"</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <button class="seg-btn active" data-m="intersect">Cắt nhau (1 điểm)</button>' +
          '  <button class="seg-btn" data-m="parallel">Song song (A²)</button>' +
          '  <button class="seg-btn" data-m="skew">Chéo nhau (A³)</button>' +
          '  <button class="seg-btn" data-m="coincide">Trùng nhau</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v13-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v13-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 210);
          drawStudioBackdrop(ctx, w, h);
          const cx = w / 2, cy = h / 2;

          // Subtle plane parallelogram background
          ctx.fillStyle = pal.goldSoft;
          ctx.strokeStyle = pal.axis;
          ctx.beginPath();
          ctx.moveTo(cx - 170, cy + 55); ctx.lineTo(cx + 110, cy + 55);
          ctx.lineTo(cx + 175, cy - 55); ctx.lineTo(cx - 105, cy - 55);
          ctx.closePath(); ctx.fill(); ctx.stroke();

          if (mode === 'intersect') {
            drawArrow(ctx, cx - 110, cy + 32, cx + 110, cy - 32, pal.gold, 2.6);
            drawArrow(ctx, cx - 95, cy - 34, cx + 100, cy + 36, pal.cyan, 2.6);
            drawDot(ctx, cx, cy, 6, pal.emerald, 'I = α ∩ β', pal, 10, -8);
            out.innerHTML = '<span class="tag tag-emerald">Cắt nhau (α ∩ β ≠ ∅)</span><span>dim(α+β) = 1 + 1 − 0 = <strong>2</strong> (không cộng 1)</span>';
          } else if (mode === 'parallel') {
            drawArrow(ctx, cx - 120, cy - 8, cx + 120, cy - 36, pal.gold, 2.6);
            drawArrow(ctx, cx - 120, cy + 34, cx + 120, cy + 6, pal.cyan, 2.6);
            out.innerHTML = '<span class="tag tag-cyan">Song song (α ∩ β = ∅, dim(V_α ∩ V_β)=1)</span><span>dim(α+β) = 1 + 1 − 1 <strong>+ 1 = 2</strong></span>';
          } else if (mode === 'skew') {
            // Draw lower line inside plane and upper line lifted in 3D
            drawArrow(ctx, cx - 120, cy + 28, cx + 110, cy + 16, pal.gold, 2.6);
            ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.muted;
            ctx.beginPath(); ctx.moveTo(cx, cy + 22); ctx.lineTo(cx, cy - 55); ctx.stroke(); ctx.restore();
            drawArrow(ctx, cx - 80, cy - 75, cx + 95, cy - 30, pal.rose, 2.6);
            drawDot(ctx, cx, cy - 55, 4, pal.rose, 'β lơ lửng trong A³', pal, 10, -6);
            out.innerHTML = '<span class="tag tag-rose">Chéo nhau hoàn toàn (α ∩ β = ∅, r=0)</span><span>dim(α+β) = 1 + 1 − 0 <strong>+ 1 = 3</strong></span>';
          } else {
            drawArrow(ctx, cx - 125, cy + 20, cx + 125, cy - 20, pal.gold, 4.5);
            drawArrow(ctx, cx - 125, cy + 20, cx + 125, cy - 20, pal.cyan, 1.8);
            out.innerHTML = '<span class="tag tag-amber">Trùng nhau (α = β)</span><span>dim(α+β) = 1 + 1 − 1 = <strong>1</strong></span>';
          }
        }
        el.querySelectorAll('[data-m]').forEach(function (b) {
          b.addEventListener('click', function () {
            mode = b.dataset.m;
            el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === b); });
            draw();
          });
        });
        draw();
      },

      /* --- 1.4: Tâm tỉ cự & Trọng tâm --- */
      'vis-1.4': function (el) {
        let la = 1, lb = 1, lc = 1;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §1.4: Điểm G chạy theo trọng số (λA, λB, λC)</strong><span class="ss-vis-hint">Thử kéo tổng λA + λB + λC = 0 để xem điều gì xảy ra!</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>λA: <strong id="v14-a">1</strong><input type="range" id="v14-sa" min="-2" max="4" step="1" value="1" /></label>' +
          '  <label>λB: <strong id="v14-b">1</strong><input type="range" id="v14-sb" min="-2" max="4" step="1" value="1" /></label>' +
          '  <label>λC: <strong id="v14-c">1</strong><input type="range" id="v14-sc" min="-2" max="4" step="1" value="1" /></label>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v14-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v14-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 220);
          drawStudioBackdrop(ctx, w, h);
          const A = [w * 0.5, 42], B = [w * 0.28, h - 42], C = [w * 0.72, h - 42];
          ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath();
          ctx.fillStyle = pal.goldSoft; ctx.fill();
          ctx.strokeStyle = pal.gold; ctx.lineWidth = 1.8; ctx.stroke();

          drawDot(ctx, A[0], A[1], 5, pal.gold, 'A(' + la + ')', pal, 8, 4);
          drawDot(ctx, B[0], B[1], 5, pal.gold, 'B(' + lb + ')', pal, -42, 16);
          drawDot(ctx, C[0], C[1], 5, pal.gold, 'C(' + lc + ')', pal, 8, 14);

          const sum = la + lb + lc;
          if (sum === 0) {
            out.innerHTML = '<span class="tag tag-rose">Tổng hệ số = 0 → KHÔNG tồn tại tâm tỉ cự!</span><span>Biểu thức Σλi·MPi là vectơ không đổi.</span>';
          } else {
            const gx = (la * A[0] + lb * B[0] + lc * C[0]) / sum;
            const gy = (la * A[1] + lb * B[1] + lc * C[1]) / sum;
            ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = pal.cyan;
            [A, B, C].forEach(function (P) { ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(P[0], P[1]); ctx.stroke(); });
            ctx.restore();
            const isCentroid = la === lb && lb === lc;
            drawDot(ctx, gx, gy, 7, isCentroid ? pal.emerald : pal.cyan, isCentroid ? 'G (Trọng tâm)' : 'G (Tâm tỉ cự)', pal, 10, -6);
            const inside = (la / sum >= 0 && lb / sum >= 0 && lc / sum >= 0);
            out.innerHTML =
              '<span class="tag ' + (inside ? 'tag-emerald' : 'tag-amber') + '">' +
              (isCentroid ? 'Trọng tâm ΔABC' : (inside ? 'G nằm trong ΔABC' : 'G nằm ngoài ΔABC (có hệ số trái dấu)')) +
              '</span><span>Tổng Σλ = ' + sum + ' ≠ 0</span>';
          }
        }
        ['a', 'b', 'c'].forEach(function (k) {
          el.querySelector('#v14-s' + k).addEventListener('input', function (e) {
            const v = Number(e.target.value);
            if (k === 'a') la = v; else if (k === 'b') lb = v; else lc = v;
            el.querySelector('#v14-' + k).textContent = v;
            draw();
          });
        });
        draw();
      },

      /* --- 1.5: Tỉ số đơn (MPQ) --- */
      'vis-1.5': function (el) {
        let lam = 0.5;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §1.5: Tỉ số đơn (MPQ) dọc đường thẳng PQ</strong><span class="ss-vis-hint">Trượt M trên PQ để thấy dấu của (MPQ) khi trong đoạn vs ngoài đoạn</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Vị trí M (λ): <strong id="v15-l">0.50</strong><input type="range" id="v15-sl" min="-0.5" max="1.5" step="0.1" value="0.5" /></label>' +
          '  <button class="btn btn-sm btn-ghost" id="v15-mid">Trung điểm (k = −1)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v15-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v15-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 185);
          drawStudioBackdrop(ctx, w, h);
          const cy = h * 0.54;
          const px = w * 0.28, qx = w * 0.72;
          const mx = px + lam * (qx - px);

          // Full line
          ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(24, cy); ctx.lineTo(w - 24, cy); ctx.stroke();
          // Segment PQ highlight (convex hull)
          ctx.strokeStyle = pal.gold; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(px, cy); ctx.lineTo(qx, cy); ctx.stroke();

          // Vectors MP and MQ slightly offset
          drawArrow(ctx, mx, cy - 24, px, cy - 24, pal.cyan, 2.2);
          drawArrow(ctx, mx, cy + 24, qx, cy + 24, pal.emerald, 2.2);

          drawDot(ctx, px, cy, 6, pal.gold, 'P', pal, -4, -12);
          drawDot(ctx, qx, cy, 6, pal.gold, 'Q', pal, -4, -12);
          drawDot(ctx, mx, cy, 7, pal.rose, 'M', pal, -4, 24);

          if (Math.abs(lam - 1) < 0.01) {
            out.innerHTML = '<span class="tag tag-rose">M ≡ Q → Quy ước (MQQ) = ∞</span><span>(M phải khác Q để chia được)</span>';
          } else {
            // MP = -lam*(PQ), MQ = (1-lam)*(PQ) => k = MP / MQ = -lam / (1 - lam)
            const k = -lam / (1 - lam);
            const inside = lam > 0 && lam < 1;
            out.innerHTML =
              '<span class="tag ' + (inside ? 'tag-emerald' : 'tag-amber') + '">(MPQ) = ' + k.toFixed(2) + '</span>' +
              '<span>' + (Math.abs(k + 1) < 0.05 ? 'Trung điểm PQ: MP = −MQ!' : (inside ? 'M nằm TRONG đoạn PQ → (MPQ) < 0' : 'M nằm NGOÀI đoạn PQ → (MPQ) > 0')) + '</span>';
          }
        }
        el.querySelector('#v15-sl').addEventListener('input', function (e) { lam = Number(e.target.value); el.querySelector('#v15-l').textContent = lam.toFixed(2); draw(); });
        el.querySelector('#v15-mid').addEventListener('click', function () { lam = 0.5; el.querySelector('#v15-sl').value = 0.5; el.querySelector('#v15-l').textContent = '0.50'; draw(); });
        draw();
      },

      /* --- 1.6: Ánh xạ Afin vs Phép chiếu song song (det B = 0) --- */
      'vis-1.6': function (el) {
        let mode = 'affine';
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §1.6: Phép biến đổi Afin (det B ≠ 0) vs Phép chiếu (det B = 0)</strong><span class="ss-vis-hint">Bấm từng phép để xem ảnh của tam giác &amp; định thức det B</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <button class="seg-btn active" data-m="affine">Biến đổi Afin</button>' +
          '  <button class="seg-btn" data-m="shear">Trượt Afin</button>' +
          '  <button class="seg-btn" data-m="trans">Tịnh tiến</button>' +
          '  <button class="seg-btn" data-m="proj">Chiếu song song (Bẫy!)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v16-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v16-out');
        const MAPS = {
          affine: { B: [[1.2, 0.4], [-0.3, 1.1]], b: [1.2, 0.3], label: 'Phép biến đổi Afin (song ánh)' },
          shear:  { B: [[1, 0.8], [0, 1]],        b: [0.5, 0],   label: 'Phép trượt Afin (det = 1)' },
          trans:  { B: [[1, 0], [0, 1]],          b: [2, 0.6],   label: 'Phép tịnh tiến (φ = Id)' },
          proj:   { B: [[1, 0], [0, 0]],          b: [0, 0],     label: 'Phép chiếu song song lên Ox (KHÔNG là song ánh!)' }
        };
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 215);
          const cx = w * 0.38, cy = h * 0.66, u = 42;
          drawGrid(ctx, w, h, cx, cy, u, pal);
          const tri = [[0, 0], [1.8, 0.2], [0.5, 1.8]];
          const M = MAPS[mode];
          const img = tri.map(function (p) { return [M.B[0][0] * p[0] + M.B[0][1] * p[1] + M.b[0], M.B[1][0] * p[0] + M.B[1][1] * p[1] + M.b[1]]; });
          const det = M.B[0][0] * M.B[1][1] - M.B[0][1] * M.B[1][0];

          function poly(pts, fill, stroke, dash) {
            ctx.save();
            if (dash) ctx.setLineDash(dash);
            ctx.beginPath();
            pts.forEach(function (p, i) { const sx = cx + p[0] * u, sy = cy - p[1] * u; if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); });
            ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2.2; ctx.stroke();
            ctx.restore();
          }
          poly(tri, pal.goldSoft, pal.gold, [4, 3]);
          poly(img, det !== 0 ? pal.cyanSoft : pal.roseSoft, det !== 0 ? pal.cyan : pal.rose, null);

          out.innerHTML =
            '<span class="tag ' + (det !== 0 ? 'tag-emerald' : 'tag-rose') + '">det B = ' + det.toFixed(2) + '</span>' +
            '<span>' + M.label + '</span>';
        }
        el.querySelectorAll('[data-m]').forEach(function (b) {
          b.addEventListener('click', function () {
            mode = b.dataset.m;
            el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === b); });
            draw();
          });
        });
        draw();
      },

      /* --- 1.7: Ménélaus (+1) vs Céva (-1) --- */
      'vis-1.7': function (el) {
        let mode = 'ceva';
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §1.7: Tại sao Céva = −1 còn Ménélaus = +1?</strong><span class="ss-vis-hint">So sánh vị trí 3 điểm trên cạnh tam giác để không bao giờ nhầm dấu!</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <button class="seg-btn active" data-m="ceva">Định lí Céva (Đồng quy · Tích = −1)</button>' +
          '  <button class="seg-btn" data-m="menelaus">Định lí Ménélaus (Thẳng hàng · Tích = +1)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v17-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v17-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 220);
          drawStudioBackdrop(ctx, w, h);
          const A = [w * 0.44, 34], B = [w * 0.25, h - 40], C = [w * 0.65, h - 40];
          ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath();
          ctx.fillStyle = pal.goldSoft; ctx.fill(); ctx.strokeStyle = pal.gold; ctx.lineWidth = 2; ctx.stroke();

          if (mode === 'ceva') {
            const Ap = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
            const Bp = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
            const Cp = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
            const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
            ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.8;
            [[A, Ap], [B, Bp], [C, Cp]].forEach(function (seg) {
              ctx.beginPath(); ctx.moveTo(seg[0][0], seg[0][1]); ctx.lineTo(seg[1][0], seg[1][1]); ctx.stroke();
            });
            drawDot(ctx, Ap[0], Ap[1], 5, pal.cyan, "A'", pal, -4, 16);
            drawDot(ctx, Bp[0], Bp[1], 5, pal.cyan, "B'", pal, 8, 2);
            drawDot(ctx, Cp[0], Cp[1], 5, pal.cyan, "C'", pal, -22, 2);
            drawDot(ctx, G[0], G[1], 6, pal.emerald, 'O', pal, 8, -4);
            out.innerHTML = '<span class="tag tag-emerald">Céva: (−1)·(−1)·(−1) = −1</span><span>3 điểm trong 3 cạnh → 3 tỉ số ÂM → tích bằng −1!</span>';
          } else {
            // Line cutting AB internally (R), AC internally (Q), BC extended externally (P)
            const R = [A[0] * 0.55 + B[0] * 0.45, A[1] * 0.55 + B[1] * 0.45];
            const Q = [A[0] * 0.30 + C[0] * 0.70, A[1] * 0.30 + C[1] * 0.70];
            // Extend line RQ to meet line BC (y = B[1])
            const t = (B[1] - R[1]) / (Q[1] - R[1]);
            const P = [R[0] + t * (Q[0] - R[0]), B[1]];
            ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.muted;
            ctx.beginPath(); ctx.moveTo(C[0], C[1]); ctx.lineTo(P[0] + 15, P[1]); ctx.stroke(); ctx.restore();
            ctx.strokeStyle = pal.rose; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(R[0] - 25, R[1] - 25 * (Q[1] - R[1]) / (Q[0] - R[0])); ctx.lineTo(P[0] + 12, P[1] + 12 * (Q[1] - R[1]) / (Q[0] - R[0])); ctx.stroke();
            drawDot(ctx, R[0], R[1], 5, pal.rose, 'R (−)', pal, -42, -4);
            drawDot(ctx, Q[0], Q[1], 5, pal.rose, 'Q (−)', pal, 8, -6);
            drawDot(ctx, P[0], P[1], 6, pal.emerald, 'P (+)', pal, -8, -12);
            out.innerHTML = '<span class="tag tag-amber">Ménélaus: (+)·(−)·(−) = +1</span><span>Phải có điểm P nằm NGOÀI cạnh (tỉ số DƯƠNG) mới thẳng hàng!</span>';
          }
          drawDot(ctx, A[0], A[1], 5, pal.gold, 'A', pal, -4, -10);
          drawDot(ctx, B[0], B[1], 5, pal.gold, 'B', pal, -18, 14);
          drawDot(ctx, C[0], C[1], 5, pal.gold, 'C', pal, 8, 14);
        }
        el.querySelectorAll('[data-m]').forEach(function (b) {
          b.addEventListener('click', function () {
            mode = b.dataset.m;
            el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === b); });
            draw();
          });
        });
        draw();
      },

      /* --- 1.8: 9 Đường bậc hai trong A^2 --- */
      'vis-1.8': function (el) {
        let kind = 'ellipse';
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §1.8: Phân loại Dạng chuẩn tắc trong A²</strong><span class="ss-vis-hint">Bấm 4 dạng chuẩn để nhận biết tâm đối xứng &amp; đường tiệm cận</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <button class="seg-btn active" data-k="ellipse">Elip (I)</button>' +
          '  <button class="seg-btn" data-k="hyperbola">Hypebol (I)</button>' +
          '  <button class="seg-btn" data-k="parabola">Parabol (III)</button>' +
          '  <button class="seg-btn" data-k="cross">2 Đường cắt (II)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v18-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v18-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 215);
          const cx = w / 2, cy = h / 2, u = 42;
          drawGrid(ctx, w, h, cx, cy, u, pal);
          ctx.lineWidth = 2.5;
          if (kind === 'ellipse') {
            ctx.beginPath(); ctx.ellipse(cx, cy, u * 1.9, u * 1.2, 0, 0, Math.PI * 2);
            ctx.fillStyle = pal.goldSoft; ctx.fill(); ctx.strokeStyle = pal.gold; ctx.stroke();
            drawDot(ctx, cx, cy, 5, pal.emerald, 'Tâm O', pal, 8, -6);
            out.innerHTML = '<span class="tag tag-emerald">Dạng I: x₁² + x₂² = 1 (r=2, k=0)</span><span>Có 1 tâm duy nhất, không có phương tiệm cận thực.</span>';
          } else if (kind === 'hyperbola') {
            ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.moveTo(cx - 120, cy - 120); ctx.lineTo(cx + 120, cy + 120);
            ctx.moveTo(cx - 120, cy + 120); ctx.lineTo(cx + 120, cy - 120); ctx.stroke(); ctx.restore();
            ctx.strokeStyle = pal.cyan;
            [-1, 1].forEach(function (sgn) {
              ctx.beginPath();
              for (let t = -1.5; t <= 1.5; t += 0.08) {
                const x = sgn * Math.cosh(t) * u * 0.9, y = Math.sinh(t) * u * 0.9;
                if (t === -1.5) ctx.moveTo(cx + x, cy - y); else ctx.lineTo(cx + x, cy - y);
              }
              ctx.stroke();
            });
            drawDot(ctx, cx, cy, 5, pal.emerald, 'Tâm O', pal, 10, 4);
            out.innerHTML = '<span class="tag tag-cyan">Dạng I: −x₁² + x₂² = 1 (r=2, k=1)</span><span>Có 1 tâm duy nhất &amp; 2 đường tiệm cận cắt nhau tại tâm.</span>';
          } else if (kind === 'parabola') {
            ctx.strokeStyle = pal.gold; ctx.beginPath();
            for (let x = -2.4; x <= 2.4; x += 0.08) {
              const y = (x * x) / 2 - 1.2;
              const sx = cx + x * u, sy = cy - y * u;
              if (x === -2.4) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
            }
            ctx.stroke();
            out.innerHTML = '<span class="tag tag-amber">Dạng III: x₁² = 2x₂ (r=1, vô tâm)</span><span>det A = 0, hệ tìm tâm vô nghiệm (Vô tâm!).</span>';
          } else {
            ctx.strokeStyle = pal.rose;
            ctx.beginPath(); ctx.moveTo(cx - 120, cy - 90); ctx.lineTo(cx + 120, cy + 90);
            ctx.moveTo(cx - 120, cy + 90); ctx.lineTo(cx + 120, cy - 90); ctx.stroke();
            drawDot(ctx, cx, cy, 6, pal.rose, 'Điểm kì dị O ∈ (S)', pal, 10, -8);
            out.innerHTML = '<span class="tag tag-rose">Dạng II: −x₁² + x₂² = 0 (suy biến)</span><span>Tâm thuộc chính đường bậc hai → Điểm kì dị!</span>';
          }
        }
        el.querySelectorAll('[data-k]').forEach(function (b) {
          b.addEventListener('click', function () {
            kind = b.dataset.k;
            el.querySelectorAll('[data-k]').forEach(function (x) { x.classList.toggle('active', x === b); });
            draw();
          });
        });
        draw();
      },

      /* --- 2.1: Tích vô hướng & Diện tích tích có hướng --- */
      'vis-2.1': function (el) {
        let deg = 60;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.1: Tích vô hướng (a·b) &amp; Diện tích |a ∧ b|</strong><span class="ss-vis-hint">Trượt góc φ giữa hai vectơ để thấy dấu của tích vô hướng &amp; điều kiện trực giao</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Góc φ = <strong id="v21-d">60°</strong><input type="range" id="v21-sd" min="0" max="180" step="15" value="60" /></label>' +
          '  <button class="btn btn-sm btn-ghost" id="v21-90">Trực giao (90°)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v21-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v21-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 215);
          const cx = w * 0.42, cy = h * 0.72, u = 38;
          drawGrid(ctx, w, h, cx, cy, u, pal);
          const rad = (deg * Math.PI) / 180;
          const lenA = 3, lenB = 2.5;
          const ax = cx + lenA * u, ay = cy;
          const bx = cx + lenB * Math.cos(rad) * u, by = cy - lenB * Math.sin(rad) * u;

          // Parallelogram for |a ^ b|
          ctx.beginPath();
          ctx.moveTo(cx, cy); ctx.lineTo(ax, ay); ctx.lineTo(ax + (bx - cx), ay + (by - cy)); ctx.lineTo(bx, by); ctx.closePath();
          ctx.fillStyle = pal.goldSoft; ctx.fill();

          // Orthogonal projection of b onto a
          ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.muted;
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, cy); ctx.stroke(); ctx.restore();
          ctx.strokeStyle = pal.emerald; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(bx, cy); ctx.stroke();

          drawArrow(ctx, cx, cy, ax, ay, pal.gold, 2.6);
          drawArrow(ctx, cx, cy, bx, by, pal.cyan, 2.6);
          drawDot(ctx, ax, ay, 4, pal.gold, 'a (|a|=3)', pal, 6, 4);
          drawDot(ctx, bx, by, 4, pal.cyan, 'b (|b|=2.5)', pal, 6, -6);

          const dot = lenA * lenB * Math.cos(rad);
          const area = lenA * lenB * Math.sin(rad);
          const cls = Math.abs(dot) < 0.05 ? 'tag-emerald' : (dot > 0 ? 'tag-cyan' : 'tag-rose');
          out.innerHTML =
            '<span class="tag ' + cls + '">a · b = ' + dot.toFixed(2) + (Math.abs(dot) < 0.05 ? ' (TRỰC GIAO!)' : '') + '</span>' +
            '<span>Diện tích |a ∧ b| = ' + area.toFixed(2) + '</span>';
        }
        el.querySelector('#v21-sd').addEventListener('input', function (e) { deg = Number(e.target.value); el.querySelector('#v21-d').textContent = deg + '°'; draw(); });
        el.querySelector('#v21-90').addEventListener('click', function () { deg = 90; el.querySelector('#v21-sd').value = 90; el.querySelector('#v21-d').textContent = '90°'; draw(); });
        draw();
      },

      /* --- 2.2: A^2 vs E^2 (Bật/Tắt Tích vô hướng) --- */
      'vis-2.2': function (el) {
        let euclid = true;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.2: Không gian Afin A² vs Không gian Ơclit E²</strong><span class="ss-vis-hint">Bấm gạt để thấy điều gì xuất hiện khi trang bị thêm Tích vô hướng</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <button class="seg-btn active" data-e="1">Không gian Ơclit E² (Có Tích vô hướng)</button>' +
          '  <button class="seg-btn" data-e="0">Chỉ Không gian Afin A² (Không độ dài, góc)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v22-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v22-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 200);
          drawStudioBackdrop(ctx, w, h);
          const cx = w * 0.5, cy = h * 0.52;
          if (euclid) {
            ctx.beginPath(); ctx.arc(cx - 110, cy, 52, 0, Math.PI * 2);
            ctx.fillStyle = pal.cyanSoft; ctx.fill(); ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2; ctx.stroke();
            ctx.strokeStyle = pal.gold; ctx.lineWidth = 2;
            ctx.strokeRect(cx + 35, cy - 42, 84, 84);
            // Right angle symbol
            ctx.strokeStyle = pal.emerald; ctx.strokeRect(cx + 35, cy + 28, 14, 14);
            ctx.fillStyle = pal.text; ctx.font = '600 11px "JetBrains Mono", monospace';
            ctx.fillText('Đường tròn R=const', cx - 166, cy + 72);
            ctx.fillText('Hình vuông · Góc 90°', cx + 18, cy + 72);
            out.innerHTML = '<span class="tag tag-emerald">E² = A² + Tích vô hướng</span><span>Có đủ: độ dài d(M,N), góc 90°, đường tròn, hình vuông + mọi tính chất Afin.</span>';
          } else {
            ctx.beginPath(); ctx.ellipse(cx - 110, cy, 68, 38, -0.35, 0, Math.PI * 2);
            ctx.fillStyle = pal.goldSoft; ctx.fill(); ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.2; ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx + 25, cy + 40); ctx.lineTo(cx + 115, cy + 40); ctx.lineTo(cx + 145, cy - 40); ctx.lineTo(cx + 55, cy - 40); ctx.closePath();
            ctx.fillStyle = pal.goldSoft; ctx.fill(); ctx.strokeStyle = pal.gold; ctx.stroke();
            ctx.fillStyle = pal.text; ctx.font = '600 11px "JetBrains Mono", monospace';
            ctx.fillText('Elip (không phân biệt tròn)', cx - 185, cy + 72);
            ctx.fillText('Hình bình hành (song song)', cx + 15, cy + 72);
            out.innerHTML = '<span class="tag tag-amber">Thuần Afin A²</span><span>Chỉ bảo toàn song song, trung điểm, trọng tâm; KHÔNG định nghĩa góc hay khoảng cách!</span>';
          }
        }
        el.querySelectorAll('[data-e]').forEach(function (b) {
          b.addEventListener('click', function () {
            euclid = b.dataset.e === '1';
            el.querySelectorAll('[data-e]').forEach(function (x) { x.classList.toggle('active', x === b); });
            draw();
          });
        });
        draw();
      },

      /* --- 2.3: Mục tiêu trực chuẩn vs Ma trận Gram --- */
      'vis-2.3': function (el) {
        let angle = 90;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.3: Tại sao phải là Mục tiêu Trực chuẩn?</strong><span class="ss-vis-hint">Trượt góc giữa e₁, e₂ để so sánh khoảng cách thật vs công thức √(x²+y²)</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Góc (e₁, e₂) = <strong id="v23-a">90°</strong><input type="range" id="v23-sa" min="45" max="135" step="15" value="90" /></label>' +
          '  <button class="btn btn-sm btn-ghost" id="v23-90">Trực chuẩn (90°)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v23-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v23-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 210);
          const cx = w * 0.42, cy = h * 0.72, u = 48;
          drawStudioBackdrop(ctx, w, h);
          const rad = (angle * Math.PI) / 180;
          const e1 = [1, 0], e2 = [Math.cos(rad), Math.sin(rad)];
          // Vector v = 2*e1 + 1*e2 -> coords (2, 1)
          const vx = 2 * e1[0] + 1 * e2[0], vy = 2 * e1[1] + 1 * e2[1];
          const trueDist = Math.sqrt(vx * vx + vy * vy);
          const naiveDist = Math.sqrt(2 * 2 + 1 * 1); // sqrt(5) = 2.24
          const isOrtho = angle === 90;

          drawArrow(ctx, cx, cy, cx + e1[0] * u, cy - e1[1] * u, pal.cyan, 2.2);
          drawArrow(ctx, cx, cy, cx + e2[0] * u, cy - e2[1] * u, pal.cyan, 2.2);
          drawArrow(ctx, cx, cy, cx + vx * u, cy - vy * u, isOrtho ? pal.emerald : pal.rose, 2.8);
          drawDot(ctx, cx + vx * u, cy - vy * u, 5, isOrtho ? pal.emerald : pal.rose, 'M(2, 1)', pal, 8, -4);
          drawDot(ctx, cx, cy, 4, pal.text, 'O', pal, -16, 14);

          out.innerHTML =
            '<span class="tag ' + (isOrtho ? 'tag-emerald' : 'tag-rose') + '">' +
            (isOrtho ? 'Trực chuẩn: d = √(2²+1²) = 2.24 (KHỚP!)' : 'Không trực chuẩn: d thật = ' + trueDist.toFixed(2) + ' ≠ √5 = ' + naiveDist.toFixed(2)) +
            '</span><span>g₁₂ = cos(' + angle + '°) = ' + Math.cos(rad).toFixed(2) + '</span>';
        }
        el.querySelector('#v23-sa').addEventListener('input', function (e) { angle = Number(e.target.value); el.querySelector('#v23-a').textContent = angle + '°'; draw(); });
        el.querySelector('#v23-90').addEventListener('click', function () { angle = 90; el.querySelector('#v23-sa').value = 90; el.querySelector('#v23-a').textContent = '90°'; draw(); });
        draw();
      },

      /* --- 2.4: Hình chiếu vuông góc & Pitago d(A, β) <= d(A, M) --- */
      'vis-2.4': function (el) {
        let mx = 1.6;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.4: Hình chiếu vuông góc A\' là điểm gần A nhất</strong><span class="ss-vis-hint">Trượt điểm M trên phẳng β để thấy d(A, M) luôn ≥ d(A, A\') nhờ Pitago</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Trượt M ∈ β: <strong id="v24-m">1.6</strong><input type="range" id="v24-sm" min="-2.5" max="2.5" step="0.2" value="1.6" /></label>' +
          '  <button class="btn btn-sm btn-ghost" id="v24-min">Về hình chiếu A\'</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v24-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v24-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 200);
          const cx = w * 0.5, cy = h * 0.72, u = 48;
          drawStudioBackdrop(ctx, w, h);
          const Ax = cx, Ay = cy - 2.1 * u;
          const Mx = cx + mx * u, My = cy;

          // Line beta
          ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(30, cy); ctx.lineTo(w - 30, cy); ctx.stroke();
          // Triangle A A' M
          ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(cx, cy); ctx.lineTo(Mx, My); ctx.closePath();
          ctx.fillStyle = pal.goldSoft; ctx.fill();
          ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(cx, cy); ctx.stroke();
          ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(Ax, Ay); ctx.lineTo(Mx, My); ctx.stroke();
          ctx.strokeStyle = pal.emerald; ctx.strokeRect(cx, cy - 12, mx >= 0 ? 12 : -12, 12);

          drawDot(ctx, Ax, Ay, 5, pal.gold, 'A', pal, -4, -10);
          drawDot(ctx, cx, cy, 5, pal.emerald, "A'", pal, -6, 18);
          drawDot(ctx, Mx, My, 6, pal.rose, 'M', pal, -4, 18);

          const dMin = 2.1, dM = Math.sqrt(dMin * dMin + mx * mx);
          out.innerHTML =
            '<span class="tag tag-emerald">d(A, β) = d(A, A\') = 2.10</span>' +
            '<span class="tag tag-amber">d(A, M) = √(2.1² + ' + Math.abs(mx).toFixed(1) + '²) = ' + dM.toFixed(2) + '</span>';
        }
        el.querySelector('#v24-sm').addEventListener('input', function (e) { mx = Number(e.target.value); el.querySelector('#v24-m').textContent = mx.toFixed(1); draw(); });
        el.querySelector('#v24-min').addEventListener('click', function () { mx = 0; el.querySelector('#v24-sm').value = 0; el.querySelector('#v24-m').textContent = '0.0'; draw(); });
        draw();
      },

      /* --- 2.5: Góc đường thẳng - siêu phẳng (Tại sao dùng SIN?) --- */
      'vis-2.5': function (el) {
        let theta = 35;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.5: Tại sao góc đường thẳng – siêu phẳng dùng SIN?</strong><span class="ss-vis-hint">Trượt góc θ để thấy θ + φ = 90° ⇒ sin(θ) = cos(φ) = |u·n| / (|u||n|)</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Góc θ(d, β) = <strong id="v25-t">35°</strong><input type="range" id="v25-st" min="0" max="90" step="5" value="35" /></label>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v25-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v25-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 205);
          const cx = w * 0.45, cy = h * 0.76, L = 120;
          drawStudioBackdrop(ctx, w, h);

          // Hyperplane beta
          ctx.strokeStyle = pal.cyan; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(40, cy); ctx.lineTo(w - 40, cy); ctx.stroke();
          // Normal vector n
          drawArrow(ctx, cx, cy, cx, cy - L, pal.rose, 2.4);
          // Line direction u at angle theta above hyperplane
          const rad = (theta * Math.PI) / 180;
          const ux = cx + L * Math.cos(rad), uy = cy - L * Math.sin(rad);
          drawArrow(ctx, cx, cy, ux, uy, pal.gold, 2.6);

          // Angle arcs
          ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx, cy, 42, -rad, 0); ctx.stroke();
          ctx.strokeStyle = pal.rose; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(cx, cy, 56, -Math.PI / 2, -rad); ctx.stroke();

          ctx.fillStyle = pal.text; ctx.font = '700 12px "JetBrains Mono", monospace';
          ctx.fillText('n (pháp tuyến β)', cx + 8, cy - L + 8);
          ctx.fillText('u (chỉ phương d)', ux + 8, uy);
          ctx.fillStyle = pal.emerald; ctx.fillText('θ=' + theta + '°', cx + 48, cy - 10);
          ctx.fillStyle = pal.rose; ctx.fillText('φ=' + (90 - theta) + '°', cx + 10, cy - 64);

          out.innerHTML =
            '<span class="tag tag-emerald">sin θ = sin(' + theta + '°) = ' + Math.sin(rad).toFixed(3) + '</span>' +
            '<span class="tag tag-rose">cos φ = cos(' + (90 - theta) + '°) = ' + Math.cos(((90 - theta) * Math.PI) / 180).toFixed(3) + '</span>' +
            '<span>Bằng nhau tuyệt đối!</span>';
        }
        el.querySelector('#v25-st').addEventListener('input', function (e) { theta = Number(e.target.value); el.querySelector('#v25-t').textContent = theta + '°'; draw(); });
        draw();
      },

      /* --- 2.6: 4 Loại phép dời hình trong E^2 --- */
      'vis-2.6': function (el) {
        let mode = 'rot';
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.6: 4 Loại phép dời hình trong E²</strong><span class="ss-vis-hint">Quan sát hướng đỉnh A→B→C (thuận/nghịch) và tập điểm kép</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <button class="seg-btn" data-m="trans">1. Tịnh tiến</button>' +
          '  <button class="seg-btn active" data-m="rot">2. Quay</button>' +
          '  <button class="seg-btn" data-m="ref">3. Đối xứng trục</button>' +
          '  <button class="seg-btn" data-m="glide">4. Đối xứng trượt</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v26-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v26-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 215);
          const cx = w * 0.48, cy = h * 0.56, u = 36;
          drawGrid(ctx, w, h, cx, cy, u, pal);
          const orig = [[-2.4, 0.3], [-1.0, 0.3], [-2.1, 1.6]];
          let img, info;
          if (mode === 'trans') {
            img = orig.map(function (p) { return [p[0] + 3.2, p[1] - 0.5]; });
            info = '<span class="tag tag-emerald">Loại 1 (det A = +1)</span><span>Không điểm kép (khi v ≠ 0) · Bảo toàn hướng</span>';
          } else if (mode === 'rot') {
            const ang = -Math.PI / 2;
            img = orig.map(function (p) { return [p[0] * Math.cos(ang) - p[1] * Math.sin(ang), p[0] * Math.sin(ang) + p[1] * Math.cos(ang)]; });
            drawDot(ctx, cx, cy, 6, pal.emerald, 'Tâm I (1 điểm kép)', pal, 10, 4);
            info = '<span class="tag tag-emerald">Loại 1 (det A = +1)</span><span>ĐÚNG 1 điểm kép là tâm quay I · Bảo toàn hướng</span>';
          } else if (mode === 'ref') {
            ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(w - 20, cy); ctx.stroke();
            img = orig.map(function (p) { return [p[0], -p[1]]; });
            info = '<span class="tag tag-rose">Loại 2 (det A = −1)</span><span>Cả đường thẳng trục Ox là điểm kép · Đổi hướng</span>';
          } else {
            ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = pal.rose; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(w - 20, cy); ctx.stroke(); ctx.restore();
            img = orig.map(function (p) { return [p[0] + 2.8, -p[1]]; });
            info = '<span class="tag tag-rose">Loại 2 (det A = −1)</span><span>KHÔNG có điểm kép (lật qua trục rồi trượt dọc trục!)</span>';
          }
          function poly(pts, fill, stroke, labels) {
            ctx.beginPath();
            pts.forEach(function (p, i) { const sx = cx + p[0] * u, sy = cy - p[1] * u; if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy); });
            ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2.2; ctx.stroke();
            pts.forEach(function (p, i) { drawDot(ctx, cx + p[0] * u, cy - p[1] * u, 3.8, stroke, labels[i], pal, 6, -4); });
          }
          poly(orig, pal.goldSoft, pal.gold, ['A', 'B', 'C']);
          poly(img, pal.cyanSoft, pal.cyan, ["A'", "B'", "C'"]);
          out.innerHTML = info;
        }
        el.querySelectorAll('[data-m]').forEach(function (b) {
          b.addEventListener('click', function () {
            mode = b.dataset.m;
            el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === b); });
            draw();
          });
        });
        draw();
      },

      /* --- 2.7: Phương pháp Hình tương đương Afin (Morph Δ thường -> Δ đều) --- */
      'vis-2.7': function (el) {
        let t = 0;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.7: Biến Δ thường thành Δ đều bằng phép Afin</strong><span class="ss-vis-hint">Trượt thanh biến hình để thấy trọng tâm &amp; 3 trung tuyến bảo toàn tuyệt đối!</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Biến đổi f (0% → 100% Δ đều): <strong id="v27-t">0%</strong><input type="range" id="v27-st" min="0" max="1" step="0.05" value="0" /></label>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v27-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v27-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 205);
          drawStudioBackdrop(ctx, w, h);
          const cx = w / 2, cy = h / 2 + 12;
          const gen = [[cx - 110, cy + 56], [cx + 125, cy + 44], [cx - 35, cy - 72]];
          const R = 78;
          const eq = [
            [cx + R * Math.cos(Math.PI * 5 / 6), cy + R * Math.sin(Math.PI * 5 / 6)],
            [cx + R * Math.cos(Math.PI / 6),     cy + R * Math.sin(Math.PI / 6)],
            [cx,                                 cy - R]
          ];
          const cur = gen.map(function (p, i) { return [p[0] + (eq[i][0] - p[0]) * t, p[1] + (eq[i][1] - p[1]) * t]; });
          const G = [(cur[0][0] + cur[1][0] + cur[2][0]) / 3, (cur[0][1] + cur[1][1] + cur[2][1]) / 3];

          ctx.beginPath(); ctx.moveTo(cur[0][0], cur[0][1]); ctx.lineTo(cur[1][0], cur[1][1]); ctx.lineTo(cur[2][0], cur[2][1]); ctx.closePath();
          ctx.fillStyle = pal.goldSoft; ctx.fill(); ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.2; ctx.stroke();

          // Medians
          ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.5;
          for (let i = 0; i < 3; i++) {
            const j = (i + 1) % 3, k = (i + 2) % 3;
            ctx.beginPath(); ctx.moveTo(cur[i][0], cur[i][1]); ctx.lineTo((cur[j][0] + cur[k][0]) / 2, (cur[j][1] + cur[k][1]) / 2); ctx.stroke();
          }
          ctx.restore();
          drawDot(ctx, G[0], G[1], 6, pal.emerald, 'G', pal, 8, -4);
          ['A', 'B', 'C'].forEach(function (nm, i) { drawDot(ctx, cur[i][0], cur[i][1], 5, pal.gold, nm, pal, 7, -5); });

          out.innerHTML =
            '<span class="tag ' + (t > 0.95 ? 'tag-emerald' : 'tag-amber') + '">' +
            (t > 0.95 ? 'Tam giác đều: giải nhanh bằng phép quay 120°!' : 'Tam giác thường (tương đương afin với Δ đều)') +
            '</span><span>Trọng tâm G &amp; trung tuyến luôn bất biến!</span>';
        }
        el.querySelector('#v27-st').addEventListener('input', function (e) { t = Number(e.target.value); el.querySelector('#v27-t').textContent = Math.round(t * 100) + '%'; draw(); });
        draw();
      },

      /* --- 2.8: Chuỗi bao hàm D^n ⊂ S^n ⊂ A^n --- */
      'vis-2.8': function (el) {
        let grp = 'D';
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.8: So sánh tác động của 3 nhóm D² ⊂ S² ⊂ A² lên hình vuông</strong><span class="ss-vis-hint">Nhóm càng nhỏ → càng nhiều tính chất được bảo toàn!</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <button class="seg-btn active" data-g="D">Nhóm Dời D² (k=1)</button>' +
          '  <button class="seg-btn" data-g="S">Nhóm Đồng dạng S² (k=1.5)</button>' +
          '  <button class="seg-btn" data-g="A">Nhóm Afin A²</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v28-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v28-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 200);
          drawStudioBackdrop(ctx, w, h);
          // Left: nested Venn circles
          const lx = w * 0.28, ly = h * 0.52;
          [[78, pal.gold, 'Aⁿ'], [54, pal.cyan, 'Sⁿ'], [30, pal.emerald, 'Dⁿ']].forEach(function (c) {
            ctx.beginPath(); ctx.arc(lx, ly, c[0], 0, Math.PI * 2);
            ctx.fillStyle = (grp === c[2][0]) ? pal.goldSoft : 'transparent';
            ctx.fill(); ctx.strokeStyle = c[1]; ctx.lineWidth = (grp === c[2][0]) ? 2.8 : 1.5; ctx.stroke();
          });
          ctx.fillStyle = pal.text; ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.fillText('Dⁿ', lx - 8, ly + 4);
          ctx.fillText('Sⁿ', lx + 34, ly + 4);
          ctx.fillText('Aⁿ', lx + 58, ly + 4);

          // Right: transformed square
          const rx = w * 0.70, ry = h * 0.52;
          const sq = [[-28, -28], [28, -28], [28, 28], [-28, 28]];
          let pts;
          if (grp === 'D') {
            const a = 0.45;
            pts = sq.map(function (p) { return [rx + p[0] * Math.cos(a) - p[1] * Math.sin(a), ry + p[0] * Math.sin(a) + p[1] * Math.cos(a)]; });
            out.innerHTML = '<span class="tag tag-emerald">D²: Hình vuông → Hình vuông BẰNG NHAU</span><span>Giữ nguyên cả độ dài, diện tích, góc vuông &amp; song song.</span>';
          } else if (grp === 'S') {
            pts = sq.map(function (p) { return [rx + p[0] * 1.45, ry + p[1] * 1.45]; });
            out.innerHTML = '<span class="tag tag-cyan">S²: Hình vuông → Hình vuông PHÓNG TO (k=1.45)</span><span>Đổi độ dài nhưng GIỮ NGUYÊN góc 90° &amp; tỉ số cạnh!</span>';
          } else {
            pts = sq.map(function (p) { return [rx + p[0] * 1.35 + p[1] * 0.6, ry + p[1] * 0.9]; });
            out.innerHTML = '<span class="tag tag-amber">A²: Hình vuông → Hình bình hành</span><span>Mất góc vuông &amp; độ dài; chỉ giữ tính song song &amp; trung điểm.</span>';
          }
          ctx.beginPath();
          pts.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
          ctx.closePath(); ctx.fillStyle = pal.cyanSoft; ctx.fill(); ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.4; ctx.stroke();
        }
        el.querySelectorAll('[data-g]').forEach(function (b) {
          b.addEventListener('click', function () {
            grp = b.dataset.g;
            el.querySelectorAll('[data-g]').forEach(function (x) { x.classList.toggle('active', x === b); });
            draw();
          });
        });
        draw();
      },

      /* --- 2.9: Chéo hóa trực giao & Phương chính --- */
      'vis-2.9': function (el) {
        let deg = 0;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.9: Xoay mục tiêu trực chuẩn về Phương chính (Elip 5x²+6xy+5y²=8)</strong><span class="ss-vis-hint">Xoay góc θ đến 45° để khử sạch số hạng chữ nhật X·Y!</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Góc xoay trục θ = <strong id="v29-d">0°</strong><input type="range" id="v29-sd" min="0" max="90" step="5" value="0" /></label>' +
          '  <button class="btn btn-sm btn-ghost" id="v29-45">Đúng Phương chính (45°)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v29-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v29-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 210);
          const cx = w / 2, cy = h / 2, u = 40;
          drawGrid(ctx, w, h, cx, cy, u, pal);

          // Ellipse 5x^2 + 6xy + 5y^2 = 8 has eigenvalues 8 (axis 1,1 -> semi-axis 1) and 2 (axis -1,1 -> semi-axis 2)
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(-Math.PI / 4);
          ctx.beginPath(); ctx.ellipse(0, 0, u * 1.0, u * 2.0, 0, 0, Math.PI * 2);
          ctx.fillStyle = pal.goldSoft; ctx.fill(); ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.4; ctx.stroke();
          ctx.restore();

          // Rotated axes X, Y at angle deg
          const rad = (deg * Math.PI) / 180;
          const L = 115;
          drawArrow(ctx, cx, cy, cx + L * Math.cos(rad), cy - L * Math.sin(rad), pal.cyan, 2.2);
          drawArrow(ctx, cx, cy, cx - L * Math.sin(rad), cy - L * Math.cos(rad), pal.emerald, 2.2);

          // Cross term coefficient after rotation by deg: 6 * cos(2*rad)
          const xyCoef = 6 * Math.cos(2 * rad);
          const aligned = Math.abs(xyCoef) < 0.05;
          out.innerHTML =
            '<span class="tag ' + (aligned ? 'tag-emerald' : 'tag-amber') + '">Hệ số XY = ' + xyCoef.toFixed(2) + (aligned ? ' → DẠNG CHÍNH TẮC 8X² + 2Y² = 8!' : '') + '</span>' +
            '<span>Hai phương chính: (1,1) &amp; (−1,1)</span>';
        }
        el.querySelector('#v29-sd').addEventListener('input', function (e) { deg = Number(e.target.value); el.querySelector('#v29-d').textContent = deg + '°'; draw(); });
        el.querySelector('#v29-45').addEventListener('click', function () { deg = 45; el.querySelector('#v29-sd').value = 45; el.querySelector('#v29-d').textContent = '45°'; draw(); });
        draw();
      },

      /* --- 2.10: Siêu cầu, Phương tích & Trục đẳng phương --- */
      'vis-2.10': function (el) {
        let d = 2.6;
        el.innerHTML =
          '<div class="ss-vis-head"><strong>Minh họa trực quan §2.10: Phương tích P(M₀)/(S) = d² − R² &amp; Trục đẳng phương</strong><span class="ss-vis-hint">Trượt điểm M₀ vào/ra đường tròn (S₁) bán kính R = 1.6 để xem dấu phương tích</span></div>' +
          '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
          '<div class="ss-vis-ctrl-row">' +
          '  <label>Khoảng cách d(M₀, I₁) = <strong id="v210-d">2.6</strong><input type="range" id="v210-sd" min="0" max="3.2" step="0.2" value="2.6" /></label>' +
          '  <button class="btn btn-sm btn-ghost" id="v210-on">Đặt M₀ ∈ (S₁)</button>' +
          '</div>' +
          '<div class="ss-vis-readout" id="v210-out"></div>';
        const cvs = el.querySelector('#ss-vc');
        const out = el.querySelector('#v210-out');
        function draw() {
          const pal = getThemePalette();
          const { ctx, w, h } = setupHiDPICanvas(cvs, 210);
          const cx = w * 0.38, cy = h * 0.52, u = 44;
          drawStudioBackdrop(ctx, w, h);
          const R1 = 1.6, R2 = 1.1;
          const c2x = cx + 2.8 * u;

          // Circle S1 & S2
          ctx.beginPath(); ctx.arc(cx, cy, R1 * u, 0, Math.PI * 2);
          ctx.fillStyle = pal.goldSoft; ctx.fill(); ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.2; ctx.stroke();
          ctx.beginPath(); ctx.arc(c2x, cy, R2 * u, 0, Math.PI * 2);
          ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.5; ctx.stroke();

          // Radical axis perpendicular to I1I2: x = (d12^2 + R1^2 - R2^2)/(2*d12)
          const rx = cx + ((2.8 * 2.8 + R1 * R1 - R2 * R2) / (2 * 2.8)) * u;
          ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(rx, 14); ctx.lineTo(rx, h - 14); ctx.stroke(); ctx.restore();
          ctx.fillStyle = pal.cyan; ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillText('Đẳng phương ⊥ I1I2', rx + 6, 26);

          // Point M0 moving along horizontal axis from I1
          const mx = cx + d * u, my = cy;
          ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(cx - R1 * u - 16, cy); ctx.lineTo(c2x + R2 * u + 10, cy); ctx.stroke();
          drawDot(ctx, cx, cy, 4, pal.gold, 'I1', pal, -14, -8);
          drawDot(ctx, c2x, cy, 4, pal.muted, 'I2', pal, 6, -8);
          const pwr = d * d - R1 * R1;
          const col = Math.abs(pwr) < 0.08 ? pal.emerald : (pwr > 0 ? pal.cyan : pal.rose);
          drawDot(ctx, mx, my, 6.5, col, 'M0', pal, -6, 18);

          out.innerHTML =
            '<span class="tag ' + (Math.abs(pwr) < 0.08 ? 'tag-emerald' : (pwr > 0 ? 'tag-cyan' : 'tag-rose')) + '">P(M₀)/(S₁) = ' + pwr.toFixed(2) + '</span>' +
            '<span>' + (Math.abs(pwr) < 0.08 ? 'M₀ nằm TRÊN siêu cầu (P = 0)' : (pwr > 0 ? 'M₀ ở MIỀN NGOÀI (P > 0)' : 'M₀ ở MIỀN TRONG (P < 0)')) + '</span>';
        }
        el.querySelector('#v210-sd').addEventListener('input', function (e) { d = Number(e.target.value); el.querySelector('#v210-d').textContent = d.toFixed(1); draw(); });
        el.querySelector('#v210-on').addEventListener('click', function () { d = 1.6; el.querySelector('#v210-sd').value = 1.6; el.querySelector('#v210-d').textContent = '1.6'; draw(); });
        draw();
      }
    };

    const fn = specs[visualId] || (App.SELF_STUDY_VISUALS && App.SELF_STUDY_VISUALS[visualId]);
    if (fn) {
      const handle = fn(container, App.SelfStudyHelpers);
      declutterVisualDOM(container, onOpen3D, onHideModel);
      const onThemeOrResize = function () {
        if (handle && typeof handle.redraw === 'function') {
          handle.redraw();
        } else if (typeof handle !== 'function') {
          fn(container, App.SelfStudyHelpers);
          declutterVisualDOM(container, onOpen3D, onHideModel);
        }
      };
      window.addEventListener('resize', onThemeOrResize);
      activeVisualCleanup = function () {
        window.removeEventListener('resize', onThemeOrResize);
        if (typeof handle === 'function') {
          try { handle(); } catch (e) {}
        } else if (handle && typeof handle.destroy === 'function') {
          try { handle.destroy(); } catch (e) {}
        }
      };
    }
  }

  /* =========================================================
     4. BITE-SIZED MICRO-SLIDE SELF-STUDY STUDIO
        One focused visual card at a time — zero text walls!
     ========================================================= */
  let mountedRoot = null;
  let currentLessonId = null;
  let activeMindMapCleanup = null;
  let activeKeyCleanup = null;

  function clearActiveMindMap() {
    if (activeMindMapCleanup && typeof activeMindMapCleanup.destroy === 'function') {
      try { activeMindMapCleanup.destroy(); } catch (e) {}
    }
    activeMindMapCleanup = null;
  }

  function clearActiveKeyListener() {
    if (typeof activeKeyCleanup === 'function') {
      try { activeKeyCleanup(); } catch (e) {}
    }
    activeKeyCleanup = null;
  }

  function scanMathState(str, initState) {
    let inDisp = Boolean(initState && initState.inDisp);
    let inInl = Boolean(initState && initState.inInl);
    for (let i = 0; i < str.length; i++) {
      if (str[i] === '$' && (i === 0 || str[i - 1] !== '\\')) {
        if (str[i + 1] === '$' && !inInl) {
          inDisp = !inDisp;
          i++;
        } else if (!inDisp) {
          inInl = !inInl;
        }
      }
    }
    return { inDisp: inDisp, inInl: inInl };
  }

  /* Math-safe ($...$ and $$...$$), parenthesis-safe & HTML-tag-safe first-sentence extractor */
  function firstSentenceHTML(srcEl, maxChars) {
    const limit = maxChars || 205;
    const out = document.createElement('div');
    let len = 0;
    let inDisp = false;
    let inInl = false;
    let parens = 0;
    let done = false;

    Array.prototype.forEach.call(srcEl.childNodes, function (nd) {
      if (done) return;
      if (nd.nodeType === 3) {
        const txt = nd.nodeValue || '';
        let cutAt = -1;
        let dDisp = inDisp;
        let dInl = inInl;
        let pRun = parens;
        for (let i = 0; i < txt.length; i++) {
          const ch = txt[i];
          if (ch === '$' && (i === 0 || txt[i - 1] !== '\\')) {
            if (txt[i + 1] === '$' && !dInl) {
              dDisp = !dDisp;
              i++;
              continue;
            } else if (!dDisp) {
              dInl = !dInl;
              continue;
            }
          }
          if (!dDisp && !dInl) {
            if (ch === '(') pRun++;
            else if (ch === ')' && pRun > 0) pRun--;
            if (pRun === 0 && (ch === '.' || ch === ':' || ch === ';') && (len + i >= 34) && (i + 1 >= txt.length || /\s/.test(txt[i + 1]))) {
              cutAt = i + 1;
              break;
            }
            if (pRun === 0 && len + i >= limit && /\s/.test(ch)) {
              cutAt = i;
              break;
            }
          }
        }
        if (cutAt !== -1) {
          const endCh = txt[cutAt - 1];
          const slice = txt.slice(0, cutAt).replace(/[,;]\s*$/, '') + (endCh === '.' || endCh === ':' ? '' : '…');
          out.appendChild(document.createTextNode(slice));
          len += slice.length;
          done = true;
        } else {
          out.appendChild(document.createTextNode(txt));
          len += txt.length;
          inDisp = dDisp;
          inInl = dInl;
          parens = pRun;
        }
      } else if (nd.nodeType === 1) {
        const clone = nd.cloneNode(true);
        const t = clone.textContent || '';
        out.appendChild(clone);
        len += t.length;
        const st = scanMathState(t, { inDisp: inDisp, inInl: inInl });
        inDisp = st.inDisp;
        inInl = st.inInl;
        for (let k = 0; k < t.length; k++) {
          if (t[k] === '(') parens++;
          else if (t[k] === ')' && parens > 0) parens--;
        }
        if (len >= limit && !inDisp && !inInl && parens === 0) done = true;
      }
    });
    return { html: out.innerHTML, truncated: done };
  }

  function renderTableHTML(blk) {
    let t = '<div class="ss-table-wrap"><table class="math-table"><thead><tr>';
    (blk.headers || []).forEach(function (hd) { t += '<th>' + hd + '</th>'; });
    t += '</tr></thead><tbody>';
    (blk.rows || []).forEach(function (r) {
      t += '<tr>';
      r.forEach(function (cell) { t += '<td>' + cell + '</td>'; });
      t += '</tr>';
    });
    t += '</tbody></table></div>';
    return t;
  }

  /* Distills a dense textbook block into an airy, formula-spotlighted micro-card */
  function distillTheoryBlock(blk) {
    if (blk.type === 'table' && blk.headers && blk.rows) {
      const hasIntro = Boolean(blk.content && blk.content.trim());
      return {
        coreHtml: renderTableHTML(blk),
        fullHtml: (hasIntro ? '<div class="ss-prose">' + blk.content + '</div>' : '') + renderTableHTML(blk),
        hasFullToggle: hasIntro
      };
    }

    const raw = String(blk.content || '');
    const wrapped = raw.replace(/\$\$([\s\S]*?)\$\$/g, function (match) {
      return '<div class="ss-formula-hero">' + match + '</div>';
    });

    const tmp = document.createElement('div');
    tmp.innerHTML = wrapped;
    Array.prototype.forEach.call(tmp.querySelectorAll('ul, ol'), function (lst) {
      lst.classList.add('ss-airy-list');
    });

    const plainLen = (tmp.textContent || '').replace(/\s+/g, ' ').trim().length;
    const kids = Array.prototype.slice.call(tmp.children);

    if (plainLen <= 200 && kids.length <= 2) {
      return { coreHtml: tmp.innerHTML, fullHtml: tmp.innerHTML, hasFullToggle: false };
    }

    const hasVisualCore = kids.some(function (el) {
      return el.classList.contains('ss-formula-hero') || el.tagName === 'UL' || el.tagName === 'OL';
    });

    let parts = [];
    let skipped = false;

    if (hasVisualCore) {
      let leadTaken = false;
      for (let i = 0; i < kids.length; i++) {
        const el = kids[i];
        if (el.classList.contains('ss-formula-hero')) {
          parts.push(el.outerHTML);
        } else if (el.tagName === 'UL' || el.tagName === 'OL') {
          const listClone = el.cloneNode(false);
          listClone.classList.add('ss-airy-list');
          Array.prototype.forEach.call(el.children, function (li) {
            const liLen = (li.textContent || '').replace(/\s+/g, ' ').trim().length;
            const hasDisp = /\$\$/.test(li.innerHTML);
            if (liLen > 165 && !hasDisp) {
              const shortLi = document.createElement('li');
              const s = firstSentenceHTML(li, 145);
              shortLi.innerHTML = s.html;
              if (s.truncated) skipped = true;
              listClone.appendChild(shortLi);
            } else {
              listClone.appendChild(li.cloneNode(true));
            }
          });
          parts.push(listClone.outerHTML);
        } else if (el.tagName === 'P') {
          const firstChild = el.firstElementChild;
          const nextEl = kids[i + 1];
          const nextIsCore = nextEl && (nextEl.classList.contains('ss-formula-hero') || nextEl.tagName === 'UL' || nextEl.tagName === 'OL');
          const startsNumberedStrong = firstChild && firstChild.tagName === 'STRONG' && el.firstChild === firstChild && /^\d+\./.test(firstChild.textContent || '');

          if (startsNumberedStrong) {
            const s = firstSentenceHTML(el, nextIsCore ? 95 : 140);
            parts.push('<p class="ss-micro-lead">' + s.html + '</p>');
            if (s.truncated) skipped = true;
            leadTaken = true;
          } else if (!leadTaken) {
            // Skip formal preamble if a subsequent <p> before the formula/list has the main <strong> term
            const hasStrongHere = Boolean(el.querySelector('strong'));
            const laterDefP = !hasStrongHere && kids.slice(i + 1).some(function (k) {
              return k.tagName === 'P' && Boolean(k.querySelector('strong'));
            });
            if (laterDefP) {
              skipped = true;
            } else {
              const pLen = (el.textContent || '').replace(/\s+/g, ' ').trim().length;
              if (pLen > 215) {
                const s = firstSentenceHTML(el, 205);
                parts.push('<p class="ss-micro-lead">' + s.html + '</p>');
                if (s.truncated) skipped = true;
              } else {
                parts.push('<p class="ss-micro-lead">' + el.innerHTML + '</p>');
              }
              leadTaken = true;
            }
          } else {
            skipped = true;
          }
        }
      }
    } else {
      // Multi-paragraph block without display math or <ul>: turn into max 2 concise cards
      const pList = kids.filter(function (el) { return el.tagName === 'P'; });
      const maxP = Math.min(2, pList.length);
      if (pList.length > maxP) skipped = true;
      parts.push('<div class="ss-airy-p-stack">');
      for (let j = 0; j < maxP; j++) {
        const p = pList[j];
        const pLen = (p.textContent || '').replace(/\s+/g, ' ').trim().length;
        if (pLen > 155) {
          const s = firstSentenceHTML(p, 145);
          parts.push('<div class="ss-airy-p-item">' + s.html + '</div>');
          skipped = true;
        } else {
          parts.push('<div class="ss-airy-p-item">' + p.innerHTML + '</div>');
        }
      }
      parts.push('</div>');
    }

    return {
      coreHtml: parts.join('') || tmp.innerHTML,
      fullHtml: tmp.innerHTML,
      hasFullToggle: skipped
    };
  }

  function renderBlockBodyInner(blk, openProofByDefault) {
    let body = '';
    if (blk.content) body += '<div class="ss-prose">' + blk.content + '</div>';
    if (blk.type === 'table' && blk.headers && blk.rows) {
      body += renderTableHTML(blk);
    }
    if (blk.proof) {
      body +=
        '<details class="ss-proof-card"' + (openProofByDefault ? ' open' : '') + '>' +
        '  <summary class="ss-proof-head">' +
        '    <span class="ss-proof-badge">' + App.icon('sparkles', 12) + '<span>Cách chứng minh</span></span>' +
        '    <span class="ss-proof-hint">Bấm để mở / đóng</span>' +
        '    <span class="ss-acc-chev">' + App.icon('chevronDown', 14) + '</span>' +
        '  </summary>' +
        '  <div class="ss-proof-body">' + blk.proof + '</div>' +
        '</details>';
    }
    return body;
  }

  function renderMicroTheoryCard(blk, blkKey, sgkOpen, proofOpen) {
    const typeMap = {
      definition: 'Định nghĩa',
      theorem: 'Định lí',
      formula: 'Công thức',
      tip: 'Bẫy hay gặp',
      table: 'Bảng phân loại'
    };
    const label = typeMap[blk.type] || 'Ý chính';
    const dist = distillTheoryBlock(blk);
    const bodyHtml = (sgkOpen || !dist.hasFullToggle) ? dist.fullHtml : dist.coreHtml;

    let h = '<article class="ss-micro-theory ss-tc-' + escapeHtml(blk.type || 'definition') + ' tab-panel-enter">';
    h += '  <div class="ss-micro-head">';
    h += '    <span class="ss-acc-tag">' + label + '</span>';
    h += '    <h4 class="ss-micro-title">' + blk.title + '</h4>';
    h += '  </div>';
    h += '  <div class="ss-micro-body">' + bodyHtml + '</div>';

    if (dist.hasFullToggle || blk.proof) {
      h += '  <div class="ss-micro-reveal-row">';
      if (dist.hasFullToggle) {
        h += '    <button type="button" class="ss-reveal-chip ' + (sgkOpen ? 'active' : '') + '" data-toggle-sgk="' + escapeHtml(blkKey) + '">';
        h += '      ' + App.icon('book', 12) + '<span>' + (sgkOpen ? 'Thu gọn tóm tắt' : 'Phát biểu đầy đủ SGK') + '</span>';
        h += '    </button>';
      }
      if (blk.proof) {
        h += '    <button type="button" class="ss-reveal-chip ss-reveal-proof ' + (proofOpen ? 'active' : '') + '" data-toggle-proof="' + escapeHtml(blkKey) + '">';
        h += '      ' + App.icon('sparkles', 12) + '<span>' + (proofOpen ? 'Ẩn chứng minh' : 'Cách chứng minh') + '</span>';
        h += '    </button>';
      }
      h += '  </div>';
    }

    if (blk.proof && proofOpen) {
      h += '  <div class="ss-micro-proof-box tab-panel-enter">' + blk.proof + '</div>';
    }

    h += '</article>';
    return h;
  }

  function renderReadAllBlock(blk, idx) {
    const typeMap = {
      definition: 'Định nghĩa',
      theorem: 'Định lí & Hệ quả',
      formula: 'Công thức Vàng',
      example: 'Thí dụ minh họa',
      tip: 'Lưu ý & Bẫy thi',
      table: 'Bảng tổng hợp'
    };
    let body = renderBlockBodyInner(blk, false);
    if (blk.steps && blk.steps.length) {
      body += '<ol style="margin:10px 0 0;padding-left:20px;display:grid;gap:6px">';
      blk.steps.forEach(function (st) { body += '<li>' + st + '</li>'; });
      body += '</ol>';
    }
    return (
      '<div class="t-block t-block-' + escapeHtml(blk.type || 'definition') + '" id="ss-ra-blk-' + idx + '">' +
      '  <div class="t-block-head"><span class="t-block-type-label">' + (typeMap[blk.type] || 'Kiến thức') + '</span><h3 class="t-block-title">' + blk.title + '</h3></div>' +
      '  <div class="t-block-body">' + body + '</div>' +
      '</div>'
    );
  }

  function getUnitExamplePayload(sectionObj, unit) {
    if (unit.workedExample && Array.isArray(unit.workedExample.steps) && unit.workedExample.steps.length) {
      return {
        title: unit.workedExample.title,
        prompt: unit.workedExample.prompt,
        steps: unit.workedExample.steps.map(function (st) {
          return { math: st.math, why: st.why || '' };
        })
      };
    }
    const blocks = (sectionObj && sectionObj.blocks) || [];
    for (let i = 0; i < (unit.blockIndices || []).length; i++) {
      const b = blocks[unit.blockIndices[i]];
      if (b && b.type === 'example' && Array.isArray(b.steps) && b.steps.length) {
        return {
          title: b.title,
          prompt: b.content || '',
          steps: b.steps.map(function (st) { return { math: st, why: '' }; })
        };
      }
    }
    return null;
  }

  function renderFocusedProofHTML(pf, activeStepIdx, modeOrShowAll, compactReadAll) {
    if (!pf || !Array.isArray(pf.steps) || !pf.steps.length) return '';
    const total = pf.steps.length;
    const cur = Math.max(0, Math.min(total - 1, activeStepIdx || 0));
    const mode = modeOrShowAll === true ? 'all' : (modeOrShowAll === 'all' || modeOrShowAll === 'full' ? modeOrShowAll : 'step');
    const hasFullProof = Boolean(pf.fullProof);

    let h = '<div class="ss-proof-slide tab-panel-enter">';
    h += '  <div class="ss-example-head">';
    const badgeTxt = mode === 'full'
      ? 'Bài CM đầy đủ'
      : ('Chứng minh · Bước ' + (mode === 'all' ? ('1–' + total) : ((cur + 1) + '/' + total)));
    h += '    <span class="tag tag-violet">' + App.icon('sparkles', 12) + '<span>' + badgeTxt + '</span></span>';
    h += '    <div class="ss-ex-dots">';
    if (!compactReadAll) {
      for (let i = 0; i < total; i++) {
        h += '      <button type="button" class="ss-ex-dot ' + (mode === 'step' && i === cur ? 'active' : (mode === 'step' && i < cur ? 'seen' : '')) + '" data-pf-goto="' + i + '" title="Bước ' + (i + 1) + '">' + (i + 1) + '</button>';
      }
      h += '      <button type="button" class="ss-ex-all-chip ' + (mode === 'all' ? 'active' : '') + '" data-pf-mode="' + (mode === 'all' ? 'step' : 'all') + '">' + (mode === 'all' ? 'Từng bước' : 'Tất cả') + '</button>';
      if (hasFullProof) {
        h += '      <button type="button" class="ss-ex-all-chip ss-pf-full-chip ' + (mode === 'full' ? 'active' : '') + '" data-pf-mode="' + (mode === 'full' ? 'step' : 'full') + '" title="Xem bài trình bày chứng minh đầy đủ chuẩn bài thi">' + App.icon('fileText', 12) + '<span>Bài CM đầy đủ</span></button>';
      }
    }
    h += '    </div>';
    h += '  </div>';
    h += '  <h4 class="ss-ps-title">' + (pf.title || 'Chứng minh &amp; Cách chứng minh') + '</h4>';
    if (pf.theorem) {
      h += '  <div class="ss-ps-theorem"><span class="ss-ps-lbl">Cần chứng minh</span><div>' + pf.theorem + '</div></div>';
    }
    if (pf.method) {
      h += '  <div class="ss-ps-method"><span class="ss-ps-lbl">Cách chứng minh</span><div>' + pf.method + '</div></div>';
    }

    if (mode === 'full' && hasFullProof) {
      h += '  <div class="ss-fullproof-box tab-panel-enter">';
      h += '    <div class="ss-fullproof-head">' + App.icon('book', 13) + '<span>Bản chứng minh chi tiết chuẩn trình bày bài thi</span></div>';
      h += '    <div class="ss-fullproof-body">' + pf.fullProof + '</div>';
      h += '  </div>';
    } else if (mode === 'all') {
      h += '  <ol class="ss-steps-list">';
      pf.steps.forEach(function (st, idx) {
        h += '    <li class="ss-step-item"><span class="ss-step-num">' + (idx + 1) + '</span><div class="ss-step-body">';
        h += '      <div class="ss-step-math">' + st.math + '</div>';
        if (st.detail) {
          h += '      <details class="ss-step-detail-fold"' + (compactReadAll ? '' : ' open') + '>';
          h += '        <summary>' + App.icon('sparkles', 12) + '<span>Chứng minh chi tiết bước ' + (idx + 1) + '</span>' + App.icon('chevronDown', 12) + '</summary>';
          h += '        <div class="ss-step-detail-body">' + st.detail + '</div>';
          h += '      </details>';
        }
        if (st.why) h += '      <div class="ss-step-why"><strong>Vì sao?</strong> ' + st.why + '</div>';
        h += '    </div></li>';
      });
      h += '  </ol>';
      if (compactReadAll && hasFullProof) {
        h += '  <details class="ss-fullproof-fold">';
        h += '    <summary>' + App.icon('fileText', 13) + '<span>Xem bản trình bày chứng minh đầy đủ chuẩn bài thi</span>' + App.icon('chevronDown', 13) + '</summary>';
        h += '    <div class="ss-fullproof-body">' + pf.fullProof + '</div>';
        h += '  </details>';
      }
    } else {
      const st = pf.steps[cur];
      h += '  <div class="ss-step-item ss-step-focus tab-panel-enter">';
      h += '    <span class="ss-step-num">' + (cur + 1) + '</span>';
      h += '    <div class="ss-step-body">';
      h += '      <div class="ss-step-math">' + st.math + '</div>';
      if (st.detail) {
        h += '      <div class="ss-step-detail">';
        h += '        <div class="ss-step-detail-head">' + App.icon('sparkles', 12) + '<span>Chứng minh chi tiết bước ' + (cur + 1) + '</span></div>';
        h += '        <div class="ss-step-detail-body">' + st.detail + '</div>';
        h += '      </div>';
      }
      if (st.why) h += '      <div class="ss-step-why"><strong>Vì sao?</strong> ' + st.why + '</div>';
      h += '    </div>';
      h += '  </div>';
    }

    if (pf.examNote) {
      h += '  <div class="ss-ps-note"><strong>Lưu ý khi trình bày thi:</strong> ' + pf.examNote + '</div>';
    }
    h += '</div>';
    return h;
  }

  function renderFocusedExampleHTML(ex, activeStepIdx, showAll) {
    if (!ex || !ex.steps.length) {
      return '<div class="readout-box">Thao tác trực tiếp trên mô hình bên phải để quan sát!</div>';
    }
    const total = ex.steps.length;
    const cur = Math.max(0, Math.min(total - 1, activeStepIdx || 0));
    const cleanTitle = String(ex.title || '').replace(/^Ví\s+dụ(?:\s+minh\s+họa(?:\s+trực\s+quan)?)?\s*:\s*/i, '');

    let h = '<div class="ss-example-card ss-example-clean tab-panel-enter">';
    h += '  <div class="ss-example-head">';
    h += '    <span class="tag tag-cyan">Ví dụ · Bước ' + (showAll ? ('1–' + total) : ((cur + 1) + '/' + total)) + '</span>';
    h += '    <div class="ss-ex-dots">';
    for (let i = 0; i < total; i++) {
      h += '      <button type="button" class="ss-ex-dot ' + (!showAll && i === cur ? 'active' : (i < cur ? 'seen' : '')) + '" data-ex-goto="' + i + '" title="Bước ' + (i + 1) + '">' + (i + 1) + '</button>';
    }
    h += '      <button type="button" class="ss-ex-all-chip" data-ex-toggle-all="' + (showAll ? '0' : '1') + '">' + (showAll ? 'Từng bước' : 'Tất cả') + '</button>';
    h += '    </div>';
    h += '  </div>';
    if (cleanTitle) h += '  <h4 class="ss-example-title">' + cleanTitle + '</h4>';
    if (ex.prompt) h += '  <div class="ss-example-prompt">' + ex.prompt + '</div>';

    if (showAll) {
      h += '  <ol class="ss-steps-list">';
      ex.steps.forEach(function (st, idx) {
        h += '    <li class="ss-step-item"><span class="ss-step-num">' + (idx + 1) + '</span><div class="ss-step-body"><div class="ss-step-math">' + st.math + '</div>' + (st.why ? '<div class="ss-step-why">' + st.why + '</div>' : '') + '</div></li>';
      });
      h += '  </ol>';
    } else {
      const st = ex.steps[cur];
      h += '  <div class="ss-step-item ss-step-focus tab-panel-enter">';
      h += '    <span class="ss-step-num">' + (cur + 1) + '</span>';
      h += '    <div class="ss-step-body">';
      h += '      <div class="ss-step-math">' + st.math + '</div>';
      if (st.why) h += '      <div class="ss-step-why">' + st.why + '</div>';
      h += '    </div>';
      h += '  </div>';
    }
    h += '</div>';
    return h;
  }

  function renderCheckCardHTML(unit, answerState, showHint) {
    const ck = unit.check;
    if (!ck) return '';
    const letters = ['A', 'B', 'C', 'D'];
    let h = '<div class="ss-check-card ss-check-clean ' + (answerState ? (answerState.ok ? 'passed' : 'wrong') : '') + ' tab-panel-enter">';
    h += '  <div class="ss-check-head">';
    h += '    <span class="tag tag-amber">' + App.icon('zap', 12) + '<span>Chốt nhanh · +10 XP</span></span>';
    if (!answerState && ck.hint) {
      h += '    <button type="button" class="ss-reveal-chip" id="ss-hint-btn">' + App.icon('lightbulb', 12) + '<span>' + (showHint ? 'Ẩn gợi ý' : 'Gợi ý') + '</span></button>';
    }
    h += '  </div>';
    h += '  <div class="ss-check-q">' + ck.question + '</div>';

    if (showHint && ck.hint && !answerState) {
      h += '  <div class="ss-check-hint tab-panel-enter">' + App.icon('lightbulb', 13) + '<span>' + ck.hint + '</span></div>';
    }

    if (ck.type === 'tf') {
      h += '  <div class="tf-btn-row">';
      [true, false].forEach(function (val) {
        let cls = 'tf-btn';
        if (answerState) {
          if (val === ck.isTrue) cls += ' correct';
          else if (val === answerState.chosen) cls += ' wrong';
        }
        h += '    <button type="button" class="' + cls + '" data-ss-tf="' + val + '" ' + (answerState ? 'disabled' : '') + '>' + (val ? 'ĐÚNG' : 'SAI') + '</button>';
      });
      h += '  </div>';
    } else {
      h += '  <div class="mcq-mini-list">';
      (ck.options || []).forEach(function (opt, idx) {
        let cls = 'mcq-mini-btn';
        if (answerState) {
          if (idx === ck.answerIndex) cls += ' correct';
          else if (idx === answerState.chosen) cls += ' wrong';
        }
        h += '    <button type="button" class="' + cls + '" data-ss-mcq="' + idx + '" ' + (answerState ? 'disabled' : '') + '>';
        h += '      <span class="option-letter">' + letters[idx] + '</span>';
        h += '      <span>' + opt + '</span>';
        h += '    </button>';
      });
      h += '  </div>';
    }

    if (answerState) {
      h += '  <div class="ss-check-feedback ' + (answerState.ok ? 'ok' : 'err') + ' tab-panel-enter">';
      h += '    <strong>' + (answerState.ok ? 'Chính xác! +10 XP' : 'Chưa đúng:') + '</strong> ';
      h += '    <span>' + ck.explain + '</span>';
      if (!answerState.ok) {
        h += '    <div style="margin-top:8px"><button type="button" class="btn btn-sm btn-ghost" id="ss-retry-check-btn">Thử chọn lại</button></div>';
      }
      h += '  </div>';
    }

    h += '</div>';
    return h;
  }

  function mount(containerEl, sectionObj, opts) {
    unmount();
    if (!containerEl || !sectionObj) return;
    mountedRoot = containerEl;
    currentLessonId = sectionObj.id;
    opts = opts || {};

    const ssData = (App.SELF_STUDY || {})[sectionObj.id];
    const units = (ssData && Array.isArray(ssData.units)) ? ssData.units : [];
    if (!units.length) {
      containerEl.innerHTML = '<div class="readout-box">Đang cập nhật lộ trình tự học cho bài này.</div>';
      return;
    }

    const rec = getLessonRecord(sectionObj.id);
    let viewMode = 'guided';   // 'guided' | 'all'
    let stepIdx = Math.min(rec.lastStep || 0, units.length);
    let cardIdx = 0;           // Active micro-slide index inside current unit
    let showModel = loadShowModelPref();

    const answers = {};        // { [unitId]: { chosen, ok } }
    const hintsOpen = {};      // { [unitId]: bool }
    const exStepMap = {};      // { [unitId]: number }
    const exShowAll = {};      // { [unitId]: bool }
    const sgkOpenMap = {};     // { [blkKey]: bool }
    const proofOpenMap = {};   // { [blkKey]: bool }
    const proofStepMap = {};   // { [unitId]: number }
    const proofViewMode = {};  // { [unitId]: 'step' | 'all' | 'full' }

    function isUnitDone(unitId) {
      return getLessonRecord(sectionObj.id).passedUnits.indexOf(unitId) !== -1;
    }

    function shortCardLabel(type) {
      const m = {
        definition: 'Định nghĩa',
        theorem: 'Tính chất',
        formula: 'Công thức',
        tip: 'Bẫy thi',
        table: 'Bảng'
      };
      return m[type] || 'Ý chính';
    }

    function buildUnitDeck(unit) {
      if (!unit) return [];
      const deck = [];
      const allBlocks = sectionObj.blocks || [];
      const unitBlocks = (unit.blockIndices || []).map(function (bi) { return allBlocks[bi]; }).filter(Boolean);
      const theoryBlocks = unitBlocks.filter(function (b) { return b.type !== 'example'; });
      const exPayload = getUnitExamplePayload(sectionObj, unit);

      if (App.CONCEPT_DIAGRAMS && App.CONCEPT_DIAGRAMS[unit.id]) {
        deck.push({ kind: 'diagram', label: 'Sơ đồ' });
      }
      theoryBlocks.forEach(function (blk, bi) {
        deck.push({
          kind: 'theory',
          label: shortCardLabel(blk.type),
          blk: blk,
          blkKey: unit.id + '-b' + bi
        });
      });
      const proofObj = (App.SELF_STUDY_PROOFS && App.SELF_STUDY_PROOFS[unit.id]) || null;
      if (proofObj && Array.isArray(proofObj.steps) && proofObj.steps.length) {
        deck.push({ kind: 'proof', label: 'Chứng minh', proofData: proofObj });
      }
      if (exPayload && exPayload.steps && exPayload.steps.length) {
        deck.push({ kind: 'example', label: 'Ví dụ', ex: exPayload });
      }
      if (unit.check) {
        deck.push({ kind: 'check', label: 'Câu hỏi', isCheck: true });
      }
      return deck;
    }

    function renderLeftPaneHTML(unit) {
      const doneBefore = isUnitDone(unit.id);
      const ansState = answers[unit.id];
      const deck = buildUnitDeck(unit);
      if (cardIdx >= deck.length) cardIdx = Math.max(0, deck.length - 1);
      const activeCard = deck[cardIdx] || deck[0];

      let h = '';
      // Slim 1-Row Micro-Deck Pill Bar (Replaces bulky title + 3 wordy subtabs!)
      h += '<div class="ss-deck-bar">';
      h += '  <div class="ss-deck-pills" role="tablist" aria-label="Các thẻ trong chặng">';
      deck.forEach(function (c, ci) {
        const isAct = ci === cardIdx;
        const isChk = Boolean(c.isCheck);
        const chkDone = isChk && (doneBefore || (ansState && ansState.ok));
        h += '    <button type="button" class="ss-deck-pill ' + (isAct ? 'active' : '') + (chkDone ? ' done' : '') + '" data-deck-idx="' + ci + '">';
        if (isChk) {
          h += (chkDone ? App.icon('check', 11) : App.icon('zap', 11));
        } else {
          h += '<span class="ss-deck-num">' + (ci + 1) + '</span>';
        }
        h += '<span>' + escapeHtml(c.label) + '</span>';
        h += '    </button>';
      });
      h += '  </div>';
      h += '  <span class="ss-deck-counter">' + (cardIdx + 1) + ' / ' + deck.length + '</span>';
      h += '</div>';

      // Focused Single-Card Stage (Only ONE bite-sized concept on screen!)
      h += '<div class="ss-micro-stage">';
      if (!activeCard) {
        h += '<div class="readout-box">Đang tải thẻ học...</div>';
      } else if (activeCard.kind === 'diagram') {
        h += '<div id="ss-concept-diagram-root"></div>';
      } else if (activeCard.kind === 'theory') {
        h += renderMicroTheoryCard(
          activeCard.blk,
          activeCard.blkKey,
          Boolean(sgkOpenMap[activeCard.blkKey]),
          Boolean(proofOpenMap[activeCard.blkKey])
        );
      } else if (activeCard.kind === 'proof') {
        h += renderFocusedProofHTML(activeCard.proofData, proofStepMap[unit.id] || 0, proofViewMode[unit.id] || 'step', false);
      } else if (activeCard.kind === 'example') {
        h += renderFocusedExampleHTML(activeCard.ex, exStepMap[unit.id] || 0, Boolean(exShowAll[unit.id]));
      } else if (activeCard.kind === 'check') {
        h += renderCheckCardHTML(unit, ansState, Boolean(hintsOpen[unit.id]));
      }
      h += '</div>';

      // Clean Slide Navigation Footer
      const curPfMode = proofViewMode[unit.id] || 'step';
      const isProofMidStep = activeCard && activeCard.kind === 'proof' && curPfMode === 'step' && ((proofStepMap[unit.id] || 0) < activeCard.proofData.steps.length - 1);
      const isExampleMidStep = activeCard && activeCard.kind === 'example' && !exShowAll[unit.id] && ((exStepMap[unit.id] || 0) < activeCard.ex.steps.length - 1);
      const isLastCard = cardIdx >= deck.length - 1;
      let nextLabel = 'Tiếp theo →';
      if (isProofMidStep) {
        nextLabel = 'Bước CM ' + ((proofStepMap[unit.id] || 0) + 2) + ' / ' + activeCard.proofData.steps.length + ' →';
      } else if (isExampleMidStep) {
        nextLabel = 'Bước ' + ((exStepMap[unit.id] || 0) + 2) + ' / ' + activeCard.ex.steps.length + ' →';
      } else if (isLastCard) {
        nextLabel = stepIdx < units.length - 1 ? ('Qua Chặng ' + (stepIdx + 2) + ' →') : 'Tổng kết & Sơ đồ →';
      } else if (deck[cardIdx + 1] && deck[cardIdx + 1].isCheck) {
        nextLabel = 'Chốt câu hỏi →';
      }

      const canGoPrev = cardIdx > 0 || stepIdx > 0 ||
        (activeCard && activeCard.kind === 'proof' && curPfMode === 'step' && (proofStepMap[unit.id] || 0) > 0) ||
        (activeCard && activeCard.kind === 'example' && !exShowAll[unit.id] && (exStepMap[unit.id] || 0) > 0);

      h += '<div class="ss-deck-footer">';
      h += canGoPrev
        ? '  <button type="button" class="btn btn-sm btn-ghost" id="ss-card-prev-btn">← Quay lại</button>'
        : '  <span class="ss-kbd-whisper">Mẹo: bấm phím → để lật thẻ nhanh</span>';
      h += '  <button type="button" class="btn btn-primary ss-card-next-btn" id="ss-card-next-btn">' + escapeHtml(nextLabel) + '</button>';
      h += '</div>';
      return h;
    }

    function mountConceptDiagram(unit) {
      if (!unit) return;
      const cdRoot = containerEl.querySelector('#ss-concept-diagram-root');
      if (cdRoot && App.ConceptDiagrams && typeof App.ConceptDiagrams.render === 'function') {
        App.ConceptDiagrams.render(cdRoot, unit.id);
      }
    }

    function updateLeftPaneOnly() {
      const leftEl = containerEl.querySelector('#ss-left-pane');
      const unit = units[stepIdx];
      if (!leftEl || !unit) { paint(); return; }
      leftEl.innerHTML = renderLeftPaneHTML(unit);
      bindLeftPaneEvents(unit);
      mountConceptDiagram(unit);
      const prog = getLessonProgress(sectionObj.id);
      const badge = containerEl.querySelector('#ss-prog-pill');
      if (badge) badge.textContent = prog.passed + '/' + prog.total;
      containerEl.querySelectorAll('[data-ss-goto]').forEach(function (pill) {
        const idx = Number(pill.dataset.ssGoto);
        if (idx < units.length) {
          const dn = isUnitDone(units[idx].id);
          pill.classList.toggle('done', dn);
          const numEl = pill.querySelector('.ss-pill-num');
          if (numEl) numEl.innerHTML = dn ? App.icon('check', 12) : String(idx + 1);
        } else {
          pill.classList.toggle('done', prog.passed >= prog.total && prog.total > 0);
        }
      });
      App.renderMath(leftEl);
    }

    function open3DHandler() {
      if (typeof opts.onSwitchTab === 'function') opts.onSwitchTab('model3d');
    }

    function updateModelToggleUI() {
      const btn = containerEl.querySelector('#ss-toggle-model-btn');
      if (!btn) return;
      btn.classList.toggle('is-hidden', !showModel);
      btn.setAttribute('aria-pressed', String(showModel));
      btn.title = showModel ? 'Ẩn mô hình để phóng rộng bài tự học (phím M)' : 'Hiện lại mô hình tương tác (phím M)';
      const lbl = btn.querySelector('span');
      if (lbl) lbl.textContent = showModel ? 'Ẩn mô hình' : 'Hiện mô hình';
      const ico = btn.querySelector('svg');
      if (ico) ico.outerHTML = App.icon(showModel ? 'eyeOff' : 'cube', 14);
    }

    function setShowModel(nextShow) {
      showModel = Boolean(nextShow);
      saveShowModelPref(showModel);
      updateModelToggleUI();
      const splitEl = containerEl.querySelector('#ss-split-stage');
      if (splitEl) {
        splitEl.classList.toggle('ss-model-hidden', !showModel);
      }
      const rightCol = containerEl.querySelector('#ss-right-col');
      if (rightCol) rightCol.hidden = !showModel;
      const unit = units[stepIdx];
      if (showModel && unit) {
        requestAnimationFrame(function () {
          mountRightVisual(unit);
        });
      } else {
        clearActiveVisual();
      }
      if (App.SoundFX) App.SoundFX.play('click');
    }

    function toggleShowModel() {
      if (viewMode !== 'guided' || stepIdx >= units.length) return;
      setShowModel(!showModel);
    }

    function mountRightVisual(unit) {
      clearActiveVisual();
      if (!showModel) return;
      const body = containerEl.querySelector('#ss-right-body');
      if (!body || !unit) return;
      if (unit.visualId) {
        body.innerHTML = '<div class="ss-visual-box ss-visual-compact" id="ss-visual-mount"></div>';
        const visEl = body.querySelector('#ss-visual-mount');
        if (visEl) mountVisualWidget(visEl, unit.visualId, open3DHandler, function () { setShowModel(false); });
      } else {
        body.innerHTML = '<div class="readout-box">Mở tab 3D trên thanh tiêu đề để xoay mô hình không gian.</div>';
      }
    }

    function advanceForward() {
      if (viewMode !== 'guided' || stepIdx >= units.length) return;
      const unit = units[stepIdx];
      const deck = buildUnitDeck(unit);
      const activeCard = deck[cardIdx];
      if (activeCard && activeCard.kind === 'proof' && (proofViewMode[unit.id] || 'step') === 'step') {
        const curPf = proofStepMap[unit.id] || 0;
        if (curPf < activeCard.proofData.steps.length - 1) {
          proofStepMap[unit.id] = curPf + 1;
          if (App.SoundFX) App.SoundFX.play('pop');
          updateLeftPaneOnly();
          return;
        }
      }
      if (activeCard && activeCard.kind === 'example' && !exShowAll[unit.id]) {
        const curEx = exStepMap[unit.id] || 0;
        if (curEx < activeCard.ex.steps.length - 1) {
          exStepMap[unit.id] = curEx + 1;
          if (App.SoundFX) App.SoundFX.play('pop');
          updateLeftPaneOnly();
          return;
        }
      }
      if (cardIdx < deck.length - 1) {
        cardIdx++;
        if (App.SoundFX) App.SoundFX.play('pop');
        updateLeftPaneOnly();
      } else {
        stepIdx = Math.min(units.length, stepIdx + 1);
        cardIdx = 0;
        saveLessonStep(sectionObj.id, stepIdx);
        if (App.SoundFX) App.SoundFX.play('click');
        paint();
      }
    }

    function advanceBackward() {
      if (viewMode !== 'guided' || stepIdx >= units.length) return;
      const unit = units[stepIdx];
      const deck = buildUnitDeck(unit);
      const activeCard = deck[cardIdx];
      if (activeCard && activeCard.kind === 'proof' && (proofViewMode[unit.id] || 'step') === 'step') {
        const curPf = proofStepMap[unit.id] || 0;
        if (curPf > 0) {
          proofStepMap[unit.id] = curPf - 1;
          updateLeftPaneOnly();
          return;
        }
      }
      if (activeCard && activeCard.kind === 'example' && !exShowAll[unit.id]) {
        const curEx = exStepMap[unit.id] || 0;
        if (curEx > 0) {
          exStepMap[unit.id] = curEx - 1;
          updateLeftPaneOnly();
          return;
        }
      }
      if (cardIdx > 0) {
        cardIdx--;
        updateLeftPaneOnly();
      } else if (stepIdx > 0) {
        stepIdx--;
        const prevDeck = buildUnitDeck(units[stepIdx]);
        cardIdx = Math.max(0, prevDeck.length - 1);
        saveLessonStep(sectionObj.id, stepIdx);
        paint();
      }
    }

    function paint() {
      clearActiveVisual();
      clearActiveMindMap();
      const prog = getLessonProgress(sectionObj.id);
      const isSummary = stepIdx >= units.length;
      const quizCount = (App.QUIZ_BANK || []).filter(function (q) { return q.section === sectionObj.id; }).length;
      const exCount = ((App.LESSON_EXERCISES || {})[sectionObj.id] || []).length;

      let fontScale = loadFontScale();
      let h = '<div class="ss-shell" id="ss-shell-root" style="--ss-scale:' + fontScale + '">';

      // Ultra-Clean Compact Progress Strip (Only active Chặng shows text!)
      h += '<div class="ss-stepper-bar ss-stepper-minimal">';
      if (viewMode === 'guided') {
        h += '  <div class="ss-stepper ss-stepper-dots" role="tablist">';
        units.forEach(function (u, i) {
          const done = isUnitDone(u.id);
          const act = i === stepIdx;
          h += '    <button type="button" class="ss-step-pill ' + (act ? 'active' : 'compact') + ' ' + (done ? 'done' : '') + '" data-ss-goto="' + i + '" title="Chặng ' + (i + 1) + ': ' + escapeHtml(App.plainMathText ? App.plainMathText(u.title) : u.title) + '">';
          h += '      <span class="ss-pill-num">' + (done ? App.icon('check', 12) : (i + 1)) + '</span>';
          if (act) h += '      <span class="ss-pill-lbl">' + escapeHtml(u.title) + '</span>';
          h += '    </button>';
        });
        h += '    <button type="button" class="ss-step-pill ' + (isSummary ? 'active' : 'compact') + ' ' + (prog.passed === prog.total ? 'done' : '') + '" data-ss-goto="' + units.length + '" title="Tổng kết &amp; Sơ đồ tư duy">';
        h += '      <span class="ss-pill-num">' + App.icon('trophy', 12) + '</span>';
        if (isSummary) h += '      <span class="ss-pill-lbl">Tổng kết &amp; Sơ đồ</span>';
        h += '    </button>';
        h += '  </div>';
        h += '  <div class="ss-stepper-actions">';
        h += '    <div class="ss-font-ctrl" role="group" aria-label="Cỡ chữ bài học">';
        h += '      <button type="button" class="ss-font-btn" id="ss-font-dec-btn" title="Giảm cỡ chữ"' + (fontScale <= FONT_STEPS[0] ? ' disabled' : '') + '>A−</button>';
        h += '      <button type="button" class="ss-font-btn" id="ss-font-inc-btn" title="Tăng cỡ chữ"' + (fontScale >= FONT_STEPS[FONT_STEPS.length - 1] ? ' disabled' : '') + '>A+</button>';
        h += '    </div>';
        if (!isSummary) {
          h += '    <button type="button" class="ss-model-toggle-btn ' + (showModel ? '' : 'is-hidden') + '" id="ss-toggle-model-btn" aria-pressed="' + showModel + '" title="' + (showModel ? 'Ẩn mô hình để phóng rộng bài tự học (phím M)' : 'Hiện lại mô hình tương tác (phím M)') + '">';
          h += '      ' + App.icon(showModel ? 'eyeOff' : 'cube', 14) + '<span>' + (showModel ? 'Ẩn mô hình' : 'Hiện mô hình') + '</span>';
          h += '    </button>';
        }
        h += '    <button type="button" class="ss-textbook-link" data-ss-mode="all" title="Đọc toàn bộ giáo trình liền mạch">' + App.icon('book', 14) + '<span>Đọc SGK đầy đủ</span></button>';
        h += '  </div>';
      } else {
        const prettyTitle = String(sectionObj.title || '')
          .replace(/\bE\^2\b/g, 'E²').replace(/\bE\^3\b/g, 'E³').replace(/\bE\^n\b/g, 'Eⁿ')
          .replace(/\bA\^2\b/g, 'A²').replace(/\bA\^3\b/g, 'A³').replace(/\bA\^n\b/g, 'Aⁿ');
        h += '  <div class="ss-mode-title">Giáo trình đầy đủ ' + escapeHtml(sectionObj.code + ' — ' + prettyTitle) + '</div>';
        h += '  <div class="ss-stepper-actions">';
        h += '    <div class="ss-font-ctrl" role="group" aria-label="Cỡ chữ bài học">';
        h += '      <button type="button" class="ss-font-btn" id="ss-font-dec-btn" title="Giảm cỡ chữ"' + (fontScale <= FONT_STEPS[0] ? ' disabled' : '') + '>A−</button>';
        h += '      <button type="button" class="ss-font-btn" id="ss-font-inc-btn" title="Tăng cỡ chữ"' + (fontScale >= FONT_STEPS[FONT_STEPS.length - 1] ? ' disabled' : '') + '>A+</button>';
        h += '    </div>';
        h += '    <button type="button" class="btn btn-sm btn-primary" data-ss-mode="guided">← Quay lại Học từng thẻ</button>';
        h += '  </div>';
      }
      h += '</div>';

      if (viewMode === 'all') {
        const blocks = sectionObj.blocks || [];
        const lessonProofs = units.map(function (u) {
          return (App.SELF_STUDY_PROOFS && App.SELF_STUDY_PROOFS[u.id]) ? { unit: u, pf: App.SELF_STUDY_PROOFS[u.id] } : null;
        }).filter(Boolean);

        h += '<div class="ss-readall-layout tab-panel-enter">';
        // Left Sticky Outline & Key-Takeaways Sidebar (fills left flank usefully!)
        h += '  <aside class="ss-readall-aside" aria-label="Mục lục giáo trình">';
        h += '    <div class="ss-ra-outline-card">';
        h += '      <div class="ss-ra-outline-head">Mục lục ' + escapeHtml(sectionObj.code) + ' (' + blocks.length + ' mục)</div>';
        h += '      <nav class="ss-ra-outline-nav">';
        blocks.forEach(function (blk, bIdx) {
          const cleanLbl = String(blk.title || ('Mục ' + (bIdx + 1)))
            .replace(/<->/g, '⇔')
            .replace(/<[^>]+>/g, '')
            .replace(/\bE\^2\b/g, 'E²').replace(/\bE\^3\b/g, 'E³').replace(/\bE\^n\b/g, 'Eⁿ')
            .replace(/\bA\^2\b/g, 'A²').replace(/\bA\^3\b/g, 'A³').replace(/\bA\^n\b/g, 'Aⁿ');
          h += '        <button type="button" class="ss-ra-nav-btn" data-ra-jump="ss-ra-blk-' + bIdx + '"><span class="ss-ra-num">' + (bIdx + 1) + '</span><span>' + escapeHtml(cleanLbl) + '</span></button>';
        });
        if (lessonProofs.length) {
          h += '        <button type="button" class="ss-ra-nav-btn ss-ra-nav-accent" data-ra-jump="ss-ra-proofs"><span class="ss-ra-num">✦</span><span>Chứng minh chi tiết (' + lessonProofs.length + ')</span></button>';
        }
        h += '        <button type="button" class="ss-ra-nav-btn ss-ra-nav-accent" data-ra-jump="ss-readall-mm-root"><span class="ss-ra-num">❖</span><span>Sơ đồ tư duy</span></button>';
        h += '      </nav>';
        h += '    </div>';
        if (sectionObj.keyTakeaways && sectionObj.keyTakeaways.length) {
          h += '    <div class="ss-ra-key-card">';
          h += '      <div class="ss-ra-outline-head">' + App.icon('star', 13) + '<span>Trọng tâm cần nhớ (' + sectionObj.keyTakeaways.length + ')</span></div>';
          h += '      <ul>';
          sectionObj.keyTakeaways.forEach(function (kt) { h += '<li>' + kt + '</li>'; });
          h += '      </ul>';
          h += '    </div>';
        }
        h += '  </aside>';

        // Right Main Wide Textbook Column
        h += '  <div class="ss-readall-wrap">';
        h += '    <div class="theory-blocks">';
        blocks.forEach(function (blk, bIdx) { h += renderReadAllBlock(blk, bIdx); });
        h += '    </div>';
        if (lessonProofs.length) {
          h += '    <div class="ss-readall-proofs" id="ss-ra-proofs"><h3>Chứng minh &amp; Cách chứng minh chi tiết (' + lessonProofs.length + ' chuyên đề)</h3>';
          h += '      <div class="ss-readall-proofs-grid">';
          lessonProofs.forEach(function (item) {
            h += '        <div class="ss-readall-proof-box">' + renderFocusedProofHTML(item.pf, 0, 'all', true) + '</div>';
          });
          h += '      </div>';
          h += '    </div>';
        }
        h += '    <div class="ss-end-mindmap-section" id="ss-readall-mm-root"></div>';
        h += '  </div>';
        h += '</div>';

        containerEl.innerHTML = h + '</div>';
        bindCommonEvents();
        containerEl.querySelectorAll('[data-ra-jump]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const target = document.getElementById(btn.dataset.raJump);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        });
        if (App.MindMap) {
          activeMindMapCleanup = App.MindMap.render(containerEl.querySelector('#ss-readall-mm-root'), sectionObj, {
            activeStepIdx: -1,
            passedUnits: getLessonRecord(sectionObj.id).passedUnits,
            compact: false,
            onSelectStep: function (idx) {
              stepIdx = idx;
              cardIdx = 0;
              viewMode = 'guided';
              saveLessonStep(sectionObj.id, stepIdx);
              paint();
            }
          });
        }
        App.renderMath(containerEl);
        return;
      }

      if (!isSummary) {
        const unit = units[stepIdx];
        h += '<div class="ss-split-stage ss-micro-split' + (showModel ? '' : ' ss-model-hidden') + '" id="ss-split-stage">';
        h += '  <div class="ss-left-col ss-left-micro" id="ss-left-pane">' + renderLeftPaneHTML(unit) + '</div>';
        h += '  <aside class="ss-right-col" id="ss-right-col" aria-label="Mô hình tương tác"' + (showModel ? '' : ' hidden') + '>';
        h += '    <div class="ss-right-card ss-right-clean">';
        h += '      <div class="ss-right-body" id="ss-right-body"></div>';
        h += '    </div>';
        h += '  </aside>';
        h += '</div>';
      } else {
        // End-of-Lesson Page: Clean Interactive Mind Map + Quick Quiz Launch
        const allPassed = prog.passed >= prog.total && prog.total > 0;
        const rev = (App.LESSON_REVIEWS || {})[sectionObj.id];
        const traps = (rev && Array.isArray(rev.commonTraps)) ? rev.commonTraps : [];

        h += '<div class="ss-end-lesson-wrap tab-panel-enter">';
        h += '  <div class="ss-summary-card ss-end-top-card">';
        h += '    <div class="ss-end-top-row" style="margin-bottom:0">';
        h += '      <div class="ss-summary-hero" style="margin-bottom:0">';
        h += '        <div class="ss-summary-badge ' + (allPassed ? 'complete' : '') + '">' + App.icon(allPassed ? 'trophy' : 'star', 22) + '</div>';
        h += '        <div>';
        h += '          <span class="tag ' + (allPassed ? 'tag-emerald' : 'tag-amber') + '">' + (allPassed ? 'Đã làm chủ ' + escapeHtml(sectionObj.code) + '!' : 'Đã xong ' + prog.passed + '/' + prog.total + ' chặng') + '</span>';
        h += '          <h3 class="ss-summary-title">' + escapeHtml(sectionObj.code + ' — ' + sectionObj.title) + '</h3>';
        h += '        </div>';
        h += '      </div>';
        h += '      <div class="ss-summary-actions">';
        h += '        <button type="button" class="btn btn-primary" id="ss-launch-quiz-btn">' + App.icon('zap', 15) + '<span>Làm Trắc nghiệm ' + escapeHtml(sectionObj.code) + ' (' + quizCount + ' câu) →</span></button>';
        h += '        <button type="button" class="btn" id="ss-goto-exercises-btn">' + App.icon('target', 14) + '<span>' + exCount + ' Bài tập</span></button>';
        h += '        <button type="button" class="btn btn-ghost" id="ss-restart-study-btn">' + App.icon('refresh', 14) + '<span>Học lại</span></button>';
        h += '      </div>';
        h += '    </div>';

        if (ssData.quizTip || traps.length) {
          h += '    <details class="ss-end-tips-collapse">';
          h += '      <summary>' + App.icon('zap', 13) + '<span>Xem mẹo khoanh nhanh &amp; bẫy hay sai của ' + escapeHtml(sectionObj.code) + '</span>' + App.icon('chevronDown', 13) + '</summary>';
          h += '      <div class="ss-end-tips-grid" style="margin-top:12px">';
          if (ssData.quizTip) {
            h += '        <div class="ss-sum-box"><h4>Mẹo giải nhanh</h4><div style="font-size:0.86rem;line-height:1.6;color:var(--text-secondary)">' + ssData.quizTip + '</div></div>';
          }
          if (traps.length) {
            h += '        <div class="ss-sum-box ss-sum-traps"><h4>Bẫy cần tránh</h4><ul>';
            traps.forEach(function (tp) { h += '<li>' + tp + '</li>'; });
            h += '        </ul></div>';
          }
          h += '      </div>';
          h += '    </details>';
        }
        h += '  </div>';

        h += '  <div class="ss-end-mindmap-card" id="ss-summary-mm-root"></div>';
        h += '</div>';
      }

      h += '</div>';
      containerEl.innerHTML = h;

      bindCommonEvents();
      bindStepperEvents();

      if (!isSummary) {
        const unit = units[stepIdx];
        bindLeftPaneEvents(unit);
        mountConceptDiagram(unit);
        if (showModel) mountRightVisual(unit);
      } else {
        bindSummaryEvents();
        if (App.MindMap) {
          activeMindMapCleanup = App.MindMap.render(containerEl.querySelector('#ss-summary-mm-root'), sectionObj, {
            activeStepIdx: -1,
            passedUnits: getLessonRecord(sectionObj.id).passedUnits,
            compact: false,
            onSelectStep: function (idx) {
              stepIdx = idx;
              cardIdx = 0;
              saveLessonStep(sectionObj.id, stepIdx);
              paint();
            }
          });
        }
      }

      App.renderMath(containerEl);
    }

    function bindCommonEvents() {
      containerEl.querySelectorAll('[data-ss-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          viewMode = btn.dataset.ssMode;
          if (App.SoundFX) App.SoundFX.play('click');
          paint();
        });
      });
      const toggleModelBtn = containerEl.querySelector('#ss-toggle-model-btn');
      if (toggleModelBtn) {
        toggleModelBtn.addEventListener('click', toggleShowModel);
      }
      function applyFontScale(next) {
        const shell = containerEl.querySelector('#ss-shell-root');
        if (shell) shell.style.setProperty('--ss-scale', String(next));
        saveFontScale(next);
        const decBtn = containerEl.querySelector('#ss-font-dec-btn');
        const incBtn = containerEl.querySelector('#ss-font-inc-btn');
        if (decBtn) decBtn.disabled = next <= FONT_STEPS[0];
        if (incBtn) incBtn.disabled = next >= FONT_STEPS[FONT_STEPS.length - 1];
        if (App.SoundFX) App.SoundFX.play('click');
      }
      const decBtn = containerEl.querySelector('#ss-font-dec-btn');
      const incBtn = containerEl.querySelector('#ss-font-inc-btn');
      if (decBtn) decBtn.addEventListener('click', function () {
        const cur = loadFontScale();
        const idx = Math.max(0, FONT_STEPS.indexOf(cur) - 1);
        applyFontScale(FONT_STEPS[idx]);
      });
      if (incBtn) incBtn.addEventListener('click', function () {
        const cur = loadFontScale();
        const curIdx = FONT_STEPS.indexOf(cur);
        const idx = Math.min(FONT_STEPS.length - 1, (curIdx === -1 ? 1 : curIdx) + 1);
        applyFontScale(FONT_STEPS[idx]);
      });
    }

    function bindStepperEvents() {
      containerEl.querySelectorAll('[data-ss-goto]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          stepIdx = Number(btn.dataset.ssGoto);
          cardIdx = 0;
          saveLessonStep(sectionObj.id, stepIdx);
          if (App.SoundFX) App.SoundFX.play('click');
          paint();
        });
      });
    }

    function bindLeftPaneEvents(unit) {
      const leftEl = containerEl.querySelector('#ss-left-pane');
      if (!leftEl || !unit) return;

      leftEl.querySelectorAll('[data-deck-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          cardIdx = Number(btn.dataset.deckIdx);
          if (App.SoundFX) App.SoundFX.play('pop');
          updateLeftPaneOnly();
        });
      });

      leftEl.querySelectorAll('[data-toggle-sgk]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const k = btn.dataset.toggleSgk;
          sgkOpenMap[k] = !sgkOpenMap[k];
          if (App.SoundFX) App.SoundFX.play('click');
          updateLeftPaneOnly();
        });
      });

      leftEl.querySelectorAll('[data-toggle-proof]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const k = btn.dataset.toggleProof;
          proofOpenMap[k] = !proofOpenMap[k];
          if (App.SoundFX) App.SoundFX.play('click');
          updateLeftPaneOnly();
        });
      });

      leftEl.querySelectorAll('[data-pf-goto]').forEach(function (b) {
        b.addEventListener('click', function () {
          proofStepMap[unit.id] = Number(b.dataset.pfGoto);
          proofViewMode[unit.id] = 'step';
          if (App.SoundFX) App.SoundFX.play('pop');
          updateLeftPaneOnly();
        });
      });

      leftEl.querySelectorAll('[data-pf-mode]').forEach(function (b) {
        b.addEventListener('click', function () {
          proofViewMode[unit.id] = b.dataset.pfMode;
          if (App.SoundFX) App.SoundFX.play('click');
          updateLeftPaneOnly();
        });
      });

      leftEl.querySelectorAll('[data-ex-goto]').forEach(function (b) {
        b.addEventListener('click', function () {
          exStepMap[unit.id] = Number(b.dataset.exGoto);
          exShowAll[unit.id] = false;
          if (App.SoundFX) App.SoundFX.play('pop');
          updateLeftPaneOnly();
        });
      });

      const exTogAll = leftEl.querySelector('[data-ex-toggle-all]');
      if (exTogAll) exTogAll.addEventListener('click', function () {
        exShowAll[unit.id] = exTogAll.dataset.exToggleAll === '1';
        updateLeftPaneOnly();
      });

      const hintBtn = leftEl.querySelector('#ss-hint-btn');
      if (hintBtn) hintBtn.addEventListener('click', function () {
        hintsOpen[unit.id] = !hintsOpen[unit.id];
        updateLeftPaneOnly();
      });

      function handleAnswer(chosen, ok) {
        answers[unit.id] = { chosen: chosen, ok: ok };
        if (ok) {
          const firstTime = markUnitPassed(sectionObj.id, unit.id);
          if (firstTime) {
            if (App.addXP) App.addXP(10, 'Hiểu nhanh: ' + unit.title);
            const progNow = getLessonProgress(sectionObj.id);
            if (progNow.passed >= progNow.total && progNow.total > 0) {
              if (App.markSectionDone) App.markSectionDone(sectionObj.id);
              if (App.unlockBadge) App.unlockBadge('self_study_scholar');
            }
          } else if (App.SoundFX) {
            App.SoundFX.play('correct');
          }
        } else if (App.SoundFX) {
          App.SoundFX.play('wrong');
        }
        updateLeftPaneOnly();
      }

      leftEl.querySelectorAll('[data-ss-mcq]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (answers[unit.id]) return;
          const idx = Number(btn.dataset.ssMcq);
          handleAnswer(idx, idx === unit.check.answerIndex);
        });
      });

      leftEl.querySelectorAll('[data-ss-tf]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (answers[unit.id]) return;
          const val = btn.dataset.ssTf === 'true';
          handleAnswer(val, val === Boolean(unit.check.isTrue));
        });
      });

      const retryBtn = leftEl.querySelector('#ss-retry-check-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', function () {
          delete answers[unit.id];
          updateLeftPaneOnly();
        });
      }

      const prevBtn = leftEl.querySelector('#ss-card-prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', advanceBackward);

      const nextBtn = leftEl.querySelector('#ss-card-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', advanceForward);
    }

    function bindSummaryEvents() {
      const launchQuizBtn = containerEl.querySelector('#ss-launch-quiz-btn');
      if (launchQuizBtn) {
        launchQuizBtn.addEventListener('click', function () {
          if (App.SoundFX) App.SoundFX.play('click');
          App.navigate('quiz', { section: sectionObj.id, autoStart: true, reset: true });
        });
      }
      const gotoExBtn = containerEl.querySelector('#ss-goto-exercises-btn');
      if (gotoExBtn) {
        gotoExBtn.addEventListener('click', function () {
          if (typeof opts.onSwitchTab === 'function') opts.onSwitchTab('exercises');
        });
      }
      const restartBtn = containerEl.querySelector('#ss-restart-study-btn');
      if (restartBtn) {
        restartBtn.addEventListener('click', function () {
          stepIdx = 0;
          cardIdx = 0;
          saveLessonStep(sectionObj.id, 0);
          paint();
        });
      }
    }

    const onKeyDown = function (e) {
      if (!mountedRoot || !document.body.contains(mountedRoot)) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
      if (document.querySelector('.modal-overlay.open')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        advanceForward();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        advanceBackward();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleShowModel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    activeKeyCleanup = function () {
      window.removeEventListener('keydown', onKeyDown);
    };

    paint();
  }

  function unmount() {
    clearActiveVisual();
    clearActiveMindMap();
    clearActiveKeyListener();
    if (mountedRoot) {
      mountedRoot.innerHTML = '';
      mountedRoot = null;
    }
    currentLessonId = null;
  }

  App.SelfStudy = {
    mount: mount,
    unmount: unmount,
    getLessonProgress: getLessonProgress,
    getCurrentLessonId: function () { return currentLessonId; }
  };
})();
