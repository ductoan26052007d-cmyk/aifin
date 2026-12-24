/* =========================================================
   Interactive Geometry Labs (HTML5 Canvas, HiDPI, No Deps)
   Contract: window.AfinApp.Labs = { mount(containerEl, initialLabId), unmount() }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};

  var LAB_TABS = [
    { id: 'affine', label: 'Lab 1: Biến đổi Afin A²', badge: 'Ch.I' },
    { id: 'barycenter', label: 'Lab 2: Tâm tỉ cự & Đơn hình', badge: 'Ch.I' },
    { id: 'quadrics', label: 'Lab 3: Đường bậc hai & Mặt kẻ 3D', badge: 'Ch.I' },
    { id: 'euclid', label: 'Lab 4: Phép dời hình & Phương tích', badge: 'Ch.II' }
  ];

  // Runtime state managed across mount/unmount
  var runtime = {
    container: null,
    activeLabId: 'affine',
    canvas: null,
    ctx: null,
    width: 720,
    height: 470,
    dpr: 1,
    rafId: null,
    resizeObserver: null,
    cleanupListeners: [],
    exploredLabs: {},
    xpMilestones: {},
    badgeAwarded: false,
    dragState: null,
    hoverHandle: null
  };

  // Persistent per-lab interactive state
  var state = {
    affine: {
      A: { x: 0.0, y: 0.0 },
      B: { x: 1.5, y: 0.35 },
      C: { x: 0.45, y: 1.45 },
      ratioT: 0.3,
      showGrid: true,
      showCircle: true,
      presetName: 'Tùy chỉnh'
    },
    barycenter: {
      P: [
        { x: -2.3, y: -1.45, label: 'P₀' },
        { x: 2.35, y: -1.2, label: 'P₁' },
        { x: 0.15, y: 2.15, label: 'P₂' }
      ],
      weights: [1.0, 1.0, 1.0],
      // Interior points M, N stored in barycentric coords (>=0, sum=1)
      mBary: [0.55, 0.25, 0.2],
      nBary: [0.15, 0.55, 0.3],
      segT: 0.4,
      showConvexDemo: true
    },
    quadrics: {
      subMode: '2d', // '2d' | '3d'
      // Ax^2 + 2Bxy + Cy^2 + 2Dx + 2Ey + F = 0
      A: 1.0,
      B: 0.0,
      C: 2.0,
      D: 0.0,
      E: 0.0,
      F: -4.0,
      presetKey: 'ellipse_real',
      dirC: { x: 1.4, y: 0.9 },
      showChords: true,
      // 3D ruled surface state
      surfaceType: 'hyperboloid1', // 'hyperboloid1' | 'saddle'
      yaw: 0.68,
      pitch: 0.42,
      autoRotate: false,
      rulingHighlight: 0.45
    },
    euclid: {
      subMode: 'isometry', // 'isometry' | 'distance' | 'power'
      isoType: 'reflection', // 'translation' | 'rotation' | 'reflection' | 'glide'
      transV: { x: 2.2, y: 0.9 },
      rotCenter: { x: -0.3, y: 0.2 },
      rotAngleDeg: 55,
      axisP1: { x: -2.6, y: -1.2 },
      axisP2: { x: 2.6, y: 1.4 },
      glideShift: 1.8,
      M: { x: -1.9, y: 1.35 },
      N: { x: -0.65, y: 0.35 },
      // Distance mode
      distM: { x: 0.5, y: 2.0 },
      distA: { x: -2.8, y: -1.1 },
      distB: { x: 2.8, y: 0.6 },
      distKT: 0.72,
      // Power / Radical axis mode
      O1: { x: -1.6, y: 0.0 },
      R1: 1.5,
      O2: { x: 1.5, y: 0.2 },
      R2: 1.15,
      powP: { x: 0.15, y: 1.9 }
    }
  };

  /* ---------------------------------------------------------
     Helper Utilities
     --------------------------------------------------------- */
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function fmt(num, digits) {
    if (digits === undefined) digits = 2;
    if (!isFinite(num)) return '—';
    var rounded = Math.abs(num) < 1e-6 ? 0 : num;
    return rounded.toFixed(digits);
  }

  function renderMathSafe(el) {
    if (el && window.AfinApp && typeof window.AfinApp.renderMath === 'function') {
      window.AfinApp.renderMath(el);
    } else if (el && typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (e) {
        // Ignore KaTeX render errors
      }
    }
  }

  function grantLabInteractionXP(labKey, pts, msg) {
    if (!runtime.xpMilestones[labKey]) {
      runtime.xpMilestones[labKey] = true;
      if (window.AfinApp && typeof window.AfinApp.addXP === 'function') {
        window.AfinApp.addXP(pts || 15, msg || 'Khám phá phòng thí nghiệm tương tác');
      }
    }
    runtime.exploredLabs[labKey.split(':')[0]] = true;
    var count = Object.keys(runtime.exploredLabs).length;
    if (!runtime.badgeAwarded && count >= 2) {
      runtime.badgeAwarded = true;
      if (window.AfinApp && typeof window.AfinApp.unlockBadge === 'function') {
        window.AfinApp.unlockBadge('lab_explorer');
      }
    }
  }

  function addTrackedListener(target, type, handler, options) {
    if (!target) return;
    target.addEventListener(type, handler, options);
    runtime.cleanupListeners.push(function () {
      target.removeEventListener(type, handler, options);
    });
  }

  function clearListeners() {
    while (runtime.cleanupListeners.length) {
      var fn = runtime.cleanupListeners.pop();
      try { fn(); } catch (e) { /* noop */ }
    }
  }

  /* ---------------------------------------------------------
     Coordinate Transform & Canvas HiDPI Helpers
     --------------------------------------------------------- */
  function getWorldScale() {
    return Math.min(runtime.width, runtime.height) / 7.6;
  }

  function worldToScreen(wx, wy) {
    var s = getWorldScale();
    return {
      x: runtime.width * 0.5 + wx * s,
      y: runtime.height * 0.5 - wy * s
    };
  }

  function screenToWorld(sx, sy) {
    var s = getWorldScale();
    return {
      x: (sx - runtime.width * 0.5) / s,
      y: (runtime.height * 0.5 - sy) / s
    };
  }

  function syncCanvasSize() {
    var canvas = runtime.canvas;
    if (!canvas) return false;
    var wrap = canvas.parentElement;
    var w = Math.floor(canvas.clientWidth || (wrap ? wrap.clientWidth - 28 : 0) || (runtime.container ? runtime.container.clientWidth : 0) || 720);
    var h = Math.floor(canvas.clientHeight || 470);
    if (w < 200) w = 720;
    if (h < 220) h = 470;
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr) || runtime.dpr !== dpr) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    runtime.width = w;
    runtime.height = h;
    runtime.dpr = dpr;
    runtime.ctx = canvas.getContext('2d');
    if (runtime.ctx) {
      runtime.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    return true;
  }

  /* ---------------------------------------------------------
     Canvas Drawing Primitives
     --------------------------------------------------------- */
  function drawBaseBackground(ctx, showAxes) {
    var w = runtime.width;
    var h = runtime.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle radial observatory backdrop
    var grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    grad.addColorStop(0, '#0d1629');
    grad.addColorStop(1, '#050811');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (!showAxes) return;

    var scale = getWorldScale();
    var xMin = Math.floor(-w * 0.5 / scale) - 1;
    var xMax = Math.ceil(w * 0.5 / scale) + 1;
    var yMin = Math.floor(-h * 0.5 / scale) - 1;
    var yMax = Math.ceil(h * 0.5 / scale) + 1;

    ctx.save();
    ctx.lineWidth = 1;
    for (var ix = xMin; ix <= xMax; ix++) {
      var p = worldToScreen(ix, 0);
      ctx.strokeStyle = ix === 0 ? 'rgba(148, 163, 184, 0.34)' : 'rgba(148, 163, 184, 0.08)';
      ctx.beginPath();
      ctx.moveTo(p.x, 0);
      ctx.lineTo(p.x, h);
      ctx.stroke();
      if (ix !== 0) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillText(String(ix), p.x + 3, worldToScreen(0, 0).y + 12);
      }
    }
    for (var iy = yMin; iy <= yMax; iy++) {
      var q = worldToScreen(0, iy);
      ctx.strokeStyle = iy === 0 ? 'rgba(148, 163, 184, 0.34)' : 'rgba(148, 163, 184, 0.08)';
      ctx.beginPath();
      ctx.moveTo(0, q.y);
      ctx.lineTo(w, q.y);
      ctx.stroke();
      if (iy !== 0) {
        ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillText(String(iy), worldToScreen(0, 0).x + 5, q.y - 4);
      }
    }
    var origin = worldToScreen(0, 0);
    ctx.fillStyle = 'rgba(203, 213, 225, 0.6)';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText('O', origin.x - 13, origin.y + 13);
    ctx.restore();
  }

  function drawLineThrough(ctx, x1, y1, x2, y2, color, width, dash) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = Math.hypot(dx, dy);
    if (len < 1e-6) return;
    var ux = dx / len;
    var uy = dy / len;
    var ext = 18;
    var p1 = worldToScreen(x1 - ux * ext, y1 - uy * ext);
    var p2 = worldToScreen(x2 + ux * ext, y2 + uy * ext);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 1.5;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.restore();
  }

  function drawImplicitLine(ctx, a, b, c, color, width, dash) {
    var norm = Math.hypot(a, b);
    if (norm < 1e-7) return;
    var x0, y0;
    if (Math.abs(a) >= Math.abs(b)) {
      x0 = -c / a;
      y0 = 0;
    } else {
      x0 = 0;
      y0 = -c / b;
    }
    var dx = -b / norm;
    var dy = a / norm;
    drawLineThrough(ctx, x0 - dx, y0 - dy, x0 + dx, y0 + dy, color, width, dash);
  }

  function drawArrowWorld(ctx, x1, y1, x2, y2, color, width, dash) {
    var p1 = worldToScreen(x1, y1);
    var p2 = worldToScreen(x2, y2);
    var dx = p2.x - p1.x;
    var dy = p2.y - p1.y;
    var len = Math.hypot(dx, dy);
    if (len < 2) return;
    var angle = Math.atan2(dy, dx);
    var head = Math.min(11, len * 0.35);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(p2.x, p2.y);
    ctx.lineTo(p2.x - head * Math.cos(angle - Math.PI / 6), p2.y - head * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(p2.x - head * Math.cos(angle + Math.PI / 6), p2.y - head * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPointHandle(ctx, wx, wy, label, color, draggable, isHovered, sublabel) {
    var p = worldToScreen(wx, wy);
    ctx.save();
    if (draggable) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, isHovered ? 14 : 11, 0, Math.PI * 2);
      ctx.fillStyle = isHovered ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.07)';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(p.x, p.y, draggable ? (isHovered ? 7 : 6) : 4.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#070b15';
    ctx.stroke();

    if (label) {
      var text = sublabel ? label + ' ' + sublabel : label;
      ctx.font = '600 12px "Be Vietnam Pro", sans-serif';
      var tw = ctx.measureText(text).width;
      var lx = p.x + 10;
      var ly = p.y - 10;
      if (lx + tw + 10 > runtime.width) lx = p.x - tw - 16;
      if (ly < 18) ly = p.y + 18;

      ctx.fillStyle = 'rgba(7, 11, 21, 0.82)';
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = 1;
      roundRectPath(ctx, lx - 4, ly - 12, tw + 8, 17, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.fillText(text, lx, ly + 1);
    }
    ctx.restore();
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawBadgeOverlay(ctx, lines) {
    if (!lines || !lines.length) return;
    ctx.save();
    ctx.font = '500 11.5px "JetBrains Mono", monospace';
    var maxW = 0;
    for (var i = 0; i < lines.length; i++) {
      maxW = Math.max(maxW, ctx.measureText(lines[i]).width);
    }
    var boxW = maxW + 20;
    var boxH = lines.length * 17 + 12;
    ctx.fillStyle = 'rgba(7, 11, 21, 0.78)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 1;
    roundRectPath(ctx, 12, 12, boxW, boxH, 9);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    for (var j = 0; j < lines.length; j++) {
      ctx.fillText(lines[j], 22, 29 + j * 17);
    }
    ctx.restore();
  }

  /* ---------------------------------------------------------
     LAB 1: AFFINE TRANSFORMATION IN A^2
     --------------------------------------------------------- */
  function affineMap(x, y) {
    var st = state.affine;
    var b11 = st.B.x - st.A.x;
    var b21 = st.B.y - st.A.y;
    var b12 = st.C.x - st.A.x;
    var b22 = st.C.y - st.A.y;
    return {
      x: b11 * x + b12 * y + st.A.x,
      y: b21 * x + b22 * y + st.A.y
    };
  }

  function getAffineHandles() {
    var st = state.affine;
    return [
      { id: 'A', point: st.A, label: "A'", color: '#38bdf8' },
      { id: 'B', point: st.B, label: "B'", color: '#f59e0b' },
      { id: 'C', point: st.C, label: "C'", color: '#10b981' }
    ];
  }

  function renderLab1Canvas(ctx) {
    drawBaseBackground(ctx, true);
    var st = state.affine;

    // 1. Deformed affine grid
    if (st.showGrid) {
      ctx.save();
      ctx.lineWidth = 1;
      for (var k = -4; k <= 4; k++) {
        var g1 = affineMap(k, -4);
        var g2 = affineMap(k, 4);
        var s1 = worldToScreen(g1.x, g1.y);
        var s2 = worldToScreen(g2.x, g2.y);
        ctx.strokeStyle = k === 0 ? 'rgba(56, 189, 248, 0.34)' : 'rgba(56, 189, 248, 0.12)';
        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(s2.x, s2.y);
        ctx.stroke();

        var h1 = affineMap(-4, k);
        var h2 = affineMap(4, k);
        var p1 = worldToScreen(h1.x, h1.y);
        var p2 = worldToScreen(h2.x, h2.y);
        ctx.strokeStyle = k === 0 ? 'rgba(245, 158, 11, 0.34)' : 'rgba(245, 158, 11, 0.11)';
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Source unit square (0,0)-(1,0)-(1,1)-(0,1) + source circle
    var sqSrc = [
      worldToScreen(0, 0),
      worldToScreen(1, 0),
      worldToScreen(1, 1),
      worldToScreen(0, 1)
    ];
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.06)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(sqSrc[0].x, sqSrc[0].y);
    for (var i = 1; i < 4; i++) ctx.lineTo(sqSrc[i].x, sqSrc[i].y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Right angle marker on source at (0,0)
    var ra1 = worldToScreen(0.18, 0);
    var ra2 = worldToScreen(0.18, 0.18);
    var ra3 = worldToScreen(0, 0.18);
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.65)';
    ctx.beginPath();
    ctx.moveTo(ra1.x, ra1.y);
    ctx.lineTo(ra2.x, ra2.y);
    ctx.lineTo(ra3.x, ra3.y);
    ctx.stroke();

    if (st.showCircle) {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.48)';
      ctx.beginPath();
      for (var a = 0; a <= 72; a++) {
        var th = (a / 72) * Math.PI * 2;
        var cp = worldToScreen(0.5 + 0.5 * Math.cos(th), 0.5 + 0.5 * Math.sin(th));
        if (a === 0) ctx.moveTo(cp.x, cp.y);
        else ctx.lineTo(cp.x, cp.y);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();

    // 3. Transformed Parallelogram A'B'S'C'
    var Dp = affineMap(1, 1);
    var sqImg = [
      worldToScreen(st.A.x, st.A.y),
      worldToScreen(st.B.x, st.B.y),
      worldToScreen(Dp.x, Dp.y),
      worldToScreen(st.C.x, st.C.y)
    ];
    ctx.save();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.13)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(sqImg[0].x, sqImg[0].y);
    for (var j = 1; j < 4; j++) ctx.lineTo(sqImg[j].x, sqImg[j].y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Transformed Circle -> Ellipse
    if (st.showCircle) {
      ctx.strokeStyle = '#a78bfa';
      ctx.fillStyle = 'rgba(167, 139, 250, 0.12)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (var k2 = 0; k2 <= 72; k2++) {
        var th2 = (k2 / 72) * Math.PI * 2;
        var mp = affineMap(0.5 + 0.5 * Math.cos(th2), 0.5 + 0.5 * Math.sin(th2));
        var sp = worldToScreen(mp.x, mp.y);
        if (k2 === 0) ctx.moveTo(sp.x, sp.y);
        else ctx.lineTo(sp.x, sp.y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Triangle A'B'C' diagonal & median A'M'
    var sA = worldToScreen(st.A.x, st.A.y);
    var sB = worldToScreen(st.B.x, st.B.y);
    var sC = worldToScreen(st.C.x, st.C.y);
    var M = affineMap(0.5, 0.5);
    var sM = worldToScreen(M.x, M.y);
    var P = affineMap(1 - st.ratioT, st.ratioT); // on BC: (1-t)B + tC

    // Diagonal B'C'
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sB.x, sB.y);
    ctx.lineTo(sC.x, sC.y);
    ctx.stroke();

    // Median A'M'
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sA.x, sA.y);
    ctx.lineTo(sM.x, sM.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Basis vectors A'B' and A'C'
    drawArrowWorld(ctx, st.A.x, st.A.y, st.B.x, st.B.y, '#f59e0b', 2.4);
    drawArrowWorld(ctx, st.A.x, st.A.y, st.C.x, st.C.y, '#10b981', 2.4);

    // Midpoint M' & simple-ratio point P'
    drawPointHandle(ctx, M.x, M.y, "M' (trung điểm)", '#10b981', false, false);
    drawPointHandle(ctx, P.x, P.y, "P' (t=" + fmt(st.ratioT, 2) + ')', '#f43f5e', false, false);

    // Draggable handles A', B', C'
    var handles = getAffineHandles();
    for (var h = 0; h < handles.length; h++) {
      var hd = handles[h];
      drawPointHandle(
        ctx,
        hd.point.x,
        hd.point.y,
        hd.label,
        hd.color,
        true,
        runtime.hoverHandle === hd.id,
        '(' + fmt(hd.point.x, 1) + ',' + fmt(hd.point.y, 1) + ')'
      );
    }

    drawBadgeOverlay(ctx, [
      'Kéo đỉnh A\', B\', C\' để biến đổi mục tiêu afin',
      'Xám đứt: Hình vuông & đường tròn gốc | Màu: Ảnh afin'
    ]);
  }

  function updateLab1Readout() {
    var box = document.getElementById('lab-affine-readout');
    if (!box) return;
    var st = state.affine;
    var b11 = st.B.x - st.A.x;
    var b21 = st.B.y - st.A.y;
    var b12 = st.C.x - st.A.x;
    var b22 = st.C.y - st.A.y;
    var det = b11 * b22 - b12 * b21;
    var isDeg = Math.abs(det) < 1e-3;

    var lenB = Math.hypot(b11, b21);
    var lenC = Math.hypot(b12, b22);
    var angleStr = 'Suy biến';
    var angleIs90 = false;
    if (lenB > 1e-4 && lenC > 1e-4) {
      var cosA = clamp((b11 * b12 + b21 * b22) / (lenB * lenC), -1, 1);
      var deg = Math.acos(cosA) * 180 / Math.PI;
      angleStr = fmt(deg, 1) + '°';
      angleIs90 = Math.abs(deg - 90) < 0.8;
    }

    var M = affineMap(0.5, 0.5);
    var midCheck = Math.hypot(M.x - (st.B.x + st.C.x) * 0.5, M.y - (st.B.y + st.C.y) * 0.5);
    var ratioVal = -st.ratioT / (1 - st.ratioT);

    box.innerHTML =
      '<div class="readout-box" style="margin-bottom:10px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
          '<strong style="font-size:0.86rem">Biểu thức tọa độ $f(X) = BX + b$</strong>' +
          '<span class="tag ' + (isDeg ? 'tag-rose' : 'tag-emerald') + '">' +
            (isDeg ? 'Suy biến det=0' : 'Song ánh afin') +
          '</span>' +
        '</div>' +
        '<div style="font-family:var(--font-mono);font-size:0.8rem;line-height:1.6">' +
          'B = [[' + fmt(b11) + ', ' + fmt(b12) + '], [' + fmt(b21) + ', ' + fmt(b22) + ']]<br>' +
          'b = (' + fmt(st.A.x) + ', ' + fmt(st.A.y) + ')ᵀ &nbsp;|&nbsp; ' +
          '<strong>det(B) = ' + fmt(det, 3) + '</strong>' +
        '</div>' +
      '</div>' +
      '<div class="readout-box">' +
        '<div style="font-weight:700;font-size:0.84rem;margin-bottom:6px">Bảng kiểm chứng Bất biến real-time</div>' +
        '<div class="invariant-status-row">' +
          '<span>Song song (cạnh đối)</span>' +
          '<span class="tag ' + (isDeg ? 'tag-amber' : 'tag-emerald') + '">' + (isDeg ? 'Trùng 1 đường' : 'Bảo toàn') + '</span>' +
        '</div>' +
        '<div class="invariant-status-row">' +
          '<span>Trung điểm $M_{BC} \\mapsto M\'$</span>' +
          '<span class="tag tag-emerald">Khớp (Δ=' + fmt(midCheck, 3) + ')</span>' +
        '</div>' +
        '<div class="invariant-status-row">' +
          '<span>Tỉ số đơn $(BCP) = (B\'C\'P\')$</span>' +
          '<span class="tag tag-emerald">' + (isDeg ? 'Suy biến' : fmt(ratioVal, 2) + ' (Bất biến)') + '</span>' +
        '</div>' +
        '<div class="invariant-status-row">' +
          '<span>Góc $\\angle BAC=90^\\circ \\to \\angle B\'A\'C\'$</span>' +
          '<span class="tag ' + (angleIs90 ? 'tag-cyan' : 'tag-rose') + '">' + angleStr + (angleIs90 ? ' (Vuông)' : ' (Đổi!)') + '</span>' +
        '</div>' +
        '<div class="invariant-status-row">' +
          '<span>Độ dài $|AB|=1 \\to |A\'B\'|$</span>' +
          '<span class="tag ' + (Math.abs(lenB - 1) < 0.03 ? 'tag-cyan' : 'tag-rose') + '">' + fmt(lenB, 2) + (Math.abs(lenB - 1) < 0.03 ? ' (Giữ)' : ' (Đổi!)') + '</span>' +
        '</div>' +
      '</div>';

    renderMathSafe(box);
  }

  function applyAffinePreset(preset) {
    var st = state.affine;
    if (preset === 'identity') {
      st.A = { x: 0, y: 0 }; st.B = { x: 1, y: 0 }; st.C = { x: 0, y: 1 };
      st.presetName = 'Đơn vị';
    } else if (preset === 'scale') {
      st.A = { x: -0.6, y: -0.6 }; st.B = { x: 1.8, y: -0.6 }; st.C = { x: -0.6, y: 1.5 };
      st.presetName = 'Co giãn';
    } else if (preset === 'shear') {
      st.A = { x: -0.4, y: -0.4 }; st.B = { x: 1.4, y: -0.1 }; st.C = { x: 0.65, y: 1.25 };
      st.presetName = 'Trượt (Shear)';
    } else if (preset === 'isometry') {
      var th = 35 * Math.PI / 180;
      st.A = { x: 0.6, y: -0.3 };
      st.B = { x: 0.6 + 1.4 * Math.cos(th), y: -0.3 + 1.4 * Math.sin(th) };
      st.C = { x: 0.6 - 1.4 * Math.sin(th), y: -0.3 + 1.4 * Math.cos(th) };
      st.presetName = 'Quay + Tịnh tiến';
    } else if (preset === 'degenerate') {
      st.A = { x: -1.4, y: -0.7 }; st.B = { x: 0.4, y: 0.2 }; st.C = { x: 1.8, y: 0.9 };
      st.presetName = 'Suy biến (det = 0)';
      grantLabInteractionXP('affine:deg', 20, 'Khám phá biến đổi afin suy biến det(B) = 0!');
    }
    updateLab1Readout();
  }

  /* ---------------------------------------------------------
     LAB 2: BARYCENTER & CONVEX SIMPLEX
     --------------------------------------------------------- */
  function evalBaryPoint(bary) {
    var P = state.barycenter.P;
    return {
      x: bary[0] * P[0].x + bary[1] * P[1].x + bary[2] * P[2].x,
      y: bary[0] * P[0].y + bary[1] * P[1].y + bary[2] * P[2].y
    };
  }

  function cartesianToBary(x, y) {
    var P = state.barycenter.P;
    var x0 = P[0].x, y0 = P[0].y;
    var x1 = P[1].x, y1 = P[1].y;
    var x2 = P[2].x, y2 = P[2].y;
    var det = (y1 - y2) * (x0 - x2) + (x2 - x1) * (y0 - y2);
    if (Math.abs(det) < 1e-6) return [1 / 3, 1 / 3, 1 / 3];
    var l0 = ((y1 - y2) * (x - x2) + (x2 - x1) * (y - y2)) / det;
    var l1 = ((y2 - y0) * (x - x2) + (x0 - x2) * (y - y2)) / det;
    var l2 = 1 - l0 - l1;
    return [l0, l1, l2];
  }

  function clampBaryToSimplex(b) {
    var a = Math.max(0.02, b[0]);
    var c = Math.max(0.02, b[1]);
    var d = Math.max(0.02, b[2]);
    var s = a + c + d;
    return [a / s, c / s, d / s];
  }

  function getBaryHandles() {
    var st = state.barycenter;
    var list = [
      { id: 'P0', point: st.P[0], label: 'P₀', color: '#38bdf8' },
      { id: 'P1', point: st.P[1], label: 'P₁', color: '#f59e0b' },
      { id: 'P2', point: st.P[2], label: 'P₂', color: '#10b981' }
    ];
    if (st.showConvexDemo) {
      var M = evalBaryPoint(st.mBary);
      var N = evalBaryPoint(st.nBary);
      list.push({ id: 'M', point: M, label: 'M', color: '#a78bfa' });
      list.push({ id: 'N', point: N, label: 'N', color: '#a78bfa' });
    }
    return list;
  }

  function renderLab2Canvas(ctx) {
    drawBaseBackground(ctx, true);
    var st = state.barycenter;
    var P = st.P;
    var w = st.weights;
    var sumW = w[0] + w[1] + w[2];
    var validG = Math.abs(sumW) >= 0.05;
    var mu = validG ? [w[0] / sumW, w[1] / sumW, w[2] / sumW] : [0, 0, 0];
    var isConvex = validG && mu[0] >= -1e-6 && mu[1] >= -1e-6 && mu[2] >= -1e-6;

    // Draw simplex triangle P0 P1 P2
    var s0 = worldToScreen(P[0].x, P[0].y);
    var s1 = worldToScreen(P[1].x, P[1].y);
    var s2 = worldToScreen(P[2].x, P[2].y);

    ctx.save();
    ctx.fillStyle = isConvex ? 'rgba(16, 185, 129, 0.13)' : 'rgba(244, 63, 94, 0.09)';
    ctx.strokeStyle = isConvex ? 'rgba(56, 189, 248, 0.85)' : 'rgba(244, 63, 94, 0.72)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(s0.x, s0.y);
    ctx.lineTo(s1.x, s1.y);
    ctx.lineTo(s2.x, s2.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Extended lines of sides to clarify barycentric regions
    drawLineThrough(ctx, P[0].x, P[0].y, P[1].x, P[1].y, 'rgba(148,163,184,0.16)', 1, [4, 4]);
    drawLineThrough(ctx, P[1].x, P[1].y, P[2].x, P[2].y, 'rgba(148,163,184,0.16)', 1, [4, 4]);
    drawLineThrough(ctx, P[2].x, P[2].y, P[0].x, P[0].y, 'rgba(148,163,184,0.16)', 1, [4, 4]);

    // Convexity demo: segment MN inside simplex + point Q
    if (st.showConvexDemo) {
      var M = evalBaryPoint(st.mBary);
      var N = evalBaryPoint(st.nBary);
      var Q = {
        x: (1 - st.segT) * M.x + st.segT * N.x,
        y: (1 - st.segT) * M.y + st.segT * N.y
      };
      var sM = worldToScreen(M.x, M.y);
      var sN = worldToScreen(N.x, N.y);
      ctx.strokeStyle = '#a78bfa';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(sM.x, sM.y);
      ctx.lineTo(sN.x, sN.y);
      ctx.stroke();

      drawPointHandle(ctx, M.x, M.y, 'M', '#a78bfa', true, runtime.hoverHandle === 'M');
      drawPointHandle(ctx, N.x, N.y, 'N', '#a78bfa', true, runtime.hoverHandle === 'N');
      drawPointHandle(ctx, Q.x, Q.y, 'Q', '#38bdf8', false, false);
    }

    // Barycenter G or free vector
    if (validG) {
      var G = evalBaryPoint(mu);
      var sG = worldToScreen(G.x, G.y);
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = isConvex ? 'rgba(16, 185, 129, 0.5)' : 'rgba(245, 158, 11, 0.55)';
      ctx.lineWidth = 1.4;
      [s0, s1, s2].forEach(function (sv) {
        ctx.beginPath();
        ctx.moveTo(sv.x, sv.y);
        ctx.lineTo(sG.x, sG.y);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      drawPointHandle(
        ctx,
        G.x,
        G.y,
        'G',
        isConvex ? '#10b981' : '#f43f5e',
        false,
        false,
        isConvex ? '(Trong Δ)' : '(Ngoài Δ)'
      );
    } else {
      // Free vector u = sum lambda_i * OP_i
      var vx = w[0] * P[0].x + w[1] * P[1].x + w[2] * P[2].x;
      var vy = w[0] * P[0].y + w[1] * P[1].y + w[2] * P[2].y;
      drawArrowWorld(ctx, 0, 0, vx, vy, '#f43f5e', 2.8);
    }
    ctx.restore();

    // Vertices P0, P1, P2
    drawPointHandle(ctx, P[0].x, P[0].y, 'P₀', '#38bdf8', true, runtime.hoverHandle === 'P0', '(λ₀=' + fmt(w[0]) + ')');
    drawPointHandle(ctx, P[1].x, P[1].y, 'P₁', '#f59e0b', true, runtime.hoverHandle === 'P1', '(λ₁=' + fmt(w[1]) + ')');
    drawPointHandle(ctx, P[2].x, P[2].y, 'P₂', '#10b981', true, runtime.hoverHandle === 'P2', '(λ₂=' + fmt(w[2]) + ')');

    drawBadgeOverlay(ctx, [
      validG
        ? (isConvex ? 'Mọi μᵢ ≥ 0 ⇒ Tâm tỉ cự G ∈ đơn hình lồi [P₀P₁P₂]' : 'Có μᵢ < 0 ⇒ Tâm tỉ cự G nằm NGOÀI đơn hình [P₀P₁P₂]')
        : 'Σλᵢ ≈ 0 ⇒ Không tồn tại tâm tỉ cự (tạo vectơ tự do u)',
      'Kéo P₀, P₁, P₂ hoặc M, N để kiểm chứng tính lồi'
    ]);
  }

  function updateLab2Readout() {
    var box = document.getElementById('lab-bary-readout');
    if (!box) return;
    var st = state.barycenter;
    var w = st.weights;
    var sumW = w[0] + w[1] + w[2];
    var validG = Math.abs(sumW) >= 0.05;
    var mu = validG ? [w[0] / sumW, w[1] / sumW, w[2] / sumW] : [0, 0, 0];
    var isConvex = validG && mu[0] >= -1e-6 && mu[1] >= -1e-6 && mu[2] >= -1e-6;
    var G = validG ? evalBaryPoint(mu) : null;
    var simpleRatio = st.segT >= 0.999 ? '-∞' : fmt(-st.segT / (1 - st.segT), 2);

    var html =
      '<div class="readout-box" style="margin-bottom:10px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
          '<strong style="font-size:0.86rem">Trạng thái Tâm tỉ cự $G$</strong>' +
          '<span class="tag ' + (!validG ? 'tag-rose' : (isConvex ? 'tag-emerald' : 'tag-amber')) + '">' +
            (!validG ? 'Σλᵢ = 0 (Không xác định)' : (isConvex ? 'Trong đơn hình lồi' : 'Ngoài đơn hình')) +
          '</span>' +
        '</div>';

    if (validG) {
      html +=
        '<div style="font-family:var(--font-mono);font-size:0.79rem;line-height:1.6">' +
          'Σλᵢ = ' + fmt(sumW, 2) + '<br>' +
          'Tọa độ tỉ cự chuẩn hóa (μ₀, μ₁, μ₂):<br>' +
          '(' + fmt(mu[0], 2) + ', ' + fmt(mu[1], 2) + ', ' + fmt(mu[2], 2) + ')<br>' +
          'G = (' + fmt(G.x, 2) + ', ' + fmt(G.y, 2) + ')' +
        '</div>';
    } else {
      html +=
        '<div style="font-size:0.81rem;color:var(--rose)">' +
          '$\\sum \\lambda_i = 0$ nên $\\sum \\lambda_i \\overrightarrow{OP_i}$ là vectơ tự do (mũi tên đỏ), không tồn tại $G$.' +
        '</div>';
    }
    html += '</div>';

    if (st.showConvexDemo) {
      html +=
        '<div class="readout-box">' +
          '<div style="font-weight:700;font-size:0.84rem;margin-bottom:5px">Tính lồi & Tỉ số đơn trên $MN \\subset S$</div>' +
          '<div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.5">' +
            '$Q = (1-t)M + tN$ với $t = ' + fmt(st.segT, 2) + ' \\in [0,1] \\Rightarrow Q \\in S$.<br>' +
            'Tỉ số đơn: $(MNQ) = \\dfrac{\\overline{MQ}}{\\overline{NQ}} = \\dfrac{-t}{1-t} = ' + simpleRatio + '$' +
          '</div>' +
        '</div>';
    }

    box.innerHTML = html;
    renderMathSafe(box);
  }

  /* ---------------------------------------------------------
     LAB 3: QUADRICS IN A^2 & 3D RULED SURFACES
     --------------------------------------------------------- */
  var QUADRIC_PRESETS = {
    ellipse_real: { name: 'Elip thực', A: 1, B: 0, C: 2, D: 0, E: 0, F: -4 },
    ellipse_imag: { name: 'Elip ảo (∅)', A: 1, B: 0, C: 1.5, D: 0, E: 0, F: 2 },
    point_double: { name: 'Điểm kép', A: 1, B: 0, C: 1, D: 0, E: 0, F: 0 },
    hyperbola: { name: 'Hypebol', A: 1, B: 0, C: -1, D: 0, E: 0, F: -2 },
    intersecting: { name: '2 đt cắt nhau', A: 1, B: 0, C: -1, D: 0, E: 0, F: 0 },
    parabola: { name: 'Parabol', A: 0, B: 0, C: 1, D: -1, E: 0, F: 0 },
    parallel_real: { name: '2 đt song song', A: 1, B: 0, C: 0, D: 0, E: 0, F: -1.4 },
    parallel_imag: { name: '2 đt // ảo (∅)', A: 1, B: 0, C: 0, D: 0, E: 0, F: 1.5 },
    double_line: { name: 'Đường thẳng kép', A: 1, B: 0, C: 0, D: 0, E: 0, F: 0 }
  };

  function evalQuadric(x, y) {
    var q = state.quadrics;
    return q.A * x * x + 2 * q.B * x * y + q.C * y * y + 2 * q.D * x + 2 * q.E * y + q.F;
  }

  function analyzeQuadric() {
    var q = state.quadrics;
    var A = q.A, B = q.B, C = q.C, D = q.D, E = q.E, F = q.F;
    var delta = A * C - B * B;
    var I1 = A + C;
    // det of 3x3 symmetric matrix
    var Delta = A * (C * F - E * E) - B * (B * F - D * E) + D * (B * E - C * D);
    var K2 = (D * D - A * F) + (E * E - C * F);

    var center = null;
    if (Math.abs(delta) > 1e-4) {
      center = {
        x: (B * E - C * D) / delta,
        y: (B * D - A * E) / delta
      };
    }

    var type = '';
    var hasRealLocus = true;
    var isDegenerate = Math.abs(Delta) <= 1e-3;
    var quadNorm = A * A + B * B + C * C;

    if (quadNorm < 1e-5) {
      type = (Math.abs(D) + Math.abs(E) > 1e-4) ? 'Đường thẳng bậc 1' : 'Phương trình hằng';
      hasRealLocus = Math.abs(D) + Math.abs(E) > 1e-4 || Math.abs(F) < 1e-4;
    } else if (Math.abs(delta) > 1e-4) {
      if (delta > 0) {
        if (isDegenerate) {
          type = 'Điểm kép (Cặp đt ảo cắt nhau)';
        } else if (I1 * Delta < 0) {
          type = 'Elip thực';
        } else {
          type = 'Elip ảo (Tập điểm thực ∅)';
          hasRealLocus = false;
        }
      } else {
        type = isDegenerate ? 'Cặp đường thẳng cắt nhau' : 'Hypebol';
      }
    } else {
      if (!isDegenerate) {
        type = 'Parabol';
      } else if (K2 > 1e-3) {
        type = 'Cặp đường thẳng song song thực';
      } else if (K2 < -1e-3) {
        type = 'Cặp đường thẳng song song ảo (∅)';
        hasRealLocus = false;
      } else {
        type = 'Đường thẳng kép';
      }
    }

    // Asymptotic directions (Au^2 + 2Buv + Cv^2 = 0)
    var asymDirs = [];
    if (delta < -1e-4) {
      var sq = Math.sqrt(-delta);
      if (Math.abs(A) > 1e-5) {
        asymDirs.push({ u: -B + sq, v: A });
        asymDirs.push({ u: -B - sq, v: A });
      } else if (Math.abs(C) > 1e-5) {
        asymDirs.push({ u: C, v: -B + sq });
        asymDirs.push({ u: C, v: -B - sq });
      } else {
        asymDirs.push({ u: 1, v: 0 });
        asymDirs.push({ u: 0, v: 1 });
      }
    }

    // Conjugate diameter to direction c = (u, v): (Au+Bv)x + (Bu+Cv)y + (Du+Ev) = 0
    var u = q.dirC.x;
    var v = q.dirC.y;
    var conjA = A * u + B * v;
    var conjB = B * u + C * v;
    var conjC = D * u + E * v;
    var hasConj = Math.hypot(conjA, conjB) > 1e-4;

    return {
      delta: delta,
      Delta: Delta,
      I1: I1,
      K2: K2,
      center: center,
      type: type,
      hasRealLocus: hasRealLocus,
      asymDirs: asymDirs,
      conj: { a: conjA, b: conjB, c: conjC, valid: hasConj }
    };
  }

  function drawMarchingQuadric(ctx) {
    var scale = getWorldScale();
    var xMin = -runtime.width * 0.5 / scale;
    var xMax = runtime.width * 0.5 / scale;
    var yMin = -runtime.height * 0.5 / scale;
    var yMax = runtime.height * 0.5 / scale;
    var nx = 110;
    var ny = 82;
    var dx = (xMax - xMin) / nx;
    var dy = (yMax - yMin) / ny;

    var grid = new Array(ny + 1);
    for (var j = 0; j <= ny; j++) {
      grid[j] = new Float64Array(nx + 1);
      var wy = yMin + j * dy;
      for (var i = 0; i <= nx; i++) {
        grid[j][i] = evalQuadric(xMin + i * dx, wy);
      }
    }

    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();

    function interp(x1, y1, v1, x2, y2, v2) {
      var denom = v1 - v2;
      var t = Math.abs(denom) < 1e-9 ? 0.5 : v1 / denom;
      t = clamp(t, 0, 1);
      return worldToScreen(x1 + t * (x2 - x1), y1 + t * (y2 - y1));
    }

    for (var j2 = 0; j2 < ny; j2++) {
      var y0 = yMin + j2 * dy;
      var y1 = y0 + dy;
      for (var i2 = 0; i2 < nx; i2++) {
        var x0 = xMin + i2 * dx;
        var x1 = x0 + dx;
        var v00 = grid[j2][i2];
        var v10 = grid[j2][i2 + 1];
        var v11 = grid[j2 + 1][i2 + 1];
        var v01 = grid[j2 + 1][i2];

        var mask = (v00 > 0 ? 1 : 0) | (v10 > 0 ? 2 : 0) | (v11 > 0 ? 4 : 0) | (v01 > 0 ? 8 : 0);
        if (mask === 0 || mask === 15) continue;

        var pts = [];
        if ((v00 > 0) !== (v10 > 0)) pts.push(interp(x0, y0, v00, x1, y0, v10)); // bottom
        if ((v10 > 0) !== (v11 > 0)) pts.push(interp(x1, y0, v10, x1, y1, v11)); // right
        if ((v11 > 0) !== (v01 > 0)) pts.push(interp(x1, y1, v11, x0, y1, v01)); // top
        if ((v01 > 0) !== (v00 > 0)) pts.push(interp(x0, y1, v01, x0, y0, v00)); // left

        if (pts.length === 2) {
          ctx.moveTo(pts[0].x, pts[0].y);
          ctx.lineTo(pts[1].x, pts[1].y);
        } else if (pts.length === 4) {
          var centerV = evalQuadric((x0 + x1) * 0.5, (y0 + y1) * 0.5);
          if ((centerV > 0) === (v00 > 0)) {
            ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[3].x, pts[3].y);
            ctx.moveTo(pts[1].x, pts[1].y); ctx.lineTo(pts[2].x, pts[2].y);
          } else {
            ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[1].x, pts[1].y);
            ctx.moveTo(pts[2].x, pts[2].y); ctx.lineTo(pts[3].x, pts[3].y);
          }
        }
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function renderLab3Quadric2D(ctx) {
    drawBaseBackground(ctx, true);
    var q = state.quadrics;
    var info = analyzeQuadric();

    // 1. Asymptotes (if delta < 0 and center exists)
    if (info.center && info.asymDirs.length === 2) {
      for (var i = 0; i < 2; i++) {
        var d = info.asymDirs[i];
        drawLineThrough(
          ctx,
          info.center.x - d.u,
          info.center.y - d.v,
          info.center.x + d.u,
          info.center.y + d.v,
          'rgba(245, 158, 11, 0.72)',
          1.6,
          [6, 5]
        );
      }
    }

    // 2. Plot conic locus (Marching squares + degenerate fallback for double line / single point)
    if (info.type === 'Đường thẳng kép') {
      if (Math.hypot(q.A, q.B) > 1e-4) {
        drawImplicitLine(ctx, q.A, q.B, q.D, '#38bdf8', 3.0);
      } else {
        drawImplicitLine(ctx, q.B, q.C, q.E, '#38bdf8', 3.0);
      }
    } else if (info.type.indexOf('Điểm kép') === 0 && info.center) {
      drawPointHandle(ctx, info.center.x, info.center.y, 'I (Điểm kép)', '#38bdf8', false, false);
    } else if (info.hasRealLocus) {
      drawMarchingQuadric(ctx);
    }

    // 3. Conjugate diameter & parallel chords along direction c
    if (info.conj.valid) {
      drawImplicitLine(ctx, info.conj.a, info.conj.b, info.conj.c, '#10b981', 2.2);
      if (q.showChords) {
        var u = q.dirC.x;
        var v = q.dirC.y;
        var dirLen = Math.hypot(u, v);
        if (dirLen > 1e-4) {
          var ux = u / dirLen;
          var uy = v / dirLen;
          // Draw 4 chords parallel to c intersecting conic when quadratic form along c != 0
          var qa = q.A * ux * ux + 2 * q.B * ux * uy + q.C * uy * uy;
          var anchor = info.center || { x: 0, y: 0 };
          var nx = -uy;
          var ny = ux;
          for (var k = -2; k <= 2; k++) {
            if (k === 0) continue;
            var px = anchor.x + k * 0.65 * nx;
            var py = anchor.y + k * 0.65 * ny;
            if (Math.abs(qa) > 1e-4) {
              var qb = 2 * ((q.A * px + q.B * py + q.D) * ux + (q.B * px + q.C * py + q.E) * uy);
              var qc = evalQuadric(px, py);
              var disc = qb * qb - 4 * qa * qc;
              if (disc > 0) {
                var t1 = (-qb - Math.sqrt(disc)) / (2 * qa);
                var t2 = (-qb + Math.sqrt(disc)) / (2 * qa);
                var s1 = worldToScreen(px + t1 * ux, py + t1 * uy);
                var s2 = worldToScreen(px + t2 * ux, py + t2 * uy);
                var sMid = worldToScreen(px + ((t1 + t2) * 0.5) * ux, py + ((t1 + t2) * 0.5) * uy);
                ctx.save();
                ctx.strokeStyle = 'rgba(167, 139, 250, 0.72)';
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(s1.x, s1.y);
                ctx.lineTo(s2.x, s2.y);
                ctx.stroke();
                ctx.fillStyle = '#10b981';
                ctx.beginPath();
                ctx.arc(sMid.x, sMid.y, 3.6, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }
            }
          }
        }
      }
    }

    // 4. Center point I
    if (info.center) {
      drawPointHandle(ctx, info.center.x, info.center.y, 'Tâm I', '#f59e0b', false, false);
    }

    // 5. Draggable direction vector c (anchored at origin for clarity)
    drawArrowWorld(ctx, 0, 0, q.dirC.x, q.dirC.y, '#a78bfa', 2.6);
    drawPointHandle(ctx, q.dirC.x, q.dirC.y, 'Phương c', '#a78bfa', true, runtime.hoverHandle === 'dirC');

    drawBadgeOverlay(ctx, [
      'Loại afin: ' + info.type,
      'Kéo đầu vectơ tím (c) để xoay phương dây cung & đường kính liên hợp xanh lá'
    ]);
  }

  function project3D(x, y, z, yaw, pitch) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw);
    var cp = Math.cos(pitch), sp = Math.sin(pitch);

    // Rotate around vertical screen Y axis (yaw), then X axis (pitch)
    // Map math coordinates: x_right = x2, y_up = z_vert, z_depth = x1
    var x1 = x * cy - z * sy;
    var z1 = x * sy + z * cy;
    var y2 = y * cp - z1 * sp;
    var z2 = y * sp + z1 * cp;

    var camDist = 6.2;
    var scale = (Math.min(runtime.width, runtime.height) * 0.42) * camDist / Math.max(1.2, camDist - z2);
    return {
      x: runtime.width * 0.5 + x1 * scale,
      y: runtime.height * 0.52 - y2 * scale,
      depth: z2
    };
  }

  function renderLab3Ruled3D(ctx) {
    drawBaseBackground(ctx, false);
    var q = state.quadrics;
    if (q.autoRotate) {
      q.yaw += 0.008;
    }

    var yaw = q.yaw;
    var pitch = q.pitch;

    function draw3DSegment(p1, p2, color, width, dash) {
      var s1 = project3D(p1[0], p1[1], p1[2], yaw, pitch);
      var s2 = project3D(p2[0], p2[1], p2[2], yaw, pitch);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(s1.x, s1.y);
      ctx.lineTo(s2.x, s2.y);
      ctx.stroke();
      ctx.restore();
    }

    // 3D Coordinate Axes (horizontal x2, vertical x1 or x3, depth)
    draw3DSegment([-2.1, 0, 0], [2.1, 0, 0], 'rgba(148,163,184,0.35)', 1.2, [4, 4]);
    draw3DSegment([0, -2.0, 0], [0, 2.0, 0], 'rgba(148,163,184,0.35)', 1.2, [4, 4]);
    draw3DSegment([0, 0, -2.1], [0, 0, 2.1], 'rgba(148,163,184,0.35)', 1.2, [4, 4]);

    if (q.surfaceType === 'hyperboloid1') {
      // -x1^2 + x2^2 + x3^2 = 1  (with vertical axis = x1 -> screen Y!)
      var nRulings = 20;
      var tMax = 1.45;
      for (var i = 0; i < nRulings; i++) {
        var th = (i / nRulings) * Math.PI * 2;
        var ct = Math.cos(th), st = Math.sin(th);
        // Family 1 (Cyan): (x2, x1_vert, x3)
        var a1 = [ct - (-tMax) * st, -tMax, st + (-tMax) * ct];
        var b1 = [ct - tMax * st, tMax, st + tMax * ct];
        draw3DSegment(a1, b1, 'rgba(56, 189, 248, 0.58)', 1.4);

        // Family 2 (Amber)
        var a2 = [ct + (-tMax) * st, -tMax, st - (-tMax) * ct];
        var b2 = [ct + tMax * st, tMax, st - tMax * ct];
        draw3DSegment(a2, b2, 'rgba(245, 158, 11, 0.58)', 1.4);
      }

      // Waist ellipse (x1 = 0, x2^2 + x3^2 = 1)
      ctx.save();
      ctx.strokeStyle = 'rgba(241, 245, 249, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (var k = 0; k <= 64; k++) {
        var phi = (k / 64) * Math.PI * 2;
        var pr = project3D(Math.cos(phi), 0, Math.sin(phi), yaw, pitch);
        if (k === 0) ctx.moveTo(pr.x, pr.y);
        else ctx.lineTo(pr.x, pr.y);
      }
      ctx.stroke();
      ctx.restore();

      // Highlighted intersecting pair of rulings through waist point at angle alpha
      var alpha = q.rulingHighlight * Math.PI * 2;
      var ca = Math.cos(alpha), sa = Math.sin(alpha);
      draw3DSegment([ca + tMax * sa, -tMax, sa - tMax * ca], [ca - tMax * sa, tMax, sa + tMax * ca], '#38bdf8', 3.0);
      draw3DSegment([ca - tMax * sa, -tMax, sa + tMax * ca], [ca + tMax * sa, tMax, sa - tMax * ca], '#f59e0b', 3.0);
      var hit = project3D(ca, 0, sa, yaw, pitch);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(hit.x, hit.y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadgeOverlay(ctx, [
        'Hyperboloit 1 tầng: -x₁² + x₂² + x₃² = 1',
        'Cyan & Amber: 2 họ đường sinh thẳng | Kéo chuột để xoay 3D'
      ]);
    } else {
      // Saddle: -x1^2 + x2^2 = 2*x3  (vertical = x3 -> screen Y!)
      // Map math (x1, x2, x3) -> screen3D (x2, x3_vert*0.85, x1)
      var count = 13;
      var lim = 1.35;
      for (var idx = -6; idx <= 6; idx++) {
        var c = (idx / 6) * 1.4;
        // Family 1 (Cyan): x2 - x1 = c => x2 = s + c/2, x1 = s - c/2 => x3 = c*s
        var sA1 = Math.max(-lim - c * 0.5, -lim + c * 0.5);
        var sB1 = Math.min(lim - c * 0.5, lim + c * 0.5);
        if (sA1 < sB1) {
          draw3DSegment(
            [sA1 + c * 0.5, (c * sA1) * 0.75, sA1 - c * 0.5],
            [sB1 + c * 0.5, (c * sB1) * 0.75, sB1 - c * 0.5],
            'rgba(56, 189, 248, 0.65)',
            1.5
          );
        }
        // Family 2 (Amber): x2 + x1 = c => x2 = c/2 + s, x1 = c/2 - s => x3 = c*s
        var sA2 = Math.max(-lim - c * 0.5, c * 0.5 - lim);
        var sB2 = Math.min(lim - c * 0.5, c * 0.5 + lim);
        if (sA2 < sB2) {
          draw3DSegment(
            [c * 0.5 + sA2, (c * sA2) * 0.75, c * 0.5 - sA2],
            [c * 0.5 + sB2, (c * sB2) * 0.75, c * 0.5 - sB2],
            'rgba(245, 158, 11, 0.65)',
            1.5
          );
        }
      }

      // Highlighted intersecting pair at a saddle point (x1, x2, x3)
      var cHi = (q.rulingHighlight - 0.5) * 1.6;
      var x2H = cHi, x1H = 0, x3H = (x2H * x2H - x1H * x1H) * 0.5;
      var c1 = x2H - x1H, c2 = x2H + x1H;
      draw3DSegment([-1.2 + c1 * 0.5, (c1 * -1.2) * 0.75, -1.2 - c1 * 0.5], [1.2 + c1 * 0.5, (c1 * 1.2) * 0.75, 1.2 - c1 * 0.5], '#38bdf8', 3.0);
      draw3DSegment([c2 * 0.5 - 1.2, (c2 * -1.2) * 0.75, c2 * 0.5 + 1.2], [c2 * 0.5 + 1.2, (c2 * 1.2) * 0.75, c2 * 0.5 - 1.2], '#f59e0b', 3.0);
      var hitS = project3D(x2H, x3H * 0.75, x1H, yaw, pitch);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(hitS.x, hitS.y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadgeOverlay(ctx, [
        'Yên ngựa (Paraboloid Hyperbolic): -x₁² + x₂² = 2x₃',
        'Mọi điểm đều có 2 đường sinh thẳng (Cyan & Amber) cắt nhau | Kéo xoay 3D'
      ]);
    }
  }

  function updateLab3Readout() {
    var box = document.getElementById('lab-quadric-readout');
    if (!box) return;
    var q = state.quadrics;
    if (q.subMode === '2d') {
      var info = analyzeQuadric();
      box.innerHTML =
        '<div class="readout-box" style="margin-bottom:8px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
            '<strong>Phân loại Afin</strong>' +
            '<span class="tag ' + (info.hasRealLocus ? 'tag-cyan' : 'tag-rose') + '">' + info.type + '</span>' +
          '</div>' +
          '<div style="font-family:var(--font-mono);font-size:0.79rem;line-height:1.55">' +
            'δ = AC - B² = ' + fmt(info.delta, 3) + '<br>' +
            'Δ = det(M) = ' + fmt(info.Delta, 3) + '<br>' +
            (info.center ? 'Tâm I = (' + fmt(info.center.x, 2) + ', ' + fmt(info.center.y, 2) + ')' : 'Không có tâm duy nhất (δ = 0)') +
          '</div>' +
        '</div>' +
        '<div class="readout-box">' +
          '<div style="font-weight:700;font-size:0.83rem;margin-bottom:4px">Đường kính liên hợp phương $\\vec{c}=(' + fmt(q.dirC.x, 1) + ',' + fmt(q.dirC.y, 1) + ')$</div>' +
          '<div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--emerald)">' +
            (info.conj.valid
              ? fmt(info.conj.a, 2) + 'x + ' + fmt(info.conj.b, 2) + 'y + ' + fmt(info.conj.c, 2) + ' = 0'
              : 'Phương c là phương tiệm cận — không có đk liên hợp hữu hạn') +
          '</div>' +
        '</div>';
      renderMathSafe(box);
    } else {
      box.innerHTML =
        '<div class="readout-box">' +
          '<div style="font-weight:700;font-size:0.85rem;margin-bottom:6px">' +
            (q.surfaceType === 'hyperboloid1' ? 'Hyperboloit một tầng' : 'Paraboloid Hyperbolic (Yên ngựa)') +
          '</div>' +
          '<div style="font-size:0.82rem;color:var(--text-secondary);line-height:1.55">' +
            (q.surfaceType === 'hyperboloid1'
              ? 'Phương trình: $-x_1^2 + x_2^2 + x_3^2 = 1$.<br>Bất biến afin: mặt bậc hai có tâm, chứa <strong>2 họ đường sinh thẳng</strong> phân biệt (Cyan & Amber).'
              : 'Phương trình: $-x_1^2 + x_2^2 = 2x_3$.<br>Mặt không tâm, chứa <strong>2 họ đường sinh thẳng</strong> cắt nhau tại mỗi điểm.') +
          '</div>' +
        '</div>';
      renderMathSafe(box);
    }
  }

  /* ---------------------------------------------------------
     LAB 4: EUCLIDEAN SPACE E^2 (ISOMETRY, DISTANCE, POWER)
     --------------------------------------------------------- */
  function applyIsometry(pt, overrideType) {
    var e = state.euclid;
    var t = overrideType || e.isoType;
    if (t === 'translation') {
      return { x: pt.x + e.transV.x, y: pt.y + e.transV.y };
    }
    if (t === 'rotation') {
      var phi = e.rotAngleDeg * Math.PI / 180;
      var cp = Math.cos(phi), sp = Math.sin(phi);
      var dx = pt.x - e.rotCenter.x;
      var dy = pt.y - e.rotCenter.y;
      return {
        x: e.rotCenter.x + dx * cp - dy * sp,
        y: e.rotCenter.y + dx * sp + dy * cp
      };
    }
    // Axis unit vector from axisP1 -> axisP2
    var ax = e.axisP2.x - e.axisP1.x;
    var ay = e.axisP2.y - e.axisP1.y;
    var len = Math.hypot(ax, ay) || 1;
    var ux = ax / len;
    var uy = ay / len;
    var px = pt.x - e.axisP1.x;
    var py = pt.y - e.axisP1.y;
    var dot = px * ux + py * uy;
    var projX = e.axisP1.x + dot * ux;
    var projY = e.axisP1.y + dot * uy;
    var ref = { x: 2 * projX - pt.x, y: 2 * projY - pt.y };
    if (t === 'reflection') return ref;
    return { x: ref.x + e.glideShift * ux, y: ref.y + e.glideShift * uy };
  }

  function getIsometryMatrixInfo() {
    var e = state.euclid;
    if (e.isoType === 'translation') {
      return {
        A: [[1, 0], [0, 1]],
        det: 1,
        kind: 'Phép dời hình thuận (Tịnh tiến)',
        fixed: Math.hypot(e.transV.x, e.transV.y) < 1e-3 ? 'Toàn mặt phẳng' : 'Không có điểm kép (∅)'
      };
    }
    if (e.isoType === 'rotation') {
      var phi = e.rotAngleDeg * Math.PI / 180;
      var cp = Math.cos(phi), sp = Math.sin(phi);
      return {
        A: [[cp, -sp], [sp, cp]],
        det: 1,
        kind: 'Phép dời hình thuận (Phép quay)',
        fixed: Math.abs(e.rotAngleDeg % 360) < 0.5 ? 'Toàn mặt phẳng' : '1 điểm kép: Tâm I(' + fmt(e.rotCenter.x, 1) + ',' + fmt(e.rotCenter.y, 1) + ')'
      };
    }
    var ax = e.axisP2.x - e.axisP1.x;
    var ay = e.axisP2.y - e.axisP1.y;
    var len = Math.hypot(ax, ay) || 1;
    var ux = ax / len, uy = ay / len;
    var mat = [[2 * ux * ux - 1, 2 * ux * uy], [2 * ux * uy, 2 * uy * uy - 1]];
    if (e.isoType === 'reflection') {
      return {
        A: mat,
        det: -1,
        kind: 'Phép dời hình nghịch (Đối xứng trục)',
        fixed: 'Vô số điểm kép: toàn bộ trục Δ'
      };
    }
    return {
      A: mat,
      det: -1,
      kind: 'Phép dời hình nghịch (Đối xứng trượt)',
      fixed: Math.abs(e.glideShift) < 1e-2 ? 'Trục Δ (suy biến về đx trục)' : 'Không có điểm kép (∅)'
    };
  }

  function getEuclidHandles() {
    var e = state.euclid;
    if (e.subMode === 'isometry') {
      var list = [
        { id: 'M', point: e.M, label: 'M', color: '#38bdf8' },
        { id: 'N', point: e.N, label: 'N', color: '#10b981' }
      ];
      if (e.isoType === 'translation') {
        list.push({ id: 'transV', point: e.transV, label: 'v', color: '#f59e0b' });
      } else if (e.isoType === 'rotation') {
        list.push({ id: 'rotCenter', point: e.rotCenter, label: 'Tâm I', color: '#f59e0b' });
      } else {
        list.push({ id: 'axisP1', point: e.axisP1, label: 'Δ₁', color: '#f59e0b' });
        list.push({ id: 'axisP2', point: e.axisP2, label: 'Δ₂', color: '#f59e0b' });
      }
      return list;
    }
    if (e.subMode === 'distance') {
      return [
        { id: 'distM', point: e.distM, label: 'M', color: '#38bdf8' },
        { id: 'distA', point: e.distA, label: 'A', color: '#f59e0b' },
        { id: 'distB', point: e.distB, label: 'B', color: '#f59e0b' }
      ];
    }
    return [
      { id: 'O1', point: e.O1, label: 'O₁', color: '#38bdf8' },
      { id: 'O2', point: e.O2, label: 'O₂', color: '#f59e0b' },
      { id: 'powP', point: e.powP, label: 'P', color: '#10b981' }
    ];
  }

  function drawFlagPolygon(ctx, pts, fill, stroke, dash) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var sp = worldToScreen(pts[i].x, pts[i].y);
      if (i === 0) ctx.moveTo(sp.x, sp.y);
      else ctx.lineTo(sp.x, sp.y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function renderLab4Canvas(ctx) {
    drawBaseBackground(ctx, true);
    var e = state.euclid;

    if (e.subMode === 'isometry') {
      // Asymmetric F-flag around M to clearly show orientation preservation vs reversal
      var flagSrc = [
        { x: -2.4, y: -0.4 },
        { x: -1.45, y: -0.4 },
        { x: -1.45, y: -0.05 },
        { x: -2.0, y: -0.05 },
        { x: -2.0, y: 0.25 },
        { x: -1.6, y: 0.25 },
        { x: -1.6, y: 0.55 },
        { x: -2.0, y: 0.55 },
        { x: -2.0, y: 0.9 },
        { x: -2.4, y: 0.9 }
      ];
      drawFlagPolygon(ctx, flagSrc, 'rgba(56, 189, 248, 0.16)', '#38bdf8');

      if (e.isoType === 'glide') {
        var flagMid = flagSrc.map(function (p) { return applyIsometry(p, 'reflection'); });
        drawFlagPolygon(ctx, flagMid, 'rgba(148, 163, 184, 0.08)', 'rgba(148, 163, 184, 0.5)', [4, 4]);
      }

      var flagImg = flagSrc.map(function (p) { return applyIsometry(p); });
      var imgColor = (e.isoType === 'translation' || e.isoType === 'rotation') ? '#10b981' : '#f43f5e';
      var imgFill = (e.isoType === 'translation' || e.isoType === 'rotation') ? 'rgba(16, 185, 129, 0.18)' : 'rgba(244, 63, 94, 0.16)';
      drawFlagPolygon(ctx, flagImg, imgFill, imgColor);

      // Isometry geometric controls
      if (e.isoType === 'translation') {
        drawArrowWorld(ctx, 0, 0, e.transV.x, e.transV.y, '#f59e0b', 2.6);
        drawPointHandle(ctx, e.transV.x, e.transV.y, 'v', '#f59e0b', true, runtime.hoverHandle === 'transV');
      } else if (e.isoType === 'rotation') {
        var sI = worldToScreen(e.rotCenter.x, e.rotCenter.y);
        var sM = worldToScreen(e.M.x, e.M.y);
        var Mp0 = applyIsometry(e.M);
        var sMp0 = worldToScreen(Mp0.x, Mp0.y);
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
        ctx.beginPath();
        ctx.moveTo(sI.x, sI.y); ctx.lineTo(sM.x, sM.y);
        ctx.moveTo(sI.x, sI.y); ctx.lineTo(sMp0.x, sMp0.y);
        ctx.stroke();
        ctx.restore();
        drawPointHandle(ctx, e.rotCenter.x, e.rotCenter.y, 'Tâm I', '#f59e0b', true, runtime.hoverHandle === 'rotCenter');
      } else {
        drawLineThrough(ctx, e.axisP1.x, e.axisP1.y, e.axisP2.x, e.axisP2.y, '#f59e0b', 2.3);
        drawPointHandle(ctx, e.axisP1.x, e.axisP1.y, 'Δ₁', '#f59e0b', true, runtime.hoverHandle === 'axisP1');
        drawPointHandle(ctx, e.axisP2.x, e.axisP2.y, 'Δ₂', '#f59e0b', true, runtime.hoverHandle === 'axisP2');
      }

      // Segment MN -> M'N'
      var Mp = applyIsometry(e.M);
      var Np = applyIsometry(e.N);
      var pM = worldToScreen(e.M.x, e.M.y), pN = worldToScreen(e.N.x, e.N.y);
      var pMp = worldToScreen(Mp.x, Mp.y), pNp = worldToScreen(Np.x, Np.y);
      ctx.save();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(pM.x, pM.y); ctx.lineTo(pN.x, pN.y); ctx.stroke();
      ctx.strokeStyle = imgColor;
      ctx.beginPath(); ctx.moveTo(pMp.x, pMp.y); ctx.lineTo(pNp.x, pNp.y); ctx.stroke();
      ctx.restore();

      drawPointHandle(ctx, e.M.x, e.M.y, 'M', '#38bdf8', true, runtime.hoverHandle === 'M');
      drawPointHandle(ctx, e.N.x, e.N.y, 'N', '#10b981', true, runtime.hoverHandle === 'N');
      drawPointHandle(ctx, Mp.x, Mp.y, "M'", imgColor, false, false);
      drawPointHandle(ctx, Np.x, Np.y, "N'", imgColor, false, false);

      drawBadgeOverlay(ctx, [
        'Hình chữ F chứng minh hướng: Thuận (det=+1) giữ hướng | Nghịch (det=-1) đảo hướng',
        'Kéo M, N hoặc phần tử điều khiển vàng'
      ]);
    } else if (e.subMode === 'distance') {
      var A = e.distA, B = e.distB, M = e.distM;
      var abx = B.x - A.x, aby = B.y - A.y;
      var ab2 = abx * abx + aby * aby || 1e-6;
      var tH = ((M.x - A.x) * abx + (M.y - A.y) * aby) / ab2;
      var H = { x: A.x + tH * abx, y: A.y + tH * aby };
      var K = { x: A.x + e.distKT * abx, y: A.y + e.distKT * aby };

      drawLineThrough(ctx, A.x, A.y, B.x, B.y, '#f59e0b', 2.4);
      var sM = worldToScreen(M.x, M.y);
      var sH = worldToScreen(H.x, H.y);
      var sK = worldToScreen(K.x, K.y);

      ctx.save();
      // MK comparison line
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(167, 139, 250, 0.75)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(sM.x, sM.y); ctx.lineTo(sK.x, sK.y); ctx.stroke();
      // MH perpendicular line
      ctx.setLineDash([]);
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(sM.x, sM.y); ctx.lineTo(sH.x, sH.y); ctx.stroke();

      // Right angle symbol at H
      var lenAB = Math.sqrt(ab2);
      var ux = abx / lenAB, uy = aby / lenAB;
      var dMH = Math.hypot(M.x - H.x, M.y - H.y);
      if (dMH > 0.15) {
        var nx = (M.x - H.x) / dMH, ny = (M.y - H.y) / dMH;
        var sz = 0.22;
        var r1 = worldToScreen(H.x + ux * sz, H.y + uy * sz);
        var r2 = worldToScreen(H.x + ux * sz + nx * sz, H.y + uy * sz + ny * sz);
        var r3 = worldToScreen(H.x + nx * sz, H.y + ny * sz);
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(r1.x, r1.y); ctx.lineTo(r2.x, r2.y); ctx.lineTo(r3.x, r3.y);
        ctx.stroke();
      }
      ctx.restore();

      drawPointHandle(ctx, H.x, H.y, 'H (Hình chiếu)', '#10b981', false, false);
      drawPointHandle(ctx, K.x, K.y, 'K ∈ Δ', '#a78bfa', false, false);
      drawPointHandle(ctx, M.x, M.y, 'M', '#38bdf8', true, runtime.hoverHandle === 'distM');
      drawPointHandle(ctx, A.x, A.y, 'A', '#f59e0b', true, runtime.hoverHandle === 'distA');
      drawPointHandle(ctx, B.x, B.y, 'B', '#f59e0b', true, runtime.hoverHandle === 'distB');

      drawBadgeOverlay(ctx, [
        'Hình chiếu vuông góc H cho khoảng cách ngắn nhất d(M, Δ) = MH ≤ MK',
        'Kéo M, A, B để thay đổi vị trí'
      ]);
    } else {
      // Power & Radical axis of 2 circles
      var scale = getWorldScale();
      var sO1 = worldToScreen(e.O1.x, e.O1.y);
      var sO2 = worldToScreen(e.O2.x, e.O2.y);
      var sP = worldToScreen(e.powP.x, e.powP.y);

      ctx.save();
      // Circle 1
      ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(sO1.x, sO1.y, e.R1 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Circle 2
      ctx.fillStyle = 'rgba(245, 158, 11, 0.1)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(sO2.x, sO2.y, e.R2 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Line of centers O1O2
      drawLineThrough(ctx, e.O1.x, e.O1.y, e.O2.x, e.O2.y, 'rgba(148,163,184,0.35)', 1.2, [4, 4]);

      // Radical axis: 2(x2-x1)x + 2(y2-y1)y + (x1^2+y1^2-R1^2 - x2^2-y2^2+R2^2) = 0
      var ra = 2 * (e.O2.x - e.O1.x);
      var rb = 2 * (e.O2.y - e.O1.y);
      var rc = (e.O1.x * e.O1.x + e.O1.y * e.O1.y - e.R1 * e.R1) - (e.O2.x * e.O2.x + e.O2.y * e.O2.y - e.R2 * e.R2);
      if (Math.hypot(ra, rb) > 1e-4) {
        drawImplicitLine(ctx, ra, rb, rc, '#10b981', 2.6);
      }

      // Tangent from P to Circle 1 if P is outside (C1)
      var d1 = Math.hypot(e.powP.x - e.O1.x, e.powP.y - e.O1.y);
      if (d1 > e.R1 + 0.02) {
        var ang1 = Math.atan2(e.powP.y - e.O1.y, e.powP.x - e.O1.x);
        var alpha = Math.acos(clamp(e.R1 / d1, -1, 1));
        var T1 = { x: e.O1.x + e.R1 * Math.cos(ang1 + alpha), y: e.O1.y + e.R1 * Math.sin(ang1 + alpha) };
        var sT1 = worldToScreen(T1.x, T1.y);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(sP.x, sP.y); ctx.lineTo(sT1.x, sT1.y); ctx.stroke();
        ctx.setLineDash([]);
        drawPointHandle(ctx, T1.x, T1.y, 'T₁', '#38bdf8', false, false);
      }

      // Tangent from P to Circle 2 if P is outside (C2)
      var d2 = Math.hypot(e.powP.x - e.O2.x, e.powP.y - e.O2.y);
      if (d2 > e.R2 + 0.02) {
        var ang2 = Math.atan2(e.powP.y - e.O2.y, e.powP.x - e.O2.x);
        var alpha2 = Math.acos(clamp(e.R2 / d2, -1, 1));
        var T2 = { x: e.O2.x + e.R2 * Math.cos(ang2 - alpha2), y: e.O2.y + e.R2 * Math.sin(ang2 - alpha2) };
        var sT2 = worldToScreen(T2.x, T2.y);
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(sP.x, sP.y); ctx.lineTo(sT2.x, sT2.y); ctx.stroke();
        ctx.setLineDash([]);
        drawPointHandle(ctx, T2.x, T2.y, 'T₂', '#f59e0b', false, false);
      }
      ctx.restore();

      drawPointHandle(ctx, e.O1.x, e.O1.y, 'O₁', '#38bdf8', true, runtime.hoverHandle === 'O1');
      drawPointHandle(ctx, e.O2.x, e.O2.y, 'O₂', '#f59e0b', true, runtime.hoverHandle === 'O2');
      drawPointHandle(ctx, e.powP.x, e.powP.y, 'P', '#10b981', true, runtime.hoverHandle === 'powP');

      drawBadgeOverlay(ctx, [
        'Đường xanh lá: Trục đẳng phương Δ₁₂ (vuông góc O₁O₂)',
        'Khi P ∈ Δ₁₂ thì phương tích ℘(P/(C₁)) = ℘(P/(C₂)) (PT₁ = PT₂)'
      ]);
    }
  }

  function updateLab4Readout() {
    var box = document.getElementById('lab-euclid-readout');
    if (!box) return;
    var e = state.euclid;

    if (e.subMode === 'isometry') {
      var info = getIsometryMatrixInfo();
      var Mp = applyIsometry(e.M);
      var Np = applyIsometry(e.N);
      var dSrc = Math.hypot(e.N.x - e.M.x, e.N.y - e.M.y);
      var dImg = Math.hypot(Np.x - Mp.x, Np.y - Mp.y);

      box.innerHTML =
        '<div class="readout-box" style="margin-bottom:8px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
            '<strong style="font-size:0.84rem">' + info.kind + '</strong>' +
            '<span class="tag ' + (info.det > 0 ? 'tag-emerald' : 'tag-rose') + '">det(A) = ' + (info.det > 0 ? '+1' : '-1') + '</span>' +
          '</div>' +
          '<div style="font-family:var(--font-mono);font-size:0.78rem;line-height:1.55">' +
            'A = [[' + fmt(info.A[0][0]) + ', ' + fmt(info.A[0][1]) + '], [' + fmt(info.A[1][0]) + ', ' + fmt(info.A[1][1]) + ']]<br>' +
            'Điểm kép: ' + info.fixed +
          '</div>' +
        '</div>' +
        '<div class="readout-box">' +
          '<div class="invariant-status-row">' +
            '<span>Khoảng cách $d(M, N)$</span>' +
            '<strong>' + fmt(dSrc, 3) + '</strong>' +
          '</div>' +
          '<div class="invariant-status-row">' +
            '<span>Khoảng cách $d(M\', N\')$</span>' +
            '<span class="tag tag-emerald">' + fmt(dImg, 3) + ' (Bảo toàn!)</span>' +
          '</div>' +
        '</div>';
    } else if (e.subMode === 'distance') {
      var A = e.distA, B = e.distB, M = e.distM;
      var a = B.y - A.y;
      var b = A.x - B.x;
      var c = -(a * A.x + b * A.y);
      var norm = Math.hypot(a, b) || 1;
      var dMH = Math.abs(a * M.x + b * M.y + c) / norm;
      var K = { x: A.x + e.distKT * (B.x - A.x), y: A.y + e.distKT * (B.y - A.y) };
      var dMK = Math.hypot(M.x - K.x, M.y - K.y);

      box.innerHTML =
        '<div class="readout-box">' +
          '<div style="font-weight:700;font-size:0.84rem;margin-bottom:6px">Công thức khoảng cách $d(M, \\Delta)$</div>' +
          '<div style="font-family:var(--font-mono);font-size:0.78rem;line-height:1.6">' +
            'Δ: ' + fmt(a, 2) + 'x + ' + fmt(b, 2) + 'y + ' + fmt(c, 2) + ' = 0<br>' +
            'd(M, Δ) = |ax_M+by_M+c| / √(a²+b²) = <strong style="color:var(--emerald)">' + fmt(dMH, 3) + '</strong><br>' +
            'Độ dài MK = ' + fmt(dMK, 3) + ' ≥ MH' +
          '</div>' +
        '</div>';
    } else {
      var p1 = Math.pow(e.powP.x - e.O1.x, 2) + Math.pow(e.powP.y - e.O1.y, 2) - e.R1 * e.R1;
      var p2 = Math.pow(e.powP.x - e.O2.x, 2) + Math.pow(e.powP.y - e.O2.y, 2) - e.R2 * e.R2;
      var equalPow = Math.abs(p1 - p2) < 0.15;

      box.innerHTML =
        '<div class="readout-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
            '<strong style="font-size:0.84rem">Phương tích tại P</strong>' +
            '<span class="tag ' + (equalPow ? 'tag-emerald' : 'tag-cyan') + '">' + (equalPow ? 'P ∈ Trục đẳng phương!' : '℘₁ ≠ ℘₂') + '</span>' +
          '</div>' +
          '<div style="font-family:var(--font-mono);font-size:0.79rem;line-height:1.6">' +
            '℘(P/(C₁)) = PO₁² - R₁² = ' + fmt(p1, 2) + '<br>' +
            '℘(P/(C₂)) = PO₂² - R₂² = ' + fmt(p2, 2) + '<br>' +
            '|℘₁ - ℘₂| = ' + fmt(Math.abs(p1 - p2), 2) +
          '</div>' +
        '</div>';
    }
    renderMathSafe(box);
  }

  /* ---------------------------------------------------------
     CONTROLS PANEL BUILDER FOR EACH LAB
     --------------------------------------------------------- */
  function buildControlsHtml(labId) {
    if (labId === 'affine') {
      var s1 = state.affine;
      return (
        '<div>' +
          '<h3 style="margin:0 0 4px;font-size:1.05rem">Biến đổi Afin trong $\\mathbb{A}^2$</h3>' +
          '<p style="margin:0;font-size:0.82rem;color:var(--text-muted)">Kéo 3 đỉnh ảnh $A\', B\', C\'$ trên Canvas hoặc chọn phép biến đổi mẫu.</p>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
          '<button class="btn btn-sm btn-ghost" data-aff-preset="identity">Đơn vị</button>' +
          '<button class="btn btn-sm btn-ghost" data-aff-preset="scale">Co giãn</button>' +
          '<button class="btn btn-sm btn-ghost" data-aff-preset="shear">Trượt (Shear)</button>' +
          '<button class="btn btn-sm btn-ghost" data-aff-preset="isometry">Quay + Tịnh tiến</button>' +
          '<button class="btn btn-sm btn-amber" data-aff-preset="degenerate">Suy biến det=0</button>' +
        '</div>' +
        '<div class="control-group">' +
          '<label><span>Tỉ số điểm $P$ trên cạnh $BC$ ($t$)</span><span id="lbl-aff-t">' + fmt(s1.ratioT, 2) + '</span></label>' +
          '<input type="range" id="rng-aff-t" min="0.1" max="0.9" step="0.05" value="' + s1.ratioT + '" />' +
        '</div>' +
        '<div style="display:flex;gap:12px;font-size:0.82rem;color:var(--text-secondary)">' +
          '<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="chk-aff-grid" ' + (s1.showGrid ? 'checked' : '') + ' /> Lưới afin</label>' +
          '<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="chk-aff-circle" ' + (s1.showCircle ? 'checked' : '') + ' /> Đường tròn → Elip</label>' +
        '</div>' +
        '<div id="lab-affine-readout"></div>'
      );
    }

    if (labId === 'barycenter') {
      var s2 = state.barycenter;
      return (
        '<div>' +
          '<h3 style="margin:0 0 4px;font-size:1.05rem">Tâm tỉ cự &amp; Đơn hình lồi</h3>' +
          '<p style="margin:0;font-size:0.82rem;color:var(--text-muted)">Chỉnh trọng số $\\lambda_i$ (âm hoặc dương) và kéo $P_0, P_1, P_2, M, N$.</p>' +
        '</div>' +
        '<div class="control-group">' +
          '<label><span>Trọng số $\\lambda_0$ (đỉnh $P_0$)</span><span id="lbl-bary-w0">' + fmt(s2.weights[0]) + '</span></label>' +
          '<input type="range" id="rng-bary-w0" min="-2" max="3" step="0.05" value="' + s2.weights[0] + '" />' +
        '</div>' +
        '<div class="control-group">' +
          '<label><span>Trọng số $\\lambda_1$ (đỉnh $P_1$)</span><span id="lbl-bary-w1">' + fmt(s2.weights[1]) + '</span></label>' +
          '<input type="range" id="rng-bary-w1" min="-2" max="3" step="0.05" value="' + s2.weights[1] + '" />' +
        '</div>' +
        '<div class="control-group">' +
          '<label><span>Trọng số $\\lambda_2$ (đỉnh $P_2$)</span><span id="lbl-bary-w2">' + fmt(s2.weights[2]) + '</span></label>' +
          '<input type="range" id="rng-bary-w2" min="-2" max="3" step="0.05" value="' + s2.weights[2] + '" />' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' +
          '<button class="btn btn-sm btn-ghost" data-bary-preset="centroid">Trọng tâm (1,1,1)</button>' +
          '<button class="btn btn-sm btn-ghost" data-bary-preset="edge">Cạnh P₀P₁ (1,2,0)</button>' +
          '<button class="btn btn-sm btn-amber" data-bary-preset="neg">Trọng số âm (-0.6,1,1)</button>' +
          '<button class="btn btn-sm btn-ghost" data-bary-preset="zero">Tổng = 0 (-1,0.5,0.5)</button>' +
        '</div>' +
        '<div class="control-group">' +
          '<label><span>Vị trí $Q=(1-t)M+tN$ ($t$)</span><span id="lbl-bary-t">' + fmt(s2.segT, 2) + '</span></label>' +
          '<input type="range" id="rng-bary-t" min="0" max="1" step="0.02" value="' + s2.segT + '" />' +
        '</div>' +
        '<div id="lab-bary-readout"></div>'
      );
    }

    if (labId === 'quadrics') {
      var s3 = state.quadrics;
      var html =
        '<div>' +
          '<h3 style="margin:0 0 4px;font-size:1.05rem">Đường bậc hai &amp; Mặt kẻ 3D</h3>' +
          '<div style="display:flex;gap:6px;margin-top:8px">' +
            '<button class="btn btn-sm ' + (s3.subMode === '2d' ? 'btn-primary' : 'btn-ghost') + '" data-q3-mode="2d">Phần A: Đường bậc hai 2D</button>' +
            '<button class="btn btn-sm ' + (s3.subMode === '3d' ? 'btn-primary' : 'btn-ghost') + '" data-q3-mode="3d">Phần B: Mặt kẻ 3D</button>' +
          '</div>' +
        '</div>';

      if (s3.subMode === '2d') {
        var presetButtons = '';
        Object.keys(QUADRIC_PRESETS).forEach(function (k) {
          var activeCls = s3.presetKey === k ? 'btn-primary' : 'btn-ghost';
          presetButtons += '<button class="btn btn-sm ' + activeCls + '" data-q2-preset="' + k + '">' + QUADRIC_PRESETS[k].name + '</button>';
        });
        html +=
          '<div style="display:flex;flex-wrap:wrap;gap:5px">' + presetButtons + '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
            '<div class="control-group"><label><span>A (x²)</span><span id="lbl-q-A">' + fmt(s3.A, 1) + '</span></label><input type="range" data-q-coef="A" min="-3" max="3" step="0.1" value="' + s3.A + '" /></div>' +
            '<div class="control-group"><label><span>B (2xy)</span><span id="lbl-q-B">' + fmt(s3.B, 1) + '</span></label><input type="range" data-q-coef="B" min="-3" max="3" step="0.1" value="' + s3.B + '" /></div>' +
            '<div class="control-group"><label><span>C (y²)</span><span id="lbl-q-C">' + fmt(s3.C, 1) + '</span></label><input type="range" data-q-coef="C" min="-3" max="3" step="0.1" value="' + s3.C + '" /></div>' +
            '<div class="control-group"><label><span>D (2x)</span><span id="lbl-q-D">' + fmt(s3.D, 1) + '</span></label><input type="range" data-q-coef="D" min="-3" max="3" step="0.1" value="' + s3.D + '" /></div>' +
            '<div class="control-group"><label><span>E (2y)</span><span id="lbl-q-E">' + fmt(s3.E, 1) + '</span></label><input type="range" data-q-coef="E" min="-3" max="3" step="0.1" value="' + s3.E + '" /></div>' +
            '<div class="control-group"><label><span>F</span><span id="lbl-q-F">' + fmt(s3.F, 1) + '</span></label><input type="range" data-q-coef="F" min="-5" max="5" step="0.2" value="' + s3.F + '" /></div>' +
          '</div>' +
          '<label style="display:flex;align-items:center;gap:6px;font-size:0.82rem;color:var(--text-secondary);cursor:pointer">' +
            '<input type="checkbox" id="chk-q-chords" ' + (s3.showChords ? 'checked' : '') + ' /> Hiện các dây cung // phương $\\vec{c}$' +
          '</label>';
      } else {
        html +=
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            '<button class="btn btn-sm ' + (s3.surfaceType === 'hyperboloid1' ? 'btn-emerald' : 'btn-ghost') + '" data-surf="hyperboloid1">Hyperboloit 1 tầng</button>' +
            '<button class="btn btn-sm ' + (s3.surfaceType === 'saddle' ? 'btn-emerald' : 'btn-ghost') + '" data-surf="saddle">Mặt Yên Ngựa</button>' +
          '</div>' +
          '<div class="control-group">' +
            '<label><span>Chọn cặp đường sinh nổi bật</span><span id="lbl-q3-hi">' + fmt(s3.rulingHighlight, 2) + '</span></label>' +
            '<input type="range" id="rng-q3-hi" min="0" max="1" step="0.02" value="' + s3.rulingHighlight + '" />' +
          '</div>' +
          '<label style="display:flex;align-items:center;gap:6px;font-size:0.82rem;color:var(--text-secondary);cursor:pointer">' +
            '<input type="checkbox" id="chk-q3-rot" ' + (s3.autoRotate ? 'checked' : '') + ' /> Tự động xoay 3D' +
          '</label>';
      }
      html += '<div id="lab-quadric-readout"></div>';
      return html;
    }

    // Lab 4: Euclid E^2
    var s4 = state.euclid;
    var html4 =
      '<div>' +
        '<h3 style="margin:0 0 4px;font-size:1.05rem">Không gian Ơclit $\\mathbb{E}^2$</h3>' +
        '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px">' +
          '<button class="btn btn-sm ' + (s4.subMode === 'isometry' ? 'btn-primary' : 'btn-ghost') + '" data-euc-mode="isometry">4 Phép dời hình</button>' +
          '<button class="btn btn-sm ' + (s4.subMode === 'distance' ? 'btn-primary' : 'btn-ghost') + '" data-euc-mode="distance">d(M, Δ)</button>' +
          '<button class="btn btn-sm ' + (s4.subMode === 'power' ? 'btn-primary' : 'btn-ghost') + '" data-euc-mode="power">Phương tích &amp; Trục ĐP</button>' +
        '</div>' +
      '</div>';

    if (s4.subMode === 'isometry') {
      html4 +=
        '<div style="display:flex;gap:5px;flex-wrap:wrap">' +
          '<button class="btn btn-sm ' + (s4.isoType === 'translation' ? 'btn-emerald' : 'btn-ghost') + '" data-iso="translation">Tịnh tiến</button>' +
          '<button class="btn btn-sm ' + (s4.isoType === 'rotation' ? 'btn-emerald' : 'btn-ghost') + '" data-iso="rotation">Quay góc φ</button>' +
          '<button class="btn btn-sm ' + (s4.isoType === 'reflection' ? 'btn-amber' : 'btn-ghost') + '" data-iso="reflection">Đối xứng trục</button>' +
          '<button class="btn btn-sm ' + (s4.isoType === 'glide' ? 'btn-amber' : 'btn-ghost') + '" data-iso="glide">Đối xứng trượt</button>' +
        '</div>';
      if (s4.isoType === 'rotation') {
        html4 +=
          '<div class="control-group">' +
            '<label><span>Góc quay $\\varphi$</span><span id="lbl-euc-phi">' + s4.rotAngleDeg + '°</span></label>' +
            '<input type="range" id="rng-euc-phi" min="-180" max="180" step="5" value="' + s4.rotAngleDeg + '" />' +
          '</div>';
      } else if (s4.isoType === 'glide') {
        html4 +=
          '<div class="control-group">' +
            '<label><span>Độ dài trượt $k$ dọc trục $\\Delta$</span><span id="lbl-euc-glide">' + fmt(s4.glideShift, 1) + '</span></label>' +
            '<input type="range" id="rng-euc-glide" min="-3" max="3" step="0.1" value="' + s4.glideShift + '" />' +
          '</div>';
      }
    } else if (s4.subMode === 'distance') {
      html4 +=
        '<div class="control-group">' +
          '<label><span>Điểm thử $K \\in \\Delta$</span><span id="lbl-euc-kt">' + fmt(s4.distKT, 2) + '</span></label>' +
          '<input type="range" id="rng-euc-kt" min="-0.3" max="1.3" step="0.02" value="' + s4.distKT + '" />' +
        '</div>';
    } else {
      html4 +=
        '<div class="control-group">' +
          '<label><span>Bán kính $R_1$ (xanh dương)</span><span id="lbl-euc-r1">' + fmt(s4.R1, 2) + '</span></label>' +
          '<input type="range" id="rng-euc-r1" min="0.4" max="2.6" step="0.05" value="' + s4.R1 + '" />' +
        '</div>' +
        '<div class="control-group">' +
          '<label><span>Bán kính $R_2$ (vàng cam)</span><span id="lbl-euc-r2">' + fmt(s4.R2, 2) + '</span></label>' +
          '<input type="range" id="rng-euc-r2" min="0.4" max="2.6" step="0.05" value="' + s4.R2 + '" />' +
        '</div>' +
        '<button class="btn btn-sm btn-emerald" id="btn-snap-radical">Đặt P lên Trục đẳng phương</button>';
    }

    html4 += '<div id="lab-euclid-readout"></div>';
    return html4;
  }

  function refreshCurrentReadout() {
    if (runtime.activeLabId === 'affine') updateLab1Readout();
    else if (runtime.activeLabId === 'barycenter') updateLab2Readout();
    else if (runtime.activeLabId === 'quadrics') updateLab3Readout();
    else if (runtime.activeLabId === 'euclid') updateLab4Readout();
  }

  function bindControlsEvents(panel) {
    if (!panel) return;
    var lab = runtime.activeLabId;

    if (lab === 'affine') {
      panel.querySelectorAll('[data-aff-preset]').forEach(function (btn) {
        addTrackedListener(btn, 'click', function () {
          applyAffinePreset(btn.getAttribute('data-aff-preset'));
          grantLabInteractionXP('affine:preset', 15, 'Thử nghiệm ma trận biến đổi Afin!');
        });
      });
      var rngT = panel.querySelector('#rng-aff-t');
      if (rngT) {
        addTrackedListener(rngT, 'input', function () {
          state.affine.ratioT = parseFloat(rngT.value);
          var lbl = panel.querySelector('#lbl-aff-t');
          if (lbl) lbl.textContent = fmt(state.affine.ratioT, 2);
          updateLab1Readout();
        });
      }
      var chkGrid = panel.querySelector('#chk-aff-grid');
      if (chkGrid) {
        addTrackedListener(chkGrid, 'change', function () { state.affine.showGrid = chkGrid.checked; });
      }
      var chkCirc = panel.querySelector('#chk-aff-circle');
      if (chkCirc) {
        addTrackedListener(chkCirc, 'change', function () { state.affine.showCircle = chkCirc.checked; });
      }
    } else if (lab === 'barycenter') {
      [0, 1, 2].forEach(function (idx) {
        var r = panel.querySelector('#rng-bary-w' + idx);
        if (r) {
          addTrackedListener(r, 'input', function () {
            state.barycenter.weights[idx] = parseFloat(r.value);
            var lbl = panel.querySelector('#lbl-bary-w' + idx);
            if (lbl) lbl.textContent = fmt(state.barycenter.weights[idx]);
            if (state.barycenter.weights[idx] < 0) {
              grantLabInteractionXP('barycenter:neg', 15, 'Kiểm chứng trọng số âm đưa G ra ngoài đơn hình!');
            }
            updateLab2Readout();
          });
        }
      });
      panel.querySelectorAll('[data-bary-preset]').forEach(function (btn) {
        addTrackedListener(btn, 'click', function () {
          var p = btn.getAttribute('data-bary-preset');
          if (p === 'centroid') state.barycenter.weights = [1, 1, 1];
          else if (p === 'edge') state.barycenter.weights = [1, 2, 0];
          else if (p === 'neg') {
            state.barycenter.weights = [-0.6, 1, 1];
            grantLabInteractionXP('barycenter:neg', 15, 'Kiểm chứng trọng số âm đưa G ra ngoài đơn hình!');
          } else if (p === 'zero') state.barycenter.weights = [-1, 0.5, 0.5];
          renderControlsPanel();
        });
      });
      var rT = panel.querySelector('#rng-bary-t');
      if (rT) {
        addTrackedListener(rT, 'input', function () {
          state.barycenter.segT = parseFloat(rT.value);
          var lbl = panel.querySelector('#lbl-bary-t');
          if (lbl) lbl.textContent = fmt(state.barycenter.segT, 2);
          updateLab2Readout();
        });
      }
    } else if (lab === 'quadrics') {
      panel.querySelectorAll('[data-q3-mode]').forEach(function (btn) {
        addTrackedListener(btn, 'click', function () {
          state.quadrics.subMode = btn.getAttribute('data-q3-mode');
          grantLabInteractionXP('quadrics:' + state.quadrics.subMode, 15, 'Khám phá Đường bậc hai & Mặt kẻ 3D!');
          renderControlsPanel();
        });
      });
      panel.querySelectorAll('[data-q2-preset]').forEach(function (btn) {
        addTrackedListener(btn, 'click', function () {
          var k = btn.getAttribute('data-q2-preset');
          var pr = QUADRIC_PRESETS[k];
          if (pr) {
            state.quadrics.presetKey = k;
            state.quadrics.A = pr.A;
            state.quadrics.B = pr.B;
            state.quadrics.C = pr.C;
            state.quadrics.D = pr.D;
            state.quadrics.E = pr.E;
            state.quadrics.F = pr.F;
            grantLabInteractionXP('quadrics:preset', 15, 'Phân loại 9 dạng đường bậc hai Afin!');
            renderControlsPanel();
          }
        });
      });
      panel.querySelectorAll('[data-q-coef]').forEach(function (inp) {
        addTrackedListener(inp, 'input', function () {
          var k = inp.getAttribute('data-q-coef');
          state.quadrics[k] = parseFloat(inp.value);
          state.quadrics.presetKey = '';
          var lbl = panel.querySelector('#lbl-q-' + k);
          if (lbl) lbl.textContent = fmt(state.quadrics[k], 1);
          updateLab3Readout();
        });
      });
      var chkCh = panel.querySelector('#chk-q-chords');
      if (chkCh) {
        addTrackedListener(chkCh, 'change', function () { state.quadrics.showChords = chkCh.checked; });
      }
      panel.querySelectorAll('[data-surf]').forEach(function (btn) {
        addTrackedListener(btn, 'click', function () {
          state.quadrics.surfaceType = btn.getAttribute('data-surf');
          grantLabInteractionXP('quadrics:3d', 20, 'Khám phá 2 họ đường sinh thẳng trên Mặt kẻ 3D!');
          renderControlsPanel();
        });
      });
      var rngHi = panel.querySelector('#rng-q3-hi');
      if (rngHi) {
        addTrackedListener(rngHi, 'input', function () {
          state.quadrics.rulingHighlight = parseFloat(rngHi.value);
          var lbl = panel.querySelector('#lbl-q3-hi');
          if (lbl) lbl.textContent = fmt(state.quadrics.rulingHighlight, 2);
        });
      }
      var chkRot = panel.querySelector('#chk-q3-rot');
      if (chkRot) {
        addTrackedListener(chkRot, 'change', function () { state.quadrics.autoRotate = chkRot.checked; });
      }
    } else if (lab === 'euclid') {
      panel.querySelectorAll('[data-euc-mode]').forEach(function (btn) {
        addTrackedListener(btn, 'click', function () {
          state.euclid.subMode = btn.getAttribute('data-euc-mode');
          grantLabInteractionXP('euclid:' + state.euclid.subMode, 15, 'Khám phá Không gian Ơclit E²!');
          renderControlsPanel();
        });
      });
      panel.querySelectorAll('[data-iso]').forEach(function (btn) {
        addTrackedListener(btn, 'click', function () {
          state.euclid.isoType = btn.getAttribute('data-iso');
          grantLabInteractionXP('euclid:iso', 15, 'Thực hành 4 phép dời hình trong E²!');
          renderControlsPanel();
        });
      });
      var rPhi = panel.querySelector('#rng-euc-phi');
      if (rPhi) {
        addTrackedListener(rPhi, 'input', function () {
          state.euclid.rotAngleDeg = parseInt(rPhi.value, 10);
          var lbl = panel.querySelector('#lbl-euc-phi');
          if (lbl) lbl.textContent = state.euclid.rotAngleDeg + '°';
          updateLab4Readout();
        });
      }
      var rGl = panel.querySelector('#rng-euc-glide');
      if (rGl) {
        addTrackedListener(rGl, 'input', function () {
          state.euclid.glideShift = parseFloat(rGl.value);
          var lbl = panel.querySelector('#lbl-euc-glide');
          if (lbl) lbl.textContent = fmt(state.euclid.glideShift, 1);
          updateLab4Readout();
        });
      }
      var rKt = panel.querySelector('#rng-euc-kt');
      if (rKt) {
        addTrackedListener(rKt, 'input', function () {
          state.euclid.distKT = parseFloat(rKt.value);
          var lbl = panel.querySelector('#lbl-euc-kt');
          if (lbl) lbl.textContent = fmt(state.euclid.distKT, 2);
          updateLab4Readout();
        });
      }
      var rR1 = panel.querySelector('#rng-euc-r1');
      if (rR1) {
        addTrackedListener(rR1, 'input', function () {
          state.euclid.R1 = parseFloat(rR1.value);
          var lbl = panel.querySelector('#lbl-euc-r1');
          if (lbl) lbl.textContent = fmt(state.euclid.R1, 2);
          updateLab4Readout();
        });
      }
      var rR2 = panel.querySelector('#rng-euc-r2');
      if (rR2) {
        addTrackedListener(rR2, 'input', function () {
          state.euclid.R2 = parseFloat(rR2.value);
          var lbl = panel.querySelector('#lbl-euc-r2');
          if (lbl) lbl.textContent = fmt(state.euclid.R2, 2);
          updateLab4Readout();
        });
      }
      var snapBtn = panel.querySelector('#btn-snap-radical');
      if (snapBtn) {
        addTrackedListener(snapBtn, 'click', function () {
          var e = state.euclid;
          var ra = 2 * (e.O2.x - e.O1.x);
          var rb = 2 * (e.O2.y - e.O1.y);
          var rc = (e.O1.x * e.O1.x + e.O1.y * e.O1.y - e.R1 * e.R1) - (e.O2.x * e.O2.x + e.O2.y * e.O2.y - e.R2 * e.R2);
          var norm2 = ra * ra + rb * rb;
          if (norm2 > 1e-5) {
            var val = ra * e.powP.x + rb * e.powP.y + rc;
            e.powP.x -= (val * ra) / norm2;
            e.powP.y -= (val * rb) / norm2;
            updateLab4Readout();
          }
        });
      }
    }
  }

  function renderControlsPanel() {
    var panel = document.getElementById('lab-controls-panel');
    if (!panel) return;
    // Clear previous panel-specific listeners and rebind cleanly by re-attaching canvas + window listeners too
    panel.innerHTML = buildControlsHtml(runtime.activeLabId);
    renderMathSafe(panel);
    rebindAllListeners();
    refreshCurrentReadout();
  }

  /* ---------------------------------------------------------
     POINTER INTERACTION (DRAG HANDLES & 3D ORBIT)
     --------------------------------------------------------- */
  function getActiveHandles() {
    if (runtime.activeLabId === 'affine') return getAffineHandles();
    if (runtime.activeLabId === 'barycenter') return getBaryHandles();
    if (runtime.activeLabId === 'quadrics') {
      return state.quadrics.subMode === '2d'
        ? [{ id: 'dirC', point: state.quadrics.dirC, label: 'c', color: '#a78bfa' }]
        : [];
    }
    if (runtime.activeLabId === 'euclid') return getEuclidHandles();
    return [];
  }

  function applyHandleDrag(id, wx, wy) {
    var bx = clamp(wx, -5.2, 5.2);
    var by = clamp(wy, -3.5, 3.5);
    var lab = runtime.activeLabId;

    if (lab === 'affine') {
      state.affine[id].x = bx;
      state.affine[id].y = by;
      state.affine.presetName = 'Tùy chỉnh';
      grantLabInteractionXP('affine:drag', 15, 'Kéo đỉnh biến đổi afin trực tiếp!');
      updateLab1Readout();
    } else if (lab === 'barycenter') {
      if (id === 'P0') { state.barycenter.P[0].x = bx; state.barycenter.P[0].y = by; }
      else if (id === 'P1') { state.barycenter.P[1].x = bx; state.barycenter.P[1].y = by; }
      else if (id === 'P2') { state.barycenter.P[2].x = bx; state.barycenter.P[2].y = by; }
      else if (id === 'M') state.barycenter.mBary = clampBaryToSimplex(cartesianToBary(bx, by));
      else if (id === 'N') state.barycenter.nBary = clampBaryToSimplex(cartesianToBary(bx, by));
      grantLabInteractionXP('barycenter:drag', 15, 'Khám phá tâm tỉ cự & đơn hình lồi!');
      updateLab2Readout();
    } else if (lab === 'quadrics' && id === 'dirC') {
      if (Math.hypot(bx, by) > 0.25) {
        state.quadrics.dirC.x = bx;
        state.quadrics.dirC.y = by;
      }
      grantLabInteractionXP('quadrics:dragC', 15, 'Xoay phương dây cung tìm đường kính liên hợp!');
      updateLab3Readout();
    } else if (lab === 'euclid') {
      var e = state.euclid;
      if (e[id]) {
        e[id].x = bx;
        e[id].y = by;
        grantLabInteractionXP('euclid:drag', 15, 'Tương tác phép dời hình & phương tích Ơclit!');
        updateLab4Readout();
      }
    }
  }

  function getCanvasPointerPos(ev) {
    var rect = runtime.canvas.getBoundingClientRect();
    return {
      sx: ev.clientX - rect.left,
      sy: ev.clientY - rect.top
    };
  }

  function bindCanvasInteraction() {
    var canvas = runtime.canvas;
    if (!canvas) return;

    addTrackedListener(canvas, 'pointerdown', function (ev) {
      var pos = getCanvasPointerPos(ev);
      if (runtime.activeLabId === 'quadrics' && state.quadrics.subMode === '3d') {
        runtime.dragState = { type: 'orbit3d', lastX: pos.sx, lastY: pos.sy };
        if (canvas.setPointerCapture) canvas.setPointerCapture(ev.pointerId);
        return;
      }

      var handles = getActiveHandles();
      var best = null;
      var bestDist = 24;
      for (var i = 0; i < handles.length; i++) {
        var sp = worldToScreen(handles[i].point.x, handles[i].point.y);
        var d = Math.hypot(pos.sx - sp.x, pos.sy - sp.y);
        if (d < bestDist) {
          bestDist = d;
          best = handles[i];
        }
      }
      if (best) {
        runtime.dragState = { type: 'handle', id: best.id };
        runtime.hoverHandle = best.id;
        if (canvas.setPointerCapture) canvas.setPointerCapture(ev.pointerId);
      }
    });

    addTrackedListener(canvas, 'pointermove', function (ev) {
      var pos = getCanvasPointerPos(ev);
      if (runtime.dragState) {
        if (runtime.dragState.type === 'orbit3d') {
          var dx = pos.sx - runtime.dragState.lastX;
          var dy = pos.sy - runtime.dragState.lastY;
          state.quadrics.yaw += dx * 0.01;
          state.quadrics.pitch = clamp(state.quadrics.pitch + dy * 0.01, -1.35, 1.35);
          runtime.dragState.lastX = pos.sx;
          runtime.dragState.lastY = pos.sy;
          return;
        }
        var wPt = screenToWorld(pos.sx, pos.sy);
        applyHandleDrag(runtime.dragState.id, wPt.x, wPt.y);
        return;
      }

      if (runtime.activeLabId === 'quadrics' && state.quadrics.subMode === '3d') {
        runtime.hoverHandle = null;
        canvas.style.cursor = 'grab';
        return;
      }

      var handles = getActiveHandles();
      var hovered = null;
      var bestDist = 22;
      for (var i = 0; i < handles.length; i++) {
        var sp = worldToScreen(handles[i].point.x, handles[i].point.y);
        var d = Math.hypot(pos.sx - sp.x, pos.sy - sp.y);
        if (d < bestDist) {
          bestDist = d;
          hovered = handles[i].id;
        }
      }
      runtime.hoverHandle = hovered;
      canvas.style.cursor = hovered ? 'pointer' : 'default';
    });

    function endDrag(ev) {
      if (runtime.dragState && canvas.releasePointerCapture) {
        try { canvas.releasePointerCapture(ev.pointerId); } catch (e) { /* noop */ }
      }
      runtime.dragState = null;
    }

    addTrackedListener(canvas, 'pointerup', endDrag);
    addTrackedListener(canvas, 'pointercancel', endDrag);
  }

  function rebindAllListeners() {
    clearListeners();
    if (!runtime.container) return;

    // Sub-tab switching
    runtime.container.querySelectorAll('[data-lab-tab]').forEach(function (btn) {
      addTrackedListener(btn, 'click', function () {
        var nextId = btn.getAttribute('data-lab-tab');
        if (nextId && nextId !== runtime.activeLabId) {
          switchLab(nextId);
        }
      });
    });

    bindControlsEvents(document.getElementById('lab-controls-panel'));
    bindCanvasInteraction();
    addTrackedListener(window, 'resize', syncCanvasSize);
  }

  /* ---------------------------------------------------------
     MAIN RENDER LOOP & MOUNT / UNMOUNT LIFECYCLE
     --------------------------------------------------------- */
  function drawFrame() {
    if (!runtime.canvas) return;
    syncCanvasSize();
    var ctx = runtime.ctx;
    if (ctx) {
      if (runtime.activeLabId === 'affine') renderLab1Canvas(ctx);
      else if (runtime.activeLabId === 'barycenter') renderLab2Canvas(ctx);
      else if (runtime.activeLabId === 'quadrics') {
        if (state.quadrics.subMode === '2d') renderLab3Quadric2D(ctx);
        else renderLab3Ruled3D(ctx);
      } else if (runtime.activeLabId === 'euclid') renderLab4Canvas(ctx);
    }
    runtime.rafId = window.requestAnimationFrame(drawFrame);
  }

  function switchLab(labId) {
    var valid = LAB_TABS.some(function (t) { return t.id === labId; });
    runtime.activeLabId = valid ? labId : 'affine';
    runtime.dragState = null;
    runtime.hoverHandle = null;

    if (runtime.container) {
      runtime.container.querySelectorAll('[data-lab-tab]').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-lab-tab') === runtime.activeLabId);
      });
    }

    renderControlsPanel();
    grantLabInteractionXP(runtime.activeLabId + ':open', 10, 'Mở phòng thí nghiệm ' + runtime.activeLabId.toUpperCase());
  }

  function mount(containerEl, initialLabId) {
    unmount();
    if (!containerEl) return;
    runtime.container = containerEl;

    var startLab = LAB_TABS.some(function (t) { return t.id === initialLabId; }) ? initialLabId : 'affine';
    runtime.activeLabId = startLab;

    var tabsHtml = LAB_TABS.map(function (t) {
      return (
        '<button class="subtab-btn ' + (t.id === startLab ? 'active' : '') + '" data-lab-tab="' + t.id + '">' +
          '<span>' + t.label + '</span>' +
          '<span class="tag tag-cyan">' + t.badge + '</span>' +
        '</button>'
      );
    }).join('');

    containerEl.innerHTML =
      '<div class="subtab-bar">' + tabsHtml + '</div>' +
      '<div class="lab-shell">' +
        '<div class="lab-canvas-wrap">' +
          '<canvas class="lab-canvas" id="afin-lab-canvas"></canvas>' +
        '</div>' +
        '<aside class="lab-controls-panel" id="lab-controls-panel"></aside>' +
      '</div>';

    runtime.canvas = document.getElementById('afin-lab-canvas');

    // Guard against 0px canvas on initial mount
    syncCanvasSize();
    if (typeof window.ResizeObserver === 'function' && runtime.canvas && runtime.canvas.parentElement) {
      runtime.resizeObserver = new window.ResizeObserver(function () {
        syncCanvasSize();
      });
      runtime.resizeObserver.observe(runtime.canvas.parentElement);
    }

    renderControlsPanel();
    grantLabInteractionXP(startLab + ':open', 10, 'Khởi động Phòng thí nghiệm Hình học!');
    runtime.rafId = window.requestAnimationFrame(drawFrame);
  }

  function unmount() {
    if (runtime.rafId !== null) {
      window.cancelAnimationFrame(runtime.rafId);
      runtime.rafId = null;
    }
    if (runtime.resizeObserver) {
      try { runtime.resizeObserver.disconnect(); } catch (e) { /* noop */ }
      runtime.resizeObserver = null;
    }
    clearListeners();
    runtime.canvas = null;
    runtime.ctx = null;
    runtime.dragState = null;
    runtime.hoverHandle = null;
    if (runtime.container) {
      runtime.container.innerHTML = '';
      runtime.container = null;
    }
  }

  window.AfinApp.Labs = {
    mount: mount,
    unmount: unmount
  };
})();
