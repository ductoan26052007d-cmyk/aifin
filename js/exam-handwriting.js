/* =========================================================
   Pro Direct Handwriting Engine for Essay Proof Answer Sheet
   (Giấy viết tay tốc độ cao · Mực Gel mượt · Nút Gôm Bút Điện Tử)
   - 3-Layer High-DPI Pipeline (Static Paper + Baked Ink + Zero-Lag Live Layer)
   - Coalesced 240Hz Stylus Sampling + Adaptive Streamline + Velocity/Pressure Calligraphy
   - Electronic Stylus Eraser (Tail button=5/32, Barrel button=2, Hold Alt, Quick 'Gôm' FAB)
   - Dual Eraser: 'Gôm nét' (instant stroke erase w/ Undo) & 'Gôm điểm' (precision pixel erase)
   Contract: window.AfinApp.ExamHandwriting
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const HW_STORAGE_KEY = 'afin_exam_handwriting_v1';
  const DEFAULT_W = 1400;
  const DEFAULT_H = 840; // 30 ruled lines * 28px — wide landscape proof sheet
  const LEGACY_W = 840;
  const LEGACY_H = 672;
  const LINE_STEP = 28;
  const MARGIN_X = 56;

  const INK_COLORS = [
    { id: 'blue', hex: '#1842a8', darkHex: '#7aa7ff', label: 'Xanh bút mực' },
    { id: 'black', hex: '#1b1917', darkHex: '#eef2f9', label: 'Đen mực' },
    { id: 'red', hex: '#c92a2a', darkHex: '#ff7a7a', label: 'Đỏ nhấn mạnh' },
    { id: 'green', hex: '#157a4c', darkHex: '#5ee2a5', label: 'Xanh lá' }
  ];

  const WIDTH_PRESETS = [
    { id: 'thin', val: 1.8, label: 'Mảnh' },
    { id: 'med', val: 2.9, label: 'Vừa' },
    { id: 'bold', val: 4.6, label: 'Đậm' }
  ];

  const PAPER_PATTERNS = [
    { id: 'lined', label: 'Kẻ ngang' },
    { id: 'grid', label: 'Ô ly' },
    { id: 'dots', label: 'Chấm bi' },
    { id: 'plain', label: 'Trơn' }
  ];

  // Shared drawing tool state across problems in a session
  const toolState = {
    tool: 'pen',          // 'pen' (Gel thanh đậm) | 'fine' (Nét đều) | 'hi' | 'line' | 'arrow' | 'eraser'
    lastDrawTool: 'pen',  // Restored when toggling off 'Gôm'
    eraserMode: 'stroke', // 'stroke' (Gôm nét - siêu nhanh) | 'pixel' (Gôm điểm chi tiết)
    color: '#1842a8',
    width: 2.9,
    penOnly: false,       // Chống tì tay (Chỉ nhận bút stylus & chuột; ngón tay dùng để cuộn trang)
    expanded: false
  };

  let activeCleanup = null;
  let activeFlushFn = null;

  /* ---------- Storage Helpers ---------- */
  function loadAll() {
    try {
      const raw = localStorage.getItem(HW_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveAll(data) {
    try {
      localStorage.setItem(HW_STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      if (App.showToast) {
        App.showToast('Bộ nhớ trình duyệt gần đầy, hãy nhấn PNG để tải ảnh bài viết tay sao lưu!', 'warn');
      }
      return false;
    }
  }

  function makeEmptyPage(pattern) {
    return {
      paper: pattern || 'lined',
      w: DEFAULT_W,
      h: DEFAULT_H,
      strokes: []
    };
  }

  function getPageDims(page) {
    if (page && page.w && page.h) return { w: page.w, h: page.h };
    if (page && Array.isArray(page.strokes) && page.strokes.length > 0) {
      return { w: LEGACY_W, h: LEGACY_H };
    }
    if (page) {
      page.w = DEFAULT_W;
      page.h = DEFAULT_H;
    }
    return { w: DEFAULT_W, h: DEFAULT_H };
  }

  function ensureProblemDoc(all, examId, probNum) {
    if (!all[examId] || typeof all[examId] !== 'object') all[examId] = {};
    let doc = all[examId][probNum];
    if (!doc || !Array.isArray(doc.pages) || !doc.pages.length) {
      doc = { pages: [makeEmptyPage('lined')], updatedAt: null };
      all[examId][probNum] = doc;
    }
    return doc;
  }

  function getProblemDoc(examId, probNum) {
    const all = loadAll();
    return ensureProblemDoc(all, examId, probNum);
  }

  function saveProblemDoc(examId, probNum, doc) {
    const all = loadAll();
    if (!all[examId] || typeof all[examId] !== 'object') all[examId] = {};
    doc.updatedAt = Date.now();
    all[examId][probNum] = doc;
    saveAll(all);
    return doc.updatedAt;
  }

  function countVisibleStrokes(page) {
    if (!page || !Array.isArray(page.strokes)) return 0;
    let cnt = 0;
    for (let i = 0; i < page.strokes.length; i++) {
      const st = page.strokes[i];
      if (st && st.t !== 'eraser') cnt++;
    }
    return cnt;
  }

  function getProblemStats(examId, probNum) {
    if (typeof activeFlushFn === 'function') { try { activeFlushFn(); } catch (e) {} }
    const all = loadAll();
    const exam = all[examId];
    if (!exam || !exam[probNum] || !Array.isArray(exam[probNum].pages)) {
      return { pages: 0, nonEmptyPages: 0, strokes: 0, updatedAt: null };
    }
    const pages = exam[probNum].pages;
    let strokes = 0;
    let nonEmptyPages = 0;
    pages.forEach(function (pg) {
      const cnt = countVisibleStrokes(pg);
      if (cnt > 0) nonEmptyPages++;
      strokes += cnt;
    });
    return {
      pages: pages.length,
      nonEmptyPages: nonEmptyPages,
      strokes: strokes,
      updatedAt: exam[probNum].updatedAt || null
    };
  }

  function hasAnyInExam(examId) {
    if (typeof activeFlushFn === 'function') { try { activeFlushFn(); } catch (e) {} }
    const all = loadAll();
    const exam = all[examId];
    if (!exam) return false;
    return Object.keys(exam).some(function (k) {
      return getProblemStats(examId, k).strokes > 0;
    });
  }

  function clearExam(examId) {
    const all = loadAll();
    if (all[examId]) {
      delete all[examId];
      saveAll(all);
    }
  }

  /* ---------- Color Adaptation for Light Paper vs Dim Dark Paper ---------- */
  function resolveInkColor(hex, isDimPaper) {
    if (!isDimPaper) return hex;
    const low = String(hex || '').toLowerCase();
    for (let i = 0; i < INK_COLORS.length; i++) {
      if (INK_COLORS[i].hex.toLowerCase() === low) return INK_COLORS[i].darkHex;
    }
    return hex;
  }

  /* ---------- Geometry Helpers for Fast Stroke Eraser ('Gôm nét') ---------- */
  function distToSegmentSq(px, py, x0, y0, x1, y1) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const lenSq = dx * dx + dy * dy;
    if (lenSq < 0.0001) {
      const ex = px - x0, ey = py - y0;
      return ex * ex + ey * ey;
    }
    let t = ((px - x0) * dx + (py - y0) * dy) / lenSq;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const cx = x0 + t * dx;
    const cy = y0 + t * dy;
    const ox = px - cx, oy = py - cy;
    return ox * ox + oy * oy;
  }

  function computeStrokeBBox(st) {
    if (!st || !Array.isArray(st.p) || st.p.length < 3) return null;
    const pts = st.p;
    let minX = pts[0], maxX = pts[0], minY = pts[1], maxY = pts[1];
    for (let i = 3; i < pts.length; i += 3) {
      const x = pts[i], y = pts[i + 1];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    const pad = Math.max(8, (st.w || 3) * 3);
    return { minX: minX - pad, maxX: maxX + pad, minY: minY - pad, maxY: maxY + pad };
  }

  function strokeHitsCapsule(st, ax, ay, bx, by, radius) {
    if (!st || st.t === 'eraser' || !Array.isArray(st.p) || st.p.length < 3) return false;
    const bb = st._bb || (st._bb = computeStrokeBBox(st));
    if (bb) {
      const segMinX = Math.min(ax, bx) - radius;
      const segMaxX = Math.max(ax, bx) + radius;
      const segMinY = Math.min(ay, by) - radius;
      const segMaxY = Math.max(ay, by) + radius;
      if (segMaxX < bb.minX || segMinX > bb.maxX || segMaxY < bb.minY || segMinY > bb.maxY) {
        return false;
      }
    }
    const pts = st.p;
    const n = Math.floor(pts.length / 3);
    const halfW = st.t === 'hi' ? Math.max(6, (st.w || 3) * 2.5) : ((st.w || 3) * 0.65);
    const threshSq = (radius + halfW) * (radius + halfW);

    // Sample 3 positions along eraser movement [a -> b] to never miss fast stylus swipes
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

  /* ---------- Paper Background & Calligraphic Stroke Rendering ---------- */
  function isDimPaperMode(mode) {
    return mode === true || mode === 'dim';
  }

  function drawPaperBackground(ctx, pattern, paperMode, logicalW, logicalH) {
    const W = logicalW || DEFAULT_W;
    const H = logicalH || DEFAULT_H;
    const isDimPaper = isDimPaperMode(paperMode);
    const isBrightPaper = paperMode === 'bright';
    ctx.save();
    ctx.fillStyle = isDimPaper ? '#1c2028' : (isBrightPaper ? '#ffffff' : '#fcfaf3');
    ctx.fillRect(0, 0, W, H);

    if (pattern === 'lined') {
      ctx.strokeStyle = isDimPaper ? 'rgba(226, 232, 240, 0.11)' : (isBrightPaper ? 'rgba(68, 124, 214, 0.26)' : 'rgba(92, 126, 180, 0.27)');
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = LINE_STEP; y < H; y += LINE_STEP) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(W, y + 0.5);
      }
      ctx.stroke();

      ctx.strokeStyle = isDimPaper ? 'rgba(248, 113, 113, 0.28)' : (isBrightPaper ? 'rgba(220, 62, 62, 0.44)' : 'rgba(212, 82, 82, 0.38)');
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X + 0.5, 0);
      ctx.lineTo(MARGIN_X + 0.5, H);
      ctx.stroke();
    } else if (pattern === 'grid') {
      const step = 28;
      ctx.strokeStyle = isDimPaper ? 'rgba(148, 163, 184, 0.13)' : (isBrightPaper ? 'rgba(68, 124, 214, 0.22)' : 'rgba(92, 126, 180, 0.21)');
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = step; x < W; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, H);
      }
      for (let y = step; y < H; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(W, y + 0.5);
      }
      ctx.stroke();

      ctx.strokeStyle = isDimPaper ? 'rgba(248, 113, 113, 0.22)' : (isBrightPaper ? 'rgba(220, 62, 62, 0.34)' : 'rgba(212, 82, 82, 0.28)');
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(MARGIN_X + 0.5, 0);
      ctx.lineTo(MARGIN_X + 0.5, H);
      ctx.stroke();
    } else if (pattern === 'dots') {
      const step = 28;
      ctx.fillStyle = isDimPaper ? 'rgba(165, 180, 202, 0.26)' : (isBrightPaper ? 'rgba(68, 124, 214, 0.42)' : 'rgba(92, 126, 180, 0.38)');
      for (let y = step; y < H; y += step) {
        for (let x = step; x < W; x += step) {
          ctx.fillRect(x - 0.8, y - 0.8, 1.8, 1.8);
        }
      }
    }
    ctx.restore();
  }

  function traceSmoothMidpointPath(ctx, pts, n) {
    ctx.beginPath();
    ctx.moveTo(pts[0], pts[1]);
    if (n === 2) {
      ctx.lineTo(pts[3], pts[4]);
      return;
    }
    for (let i = 1; i < n - 1; i++) {
      const cx = pts[i * 3], cy = pts[i * 3 + 1];
      const nx = pts[(i + 1) * 3], ny = pts[(i + 1) * 3 + 1];
      ctx.quadraticCurveTo(cx, cy, (cx + nx) * 0.5, (cy + ny) * 0.5);
    }
    const penX = pts[(n - 2) * 3], penY = pts[(n - 2) * 3 + 1];
    const lastX = pts[(n - 1) * 3], lastY = pts[(n - 1) * 3 + 1];
    ctx.quadraticCurveTo(penX, penY, lastX, lastY);
  }

  function drawStroke(ctx, st, isDimPaper) {
    if (!st || !Array.isArray(st.p) || st.p.length < 3) return;
    const pts = st.p;
    const n = Math.floor(pts.length / 3);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Pixel Eraser stroke ('Gôm điểm')
    if (st.t === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.fillStyle = 'rgba(0,0,0,1)';
      const ew = (st.w || 3) * 6.0;
      if (n === 1) {
        ctx.beginPath();
        ctx.arc(pts[0], pts[1], ew * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.lineWidth = ew;
        traceSmoothMidpointPath(ctx, pts, n);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    const ink = resolveInkColor(st.c || '#1842a8', isDimPaper);

    // Highlighter ('Dạ quang')
    if (st.t === 'hi') {
      ctx.globalAlpha = isDimPaper ? 0.34 : 0.26;
      ctx.strokeStyle = st.c || '#f5c542';
      ctx.lineCap = 'butt';
      ctx.lineWidth = Math.max(13, (st.w || 3) * 5.2);
      if (n === 1) {
        ctx.fillStyle = st.c || '#f5c542';
        ctx.fillRect(pts[0] - 4, pts[1] - ctx.lineWidth / 2, 8, ctx.lineWidth);
      } else {
        traceSmoothMidpointPath(ctx, pts, n);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;

    // Straight Ruler & Vector Arrow ('Thước' / 'Vectơ')
    if (st.t === 'line' || st.t === 'arrow') {
      const x0 = pts[0], y0 = pts[1];
      const x1 = pts[(n - 1) * 3], y1 = pts[(n - 1) * 3 + 1];
      const lw = st.w || 2.8;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      if (st.t === 'arrow') {
        const dx = x1 - x0, dy = y1 - y0;
        const len = Math.hypot(dx, dy);
        if (len > 5) {
          const ang = Math.atan2(dy, dx);
          const head = Math.max(10, lw * 3.9);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x1 - head * Math.cos(ang - 0.4), y1 - head * Math.sin(ang - 0.4));
          ctx.lineTo(x1 - head * Math.cos(ang + 0.4), y1 - head * Math.sin(ang + 0.4));
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
      return;
    }

    // Technical Monoline Fineliner ('Bút nét đều')
    const baseW = st.w || 2.9;
    if (st.t === 'fine') {
      if (App.InkEngine && typeof App.InkEngine.drawCalligraphicRibbon === 'function') {
        App.InkEngine.drawCalligraphicRibbon(ctx, pts, baseW, ink, { monoline: true, nibAmt: 0 });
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

    // Calligraphic Gel / Fountain Pen ('Bút mực') — single-pass smooth ribbon via InkEngine
    if (App.InkEngine && typeof App.InkEngine.drawCalligraphicRibbon === 'function') {
      App.InkEngine.drawCalligraphicRibbon(ctx, pts, baseW, ink, { monoline: false });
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
    let prevMidX = pts[0];
    let prevMidY = pts[1];

    for (let i = 1; i < n; i++) {
      const cx = pts[i * 3], cy = pts[i * 3 + 1], cp = pts[i * 3 + 2] || 0.55;
      let nextMidX, nextMidY;
      if (i < n - 1) {
        nextMidX = (cx + pts[(i + 1) * 3]) * 0.5;
        nextMidY = (cy + pts[(i + 1) * 3 + 1]) * 0.5;
      } else {
        nextMidX = cx;
        nextMidY = cy;
      }

      // Subtle natural start/end taper so stroke tips look like real gel ink
      let taper = 1.0;
      if (i === 1) taper = 0.86;
      else if (i === n - 1) taper = 0.82;
      else if (i === n - 2) taper = 0.91;

      const targetW = Math.max(0.85, baseW * (0.50 + 0.68 * cp) * taper);
      const dist = Math.hypot(nextMidX - prevMidX, nextMidY - prevMidY);
      const subSteps = dist > 10 ? 3 : (dist > 4 ? 2 : 1);

      let sx0 = prevMidX, sy0 = prevMidY;
      for (let s = 1; s <= subSteps; s++) {
        const t = s / subSteps;
        const inv = 1 - t;
        // Quadratic Bézier evaluation B(t) from prevMid -> control(cx,cy) -> nextMid
        const sx1 = inv * inv * prevMidX + 2 * inv * t * cx + t * t * nextMidX;
        const sy1 = inv * inv * prevMidY + 2 * inv * t * cy + t * t * nextMidY;
        curW = curW * 0.72 + targetW * 0.28;

        ctx.lineWidth = curW;
        ctx.beginPath();
        ctx.moveTo(sx0, sy0);
        ctx.lineTo(sx1, sy1);
        ctx.stroke();

        sx0 = sx1;
        sy0 = sy1;
      }

      prevMidX = nextMidX;
      prevMidY = nextMidY;
    }

    ctx.restore();
  }

  function redrawBakedCanvas(canvas, strokes, isDimPaper, logicalW, logicalH) {
    if (!canvas) return;
    const W = logicalW || DEFAULT_W;
    const H = logicalH || DEFAULT_H;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(canvas.width / W, canvas.height / H);
    const list = strokes || [];
    for (let i = 0; i < list.length; i++) {
      drawStroke(ctx, list[i], isDimPaper);
    }
    ctx.restore();
  }

  function commitStrokeToCanvas(canvas, st, isDimPaper, logicalW, logicalH) {
    if (!canvas || !st) return;
    const W = logicalW || DEFAULT_W;
    const H = logicalH || DEFAULT_H;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(canvas.width / W, canvas.height / H);
    drawStroke(ctx, st, isDimPaper);
    ctx.restore();
  }

  function clearCanvasFast(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  /* ---------- Render Full Page Snapshot (for Grading Room & PNG Download) ---------- */
  function renderPageToDataUrl(page, paperMode) {
    const dims = getPageDims(page);
    const dpr = 1.5; // Crisp high-res proof snapshot for grading & PNG export
    const off = document.createElement('canvas');
    off.width = Math.round(dims.w * dpr);
    off.height = Math.round(dims.h * dpr);
    const ctx = off.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);
    drawPaperBackground(ctx, (page && page.paper) || 'lined', paperMode, dims.w, dims.h);
    ctx.restore();

    const ink = document.createElement('canvas');
    ink.width = off.width;
    ink.height = off.height;
    redrawBakedCanvas(ink, (page && page.strokes) || [], isDimPaperMode(paperMode), dims.w, dims.h);
    ctx.drawImage(ink, 0, 0);
    return off.toDataURL('image/png');
  }

  function getProblemPageSnapshots(examId, probNum, paperMode) {
    if (typeof activeFlushFn === 'function') { try { activeFlushFn(); } catch (e) {} }
    const all = loadAll();
    const exam = all[examId];
    if (!exam || !exam[probNum] || !Array.isArray(exam[probNum].pages)) return [];
    const snaps = [];
    exam[probNum].pages.forEach(function (pg, idx) {
      const inkCount = countVisibleStrokes(pg);
      if (inkCount > 0) {
        snaps.push({
          pageNum: idx + 1,
          strokes: inkCount,
          dataUrl: renderPageToDataUrl(pg, paperMode)
        });
      }
    });
    return snaps;
  }

  /* ---------- HTML Template Builder ---------- */
  function buildMarkup(examId, probNum, activePageIdx) {
    const doc = getProblemDoc(examId, probNum);
    const pIdx = Math.max(0, Math.min(doc.pages.length - 1, activePageIdx || 0));
    const page = doc.pages[pIdx];
    const dims = getPageDims(page);
    const pattern = page.paper || 'lined';
    const isEraser = toolState.tool === 'eraser';

    let h = '<div class="er-hw-shell ' + (toolState.expanded ? 'expanded' : '') + '" id="er-hw-shell">';

    // Toolbar row 1: Pens + Quick 'Gôm' + Colors + Widths + Actions
    h += '  <div class="er-hw-toolbar">';
    h += '    <div class="er-hw-group" role="group" aria-label="Công cụ viết tay">';
    h += toolBtn('pen', 'Bút mực', 'Bút mực Gel thanh đậm mượt mà', '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.5 7.5"/>');
    h += toolBtn('fine', 'Nét đều', 'Bút kỹ thuật nét đều sắc nét', '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>');
    h += toolBtn('hi', 'Dạ quang', 'Bút tô sáng công thức quan trọng', '<path d="M9 11l-6 6v3h9l3-3"/><path d="M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>');
    h += toolBtn('line', 'Thước', 'Kẻ đoạn thẳng, trục phân số', '<line x1="4" y1="20" x2="20" y2="4"/>');
    h += toolBtn('arrow', 'Vectơ', 'Vẽ tia, trục tọa độ & vectơ', '<line x1="4" y1="19" x2="20" y2="5"/><polyline points="11 5 20 5 20 14"/>');
    h += toolBtn('eraser', 'Gôm', 'Gôm xóa nhanh (Phím E · Đầu tẩy hoặc nút phụ trên bút điện tử)', '<path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.6 2.6c.8-.8 2-.8 2.8 0L21.4 7.6c.8.8.8 2 0 2.8L12 19.8"/>', 'er-hw-tool-gom');
    h += '    </div>';

    // Dual Gôm Mode Sub-switch (Gôm nét vs Gôm điểm)
    h += '    <div class="er-hw-group er-hw-gom-modes" role="group" aria-label="Chế độ Gôm">';
    h += '      <button type="button" class="er-hw-gmode ' + (toolState.eraserMode === 'stroke' ? 'active' : '') + '" data-hw-emode="stroke" title="Gôm nét: Chạm/lướt để xóa tức thì cả nét chữ hoặc ký hiệu">Gôm nét</button>';
    h += '      <button type="button" class="er-hw-gmode ' + (toolState.eraserMode === 'pixel' ? 'active' : '') + '" data-hw-emode="pixel" title="Gôm điểm: Xóa từng phần chi tiết của nét vẽ">Gôm điểm</button>';
    h += '    </div>';

    h += '    <div class="er-hw-group" role="group" aria-label="Màu mực">';
    INK_COLORS.forEach(function (c) {
      const act = toolState.color.toLowerCase() === c.hex.toLowerCase();
      h += '<button type="button" class="er-hw-color ' + (act ? 'active' : '') + '" data-hw-color="' + c.hex + '" title="' + c.label + '" style="--swatch:' + c.hex + '"></button>';
    });
    h += '    </div>';

    h += '    <div class="er-hw-group" role="group" aria-label="Cỡ nét">';
    WIDTH_PRESETS.forEach(function (w) {
      const act = Math.abs(toolState.width - w.val) < 0.08;
      h += '<button type="button" class="er-hw-width ' + (act ? 'active' : '') + '" data-hw-width="' + w.val + '" title="Cỡ ' + w.label + '"><i style="width:' + Math.round(w.val * 3.1) + 'px;height:' + Math.round(w.val * 2.1) + 'px"></i></button>';
    });
    h += '    </div>';

    h += '    <div class="er-hw-group er-hw-actions">';
    h += '      <button type="button" class="er-hw-act er-hw-beauty ' + ((App.InkEngine && App.InkEngine.getBeautyLevel() !== 'off') ? 'active' : '') + '" id="er-hw-beauty" title="Tự động chống rung và làm đẹp nét chữ (Cao / Chuẩn / Tắt)">' + (App.InkEngine ? App.InkEngine.getBeautyMeta().label : 'Đẹp nét: Cao') + '</button>';
    h += '      <button type="button" class="er-hw-act ' + (toolState.penOnly ? 'active' : '') + '" id="er-hw-palm" title="Chống tì tay trên màn hình cảm ứng: Khi bật, chỉ nhận Bút điện tử/Chuột để viết, dùng ngón tay để cuộn giấy">' + (toolState.penOnly ? 'Chỉ Bút: BẬT' : 'Chống tì tay') + '</button>';
    h += '      <button type="button" class="er-hw-act" id="er-hw-undo" title="Hoàn tác (Ctrl+Z)">↺</button>';
    h += '      <button type="button" class="er-hw-act" id="er-hw-redo" title="Làm lại (Ctrl+Y)">↻</button>';
    h += '      <button type="button" class="er-hw-act danger" id="er-hw-clear" title="Xóa toàn bộ mực trang này">Xóa trang</button>';
    h += '      <button type="button" class="er-hw-act" id="er-hw-export" title="Tải ảnh trang viết tay (.png)">PNG</button>';
    h += '      <button type="button" class="er-hw-act ' + (toolState.expanded ? 'active' : '') + '" id="er-hw-expand" title="Phóng rộng tối đa trang giấy viết tay">' + (toolState.expanded ? 'Thu gọn' : 'Phóng giấy') + '</button>';
    h += '    </div>';
    h += '  </div>';

    // Toolbar row 2: Page tabs + Paper style
    h += '  <div class="er-hw-subbar">';
    h += '    <div class="er-hw-pages" id="er-hw-pages">';
    doc.pages.forEach(function (pg, i) {
      const cnt = countVisibleStrokes(pg);
      h += '<button type="button" class="er-hw-ptab ' + (i === pIdx ? 'active' : '') + '" data-hw-page="' + i + '">Trang ' + (i + 1) + (cnt > 0 ? ' <small>(' + cnt + ')</small>' : '') + '</button>';
    });
    h += '      <button type="button" class="er-hw-ptab add" id="er-hw-add-page" title="Thêm trang giấy thi mới">+ Trang</button>';
    if (doc.pages.length > 1) {
      h += '      <button type="button" class="er-hw-ptab del" id="er-hw-del-page" title="Xóa trang hiện tại">× Xóa</button>';
    }
    h += '    </div>';

    h += '    <div class="er-hw-patterns" role="group" aria-label="Kiểu giấy">';
    PAPER_PATTERNS.forEach(function (pt) {
      h += '<button type="button" class="er-hw-pat ' + (pt.id === pattern ? 'active' : '') + '" data-hw-pat="' + pt.id + '">' + pt.label + '</button>';
    });
    h += '    </div>';
    h += '  </div>';

    // Paper Stage (3-Layer High-DPI Canvas + GPU Hover Cursor Ring + Floating Quick 'Gôm' Dock)
    h += '  <div class="er-hw-viewport" id="er-hw-viewport">';
    h += '    <div class="er-hw-sheet" id="er-hw-sheet" data-paper="' + pattern + '" style="aspect-ratio:' + dims.w + ' / ' + dims.h + '">';
    h += '      <canvas class="er-hw-bg-canvas" id="er-hw-bg-canvas"></canvas>';
    h += '      <canvas class="er-hw-ink-canvas" id="er-hw-ink-canvas"></canvas>';
    h += '      <canvas class="er-hw-live-canvas" id="er-hw-live-canvas"></canvas>';
    h += '      <div class="er-hw-cursor" id="er-hw-cursor" aria-hidden="true"></div>';
    h += '      <div class="er-hw-empty-hint" id="er-hw-empty-hint">Viết tay mượt với <strong>Bút mực Gel</strong> · Bấm nút phụ / đầu tẩy trên <strong>bút điện tử</strong> hoặc nút <strong>Gôm</strong> góc phải để xóa nhanh</div>';
    h += '    </div>';

    // Floating Quick Stylus 'Gôm' Dock (Thumb / Pen-tip accessible in bottom-right)
    h += '    <div class="er-hw-float-dock" id="er-hw-float-dock" aria-label="Thao tác Gôm nhanh cho bút điện tử">';
    h += '      <button type="button" class="er-hw-fab-gom ' + (isEraser ? 'active' : '') + '" id="er-hw-quick-gom" title="Chuyển nhanh Gôm ↔ Bút (Phím E · Hoặc giữ nút phụ trên bút điện tử)">';
    h += '        <svg viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M20 20H7L3 16c-.8-.8-.8-2 0-2.8L13.6 2.6c.8-.8 2-.8 2.8 0L21.4 7.6c.8.8.8 2 0 2.8L12 19.8"/></svg>';
    h += '        <span id="er-hw-quick-gom-lbl">' + (isEraser ? 'Đang dùng Gôm · Về Bút' : 'Gôm') + '</span>';
    h += '      </button>';
    h += '      <button type="button" class="er-hw-fab-sub" id="er-hw-quick-emode" title="Đổi kiểu Gôm: Gôm nét (xóa cả nét) ↔ Gôm điểm (xóa chi tiết)">' + (toolState.eraserMode === 'stroke' ? 'Nét' : 'Điểm') + '</button>';
    h += '      <button type="button" class="er-hw-fab-sub" id="er-hw-quick-undo" title="Hoàn tác nhanh (Ctrl+Z)">↺</button>';
    h += '    </div>';

    h += '  </div>';
    h += '</div>';
    return h;
  }

  function toolBtn(id, label, title, pathSvg, extraCls) {
    const act = toolState.tool === id;
    return '<button type="button" class="er-hw-tool ' + (extraCls || '') + (act ? ' active' : '') + '" data-hw-tool="' + id + '" title="' + (title || label) + '">' +
      '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">' + pathSvg + '</svg>' +
      '<span>' + label + '</span>' +
      '</button>';
  }

  /* ---------- Interactive Canvas Binder ---------- */
  function unmount() {
    document.body.classList.remove('er-hw-is-expanded');
    if (typeof activeFlushFn === 'function') {
      try { activeFlushFn(); } catch (e) {}
      activeFlushFn = null;
    }
    if (typeof activeCleanup === 'function') {
      try { activeCleanup(); } catch (e) {}
      activeCleanup = null;
    }
  }

  function mount(hostEl, opts) {
    unmount();
    if (!hostEl) return;
    opts = opts || {};

    const examId = opts.examId;
    const probNum = opts.probNum;
    const onChange = typeof opts.onChange === 'function' ? opts.onChange : function () {};
    const getPaperMode = typeof opts.getPaperTone === 'function'
      ? opts.getPaperTone
      : function () { return (typeof opts.isDimPaper === 'function' && opts.isDimPaper()) ? 'dim' : 'cream'; };
    const getDimPaper = function () { return isDimPaperMode(getPaperMode()); };

    let activePageIdx = Math.max(0, opts.pageIdx || 0);
    let doc = getProblemDoc(examId, probNum);
    if (activePageIdx >= doc.pages.length) activePageIdx = doc.pages.length - 1;

    // Action-based Undo/Redo stacks per page supporting both Ink addition and Stroke-Eraser removal!
    const undoStacks = {};
    const redoStacks = {};

    hostEl.innerHTML = buildMarkup(examId, probNum, activePageIdx);
    document.body.classList.toggle('er-hw-is-expanded', Boolean(toolState.expanded));

    const shell = hostEl.querySelector('#er-hw-shell');
    const bgCanvas = hostEl.querySelector('#er-hw-bg-canvas');
    const inkCanvas = hostEl.querySelector('#er-hw-ink-canvas');
    const liveCanvas = hostEl.querySelector('#er-hw-live-canvas');
    const cursorEl = hostEl.querySelector('#er-hw-cursor');
    const sheetEl = hostEl.querySelector('#er-hw-sheet');
    const hintEl = hostEl.querySelector('#er-hw-empty-hint');
    const quickGomBtn = hostEl.querySelector('#er-hw-quick-gom');
    const quickGomLbl = hostEl.querySelector('#er-hw-quick-gom-lbl');
    const quickEmodeBtn = hostEl.querySelector('#er-hw-quick-emode');

    let drawing = false;
    let activePointerId = null;
    let liveStroke = null;
    let tempHardwareEraser = false; // True while stylus tail eraser / barrel button / Alt is held
    let strokeEraseBatch = null;    // Collects strokes removed in a single 'Gôm nét' swipe
    let lastPtX = 0, lastPtY = 0, lastPtTime = 0, smoothSpeed = 0.4, smoothPressure = 0.55;
    let lastPenTimestamp = 0;       // Smart automatic palm rejection when hardware pen is active
    let cachedRect = null;
    let rafLiveId = null;
    const liveCtx = liveCanvas.getContext('2d');
    // O(1) incremental live calligraphy, One-Euro stabilizer & debounced zero-stutter save
    let inkFilter = null;
    let liveDrawer = null;
    let gotRawInStroke = false;
    let saveTimer = null;
    let dirtyUnsaved = false;
    let liveScaleX = 1;
    let liveScaleY = 1;
    let liveLastMidX = 0;
    let liveLastMidY = 0;
    let liveCurW = 2.9;
    let liveColor = '#1842a8';
    let curStyleKey = '';

    function getCurrentPage() {
      return doc.pages[activePageIdx];
    }

    function getLogicalDims() {
      return getPageDims(getCurrentPage());
    }

    function getEffectiveTool(hwOverride) {
      if (hwOverride || tempHardwareEraser) return 'eraser';
      return toolState.tool;
    }

    function isHardwareEraserEvent(e) {
      // W3C Pointer Events for electronic pens:
      // button === 5 or buttons & 32 -> Stylus tail eraser end
      // button === 2 or buttons & 2  -> Stylus barrel side button (or right-click hold)
      // Alt key held                 -> Keyboard quick-erase modifier
      const btns = e.buttons || 0;
      if (e.button === 5 || (btns & 32) !== 0) return true;
      if (e.button === 2 || (btns & 2) !== 0) return true;
      if (e.altKey) return true;
      return false;
    }

    function syncToolUI() {
      const effEraser = toolState.tool === 'eraser' || tempHardwareEraser;
      hostEl.querySelectorAll('[data-hw-tool]').forEach(function (b) {
        const id = b.dataset.hwTool;
        b.classList.toggle('active', effEraser ? id === 'eraser' : id === toolState.tool);
      });
      hostEl.querySelectorAll('[data-hw-emode]').forEach(function (b) {
        b.classList.toggle('active', b.dataset.hwEmode === toolState.eraserMode);
      });
      if (quickGomBtn) quickGomBtn.classList.toggle('active', effEraser);
      if (quickGomLbl) {
        quickGomLbl.textContent = tempHardwareEraser
          ? 'Gôm bút điện tử'
          : (effEraser ? 'Đang Gôm · Về Bút' : 'Gôm');
      }
      if (quickEmodeBtn) {
        quickEmodeBtn.textContent = toolState.eraserMode === 'stroke' ? 'Nét' : 'Điểm';
      }
      if (liveCanvas) {
        liveCanvas.setAttribute('data-tool', effEraser ? 'eraser' : toolState.tool);
        liveCanvas.classList.toggle('pen-only', Boolean(toolState.penOnly));
      }
    }

    function setActiveTool(newTool) {
      if (newTool !== 'eraser' && (newTool === 'pen' || newTool === 'fine' || newTool === 'hi' || newTool === 'line' || newTool === 'arrow')) {
        toolState.lastDrawTool = newTool;
      }
      toolState.tool = newTool;
      syncToolUI();
    }

    function toggleQuickGom() {
      if (toolState.tool === 'eraser') {
        toolState.tool = toolState.lastDrawTool || 'pen';
      } else {
        toolState.lastDrawTool = toolState.tool;
        toolState.tool = 'eraser';
      }
      syncToolUI();
    }

    function updateHintVisibility() {
      if (!hintEl) return;
      const pg = getCurrentPage();
      const hasInk = countVisibleStrokes(pg) > 0;
      hintEl.classList.toggle('hidden', hasInk || Boolean(liveStroke));
    }

    function syncUndoRedoBtns() {
      const undoBtn = hostEl.querySelector('#er-hw-undo');
      const quickUndoBtn = hostEl.querySelector('#er-hw-quick-undo');
      const redoBtn = hostEl.querySelector('#er-hw-redo');
      const pg = getCurrentPage();
      const uStack = undoStacks[activePageIdx];
      // Can undo if action stack has items OR page has legacy saved strokes
      const canUndo = (uStack && uStack.length > 0) || Boolean(pg && pg.strokes && pg.strokes.length > 0);
      if (undoBtn) undoBtn.disabled = !canUndo;
      if (quickUndoBtn) quickUndoBtn.disabled = !canUndo;
      const rStack = redoStacks[activePageIdx] || [];
      if (redoBtn) redoBtn.disabled = !rStack.length;
    }

    function refreshAllCanvas() {
      if (!bgCanvas || !inkCanvas || !liveCanvas) return;
      const paperMode = getPaperMode();
      const isDim = isDimPaperMode(paperMode);
      const isPerf = document.body.classList.contains('perf-mode');
      const dims = getLogicalDims();
      const dpr = isPerf ? 1.15 : Math.min(window.devicePixelRatio || 1, 1.75);
      const targetW = Math.round(dims.w * dpr);
      const targetH = Math.round(dims.h * dpr);

      [bgCanvas, inkCanvas, liveCanvas].forEach(function (cv) {
        if (cv.width !== targetW || cv.height !== targetH) {
          cv.width = targetW;
          cv.height = targetH;
        }
      });
      liveScaleX = targetW / dims.w;
      liveScaleY = targetH / dims.h;

      if (sheetEl) {
        sheetEl.style.aspectRatio = dims.w + ' / ' + dims.h;
        sheetEl.setAttribute('data-paper', (getCurrentPage() && getCurrentPage().paper) || 'lined');
        sheetEl.setAttribute('data-tone', paperMode === 'bright' ? 'bright' : (isDim ? 'dim' : 'cream'));
      }

      const bgCtx = bgCanvas.getContext('2d');
      bgCtx.save();
      bgCtx.setTransform(1, 0, 0, 1, 0, 0);
      bgCtx.scale(targetW / dims.w, targetH / dims.h);
      drawPaperBackground(bgCtx, (getCurrentPage() && getCurrentPage().paper) || 'lined', paperMode, dims.w, dims.h);
      bgCtx.restore();

      redrawBakedCanvas(inkCanvas, (getCurrentPage() && getCurrentPage().strokes) || [], isDim, dims.w, dims.h);
      clearCanvasFast(liveCanvas);
      if (liveStroke) {
        commitStrokeToCanvas(liveCanvas, liveStroke, isDim, dims.w, dims.h);
      }

      cachedRect = null;
      updateHintVisibility();
      syncUndoRedoBtns();
      syncToolUI();
    }

    function renderLiveFrame() {
      rafLiveId = null;
      if (!liveCanvas) return;
      clearCanvasFast(liveCanvas);
      if (liveStroke && liveStroke.t !== 'eraser') {
        const dims = getLogicalDims();
        commitStrokeToCanvas(liveCanvas, liveStroke, Boolean(getDimPaper()), dims.w, dims.h);
      }
    }

    function scheduleLiveRender() {
      if (rafLiveId === null) {
        rafLiveId = requestAnimationFrame(renderLiveFrame);
      }
    }

    function drawLiveDotFast(rx, ry, pr, st) {
      const baseW = st.w || 2.9;
      liveColor = resolveInkColor(st.c || '#1842a8', Boolean(getDimPaper()));
      if (App.InkEngine && typeof App.InkEngine.createLiveDrawer === 'function') {
        liveDrawer = App.InkEngine.createLiveDrawer(liveCtx, baseW, liveColor, st.t === 'pen');
        liveDrawer.begin(rx, ry, pr, liveScaleX, liveScaleY);
        return;
      }
      liveDrawer = null;
      liveCurW = baseW * (st.t === 'fine' ? 0.92 : (0.52 + 0.66 * (pr || 0.55)));
      liveLastMidX = rx;
      liveLastMidY = ry;
      liveCtx.setTransform(liveScaleX, 0, 0, liveScaleY, 0, 0);
      liveCtx.fillStyle = liveColor;
      liveCtx.strokeStyle = liveColor;
      liveCtx.lineCap = 'round';
      liveCtx.lineJoin = 'round';
      liveCtx.beginPath();
      liveCtx.arc(rx, ry, Math.max(0.85, liveCurW * 0.5), 0, Math.PI * 2);
      liveCtx.fill();
    }

    function drawIncrementalLiveSegFast(cx, cy, cp, nx, ny, st) {
      if (liveDrawer) {
        liveDrawer.extend(cx, cy, cp, nx, ny, liveScaleX, liveScaleY);
        return;
      }
      const baseW = st.w || 2.9;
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
    }

    function updateCursorRing(e, visible) {
      if (!cursorEl || !liveCanvas) return;
      const isEr = visible ? (getEffectiveTool(isHardwareEraserEvent(e)) === 'eraser') : false;
      if (!visible || (drawing && !isEr)) {
        if (curStyleKey !== 'hidden') {
          cursorEl.classList.remove('visible');
          curStyleKey = 'hidden';
        }
        return;
      }
      const rect = cachedRect || liveCanvas.getBoundingClientRect();
      if (!rect || rect.width < 10) return;
      const cssX = e.clientX - rect.left;
      const cssY = e.clientY - rect.top;
      if (cssX < 0 || cssY < 0 || cssX > rect.width || cssY > rect.height) {
        if (curStyleKey !== 'hidden') {
          cursorEl.classList.remove('visible');
          curStyleKey = 'hidden';
        }
        return;
      }
      const dims = getLogicalDims();
      const scale = rect.width / dims.w;
      const logicalDiam = isEr
        ? (toolState.eraserMode === 'stroke' ? Math.max(18, toolState.width * 5.2) : toolState.width * 6.0)
        : Math.max(4, toolState.width * 1.2);
      const pxSize = Math.max(5, Math.round(logicalDiam * scale));
      const nextKey = (isEr ? 'E' : 'P') + '|' + pxSize;

      if (nextKey !== curStyleKey) {
        curStyleKey = nextKey;
        cursorEl.style.width = pxSize + 'px';
        cursorEl.style.height = pxSize + 'px';
        cursorEl.classList.toggle('is-eraser', isEr);
        cursorEl.classList.add('visible');
      }
      cursorEl.style.transform = 'translate3d(' + (cssX - pxSize * 0.5).toFixed(1) + 'px,' + (cssY - pxSize * 0.5).toFixed(1) + 'px,0)';
    }

    function updatePageTabsUI() {
      const wrap = hostEl.querySelector('#er-hw-pages');
      if (!wrap) return;
      let pHtml = '';
      doc.pages.forEach(function (pg, i) {
        const cnt = countVisibleStrokes(pg);
        pHtml += '<button type="button" class="er-hw-ptab ' + (i === activePageIdx ? 'active' : '') + '" data-hw-page="' + i + '">Trang ' + (i + 1) + (cnt > 0 ? ' <small>(' + cnt + ')</small>' : '') + '</button>';
      });
      pHtml += '<button type="button" class="er-hw-ptab add" id="er-hw-add-page" title="Thêm trang giấy thi mới">+ Trang</button>';
      if (doc.pages.length > 1) {
        pHtml += '<button type="button" class="er-hw-ptab del" id="er-hw-del-page" title="Xóa trang hiện tại">× Xóa</button>';
      }
      wrap.innerHTML = pHtml;
      bindPageTabEvents();
    }

    function updateActivePageBadgeInPlace() {
      const tab = hostEl.querySelector('[data-hw-page="' + activePageIdx + '"]');
      if (!tab) return;
      const cnt = countVisibleStrokes(getCurrentPage());
      let small = tab.querySelector('small');
      if (cnt > 0) {
        if (!small) {
          small = document.createElement('small');
          tab.appendChild(document.createTextNode(' '));
          tab.appendChild(small);
        }
        small.textContent = '(' + cnt + ')';
      } else if (small) {
        small.remove();
      }
    }

    function flushPendingSave(skipTabsRebuild) {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      if (!dirtyUnsaved) return;
      dirtyUnsaved = false;
      const ts = saveProblemDoc(examId, probNum, doc);
      if (!skipTabsRebuild) updateActivePageBadgeInPlace();
      onChange(getProblemStats(examId, probNum), ts, activePageIdx);
    }

    function scheduleSaveAndNotify() {
      dirtyUnsaved = true;
      updateActivePageBadgeInPlace();
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        saveTimer = null;
        if (!dirtyUnsaved) return;
        dirtyUnsaved = false;
        const ts = saveProblemDoc(examId, probNum, doc);
        onChange(getProblemStats(examId, probNum), ts, activePageIdx);
      }, 320);
    }

    function notifySaved(ts) {
      if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
      dirtyUnsaved = false;
      updatePageTabsUI();
      onChange(getProblemStats(examId, probNum), ts, activePageIdx);
    }

    function getRawLogicalCoords(ev) {
      const rect = cachedRect || (cachedRect = liveCanvas.getBoundingClientRect());
      const dims = getLogicalDims();
      const x = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * dims.w;
      const y = ((ev.clientY - rect.top) / Math.max(1, rect.height)) * dims.h;
      return [
        Math.max(0, Math.min(dims.w, x)),
        Math.max(0, Math.min(dims.h, y))
      ];
    }

    function computeDynamicPressure(ev, dist, dtMs, isPenDevice) {
      const hasRealPenPressure = isPenDevice && typeof ev.pressure === 'number' && ev.pressure > 0 && Math.abs(ev.pressure - 0.5) > 0.015;
      if (hasRealPenPressure) {
        const target = Math.max(0.18, Math.min(1.0, ev.pressure));
        smoothPressure = smoothPressure * 0.55 + target * 0.45;
      } else {
        // Natural velocity-based calligraphic feel for mouse, touch & constant-pressure pens
        const speed = dtMs > 0 ? (dist / dtMs) : 0.35; // logical px per ms
        smoothSpeed = smoothSpeed * 0.72 + speed * 0.28;
        const velFactor = Math.max(0.28, Math.min(0.88, 0.80 - smoothSpeed * 0.26));
        smoothPressure = smoothPressure * 0.65 + velFactor * 0.35;
      }
      return Math.round(smoothPressure * 100) / 100;
    }

    function applyStrokeEraserAt(ax, ay, bx, by) {
      const pg = getCurrentPage();
      if (!pg || !Array.isArray(pg.strokes) || !pg.strokes.length) return;
      const radius = Math.max(9, toolState.width * 2.6);
      let removedAny = false;
      for (let i = pg.strokes.length - 1; i >= 0; i--) {
        const st = pg.strokes[i];
        if (st && st.t !== 'eraser' && strokeHitsCapsule(st, ax, ay, bx, by, radius)) {
          const removed = pg.strokes.splice(i, 1)[0];
          if (strokeEraseBatch) {
            strokeEraseBatch.push({ idx: i, stroke: removed });
          }
          removedAny = true;
        }
      }
      if (removedAny) {
        const dims = getLogicalDims();
        redrawBakedCanvas(inkCanvas, pg.strokes, Boolean(getDimPaper()), dims.w, dims.h);
        updateHintVisibility();
      }
    }

    function pushUndoAction(act) {
      if (!undoStacks[activePageIdx]) undoStacks[activePageIdx] = [];
      undoStacks[activePageIdx].push(act);
      redoStacks[activePageIdx] = [];
    }

    function shouldRejectPalmTouch(e) {
      if (e.pointerType !== 'touch') return false;
      if (toolState.penOnly) return true;
      // Automatic palm rejection if an active electronic pen was used within the last 1800ms
      if (Date.now() - lastPenTimestamp < 1800) return true;
      return false;
    }

    function onPointerDown(e) {
      if (e.pointerType === 'pen') {
        lastPenTimestamp = Date.now();
      } else if (shouldRejectPalmTouch(e)) {
        return; // Let browser scroll or ignore palm contact
      }

      const hwErase = isHardwareEraserEvent(e);
      if (e.pointerType === 'mouse' && e.button !== 0 && !hwErase) return;

      e.preventDefault();
      cachedRect = liveCanvas.getBoundingClientRect();
      drawing = true;
      activePointerId = e.pointerId;
      tempHardwareEraser = hwErase;
      if (tempHardwareEraser) syncToolUI();

      try { liveCanvas.setPointerCapture(e.pointerId); } catch (err) {}

      const raw = getRawLogicalCoords(e);
      const rx = Math.round(raw[0] * 10) / 10;
      const ry = Math.round(raw[1] * 10) / 10;
      lastPtX = rx;
      lastPtY = ry;
      lastPtTime = e.timeStamp || performance.now();
      smoothSpeed = 0.3;
      smoothPressure = (e.pointerType === 'pen' && e.pressure > 0) ? e.pressure : 0.58;
      gotRawInStroke = false;

      updateCursorRing(e, true);
      const effTool = getEffectiveTool(hwErase);

      if (effTool === 'eraser' && toolState.eraserMode === 'stroke') {
        liveStroke = null;
        liveDrawer = null;
        inkFilter = null;
        strokeEraseBatch = [];
        applyStrokeEraserAt(rx, ry, rx, ry);
        return;
      }

      strokeEraseBatch = null;
      const isHi = effTool === 'hi';
      const isInkTool = effTool === 'pen' || effTool === 'fine';
      let startPt = { x: rx, y: ry, p: Math.round(smoothPressure * 100) / 100 };
      if (isInkTool && App.InkEngine && typeof App.InkEngine.createFilter === 'function') {
        inkFilter = App.InkEngine.createFilter();
        startPt = inkFilter.reset(rx, ry, lastPtTime, smoothPressure);
      } else {
        inkFilter = null;
      }

      liveStroke = {
        t: effTool,
        c: isHi ? '#f5c542' : toolState.color,
        w: toolState.width,
        p: [startPt.x, startPt.y, startPt.p]
      };

      if (effTool === 'eraser') {
        // Pixel eraser previews directly onto inkCanvas for true WYSIWYG erase
        const dims = getLogicalDims();
        commitStrokeToCanvas(inkCanvas, liveStroke, Boolean(getDimPaper()), dims.w, dims.h);
      } else if (isInkTool) {
        drawLiveDotFast(startPt.x, startPt.y, startPt.p, liveStroke);
      } else {
        liveDrawer = null;
        renderLiveFrame();
      }
      updateHintVisibility();
    }

    function processMoveEvents(e) {
      updateCursorRing(e, true);

      const rawEvents = (typeof e.getCoalescedEvents === 'function') ? e.getCoalescedEvents() : null;
      const events = (rawEvents && rawEvents.length > 0) ? rawEvents : [e];
      const effTool = getEffectiveTool(false);
      const isPenDev = e.pointerType === 'pen';

      // 'Gôm nét' fast stroke-erasing across all coalesced samples
      if (effTool === 'eraser' && toolState.eraserMode === 'stroke') {
        for (let i = 0; i < events.length; i++) {
          const c = getRawLogicalCoords(events[i]);
          applyStrokeEraserAt(lastPtX, lastPtY, c[0], c[1]);
          lastPtX = c[0];
          lastPtY = c[1];
        }
        return;
      }

      if (!liveStroke) return;

      if (liveStroke.t === 'line' || liveStroke.t === 'arrow') {
        const c = getRawLogicalCoords(e);
        const rx = Math.round(c[0] * 10) / 10;
        const ry = Math.round(c[1] * 10) / 10;
        liveStroke.p = [liveStroke.p[0], liveStroke.p[1], liveStroke.p[2], rx, ry, 0.6];
        scheduleLiveRender();
        return;
      }

      // Ultra-snappy O(1) incremental live calligraphy via One-Euro stabilizer
      const isFastInk = liveStroke.t === 'pen' || liveStroke.t === 'fine';
      const minStepSq = 0.25; // 0.5 logical px
      let addedPoint = false;

      if (isFastInk && !liveDrawer) {
        liveCtx.setTransform(liveScaleX, 0, 0, liveScaleY, 0, 0);
        liveCtx.strokeStyle = liveColor;
        liveCtx.lineCap = 'round';
        liveCtx.lineJoin = 'round';
      }

      for (let i = 0; i < events.length; i++) {
        const ev = events[i];
        const raw = getRawLogicalCoords(ev);
        const nowT = ev.timeStamp || performance.now();
        let rx, ry, pr;
        if (isFastInk && inkFilter) {
          const sm = inkFilter.sample(raw[0], raw[1], nowT, ev);
          rx = sm.x; ry = sm.y; pr = sm.p;
          const dx = rx - lastPtX, dy = ry - lastPtY;
          if (dx * dx + dy * dy < minStepSq) continue;
        } else {
          const smoothAlpha = isPenDev ? 0.80 : 0.72;
          const sx = lastPtX + (raw[0] - lastPtX) * smoothAlpha;
          const sy = lastPtY + (raw[1] - lastPtY) * smoothAlpha;
          const dx = sx - lastPtX, dy = sy - lastPtY;
          const distSq = dx * dx + dy * dy;
          if (distSq < minStepSq) continue;
          const dt = Math.max(1, nowT - lastPtTime);
          pr = computeDynamicPressure(ev, Math.sqrt(distSq), dt, isPenDev);
          rx = Math.round(sx * 10) / 10;
          ry = Math.round(sy * 10) / 10;
        }
        const pts = liveStroke.p;
        const len = pts.length;
        if (isFastInk && len >= 3) {
          drawIncrementalLiveSegFast(pts[len - 3], pts[len - 2], pts[len - 1], rx, ry, liveStroke);
        }
        pts.push(rx, ry, pr);
        lastPtX = rx;
        lastPtY = ry;
        lastPtTime = nowT;
        addedPoint = true;
      }

      if (!addedPoint) return;

      if (liveStroke.t === 'eraser') {
        // Incremental pixel-eraser segment directly on inkCanvas (zero full-page redraw!)
        const n = Math.floor(liveStroke.p.length / 3);
        if (n >= 2) {
          const seg = {
            t: 'eraser',
            w: liveStroke.w,
            p: liveStroke.p.slice(Math.max(0, (n - 3) * 3))
          };
          const dims = getLogicalDims();
          commitStrokeToCanvas(inkCanvas, seg, Boolean(getDimPaper()), dims.w, dims.h);
        }
      } else if (!isFastInk) {
        scheduleLiveRender();
      }
    }

    function onPointerRawUpdate(e) {
      if (e.pointerType === 'pen') lastPenTimestamp = Date.now();
      if (!drawing || e.pointerId !== activePointerId) return;
      gotRawInStroke = true;
      processMoveEvents(e);
    }

    function onPointerMove(e) {
      if (e.pointerType === 'pen') lastPenTimestamp = Date.now();
      if (!drawing) {
        if (e.pointerType !== 'touch') {
          if (tempHardwareEraser && !isHardwareEraserEvent(e)) {
            tempHardwareEraser = false;
            syncToolUI();
          }
          updateCursorRing(e, true);
        }
        return;
      }
      if (e.pointerId !== activePointerId) return;
      e.preventDefault();
      if (gotRawInStroke) return; // Already fed at higher-frequency pointerrawupdate!
      processMoveEvents(e);
    }

    function finishStroke(e) {
      if (!drawing) return;
      if (e && activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
      drawing = false;
      gotRawInStroke = false;
      inkFilter = null;
      liveDrawer = null;

      if (rafLiveId !== null) {
        cancelAnimationFrame(rafLiveId);
        rafLiveId = null;
      }

      try {
        if (activePointerId !== null && liveCanvas.hasPointerCapture && liveCanvas.hasPointerCapture(activePointerId)) {
          liveCanvas.releasePointerCapture(activePointerId);
        }
      } catch (err) {}
      activePointerId = null;

      const wasTempEraser = tempHardwareEraser;
      tempHardwareEraser = false;
      if (wasTempEraser) syncToolUI();

      const pg = getCurrentPage();
      const dims = getLogicalDims();
      let changed = false;

      if (strokeEraseBatch) {
        if (strokeEraseBatch.length > 0) {
          pushUndoAction({ type: 'remove', items: strokeEraseBatch });
          changed = true;
        }
        strokeEraseBatch = null;
      } else if (liveStroke) {
        // Corner-preserving post-stroke beautifier (<0.3ms) turns raw ink into silky calligraphy!
        if ((liveStroke.t === 'pen' || liveStroke.t === 'fine') && App.InkEngine && typeof App.InkEngine.beautifyPoints === 'function') {
          liveStroke.p = App.InkEngine.beautifyPoints(liveStroke.p);
        }
        liveStroke._bb = computeStrokeBBox(liveStroke);
        pg.strokes.push(liveStroke);
        pushUndoAction({ type: 'add', stroke: liveStroke });
        if (liveStroke.t === 'eraser') {
          redrawBakedCanvas(inkCanvas, pg.strokes, Boolean(getDimPaper()), dims.w, dims.h);
        } else {
          // O(1) instant bake of the single completed stroke!
          commitStrokeToCanvas(inkCanvas, liveStroke, Boolean(getDimPaper()), dims.w, dims.h);
        }
        clearCanvasFast(liveCanvas);
        liveStroke = null;
        changed = true;
      }

      if (changed) {
        // Debounced localStorage persistence + in-place badge update -> ZERO stutter between letters!
        updateHintVisibility();
        syncUndoRedoBtns();
        scheduleSaveAndNotify();
      } else {
        updateHintVisibility();
        syncUndoRedoBtns();
      }
    }

    function performUndo() {
      const pg = getCurrentPage();
      if (!pg) return;
      const uStack = undoStacks[activePageIdx];
      if (!redoStacks[activePageIdx]) redoStacks[activePageIdx] = [];

      if (uStack && uStack.length > 0) {
        const act = uStack.pop();
        if (act.type === 'add') {
          const idx = pg.strokes.lastIndexOf(act.stroke);
          if (idx !== -1) pg.strokes.splice(idx, 1);
          else pg.strokes.pop();
        } else if (act.type === 'remove') {
          // Restore erased strokes in reverse removal order (original ascending indices)
          for (let i = act.items.length - 1; i >= 0; i--) {
            const it = act.items[i];
            const ins = Math.min(pg.strokes.length, Math.max(0, it.idx));
            pg.strokes.splice(ins, 0, it.stroke);
          }
        }
        redoStacks[activePageIdx].push(act);
      } else if (pg.strokes && pg.strokes.length > 0) {
        // Fallback for strokes loaded from previous session before undoStack existed
        const popped = pg.strokes.pop();
        redoStacks[activePageIdx].push({ type: 'add', stroke: popped });
      } else {
        return;
      }

      const ts = saveProblemDoc(examId, probNum, doc);
      refreshAllCanvas();
      notifySaved(ts);
    }

    function performRedo() {
      const pg = getCurrentPage();
      const rStack = redoStacks[activePageIdx];
      if (!pg || !rStack || !rStack.length) return;
      if (!undoStacks[activePageIdx]) undoStacks[activePageIdx] = [];

      const act = rStack.pop();
      if (act.type === 'add') {
        pg.strokes.push(act.stroke);
      } else if (act.type === 'remove') {
        for (let i = 0; i < act.items.length; i++) {
          const target = act.items[i].stroke;
          const found = pg.strokes.indexOf(target);
          if (found !== -1) pg.strokes.splice(found, 1);
        }
      }
      undoStacks[activePageIdx].push(act);

      const ts = saveProblemDoc(examId, probNum, doc);
      refreshAllCanvas();
      notifySaved(ts);
    }

    function onKeyDown(e) {
      if (document.body.classList.contains('nb-is-open')) return;
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const key = String(e.key || '').toLowerCase();
      if ((e.ctrlKey || e.metaKey) && key === 'z' && !e.shiftKey) {
        e.preventDefault();
        performUndo();
      } else if ((e.ctrlKey || e.metaKey) && (key === 'y' || (e.shiftKey && key === 'z'))) {
        e.preventDefault();
        performRedo();
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey && key === 'e') {
        e.preventDefault();
        toggleQuickGom();
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey && key === 'b') {
        e.preventDefault();
        setActiveTool(toolState.lastDrawTool || 'pen');
      } else if (e.key === 'Escape' && toolState.expanded) {
        e.stopImmediatePropagation();
        toolState.expanded = false;
        document.body.classList.remove('er-hw-is-expanded');
        if (shell) shell.classList.remove('expanded');
        const exBtn = hostEl.querySelector('#er-hw-expand');
        if (exBtn) { exBtn.classList.remove('active'); exBtn.textContent = 'Phóng giấy'; }
        cachedRect = null;
      }
    }

    // Bind tool buttons
    hostEl.querySelectorAll('[data-hw-tool]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.dataset.hwTool;
        if (id === 'eraser' && toolState.tool === 'eraser') {
          // Clicking active 'Gôm' button again conveniently snaps back to Pen!
          setActiveTool(toolState.lastDrawTool || 'pen');
        } else {
          setActiveTool(id);
        }
      });
    });

    // Dual Eraser Mode buttons ('Gôm nét' vs 'Gôm điểm')
    hostEl.querySelectorAll('[data-hw-emode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toolState.eraserMode = btn.dataset.hwEmode === 'pixel' ? 'pixel' : 'stroke';
        setActiveTool('eraser');
      });
    });

    // Floating Quick Stylus 'Gôm' Dock
    if (quickGomBtn) {
      quickGomBtn.addEventListener('click', function () {
        toggleQuickGom();
      });
    }
    if (quickEmodeBtn) {
      quickEmodeBtn.addEventListener('click', function () {
        toolState.eraserMode = toolState.eraserMode === 'stroke' ? 'pixel' : 'stroke';
        setActiveTool('eraser');
      });
    }
    const quickUndoBtn = hostEl.querySelector('#er-hw-quick-undo');
    if (quickUndoBtn) quickUndoBtn.addEventListener('click', performUndo);

    hostEl.querySelectorAll('[data-hw-color]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toolState.color = btn.dataset.hwColor;
        if (toolState.tool === 'eraser' || toolState.tool === 'hi') {
          const restore = (toolState.lastDrawTool && toolState.lastDrawTool !== 'hi') ? toolState.lastDrawTool : 'pen';
          setActiveTool(restore);
        }
        hostEl.querySelectorAll('[data-hw-color]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
      });
    });

    hostEl.querySelectorAll('[data-hw-width]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toolState.width = Number(btn.dataset.hwWidth) || 2.9;
        hostEl.querySelectorAll('[data-hw-width]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
      });
    });

    const beautyBtn = hostEl.querySelector('#er-hw-beauty');
    if (beautyBtn && App.InkEngine) {
      beautyBtn.addEventListener('click', function () {
        const next = App.InkEngine.cycleBeautyLevel();
        const meta = App.InkEngine.getBeautyMeta(next);
        beautyBtn.textContent = meta.label;
        beautyBtn.classList.toggle('active', next !== 'off');
        if (App.showToast) {
          App.showToast(next === 'high'
            ? 'Đẹp nét: Cao — Chống rung One-Euro & ngòi bút mực thanh đậm tối đa'
            : (next === 'normal' ? 'Đẹp nét: Chuẩn — Mượt tự nhiên, bám sát đầu bút' : 'Đẹp nét: Tắt — Ghi nhận nét nguyên bản'));
        }
      });
    }

    const palmBtn = hostEl.querySelector('#er-hw-palm');
    if (palmBtn) {
      palmBtn.addEventListener('click', function () {
        toolState.penOnly = !toolState.penOnly;
        palmBtn.classList.toggle('active', toolState.penOnly);
        palmBtn.textContent = toolState.penOnly ? 'Chỉ Bút: BẬT' : 'Chống tì tay';
        syncToolUI();
        if (App.showToast) {
          App.showToast(toolState.penOnly
            ? 'Đã bật Chống tì tay: Chỉ nhận Bút điện tử/Chuột để viết, dùng ngón tay để cuộn trang.'
            : 'Đã tắt Chống tì tay: Cho phép viết bằng cả cảm ứng tay, chuột và bút.');
        }
      });
    }

    hostEl.querySelectorAll('[data-hw-pat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pat = btn.dataset.hwPat;
        getCurrentPage().paper = pat;
        hostEl.querySelectorAll('[data-hw-pat]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        saveProblemDoc(examId, probNum, doc);
        refreshAllCanvas();
      });
    });

    function bindPageTabEvents() {
      hostEl.querySelectorAll('[data-hw-page]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          flushPendingSave(true);
          activePageIdx = Number(btn.dataset.hwPage) || 0;
          const pat = getCurrentPage().paper || 'lined';
          hostEl.querySelectorAll('[data-hw-pat]').forEach(function (b) {
            b.classList.toggle('active', b.dataset.hwPat === pat);
          });
          updatePageTabsUI();
          refreshAllCanvas();
        });
      });

      const addBtn = hostEl.querySelector('#er-hw-add-page');
      if (addBtn) {
        addBtn.addEventListener('click', function () {
          const curPat = getCurrentPage().paper || 'lined';
          doc.pages.push(makeEmptyPage(curPat));
          activePageIdx = doc.pages.length - 1;
          const ts = saveProblemDoc(examId, probNum, doc);
          updatePageTabsUI();
          refreshAllCanvas();
          notifySaved(ts);
        });
      }

      const delBtn = hostEl.querySelector('#er-hw-del-page');
      if (delBtn) {
        delBtn.addEventListener('click', function () {
          if (doc.pages.length <= 1) return;
          doc.pages.splice(activePageIdx, 1);
          delete undoStacks[activePageIdx];
          delete redoStacks[activePageIdx];
          activePageIdx = Math.max(0, activePageIdx - 1);
          const ts = saveProblemDoc(examId, probNum, doc);
          updatePageTabsUI();
          refreshAllCanvas();
          notifySaved(ts);
        });
      }
    }
    bindPageTabEvents();

    const undoBtn = hostEl.querySelector('#er-hw-undo');
    if (undoBtn) undoBtn.addEventListener('click', performUndo);
    const redoBtn = hostEl.querySelector('#er-hw-redo');
    if (redoBtn) redoBtn.addEventListener('click', performRedo);

    const clearBtn = hostEl.querySelector('#er-hw-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        const pg = getCurrentPage();
        if (!pg || !pg.strokes.length) return;
        const removedItems = pg.strokes.map(function (st, i) { return { idx: i, stroke: st }; });
        pg.strokes = [];
        pushUndoAction({ type: 'remove', items: removedItems });
        const ts = saveProblemDoc(examId, probNum, doc);
        refreshAllCanvas();
        notifySaved(ts);
      });
    }

    const exportBtn = hostEl.querySelector('#er-hw-export');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        const dataUrl = renderPageToDataUrl(getCurrentPage(), getPaperMode());
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = 'bai-' + probNum + '-trang-' + (activePageIdx + 1) + '.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        if (App.showToast) App.showToast('Đã tải ảnh bài viết tay Bài ' + probNum + ' (Trang ' + (activePageIdx + 1) + ')!');
      });
    }

    const expandBtn = hostEl.querySelector('#er-hw-expand');
    if (expandBtn && shell) {
      expandBtn.addEventListener('click', function () {
        toolState.expanded = !toolState.expanded;
        document.body.classList.toggle('er-hw-is-expanded', toolState.expanded);
        shell.classList.toggle('expanded', toolState.expanded);
        expandBtn.classList.toggle('active', toolState.expanded);
        expandBtn.textContent = toolState.expanded ? 'Thu gọn' : 'Phóng giấy';
        cachedRect = null;
      });
    }

    function onContextMenu(e) {
      // Suppress right-click menu on writing surface so stylus side barrel button works seamlessly as 'Gôm'!
      e.preventDefault();
    }

    function onPointerLeave(e) {
      updateCursorRing(e, false);
      if (drawing && e.pointerType === 'mouse' && !e.buttons) finishStroke(e);
    }

    function invalidateRect() {
      cachedRect = null;
    }

    const viewportEl = hostEl.querySelector('#er-hw-viewport');
    const useRawUpdate = Boolean(App.InkEngine && App.InkEngine.supportsRawUpdate);
    function onBeforeUnload() { flushPendingSave(true); }

    liveCanvas.addEventListener('pointerdown', onPointerDown);
    if (useRawUpdate) liveCanvas.addEventListener('pointerrawupdate', onPointerRawUpdate);
    liveCanvas.addEventListener('pointermove', onPointerMove);
    liveCanvas.addEventListener('pointerup', finishStroke);
    liveCanvas.addEventListener('pointercancel', finishStroke);
    liveCanvas.addEventListener('pointerleave', onPointerLeave);
    liveCanvas.addEventListener('contextmenu', onContextMenu);
    if (viewportEl) viewportEl.addEventListener('scroll', invalidateRect, { passive: true });
    window.addEventListener('resize', invalidateRect, { passive: true });
    window.addEventListener('pagehide', onBeforeUnload);
    document.addEventListener('keydown', onKeyDown);

    refreshAllCanvas();

    activeFlushFn = function () { flushPendingSave(true); };

    activeCleanup = function () {
      flushPendingSave(true);
      activeFlushFn = null;
      if (rafLiveId !== null) {
        cancelAnimationFrame(rafLiveId);
        rafLiveId = null;
      }
      liveCanvas.removeEventListener('pointerdown', onPointerDown);
      if (useRawUpdate) liveCanvas.removeEventListener('pointerrawupdate', onPointerRawUpdate);
      liveCanvas.removeEventListener('pointermove', onPointerMove);
      liveCanvas.removeEventListener('pointerup', finishStroke);
      liveCanvas.removeEventListener('pointercancel', finishStroke);
      liveCanvas.removeEventListener('pointerleave', onPointerLeave);
      liveCanvas.removeEventListener('contextmenu', onContextMenu);
      if (viewportEl) viewportEl.removeEventListener('scroll', invalidateRect);
      window.removeEventListener('resize', invalidateRect);
      window.removeEventListener('pagehide', onBeforeUnload);
      document.removeEventListener('keydown', onKeyDown);
    };

    return {
      refreshPaperTone: refreshAllCanvas,
      toggleQuickGom: toggleQuickGom,
      flushSave: function () { flushPendingSave(true); }
    };
  }

  App.ExamHandwriting = {
    mount: mount,
    unmount: unmount,
    getProblemStats: getProblemStats,
    getProblemPageSnapshots: getProblemPageSnapshots,
    renderPageToDataUrl: renderPageToDataUrl,
    hasAnyInExam: hasAnyInExam,
    clearExam: clearExam,
    LOGICAL_W: DEFAULT_W,
    LOGICAL_H: DEFAULT_H
  };
})();
