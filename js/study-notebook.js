/* =========================================================
   Class Notebook — Handwritten Lesson Notes Studio
   (Vở Ghi Chép Viết Tay · Như Vở Ghi Bài Trên Lớp)
   - Auto-linked per lesson (§1.1..§2.10) + Sổ chung
   - 3-Layer High-DPI Pipeline (Static Ruled Notebook + Baked Ink + Live Layer)
   - Coalesced 240Hz Stylus Sampling + Calligraphic Gel Ink + Electronic Stylus Eraser
   - Split-Screen Mode (Read Lesson + Write Notes) & Fullscreen Wide Desk
   - Independent persistence (localStorage: afin_class_notebook_v1)
   Contract: window.AfinApp.StudyNotebook
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const NB_STORAGE_KEY = 'afin_class_notebook_v1';
  const NB_PREF_KEY = 'afin_class_notebook_pref_v1';
  const DEFAULT_W = 1400;
  const DEFAULT_H = 924; // 33 * 28px — generous spiral notebook sheet
  const LINE_STEP = 28;
  const HEADER_H = 56;   // Authentic notebook title/date band at top
  const MARGIN_X = 64;

  const INK_COLORS = [
    { id: 'blue',   hex: '#1842a8', darkHex: '#82b1ff', label: 'Xanh bút mực' },
    { id: 'black',  hex: '#1b1917', darkHex: '#eef3f0', label: 'Đen mực' },
    { id: 'red',    hex: '#c92a2a', darkHex: '#ff7b82', label: 'Đỏ nhấn ý' },
    { id: 'green',  hex: '#0f7a53', darkHex: '#5eead4', label: 'Xanh lá thông' },
    { id: 'violet', hex: '#6d28d9', darkHex: '#c4b5fd', label: 'Tím ghi chú' }
  ];

  const WIDTH_PRESETS = [
    { id: 'thin', val: 1.9, label: 'Mảnh' },
    { id: 'med',  val: 2.8, label: 'Vừa' },
    { id: 'bold', val: 4.5, label: 'Đậm' }
  ];

  const PAPER_PATTERNS = [
    { id: 'lined', label: 'Kẻ ngang' },
    { id: 'grid',  label: 'Ô ly' },
    { id: 'dots',  label: 'Chấm bi' },
    { id: 'plain', label: 'Trơn' }
  ];

  const toolState = {
    tool: 'pen',          // 'pen' | 'fine' | 'hi' | 'line' | 'arrow' | 'eraser'
    lastDrawTool: 'pen',
    eraserMode: 'stroke', // 'stroke' | 'pixel'
    color: '#1842a8',
    width: 2.8,
    penOnly: false
  };

  let prefs = loadPrefs();
  let isOpen = false;
  let barsHidden = false;
  let openedFullByM = false;
  let prevModeBeforeM = null;
  let activeKey = 'general';
  let overlayEl = null;
  let drawerEl = null;
  let keydownHandlerBound = null;
  let activeStrokeCleanup = null;

  // Per-page undo/redo stacks in memory for current session
  const undoMap = {};
  const redoMap = {};

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(NB_PREF_KEY);
      const p = raw ? JSON.parse(raw) : {};
      return {
        mode: p.mode === 'full' ? 'full' : 'split', // 'split' | 'full'
        paperTone: p.paperTone === 'dark' ? 'dark' : 'light', // 'light' | 'dark'
        defaultPattern: PAPER_PATTERNS.some(function (x) { return x.id === p.defaultPattern; }) ? p.defaultPattern : 'lined',
        splitWidth: Math.max(440, Math.min(window.innerWidth * 0.8, Number(p.splitWidth) || 0))
      };
    } catch (e) {
      return { mode: 'split', paperTone: 'light', defaultPattern: 'lined', splitWidth: 0 };
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(NB_PREF_KEY, JSON.stringify(prefs));
    } catch (e) { /* ignore quota */ }
  }

  function loadAll() {
    try {
      const raw = localStorage.getItem(NB_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveAll(data) {
    try {
      localStorage.setItem(NB_STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      if (App.showToast) App.showToast('Bộ nhớ trình duyệt gần đầy, hãy tải PNG để sao lưu trang vở!');
      return false;
    }
  }

  function todayLabel() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return dd + '/' + mm + '/' + d.getFullYear();
  }

  function makeEmptyPage(pattern) {
    return {
      paper: pattern || prefs.defaultPattern || 'lined',
      w: DEFAULT_W,
      h: DEFAULT_H,
      date: todayLabel(),
      strokes: []
    };
  }

  function getLessonList() {
    const out = [{ id: 'general', ch: 0, code: 'Sổ chung', title: 'Ghi chép tự do & Nháp học tập' }];
    const fmt = App.plainMathText || function (x) { return x; };
    const ch1 = (App.CHAPTER1 && App.CHAPTER1.sections) || [];
    const ch2 = (App.CHAPTER2 && App.CHAPTER2.sections) || [];
    ch1.forEach(function (s) { out.push({ id: s.id, ch: 1, code: s.code, title: fmt(s.title) }); });
    ch2.forEach(function (s) { out.push({ id: s.id, ch: 2, code: s.code, title: fmt(s.title) }); });
    return out;
  }

  function getLessonInfo(key) {
    const list = getLessonList();
    return list.find(function (x) { return x.id === key; }) || list[0];
  }

  function getNotebook(key) {
    const all = loadAll();
    if (!all[key] || !Array.isArray(all[key].pages) || !all[key].pages.length) {
      all[key] = { activePage: 0, pages: [makeEmptyPage()] };
      saveAll(all);
    }
    return all[key];
  }

  function saveNotebook(key, nb) {
    const all = loadAll();
    all[key] = nb;
    return saveAll(all);
  }

  function countVisibleStrokes(page) {
    if (!page || !Array.isArray(page.strokes)) return 0;
    let c = 0;
    for (let i = 0; i < page.strokes.length; i++) {
      if (page.strokes[i] && page.strokes[i].t !== 'erase') c++;
    }
    return c;
  }

  function getNoteStats(key) {
    const all = loadAll();
    const nb = all[key];
    if (!nb || !Array.isArray(nb.pages)) return { pages: 0, strokes: 0 };
    let strokes = 0;
    nb.pages.forEach(function (pg) { strokes += countVisibleStrokes(pg); });
    return { pages: nb.pages.length, strokes: strokes };
  }

  function hasAnyNotes(key) {
    return getNoteStats(key).strokes > 0;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- Color Mapping (Light Paper <-> Dark Paper) ---------- */
  function mapInkColor(hex, isDarkPaper) {
    if (!isDarkPaper) return hex;
    const found = INK_COLORS.find(function (c) { return c.hex.toLowerCase() === String(hex).toLowerCase(); });
    return found ? found.darkHex : hex;
  }

  /* ---------- Geometry & Hit-Testing for Stroke Eraser ---------- */
  function distToSegmentSq(px, py, x0, y0, x1, y1) {
    const vx = x1 - x0, vy = y1 - y0;
    const wx = px - x0, wy = py - y0;
    const lenSq = vx * vx + vy * vy;
    if (lenSq < 1e-6) return wx * wx + wy * wy;
    let t = (wx * vx + wy * vy) / lenSq;
    if (t < 0) t = 0; else if (t > 1) t = 1;
    const dx = px - (x0 + t * vx), dy = py - (y0 + t * vy);
    return dx * dx + dy * dy;
  }

  function getStrokeBBox(st) {
    if (!st || !st.p || st.p.length < 3) return null;
    const pts = st.p;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (let i = 0; i < pts.length; i += 3) {
      const x = pts[i], y = pts[i + 1];
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
    const pad = (st.w || 3) * 1.5 + 4;
    return { minX: minX - pad, minY: minY - pad, maxX: maxX + pad, maxY: maxY + pad };
  }

  function strokeHitsEraser(st, ax, ay, bx, by, radius) {
    if (!st || st.t === 'erase' || !st.p || st.p.length < 3) return false;
    const bb = getStrokeBBox(st);
    if (bb) {
      if (Math.max(ax, bx) + radius < bb.minX || Math.min(ax, bx) - radius > bb.maxX ||
          Math.max(ay, by) + radius < bb.minY || Math.min(ay, by) - radius > bb.maxY) {
        return false;
      }
    }
    const pts = st.p;
    const n = Math.floor(pts.length / 3);
    const halfW = st.t === 'hi' ? Math.max(6, (st.w || 3) * 2.5) : ((st.w || 3) * 0.65);
    const threshSq = (radius + halfW) * (radius + halfW);
    const samples = (Math.hypot(bx - ax, by - ay) > 4)
      ? [[ax, ay], [(ax + bx) * 0.5, (ay + by) * 0.5], [bx, by]]
      : [[bx, by]];

    if (n === 1) {
      for (let s = 0; s < samples.length; s++) {
        const dx = samples[s][0] - pts[0], dy = samples[s][1] - pts[1];
        if (dx * dx + dy * dy <= threshSq) return true;
      }
      return false;
    }
    if (st.t === 'line' || st.t === 'arrow') {
      const x0 = pts[0], y0 = pts[1], x1 = pts[(n - 1) * 3], y1 = pts[(n - 1) * 3 + 1];
      for (let s = 0; s < samples.length; s++) {
        if (distToSegmentSq(samples[s][0], samples[s][1], x0, y0, x1, y1) <= threshSq) return true;
      }
      return false;
    }
    for (let i = 1; i < n; i++) {
      const x0 = pts[(i - 1) * 3], y0 = pts[(i - 1) * 3 + 1];
      const x1 = pts[i * 3], y1 = pts[i * 3 + 1];
      for (let s = 0; s < samples.length; s++) {
        if (distToSegmentSq(samples[s][0], samples[s][1], x0, y0, x1, y1) <= threshSq) return true;
      }
    }
    return false;
  }

  /* ---------- Authentic Class Notebook Paper Background ---------- */
  function drawNotebookPaper(ctx, page, info, pageIdx, isDarkPaper, W, H) {
    ctx.save();
    // Paper base
    ctx.fillStyle = isDarkPaper ? '#121d1a' : '#fdfbf5';
    ctx.fillRect(0, 0, W, H);

    // Subtle spiral punch holes on the far left for authentic notebook feel
    const holeX = 24;
    for (let hy = HEADER_H + 30; hy < H - 24; hy += 74) {
      ctx.beginPath();
      ctx.arc(holeX, hy, 7.5, 0, Math.PI * 2);
      ctx.fillStyle = isDarkPaper ? 'rgba(6, 12, 10, 0.72)' : 'rgba(180, 174, 160, 0.28)';
      ctx.fill();
      ctx.strokeStyle = isDarkPaper ? 'rgba(255, 255, 255, 0.08)' : 'rgba(120, 114, 102, 0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Header band (Lesson title + Date + Page #)
    ctx.fillStyle = isDarkPaper ? 'rgba(52, 211, 153, 0.06)' : 'rgba(214, 173, 106, 0.08)';
    ctx.fillRect(0, 0, W, HEADER_H);

    // Double header underline
    ctx.strokeStyle = isDarkPaper ? 'rgba(245, 196, 99, 0.35)' : 'rgba(212, 82, 82, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, HEADER_H - 3.5);
    ctx.lineTo(W, HEADER_H - 3.5);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, HEADER_H + 0.5);
    ctx.lineTo(W, HEADER_H + 0.5);
    ctx.stroke();

    // Printed notebook title & date right on the top band
    const titlePrefix = info.ch ? ('Chương ' + (info.ch === 1 ? 'I' : 'II') + ' · ' + info.code + ' — ') : '';
    const titleText = titlePrefix + info.title;
    ctx.fillStyle = isDarkPaper ? 'rgba(245, 196, 99, 0.88)' : '#2c3e50';
    ctx.font = '700 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(titleText.length > 68 ? titleText.slice(0, 67) + '…' : titleText, MARGIN_X + 14, HEADER_H * 0.5);

    const metaText = 'Trang ' + (pageIdx + 1) + '  ·  Ngày ' + ((page && page.date) || todayLabel());
    ctx.fillStyle = isDarkPaper ? 'rgba(148, 197, 178, 0.72)' : 'rgba(71, 85, 105, 0.78)';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(metaText, W - 28, HEADER_H * 0.5);
    ctx.textAlign = 'left';

    const pattern = (page && page.paper) || 'lined';
    if (pattern === 'lined') {
      ctx.strokeStyle = isDarkPaper ? 'rgba(212, 245, 229, 0.11)' : 'rgba(78, 118, 178, 0.27)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = HEADER_H + LINE_STEP; y < H; y += LINE_STEP) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(W, y + 0.5);
      }
      ctx.stroke();

      ctx.strokeStyle = isDarkPaper ? 'rgba(240, 77, 88, 0.30)' : 'rgba(212, 82, 82, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X + 0.5, 0);
      ctx.lineTo(MARGIN_X + 0.5, H);
      ctx.stroke();
    } else if (pattern === 'grid') {
      const step = 28;
      ctx.strokeStyle = isDarkPaper ? 'rgba(167, 243, 208, 0.12)' : 'rgba(78, 118, 178, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = MARGIN_X; x < W; x += step) {
        ctx.moveTo(x + 0.5, HEADER_H);
        ctx.lineTo(x + 0.5, H);
      }
      for (let y = HEADER_H + step; y < H; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(W, y + 0.5);
      }
      ctx.stroke();

      ctx.strokeStyle = isDarkPaper ? 'rgba(240, 77, 88, 0.28)' : 'rgba(212, 82, 82, 0.36)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X + 0.5, 0);
      ctx.lineTo(MARGIN_X + 0.5, H);
      ctx.stroke();
    } else if (pattern === 'dots') {
      const step = 28;
      ctx.fillStyle = isDarkPaper ? 'rgba(167, 243, 208, 0.24)' : 'rgba(78, 118, 178, 0.36)';
      for (let y = HEADER_H + step; y < H; y += step) {
        for (let x = MARGIN_X; x < W; x += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.strokeStyle = isDarkPaper ? 'rgba(240, 77, 88, 0.2)' : 'rgba(212, 82, 82, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X + 0.5, 0);
      ctx.lineTo(MARGIN_X + 0.5, H);
      ctx.stroke();
    } else {
      // plain paper keeps subtle left margin line
      ctx.strokeStyle = isDarkPaper ? 'rgba(240, 77, 88, 0.14)' : 'rgba(212, 82, 82, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X + 0.5, 0);
      ctx.lineTo(MARGIN_X + 0.5, H);
      ctx.stroke();
    }

    ctx.restore();
  }

  /* ---------- Stroke Rendering (Calligraphic Gel Ink & Monoline) ---------- */
  function traceSmoothMidpointPath(ctx, pts, n) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    if (n === 2) {
      ctx.lineTo(pts[3], pts[4]);
      return;
    }
    for (let i = 1; i < n - 1; i++) {
      const cx = pts[i * 3], cy = pts[i * 3 + 1];
      const mx = (cx + pts[(i + 1) * 3]) * 0.5;
      const my = (cy + pts[(i + 1) * 3 + 1]) * 0.5;
      ctx.quadraticCurveTo(cx, cy, mx, my);
    }
    ctx.lineTo(pts[(n - 1) * 3], pts[(n - 1) * 3 + 1]);
  }

  function drawStroke(ctx, st, isDarkPaper) {
    if (!st || !st.p || st.p.length < 3) return;
    const pts = st.p;
    const n = Math.floor(pts.length / 3);
    const baseW = st.w || 2.8;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (st.t === 'erase') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = '#000';
      ctx.fillStyle = '#000';
      if (n === 1) {
        ctx.beginPath();
        ctx.arc(pts[0], pts[1], baseW * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.lineWidth = baseW;
        traceSmoothMidpointPath(ctx, pts, n);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    const col = mapInkColor(st.c || '#1842a8', isDarkPaper);
    ctx.strokeStyle = col;
    ctx.fillStyle = col;

    if (st.t === 'hi') {
      ctx.globalAlpha = isDarkPaper ? 0.30 : 0.24;
      ctx.lineWidth = Math.max(14, baseW * 5.2);
      traceSmoothMidpointPath(ctx, pts, n);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (st.t === 'line' || st.t === 'arrow') {
      const x0 = pts[0], y0 = pts[1];
      const x1 = pts[(n - 1) * 3], y1 = pts[(n - 1) * 3 + 1];
      ctx.lineWidth = baseW;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      if (st.t === 'arrow' && Math.hypot(x1 - x0, y1 - y0) > 6) {
        const ang = Math.atan2(y1 - y0, x1 - x0);
        const hLen = Math.max(11, baseW * 3.8);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x1 - hLen * Math.cos(ang - 0.42), y1 - hLen * Math.sin(ang - 0.42));
        ctx.lineTo(x1 - hLen * Math.cos(ang + 0.42), y1 - hLen * Math.sin(ang + 0.42));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (st.t === 'fine') {
      if (App.InkEngine && typeof App.InkEngine.drawCalligraphicRibbon === 'function') {
        App.InkEngine.drawCalligraphicRibbon(ctx, pts, baseW, col, { monoline: true, nibAmt: 0 });
      } else if (n === 1) {
        ctx.beginPath();
        ctx.arc(pts[0], pts[1], Math.max(0.9, baseW * 0.5), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.lineWidth = baseW * 0.92;
        traceSmoothMidpointPath(ctx, pts, n);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    // Calligraphic gel / fountain pen ('pen') — single-pass smooth ribbon via InkEngine
    if (App.InkEngine && typeof App.InkEngine.drawCalligraphicRibbon === 'function') {
      App.InkEngine.drawCalligraphicRibbon(ctx, pts, baseW, col, { monoline: false });
      ctx.restore();
      return;
    }

    if (n === 1) {
      const r = Math.max(0.85, baseW * (0.42 + 0.52 * (pts[2] || 0.55)) * 0.5);
      ctx.beginPath();
      ctx.arc(pts[0], pts[1], r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    if (n === 2) {
      const wAvg = baseW * (0.55 + 0.62 * ((pts[2] + pts[5]) * 0.5 || 0.55));
      ctx.lineWidth = Math.max(0.9, wAvg);
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      ctx.lineTo(pts[3], pts[4]);
      ctx.stroke();
      ctx.restore();
      return;
    }

    let curW = baseW * (0.52 + 0.66 * (pts[2] || 0.55));
    let prevMidX = pts[0], prevMidY = pts[1];
    for (let i = 1; i < n; i++) {
      const cx = pts[i * 3], cy = pts[i * 3 + 1], cp = pts[i * 3 + 2] || 0.55;
      const nextMidX = i < n - 1 ? (cx + pts[(i + 1) * 3]) * 0.5 : cx;
      const nextMidY = i < n - 1 ? (cy + pts[(i + 1) * 3 + 1]) * 0.5 : cy;
      let taper = 1.0;
      if (i === 1) taper = 0.86;
      else if (i === n - 1) taper = 0.82;
      else if (i === n - 2) taper = 0.91;
      const targetW = Math.max(0.85, baseW * (0.50 + 0.68 * cp) * taper);
      const dist = Math.hypot(nextMidX - prevMidX, nextMidY - prevMidY);
      const subSteps = dist > 10 ? 3 : (dist > 4 ? 2 : 1);
      let sx0 = prevMidX, sy0 = prevMidY;
      for (let s = 1; s <= subSteps; s++) {
        const t = s / subSteps, inv = 1 - t;
        const sx1 = inv * inv * prevMidX + 2 * inv * t * cx + t * t * nextMidX;
        const sy1 = inv * inv * prevMidY + 2 * inv * t * cy + t * t * nextMidY;
        curW = curW * 0.72 + targetW * 0.28;
        ctx.lineWidth = curW;
        ctx.beginPath();
        ctx.moveTo(sx0, sy0);
        ctx.lineTo(sx1, sy1);
        ctx.stroke();
        sx0 = sx1; sy0 = sy1;
      }
      prevMidX = nextMidX; prevMidY = nextMidY;
    }
    ctx.restore();
  }

  function redrawBaked(canvas, strokes, isDarkPaper, W, H) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(canvas.width / W, canvas.height / H);
    const list = strokes || [];
    for (let i = 0; i < list.length; i++) {
      drawStroke(ctx, list[i], isDarkPaper);
    }
    ctx.restore();
  }

  function clearCanvas(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  /* ---------- Badge Sync for All Notebook Trigger Buttons ---------- */
  function syncTriggerBadges(currentLessonId) {
    const lessonKey = currentLessonId || getContextLessonId();
    const hasCurr = hasAnyNotes(lessonKey);
    document.querySelectorAll('[data-nb-trigger]').forEach(function (btn) {
      btn.classList.toggle('has-notes', hasCurr);
      btn.classList.toggle('is-open', isOpen);
    });
  }

  function getContextLessonId() {
    if (App.SlideViewer && typeof App.SlideViewer.isVisible === 'function' && App.SlideViewer.isVisible()) {
      const slvLid = App.SlideViewer.getActiveLessonId();
      if (slvLid) return slvLid;
    }
    if (App.SelfStudy && typeof App.SelfStudy.getCurrentLessonId === 'function') {
      const id = App.SelfStudy.getCurrentLessonId();
      if (id) return id;
    }
    return 'general';
  }

  /* ---------- Drawer Shell & Rendering ---------- */
  function buildOverlay() {
    if (overlayEl) return;
    overlayEl = document.createElement('div');
    overlayEl.id = 'study-nb-overlay';
    overlayEl.className = 'nb-overlay';
    overlayEl.setAttribute('aria-hidden', 'true');
    overlayEl.innerHTML =
      '<div class="nb-backdrop" id="nb-backdrop"></div>' +
      '<aside class="nb-drawer" id="nb-drawer" role="dialog" aria-label="Vở ghi chép viết tay">' +
      '  <div class="nb-resize-handle" id="nb-resize-handle" title="Kéo để chỉnh độ rộng vở"></div>' +
      '  <div class="nb-inner" id="nb-inner"></div>' +
      '</aside>';
    document.body.appendChild(overlayEl);
    drawerEl = overlayEl.querySelector('#nb-drawer');

    // Close when clicking dimmed backdrop (only in full mode or explicitly)
    overlayEl.querySelector('#nb-backdrop').addEventListener('click', function () {
      close();
    });

    // Drag left edge to resize split drawer width smoothly
    const handle = overlayEl.querySelector('#nb-resize-handle');
    let resizing = false;
    handle.addEventListener('pointerdown', function (e) {
      if (prefs.mode !== 'split') return;
      resizing = true;
      handle.setPointerCapture && handle.setPointerCapture(e.pointerId);
      document.body.classList.add('nb-resizing');
      e.preventDefault();
    });
    window.addEventListener('pointermove', function (e) {
      if (!resizing) return;
      const w = Math.max(440, Math.min(window.innerWidth * 0.85, window.innerWidth - e.clientX));
      prefs.splitWidth = Math.round(w);
      applyModeClasses();
    });
    window.addEventListener('pointerup', function () {
      if (!resizing) return;
      resizing = false;
      document.body.classList.remove('nb-resizing');
      savePrefs();
      window.dispatchEvent(new Event('resize'));
    });
  }

  function isPptSplitActive() {
    return isOpen && prefs.mode === 'split' && Boolean(App.SlideViewer && typeof App.SlideViewer.isVisible === 'function' && App.SlideViewer.isVisible());
  }

  function applyModeClasses() {
    if (!overlayEl || !drawerEl) return;
    const pptSplit = isPptSplitActive();
    overlayEl.classList.toggle('open', isOpen);
    overlayEl.classList.toggle('mode-full', prefs.mode === 'full');
    overlayEl.classList.toggle('mode-split', prefs.mode === 'split' && !pptSplit);
    overlayEl.classList.toggle('mode-ppt-bottom', pptSplit);
    overlayEl.classList.toggle('nb-bars-hidden', isOpen && barsHidden);
    overlayEl.setAttribute('aria-hidden', String(!isOpen));

    document.body.classList.toggle('nb-is-open', isOpen);
    document.body.classList.toggle('nb-mode-split', isOpen && prefs.mode === 'split' && !pptSplit);
    document.body.classList.toggle('nb-mode-full', isOpen && prefs.mode === 'full');
    document.body.classList.toggle('nb-ppt-bottom', pptSplit);

    if (pptSplit) {
      drawerEl.style.width = '';
      document.documentElement.style.removeProperty('--nb-split-w');
    } else if (isOpen && prefs.mode === 'split' && window.innerWidth > 980) {
      const targetW = prefs.splitWidth ? Math.min(window.innerWidth * 0.82, Math.max(440, prefs.splitWidth)) : Math.round(window.innerWidth * 0.50);
      drawerEl.style.width = targetW + 'px';
      document.documentElement.style.setProperty('--nb-split-w', targetW + 'px');
    } else {
      drawerEl.style.width = '';
      document.documentElement.style.removeProperty('--nb-split-w');
    }

    if (App.SlideViewer && typeof App.SlideViewer.syncNotebookSplit === 'function') {
      App.SlideViewer.syncNotebookSplit();
    }
  }

  function cleanupStrokeListeners() {
    if (typeof activeStrokeCleanup === 'function') {
      try { activeStrokeCleanup(); } catch (e) {}
      activeStrokeCleanup = null;
    }
  }

  function renderNotebook() {
    cleanupStrokeListeners();
    const inner = overlayEl && overlayEl.querySelector('#nb-inner');
    if (!inner) return;

    const info = getLessonInfo(activeKey);
    const nb = getNotebook(activeKey);
    let activePageIdx = Math.max(0, Math.min(nb.pages.length - 1, nb.activePage || 0));
    nb.activePage = activePageIdx;
    const isDarkPaper = prefs.paperTone === 'dark';
    const list = getLessonList();

    // Build lesson binder select options grouped nicely
    let optHtml = '<option value="general"' + (activeKey === 'general' ? ' selected' : '') + '>Sổ ghi chung' + (hasAnyNotes('general') ? ' • (' + getNoteStats('general').pages + ' tr)' : '') + '</option>';
    [1, 2].forEach(function (ch) {
      optHtml += '<optgroup label="Chương ' + (ch === 1 ? 'I · Afin' : 'II · Ơclit') + '">';
      list.filter(function (x) { return x.ch === ch; }).forEach(function (s) {
        const st = getNoteStats(s.id);
        const mark = st.strokes > 0 ? ' • (' + st.pages + ' tr)' : '';
        optHtml += '<option value="' + escapeHtml(s.id) + '"' + (activeKey === s.id ? ' selected' : '') + '>' + escapeHtml(s.code + ' — ' + s.title + mark) + '</option>';
      });
      optHtml += '</optgroup>';
    });

    const pagesHtml = nb.pages.map(function (pg, idx) {
      const cnt = countVisibleStrokes(pg);
      return '<button type="button" class="nb-ptab' + (idx === activePageIdx ? ' active' : '') + '" data-nb-page="' + idx + '">Trang ' + (idx + 1) + (cnt ? ' <small>(' + cnt + ')</small>' : '') + '</button>';
    }).join('');

    const colorsHtml = INK_COLORS.map(function (c) {
      const showHex = isDarkPaper ? c.darkHex : c.hex;
      const act = toolState.color.toLowerCase() === c.hex.toLowerCase();
      return '<button type="button" class="nb-color' + (act ? ' active' : '') + '" data-nb-color="' + c.hex + '" title="' + c.label + '" style="background:' + showHex + '"></button>';
    }).join('');

    const widthsHtml = WIDTH_PRESETS.map(function (w) {
      const act = Math.abs(toolState.width - w.val) < 0.2;
      const dotSz = w.val < 2.2 ? 4 : (w.val < 3.6 ? 6.5 : 9.5);
      return '<button type="button" class="nb-width' + (act ? ' active' : '') + '" data-nb-width="' + w.val + '" title="Nét ' + w.label + '"><i style="width:' + dotSz + 'px;height:' + dotSz + 'px"></i></button>';
    }).join('');

    const patsHtml = PAPER_PATTERNS.map(function (pt) {
      const curPat = (nb.pages[activePageIdx] && nb.pages[activePageIdx].paper) || 'lined';
      return '<button type="button" class="nb-pat' + (curPat === pt.id ? ' active' : '') + '" data-nb-pat="' + pt.id + '">' + pt.label + '</button>';
    }).join('');

    inner.innerHTML =
      '<div class="nb-header">' +
      '  <div class="nb-header-left">' +
      '    <span class="nb-brand-badge" aria-hidden="true">' + (App.icon ? App.icon('notebook', 15) : '✎') + '</span>' +
      '    <select class="nb-lesson-select" id="nb-lesson-select" title="Chọn bài học để mở vở ghi">' + optHtml + '</select>' +
      '  </div>' +
      '  <div class="nb-header-right">' +
      '    <button type="button" class="nb-hbtn' + (barsHidden ? ' active' : '') + '" id="nb-hide-bars-btn" title="Ẩn thanh công cụ để rộng vở (H)">Ẩn thanh (H)</button>' +
      '    <button type="button" class="nb-hbtn" id="nb-tone-btn" title="Đổi màu giấy (Giấy kem / Giấy tối)">' + (isDarkPaper ? 'Giấy kem' : 'Giấy tối') + '</button>' +
      '    <button type="button" class="nb-hbtn' + (prefs.mode === 'full' ? ' active' : '') + '" id="nb-mode-btn" title="Chuyển giữa Chia đôi và Toàn màn hình ghi chép (M)">' + (prefs.mode === 'full' ? 'Chia đôi (M)' : 'Toàn màn (M)') + '</button>' +
      '    <button type="button" class="nb-close-btn" id="nb-close-btn" title="Đóng vở ghi (V / Esc / Alt+N)" aria-label="Đóng vở ghi">×</button>' +
      '  </div>' +
      '</div>' +

      '<div class="nb-toolbar">' +
      '  <div class="nb-tb-group">' +
      '    <button type="button" class="nb-tool' + (toolState.tool === 'pen' ? ' active' : '') + '" data-nb-tool="pen" title="Bút mực Gel thanh đậm (B)">Bút mực</button>' +
      '    <button type="button" class="nb-tool' + (toolState.tool === 'fine' ? ' active' : '') + '" data-nb-tool="fine" title="Bút nét đều">Nét đều</button>' +
      '    <button type="button" class="nb-tool' + (toolState.tool === 'hi' ? ' active' : '') + '" data-nb-tool="hi" title="Bút dạ quang đánh dấu">Dạ quang</button>' +
      '    <button type="button" class="nb-tool' + (toolState.tool === 'line' ? ' active' : '') + '" data-nb-tool="line" title="Thước kẻ thẳng">Thước</button>' +
      '    <button type="button" class="nb-tool' + (toolState.tool === 'arrow' ? ' active' : '') + '" data-nb-tool="arrow" title="Vẽ vectơ mũi tên">Vectơ</button>' +
      '    <button type="button" class="nb-tool nb-tool-gom' + (toolState.tool === 'eraser' ? ' active' : '') + '" data-nb-tool="eraser" title="Gôm (E · hoặc dùng đầu tẩy / nút phụ bút điện tử)">Gôm</button>' +
      '  </div>' +
      '  <div class="nb-tb-group nb-gom-modes">' +
      '    <button type="button" class="nb-gmode' + (toolState.eraserMode === 'stroke' ? ' active' : '') + '" data-nb-gmode="stroke" title="Chạm nhẹ là xóa trọn nét">Gôm nét</button>' +
      '    <button type="button" class="nb-gmode' + (toolState.eraserMode === 'pixel' ? ' active' : '') + '" data-nb-gmode="pixel" title="Xóa chi tiết từng đoạn nhỏ">Gôm điểm</button>' +
      '  </div>' +
      '  <div class="nb-tb-group nb-colors">' + colorsHtml + '</div>' +
      '  <div class="nb-tb-group nb-widths">' + widthsHtml + '</div>' +
      '  <div class="nb-tb-group nb-tb-right">' +
      '    <button type="button" class="nb-act nb-beauty-btn' + ((App.InkEngine && App.InkEngine.getBeautyLevel() !== 'off') ? ' active' : '') + '" id="nb-beauty-btn" title="Tự động chống rung và làm đẹp nét chữ (Cao / Chuẩn / Tắt)">' + (App.InkEngine ? App.InkEngine.getBeautyMeta().label : 'Đẹp nét: Cao') + '</button>' +
      '    <button type="button" class="nb-act' + (toolState.penOnly ? ' active' : '') + '" id="nb-penonly" title="Chống tì tay: chỉ nhận bút cảm ứng &amp; chuột, ngón tay để cuộn trang">Chống tì tay</button>' +
      '    <button type="button" class="nb-act" id="nb-undo" title="Hoàn tác (Ctrl+Z)">↺</button>' +
      '    <button type="button" class="nb-act" id="nb-redo" title="Làm lại (Ctrl+Y)">↻</button>' +
      '    <button type="button" class="nb-act danger" id="nb-clear" title="Xóa toàn bộ nét trên trang này">Xóa trang</button>' +
      '    <button type="button" class="nb-act" id="nb-export" title="Tải trang vở dạng ảnh PNG">PNG</button>' +
      '  </div>' +
      '</div>' +

      '<div class="nb-subbar">' +
      '  <div class="nb-pages" id="nb-pages">' + pagesHtml +
      '    <button type="button" class="nb-ptab add" id="nb-add-page">+ Trang</button>' +
      (nb.pages.length > 1 ? '    <button type="button" class="nb-ptab del" id="nb-del-page" title="Xóa trang hiện tại">× Xóa</button>' : '') +
      '  </div>' +
      '  <div class="nb-patterns">' + patsHtml + '</div>' +
      '</div>' +

      '<div class="nb-viewport" id="nb-viewport">' +
      '  <div class="nb-sheet' + (isDarkPaper ? ' is-dark-paper' : '') + '" id="nb-sheet">' +
      '    <canvas class="nb-bg-canvas" id="nb-bg-canvas"></canvas>' +
      '    <canvas class="nb-ink-canvas" id="nb-ink-canvas"></canvas>' +
      '    <canvas class="nb-live-canvas" id="nb-live-canvas"></canvas>' +
      '    <div class="nb-cursor" id="nb-cursor" aria-hidden="true"></div>' +
      '    <div class="nb-empty-hint" id="nb-empty-hint">Viết tay ghi bài như vở trên lớp · Hỗ trợ <strong>bút điện tử</strong> (đầu tẩy / nút phụ = Gôm)</div>' +
      '  </div>' +
      '</div>' +

      '<div class="nb-float-dock" id="nb-float-dock" aria-label="Thao tác nhanh Gôm">' +
      '  <button type="button" class="nb-fab-sub' + (barsHidden ? ' nb-fab-bars-active' : '') + '" id="nb-fab-bars" title="Ẩn / Hiện thanh công cụ vở (H)">' + (barsHidden ? 'Hiện thanh' : 'Ẩn thanh') + '</button>' +
      '  <button type="button" class="nb-fab-gom' + (toolState.tool === 'eraser' ? ' active' : '') + '" id="nb-fab-gom" title="Bật/Tắt nhanh Gôm (E)">Gôm</button>' +
      '  <button type="button" class="nb-fab-sub" id="nb-fab-mode" title="Đổi kiểu gôm">' + (toolState.eraserMode === 'stroke' ? 'Nét' : 'Điểm') + '</button>' +
      '  <button type="button" class="nb-fab-sub" id="nb-fab-undo" title="Hoàn tác (Ctrl+Z)">↺</button>' +
      '</div>';

    // Bind Header Controls
    inner.querySelector('#nb-close-btn').addEventListener('click', close);
    const hideBarsBtn = inner.querySelector('#nb-hide-bars-btn');
    if (hideBarsBtn) hideBarsBtn.addEventListener('click', function () { toggleBars(); });
    const fabBarsBtn = inner.querySelector('#nb-fab-bars');
    if (fabBarsBtn) fabBarsBtn.addEventListener('click', function () { toggleBars(); });
    inner.querySelector('#nb-lesson-select').addEventListener('change', function (e) {
      activeKey = e.target.value;
      renderNotebook();
      syncTriggerBadges();
    });
    inner.querySelector('#nb-tone-btn').addEventListener('click', function () {
      prefs.paperTone = prefs.paperTone === 'dark' ? 'light' : 'dark';
      savePrefs();
      renderNotebook();
    });
    inner.querySelector('#nb-mode-btn').addEventListener('click', function () {
      toggleFullMode(false);
    });

    // Bind Canvas & Ink Pipeline
    const sheetEl = inner.querySelector('#nb-sheet');
    const bgCanvas = inner.querySelector('#nb-bg-canvas');
    const inkCanvas = inner.querySelector('#nb-ink-canvas');
    const liveCanvas = inner.querySelector('#nb-live-canvas');
    const cursorEl = inner.querySelector('#nb-cursor');
    const hintEl = inner.querySelector('#nb-empty-hint');
    const viewportEl = inner.querySelector('#nb-viewport');
    // Standard GPU-accelerated 2D context (avoids Windows Chromium desynchronized black-screen swapchain bug)
    const liveCtx = liveCanvas.getContext('2d');
    const inkCtx = inkCanvas.getContext('2d');

    function getCurrentPage() {
      return nb.pages[activePageIdx];
    }
    function getUndoStack() {
      const k = activeKey + ':' + activePageIdx;
      if (!undoMap[k]) undoMap[k] = [];
      return undoMap[k];
    }
    function getRedoStack() {
      const k = activeKey + ':' + activePageIdx;
      if (!redoMap[k]) redoMap[k] = [];
      return redoMap[k];
    }

    let drawing = false;
    let activePointerId = null;
    let liveStroke = null;
    let strokeEraserActive = false;
    let lastErasePt = null;
    let currentEraseBatch = [];
    let rafLiveId = null;
    let cachedRect = null;
    let saveTimer = null;
    // Incremental O(1) live calligraphy & One-Euro adaptive stabilizer state
    let inkFilter = null;
    let liveDrawer = null;
    let gotRawInStroke = false;
    let liveLastMidX = 0;
    let liveLastMidY = 0;
    let liveCurW = 2.8;
    let liveSegCount = 0;
    // Cached cursor style & canvas scaling state (zero per-pointermove DOM thrash!)
    let curStyleKey = '';
    let liveScaleX = 1;
    let liveScaleY = 1;
    let liveColor = '#1842a8';

    function scheduleSave() {
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        saveNotebook(activeKey, nb);
        syncTriggerBadges();
        updatePageTabCounts();
      }, 220);
    }

    function updatePageTabCounts() {
      inner.querySelectorAll('[data-nb-page]').forEach(function (btn) {
        const idx = Number(btn.dataset.nbPage);
        const pg = nb.pages[idx];
        const cnt = pg ? countVisibleStrokes(pg) : 0;
        btn.innerHTML = 'Trang ' + (idx + 1) + (cnt ? ' <small>(' + cnt + ')</small>' : '');
      });
    }

    function updateHint() {
      if (!hintEl) return;
      const pg = getCurrentPage();
      hintEl.classList.toggle('hidden', countVisibleStrokes(pg) > 0 || Boolean(liveStroke));
    }

    function syncUndoBtns() {
      const pg = getCurrentPage();
      const canUndo = getUndoStack().length > 0 || (pg && pg.strokes && pg.strokes.length > 0);
      const canRedo = getRedoStack().length > 0;
      const u1 = inner.querySelector('#nb-undo');
      const u2 = inner.querySelector('#nb-fab-undo');
      const r1 = inner.querySelector('#nb-redo');
      if (u1) u1.disabled = !canUndo;
      if (u2) u2.disabled = !canUndo;
      if (r1) r1.disabled = !canRedo;
    }

    function syncToolUI() {
      const isEr = toolState.tool === 'eraser';
      inner.querySelectorAll('[data-nb-tool]').forEach(function (b) {
        b.classList.toggle('active', b.dataset.nbTool === toolState.tool);
      });
      inner.querySelectorAll('[data-nb-gmode]').forEach(function (b) {
        b.classList.toggle('active', b.dataset.nbGmode === toolState.eraserMode);
      });
      const fg = inner.querySelector('#nb-fab-gom');
      const fm = inner.querySelector('#nb-fab-mode');
      if (fg) fg.classList.toggle('active', isEr);
      if (fm) fm.textContent = toolState.eraserMode === 'stroke' ? 'Nét' : 'Điểm';
      if (liveCanvas) {
        liveCanvas.setAttribute('data-tool', toolState.tool);
        liveCanvas.classList.toggle('pen-only', Boolean(toolState.penOnly));
      }
    }

    function setTool(t) {
      if (t !== 'eraser') toolState.lastDrawTool = t;
      toolState.tool = t;
      syncToolUI();
    }

    function toggleGom() {
      if (toolState.tool === 'eraser') toolState.tool = toolState.lastDrawTool || 'pen';
      else { toolState.lastDrawTool = toolState.tool; toolState.tool = 'eraser'; }
      syncToolUI();
    }

    function refreshAllCanvas() {
      const pg = getCurrentPage();
      const W = (pg && pg.w) || DEFAULT_W;
      const H = (pg && pg.h) || DEFAULT_H;
      // Lower DPR cap in PPT split mode cuts GPU fill-rate by ~40% while staying razor crisp!
      const isPerf = document.body.classList.contains('perf-mode');
      const isPptBot = Boolean(overlayEl && overlayEl.classList.contains('mode-ppt-bottom'));
      const dpr = isPerf ? 1.15 : Math.min(window.devicePixelRatio || 1, isPptBot ? 1.4 : 1.75);
      const tW = Math.round(W * dpr), tH = Math.round(H * dpr);

      [bgCanvas, inkCanvas, liveCanvas].forEach(function (cv) {
        if (cv.width !== tW || cv.height !== tH) { cv.width = tW; cv.height = tH; }
      });
      liveScaleX = tW / W;
      liveScaleY = tH / H;
      sheetEl.style.aspectRatio = W + ' / ' + H;

      const bgCtx = bgCanvas.getContext('2d');
      bgCtx.save();
      bgCtx.setTransform(1, 0, 0, 1, 0, 0);
      bgCtx.scale(tW / W, tH / H);
      drawNotebookPaper(bgCtx, pg, info, activePageIdx, isDarkPaper, W, H);
      bgCtx.restore();

      redrawBaked(inkCanvas, (pg && pg.strokes) || [], isDarkPaper, W, H);
      clearCanvas(liveCanvas);
      cachedRect = null;
      updateHint();
      syncUndoBtns();
      syncToolUI();
    }

    function getCanvasRect() {
      if (!cachedRect) cachedRect = liveCanvas.getBoundingClientRect();
      return cachedRect;
    }

    function toLogical(e) {
      const pg = getCurrentPage();
      const W = (pg && pg.w) || DEFAULT_W;
      const H = (pg && pg.h) || DEFAULT_H;
      const r = getCanvasRect();
      const x = ((e.clientX - r.left) / (r.width || 1)) * W;
      const y = ((e.clientY - r.top) / (r.height || 1)) * H;
      const p = (e.pointerType === 'pen' && e.pressure > 0) ? Math.min(1, Math.max(0.15, e.pressure)) : 0.55;
      return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, p: Math.round(p * 100) / 100 };
    }

    function isStylusEraserEvent(e) {
      if (!e) return false;
      if (e.button === 5 || (e.buttons & 32)) return true; // Hardware tail eraser
      if (e.button === 2 || (e.buttons & 2)) return true;  // Stylus side barrel / right-click drag
      if (e.altKey) return true;
      return false;
    }

    function getEraserRadius() {
      return Math.max(9, toolState.width * 3.6);
    }

    function updateCursor(e, show, forceEraser) {
      if (!cursorEl || !sheetEl) return;
      if (!show || e.pointerType === 'touch' || (drawing && !forceEraser && toolState.tool !== 'eraser')) {
        if (curStyleKey !== 'hidden') {
          cursorEl.classList.remove('visible');
          curStyleKey = 'hidden';
        }
        return;
      }
      const r = getCanvasRect();
      const isEr = Boolean(forceEraser) || toolState.tool === 'eraser' || isStylusEraserEvent(e);
      const pg = getCurrentPage();
      const W = (pg && pg.w) || DEFAULT_W;
      const pxScale = (r.width || 1) / W;
      const inkCol = mapInkColor(toolState.color, isDarkPaper);
      const styleKey = (isEr ? 'E' : toolState.tool) + '|' + toolState.width + '|' + inkCol + '|' + Math.round(pxScale * 100);

      let diam;
      if (isEr) diam = Math.round(Math.max(12, Math.min(24, getEraserRadius() * 1.9 * pxScale)));
      else if (toolState.tool === 'hi') diam = Math.round(Math.max(9, Math.min(16, toolState.width * 3.6 * pxScale)));
      else if (toolState.tool === 'line' || toolState.tool === 'arrow') diam = 7;
      else diam = Math.round(Math.max(4, Math.min(7, toolState.width * 1.9 * pxScale)));

      if (styleKey !== curStyleKey) {
        curStyleKey = styleKey;
        cursorEl.style.width = diam + 'px';
        cursorEl.style.height = diam + 'px';
        if (isEr || toolState.tool === 'hi') {
          cursorEl.style.background = '';
          cursorEl.style.borderColor = isEr ? '' : inkCol;
        } else if (toolState.tool === 'line' || toolState.tool === 'arrow') {
          cursorEl.style.background = 'transparent';
          cursorEl.style.borderColor = inkCol;
        } else {
          cursorEl.style.background = inkCol;
          cursorEl.style.borderColor = 'rgba(255, 255, 255, 0.85)';
        }
        cursorEl.classList.toggle('is-eraser', isEr);
        cursorEl.classList.toggle('is-nib', !isEr && (toolState.tool === 'pen' || toolState.tool === 'fine'));
        cursorEl.classList.toggle('is-hi', !isEr && toolState.tool === 'hi');
        cursorEl.classList.add('visible');
      }
      cursorEl.style.transform = 'translate3d(' + (e.clientX - r.left - diam * 0.5) + 'px,' + (e.clientY - r.top - diam * 0.5) + 'px,0)';
    }

    function drawLiveDot(pt, st) {
      const baseW = st.w || 2.8;
      liveColor = mapInkColor(st.c || '#1842a8', isDarkPaper);
      if (App.InkEngine && typeof App.InkEngine.createLiveDrawer === 'function') {
        liveDrawer = App.InkEngine.createLiveDrawer(liveCtx, baseW, liveColor, st.t === 'pen');
        liveDrawer.begin(pt.x, pt.y, pt.p, liveScaleX, liveScaleY);
        return;
      }
      liveDrawer = null;
      liveCurW = baseW * (st.t === 'fine' ? 0.92 : (0.52 + 0.66 * (pt.p || 0.55)));
      liveLastMidX = pt.x;
      liveLastMidY = pt.y;
      liveSegCount = 0;

      liveCtx.setTransform(liveScaleX, 0, 0, liveScaleY, 0, 0);
      liveCtx.fillStyle = liveColor;
      liveCtx.lineCap = 'round';
      liveCtx.lineJoin = 'round';
      liveCtx.strokeStyle = liveColor;
      liveCtx.beginPath();
      liveCtx.arc(pt.x, pt.y, Math.max(0.85, liveCurW * 0.5), 0, Math.PI * 2);
      liveCtx.fill();
    }

    /* Ultra-fast O(1) immediate calligraphic ribbon draw */
    function drawIncrementalLiveSegment(cx, cy, cp, nx, ny, st) {
      if (liveDrawer) {
        liveDrawer.extend(cx, cy, cp, nx, ny, liveScaleX, liveScaleY);
        return;
      }
      const baseW = st.w || 2.8;
      const midX = (cx + nx) * 0.5;
      const midY = (cy + ny) * 0.5;
      const targetW = st.t === 'fine'
        ? Math.max(0.9, baseW * 0.92)
        : Math.max(0.85, baseW * (0.50 + 0.68 * (cp || 0.55)));
      liveCurW = liveCurW * 0.62 + targetW * 0.38;

      liveCtx.lineWidth = liveCurW;
      liveCtx.beginPath();
      liveCtx.moveTo(liveLastMidX, liveLastMidY);
      liveCtx.quadraticCurveTo(cx, cy, midX, midY);
      liveCtx.stroke();

      liveLastMidX = midX;
      liveLastMidY = midY;
      liveSegCount++;
    }

    /* Used only for rubber-band shapes (line/arrow), translucent highlighter & pixel eraser preview */
    function scheduleLiveDraw() {
      if (rafLiveId !== null) return;
      rafLiveId = requestAnimationFrame(function () {
        rafLiveId = null;
        clearCanvas(liveCanvas);
        if (liveStroke) {
          const pg = getCurrentPage();
          const W = (pg && pg.w) || DEFAULT_W;
          const H = (pg && pg.h) || DEFAULT_H;
          liveCtx.save();
          liveCtx.setTransform(1, 0, 0, 1, 0, 0);
          liveCtx.scale(liveCanvas.width / W, liveCanvas.height / H);
          if (liveStroke.t === 'erase') {
            // Show subtle translucent red erase trail on live overlay (never destination-out on empty live canvas)
            liveCtx.strokeStyle = 'rgba(240, 77, 88, 0.32)';
            liveCtx.fillStyle = 'rgba(240, 77, 88, 0.32)';
            liveCtx.lineCap = 'round';
            liveCtx.lineJoin = 'round';
            liveCtx.lineWidth = liveStroke.w || 18;
            const ePts = liveStroke.p;
            const en = Math.floor(ePts.length / 3);
            if (en === 1) {
              liveCtx.beginPath();
              liveCtx.arc(ePts[0], ePts[1], (liveStroke.w || 18) * 0.5, 0, Math.PI * 2);
              liveCtx.fill();
            } else if (en >= 2) {
              traceSmoothMidpointPath(liveCtx, ePts, en);
              liveCtx.stroke();
            }
          } else {
            drawStroke(liveCtx, liveStroke, isDarkPaper);
          }
          liveCtx.restore();
        }
      });
    }

    function eraseByStrokeAt(ax, ay, bx, by) {
      const pg = getCurrentPage();
      if (!pg || !Array.isArray(pg.strokes) || !pg.strokes.length) return;
      const rad = getEraserRadius();
      let hitAny = false;
      for (let i = pg.strokes.length - 1; i >= 0; i--) {
        const st = pg.strokes[i];
        if (strokeHitsEraser(st, ax, ay, bx, by, rad)) {
          currentEraseBatch.push({ idx: i, stroke: st });
          pg.strokes.splice(i, 1);
          hitAny = true;
        }
      }
      if (hitAny) {
        redrawBaked(inkCanvas, pg.strokes, isDarkPaper, pg.w || DEFAULT_W, pg.h || DEFAULT_H);
        updateHint();
      }
    }

    function onPointerDown(e) {
      if (toolState.penOnly && e.pointerType === 'touch') return;
      if (e.button === 1) return; // Allow middle-click scroll
      e.preventDefault();
      cachedRect = null;
      activePointerId = e.pointerId;
      if (liveCanvas.setPointerCapture) {
        try { liveCanvas.setPointerCapture(e.pointerId); } catch (err) {}
      }

      const rawPt = toLogical(e);
      const effEraser = toolState.tool === 'eraser' || isStylusEraserEvent(e);
      drawing = true;
      gotRawInStroke = false;

      if (effEraser && toolState.eraserMode === 'stroke') {
        strokeEraserActive = true;
        lastErasePt = rawPt;
        currentEraseBatch = [];
        eraseByStrokeAt(rawPt.x, rawPt.y, rawPt.x, rawPt.y);
        updateCursor(e, true, true);
        return;
      }

      strokeEraserActive = false;
      const isInkTool = !effEraser && (toolState.tool === 'pen' || toolState.tool === 'fine');
      let pt = rawPt;
      if (isInkTool && App.InkEngine && typeof App.InkEngine.createFilter === 'function') {
        inkFilter = App.InkEngine.createFilter();
        pt = inkFilter.reset(rawPt.x, rawPt.y, e.timeStamp || performance.now(), rawPt.p);
      } else {
        inkFilter = null;
      }

      liveStroke = {
        t: effEraser ? 'erase' : toolState.tool,
        c: effEraser ? '#000' : toolState.color,
        w: effEraser ? getEraserRadius() * 1.45 : toolState.width,
        p: [pt.x, pt.y, pt.p]
      };
      updateHint();
      updateCursor(e, true, effEraser);
      if (isInkTool) {
        drawLiveDot(pt, liveStroke);
      } else {
        liveDrawer = null;
        scheduleLiveDraw();
      }
    }

    function processMoveEvents(e) {
      if (strokeEraserActive || (liveStroke && liveStroke.t === 'erase')) {
        updateCursor(e, true, true);
      } else if (curStyleKey !== 'hidden') {
        cursorEl.classList.remove('visible');
        curStyleKey = 'hidden';
      }

      const evs = (typeof e.getCoalescedEvents === 'function') ? e.getCoalescedEvents() : [e];
      const listEv = evs && evs.length ? evs : [e];

      if (strokeEraserActive) {
        for (let i = 0; i < listEv.length; i++) {
          const pt = toLogical(listEv[i]);
          eraseByStrokeAt(lastErasePt.x, lastErasePt.y, pt.x, pt.y);
          lastErasePt = pt;
        }
        return;
      }

      if (!liveStroke) return;
      const pts = liveStroke.p;
      const isFastInk = liveStroke.t === 'pen' || liveStroke.t === 'fine';
      let appended = false;

      if (isFastInk && !liveDrawer) {
        liveCtx.setTransform(liveScaleX, 0, 0, liveScaleY, 0, 0);
        liveCtx.strokeStyle = liveColor;
        liveCtx.lineCap = 'round';
        liveCtx.lineJoin = 'round';
      }

      for (let i = 0; i < listEv.length; i++) {
        const ev = listEv[i];
        const raw = toLogical(ev);
        const pt = (isFastInk && inkFilter)
          ? inkFilter.sample(raw.x, raw.y, ev.timeStamp || performance.now(), ev)
          : raw;
        const len = pts.length;
        const lx = pts[len - 3], ly = pts[len - 2];
        const dx = pt.x - lx, dy = pt.y - ly;
        if (dx * dx + dy * dy < 0.25 && (isFastInk || liveStroke.t === 'hi' || liveStroke.t === 'erase')) {
          continue;
        }
        if (isFastInk && len >= 3) {
          drawIncrementalLiveSegment(lx, ly, pts[len - 1], pt.x, pt.y, liveStroke);
        }
        pts.push(pt.x, pt.y, pt.p);
        appended = true;
      }

      if (appended && !isFastInk) {
        scheduleLiveDraw();
      }
    }

    function onPointerRawUpdate(e) {
      if (!drawing || (activePointerId !== null && e.pointerId !== activePointerId)) return;
      gotRawInStroke = true;
      processMoveEvents(e);
    }

    function onPointerMove(e) {
      if (!drawing || (activePointerId !== null && e.pointerId !== activePointerId)) {
        updateCursor(e, true, strokeEraserActive);
        return;
      }
      e.preventDefault();
      if (gotRawInStroke) return; // Already processed at higher-frequency pointerrawupdate!
      processMoveEvents(e);
    }

    function finishStroke(e) {
      if (!drawing) return;
      drawing = false;
      activePointerId = null;
      gotRawInStroke = false;
      inkFilter = null;
      liveDrawer = null;

      const pg = getCurrentPage();
      if (strokeEraserActive) {
        strokeEraserActive = false;
        lastErasePt = null;
        if (currentEraseBatch.length) {
          getUndoStack().push({ kind: 'eraseBatch', items: currentEraseBatch.slice() });
          getRedoStack().length = 0;
          currentEraseBatch = [];
          scheduleSave();
        }
        syncUndoBtns();
        return;
      }

      if (liveStroke && pg) {
        const committed = liveStroke;
        liveStroke = null;
        // Corner-preserving post-stroke beautifier (<0.3ms) turns raw ink into silky calligraphy!
        if ((committed.t === 'pen' || committed.t === 'fine') && App.InkEngine && typeof App.InkEngine.beautifyPoints === 'function') {
          committed.p = App.InkEngine.beautifyPoints(committed.p);
        }
        pg.strokes.push(committed);
        getUndoStack().push({ kind: 'add', stroke: committed });
        getRedoStack().length = 0;

        // Bake stroke straight onto persistent ink layer using cached context
        const W = pg.w || DEFAULT_W, H = pg.h || DEFAULT_H;
        inkCtx.save();
        inkCtx.setTransform(1, 0, 0, 1, 0, 0);
        inkCtx.scale(inkCanvas.width / W, inkCanvas.height / H);
        drawStroke(inkCtx, committed, isDarkPaper);
        inkCtx.restore();
        clearCanvas(liveCanvas);
        updatePageTabCounts();
        scheduleSave();
      }
      updateHint();
      syncUndoBtns();
      if (e) updateCursor(e, false);
    }

    function performUndo() {
      const pg = getCurrentPage();
      if (!pg) return;
      const uStack = getUndoStack();
      const rStack = getRedoStack();
      if (uStack.length) {
        const act = uStack.pop();
        if (act.kind === 'add') {
          const i = pg.strokes.lastIndexOf(act.stroke);
          if (i !== -1) pg.strokes.splice(i, 1);
          else pg.strokes.pop();
          rStack.push(act);
        } else if (act.kind === 'eraseBatch') {
          const sorted = act.items.slice().sort(function (a, b) { return a.idx - b.idx; });
          sorted.forEach(function (it) {
            pg.strokes.splice(Math.min(it.idx, pg.strokes.length), 0, it.stroke);
          });
          rStack.push(act);
        }
      } else if (pg.strokes.length) {
        const last = pg.strokes.pop();
        rStack.push({ kind: 'add', stroke: last });
      }
      redrawBaked(inkCanvas, pg.strokes, isDarkPaper, pg.w || DEFAULT_W, pg.h || DEFAULT_H);
      updateHint();
      syncUndoBtns();
      updatePageTabCounts();
      scheduleSave();
    }

    function performRedo() {
      const pg = getCurrentPage();
      if (!pg) return;
      const rStack = getRedoStack();
      if (!rStack.length) return;
      const act = rStack.pop();
      if (act.kind === 'add') {
        pg.strokes.push(act.stroke);
      } else if (act.kind === 'eraseBatch') {
        act.items.forEach(function (it) {
          const pos = pg.strokes.indexOf(it.stroke);
          if (pos !== -1) pg.strokes.splice(pos, 1);
        });
      }
      getUndoStack().push(act);
      redrawBaked(inkCanvas, pg.strokes, isDarkPaper, pg.w || DEFAULT_W, pg.h || DEFAULT_H);
      updateHint();
      syncUndoBtns();
      updatePageTabCounts();
      scheduleSave();
    }

    // Bind Toolbar Actions
    inner.querySelectorAll('[data-nb-tool]').forEach(function (b) {
      b.addEventListener('click', function () { setTool(b.dataset.nbTool); });
    });
    inner.querySelectorAll('[data-nb-gmode]').forEach(function (b) {
      b.addEventListener('click', function () {
        toolState.eraserMode = b.dataset.nbGmode;
        setTool('eraser');
      });
    });
    inner.querySelectorAll('[data-nb-color]').forEach(function (b) {
      b.addEventListener('click', function () {
        toolState.color = b.dataset.nbColor;
        inner.querySelectorAll('[data-nb-color]').forEach(function (x) { x.classList.toggle('active', x === b); });
        if (toolState.tool === 'eraser') setTool(toolState.lastDrawTool || 'pen');
      });
    });
    inner.querySelectorAll('[data-nb-width]').forEach(function (b) {
      b.addEventListener('click', function () {
        toolState.width = Number(b.dataset.nbWidth);
        inner.querySelectorAll('[data-nb-width]').forEach(function (x) { x.classList.toggle('active', x === b); });
      });
    });
    inner.querySelectorAll('[data-nb-pat]').forEach(function (b) {
      b.addEventListener('click', function () {
        const pg = getCurrentPage();
        if (!pg) return;
        pg.paper = b.dataset.nbPat;
        prefs.defaultPattern = pg.paper;
        savePrefs();
        saveNotebook(activeKey, nb);
        inner.querySelectorAll('[data-nb-pat]').forEach(function (x) { x.classList.toggle('active', x === b); });
        refreshAllCanvas();
      });
    });

    const beautyBtn = inner.querySelector('#nb-beauty-btn');
    if (beautyBtn && App.InkEngine) {
      beautyBtn.addEventListener('click', function () {
        const next = App.InkEngine.cycleBeautyLevel();
        const meta = App.InkEngine.getBeautyMeta(next);
        beautyBtn.textContent = meta.label;
        beautyBtn.classList.toggle('active', next !== 'off');
        if (App.showToast) {
          App.showToast(next === 'high'
            ? 'Đẹp nét: Cao — Chống rung One-Euro & ngòi thanh đậm tối đa'
            : (next === 'normal' ? 'Đẹp nét: Chuẩn — Mượt tự nhiên, bám đầu bút cao' : 'Đẹp nét: Tắt — Ghi nhận nét nguyên bản'));
        }
      });
    }

    inner.querySelector('#nb-penonly').addEventListener('click', function (e) {
      toolState.penOnly = !toolState.penOnly;
      e.currentTarget.classList.toggle('active', toolState.penOnly);
      syncToolUI();
    });
    inner.querySelector('#nb-undo').addEventListener('click', performUndo);
    inner.querySelector('#nb-fab-undo').addEventListener('click', performUndo);
    inner.querySelector('#nb-redo').addEventListener('click', performRedo);
    inner.querySelector('#nb-fab-gom').addEventListener('click', toggleGom);
    inner.querySelector('#nb-fab-mode').addEventListener('click', function () {
      toolState.eraserMode = toolState.eraserMode === 'stroke' ? 'pixel' : 'stroke';
      setTool('eraser');
    });

    inner.querySelector('#nb-clear').addEventListener('click', function () {
      const pg = getCurrentPage();
      if (!pg || !pg.strokes.length) return;
      pg.strokes = [];
      getUndoStack().length = 0;
      getRedoStack().length = 0;
      saveNotebook(activeKey, nb);
      refreshAllCanvas();
      syncTriggerBadges();
      updatePageTabCounts();
    });

    inner.querySelector('#nb-export').addEventListener('click', function () {
      const pg = getCurrentPage();
      if (!pg) return;
      const W = pg.w || DEFAULT_W, H = pg.h || DEFAULT_H;
      const out = document.createElement('canvas');
      out.width = W; out.height = H;
      const octx = out.getContext('2d');
      drawNotebookPaper(octx, pg, info, activePageIdx, isDarkPaper, W, H);
      for (let i = 0; i < pg.strokes.length; i++) {
        drawStroke(octx, pg.strokes[i], isDarkPaper);
      }
      const a = document.createElement('a');
      a.href = out.toDataURL('image/png');
      a.download = 'vo-ghi-' + activeKey + '-trang-' + (activePageIdx + 1) + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (App.showToast) App.showToast('Đã tải ảnh vở ghi ' + info.code + ' (Trang ' + (activePageIdx + 1) + ')!');
    });

    // Page switching / add / delete
    inner.querySelectorAll('[data-nb-page]').forEach(function (b) {
      b.addEventListener('click', function () {
        saveNotebook(activeKey, nb);
        nb.activePage = Number(b.dataset.nbPage);
        saveNotebook(activeKey, nb);
        renderNotebook();
      });
    });
    inner.querySelector('#nb-add-page').addEventListener('click', function () {
      const curPat = (getCurrentPage() && getCurrentPage().paper) || prefs.defaultPattern;
      nb.pages.push(makeEmptyPage(curPat));
      nb.activePage = nb.pages.length - 1;
      saveNotebook(activeKey, nb);
      renderNotebook();
    });
    const delBtn = inner.querySelector('#nb-del-page');
    if (delBtn) {
      delBtn.addEventListener('click', function () {
        if (nb.pages.length <= 1) return;
        nb.pages.splice(activePageIdx, 1);
        nb.activePage = Math.max(0, activePageIdx - 1);
        saveNotebook(activeKey, nb);
        renderNotebook();
      });
    }

    function onNBKey(e) {
      if (!isOpen) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault();
        if (e.shiftKey) performRedo(); else performUndo();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || e.key === 'Y')) {
        e.preventDefault();
        performRedo();
      } else if (e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        toggleGom();
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        setTool('pen');
      } else if (!e.ctrlKey && !e.altKey && !e.metaKey && (e.key === 'h' || e.key === 'H')) {
        e.preventDefault();
        toggleBars();
      }
    }

    function invalidateRect() { cachedRect = null; }
    function onCtxMenu(e) { e.preventDefault(); }
    function onLeave(e) {
      updateCursor(e, false);
      if (drawing && e.pointerType === 'mouse' && !e.buttons) finishStroke(e);
    }

    const useRawUpdate = Boolean(App.InkEngine && App.InkEngine.supportsRawUpdate);
    liveCanvas.addEventListener('pointerdown', onPointerDown);
    if (useRawUpdate) liveCanvas.addEventListener('pointerrawupdate', onPointerRawUpdate);
    liveCanvas.addEventListener('pointermove', onPointerMove);
    liveCanvas.addEventListener('pointerup', finishStroke);
    liveCanvas.addEventListener('pointercancel', finishStroke);
    liveCanvas.addEventListener('pointerleave', onLeave);
    liveCanvas.addEventListener('contextmenu', onCtxMenu);
    if (viewportEl) viewportEl.addEventListener('scroll', invalidateRect, { passive: true });
    window.addEventListener('resize', invalidateRect, { passive: true });
    document.addEventListener('keydown', onNBKey);

    activeStrokeCleanup = function () {
      if (saveTimer) { clearTimeout(saveTimer); saveNotebook(activeKey, nb); }
      if (rafLiveId !== null) cancelAnimationFrame(rafLiveId);
      liveCanvas.removeEventListener('pointerdown', onPointerDown);
      if (useRawUpdate) liveCanvas.removeEventListener('pointerrawupdate', onPointerRawUpdate);
      liveCanvas.removeEventListener('pointermove', onPointerMove);
      liveCanvas.removeEventListener('pointerup', finishStroke);
      liveCanvas.removeEventListener('pointercancel', finishStroke);
      liveCanvas.removeEventListener('pointerleave', onLeave);
      liveCanvas.removeEventListener('contextmenu', onCtxMenu);
      if (viewportEl) viewportEl.removeEventListener('scroll', invalidateRect);
      window.removeEventListener('resize', invalidateRect);
      document.removeEventListener('keydown', onNBKey);
    };

    refreshAllCanvas();
  }

  function open(lessonId, opts) {
    if (document.body.classList.contains('exam-room-fullscreen')) {
      if (App.showToast) App.showToast('Đang trong phòng thi thử — không mở vở ghi chép!');
      return;
    }
    buildOverlay();
    opts = opts || {};
    if (opts.mode === 'full' || opts.mode === 'split') {
      if (opts.transientMode) prevModeBeforeM = prefs.mode;
      prefs.mode = opts.mode;
      if (!opts.transientMode) savePrefs();
    } else if (App.SlideViewer && typeof App.SlideViewer.isVisible === 'function' && App.SlideViewer.isVisible()) {
      prefs.mode = 'split';
    }
    activeKey = lessonId || getContextLessonId();
    isOpen = true;
    applyModeClasses();
    renderNotebook();
    syncTriggerBadges(activeKey);
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
    if (App.SoundFX) App.SoundFX.play('click');
  }

  function syncBarsUI() {
    if (!overlayEl) return;
    overlayEl.classList.toggle('nb-bars-hidden', isOpen && barsHidden);
    const hb = overlayEl.querySelector('#nb-hide-bars-btn');
    if (hb) {
      hb.classList.toggle('active', barsHidden);
      hb.textContent = barsHidden ? 'Hiện thanh (H)' : 'Ẩn thanh (H)';
    }
    const fb = overlayEl.querySelector('#nb-fab-bars');
    if (fb) {
      fb.classList.toggle('nb-fab-bars-active', barsHidden);
      fb.textContent = barsHidden ? 'Hiện thanh' : 'Ẩn thanh';
    }
  }

  function toggleBars(forceVal) {
    barsHidden = typeof forceVal === 'boolean' ? forceVal : !barsHidden;
    syncBarsUI();
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
    if (barsHidden && App.showToast) {
      App.showToast('Đã ẩn thanh công cụ — nhấn H hoặc nút Hiện thanh góc dưới phải để mở lại');
    }
    return barsHidden;
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    barsHidden = false;
    if (openedFullByM && prevModeBeforeM) {
      prefs.mode = prevModeBeforeM;
    }
    prevModeBeforeM = null;
    openedFullByM = false;
    cleanupStrokeListeners();
    applyModeClasses();
    syncTriggerBadges();
    window.dispatchEvent(new Event('resize'));
  }

  function toggle(lessonId) {
    if (isOpen && (!lessonId || lessonId === activeKey)) {
      close();
    } else {
      openedFullByM = false;
      open(lessonId);
    }
  }

  function toggleFullMode(fromHotkey) {
    if (!isOpen) {
      openedFullByM = Boolean(fromHotkey);
      open(undefined, { mode: 'full', transientMode: Boolean(fromHotkey) });
      return;
    }
    if (fromHotkey && prefs.mode === 'full' && openedFullByM) {
      close();
      return;
    }
    openedFullByM = false;
    prefs.mode = prefs.mode === 'full' ? 'split' : 'full';
    savePrefs();
    applyModeClasses();
    const mb = overlayEl && overlayEl.querySelector('#nb-mode-btn');
    if (mb) {
      mb.classList.toggle('active', prefs.mode === 'full');
      mb.textContent = prefs.mode === 'full' ? 'Chia đôi (M)' : 'Toàn màn (M)';
    }
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }

  function bindGlobalShortcuts() {
    if (keydownHandlerBound) return;
    keydownHandlerBound = function (e) {
      const tgt = e.target;
      const tag = (tgt && tgt.tagName) ? tgt.tagName.toUpperCase() : '';
      const isEditable = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(tgt && tgt.isContentEditable);
      if (e.altKey && (e.key === 'n' || e.key === 'N')) {
        e.preventDefault();
        toggle();
      } else if (!isEditable && !e.ctrlKey && !e.altKey && !e.metaKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        toggle();
      } else if (!isEditable && !e.ctrlKey && !e.altKey && !e.metaKey && (e.key === 'm' || e.key === 'M')) {
        e.preventDefault();
        toggleFullMode(true);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        close();
      }
    };
    document.addEventListener('keydown', keydownHandlerBound);
  }

  function init() {
    bindGlobalShortcuts();
    const topBtn = document.getElementById('open-notebook-btn');
    if (topBtn) {
      topBtn.addEventListener('click', function () {
        toggle();
      });
    }
    syncTriggerBadges();
  }

  App.StudyNotebook = {
    init: init,
    open: open,
    close: close,
    toggle: toggle,
    toggleFullMode: toggleFullMode,
    toggleBars: toggleBars,
    isBarsHidden: function () { return barsHidden; },
    isOpen: function () { return isOpen; },
    syncTriggerBadges: syncTriggerBadges,
    getNoteStats: getNoteStats,
    hasAnyNotes: hasAnyNotes
  };
})();
