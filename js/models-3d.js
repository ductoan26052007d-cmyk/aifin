/* =========================================================
   3D Interactive Geometry Engine & 12 Models (HTML5 Canvas)
   Covers all 18 lessons of Chapter I (Affine) & Chapter II (Euclid)
   Contract: window.AfinApp.Models3D = {
     LIST, LESSON_MODEL_MAP, mountStudio, mountEmbed, unmount
   }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};

  var LIST = [
    {
      id: 'simplex3d',
      title: '1. Đơn hình 3D & Tâm tỉ cự',
      shortTitle: 'Đơn hình & Tâm tỉ cự',
      chapter: 'Ch.I',
      lessons: '§1.4, §1.5',
      icon: '🔺',
      desc: 'Tứ diện lồi P₀P₁P₂P₃, Hình hộp 3D, trọng số λ₀..λ₃ và đoạn thẳng lồi MN.'
    },
    {
      id: 'planes3d',
      title: '2. Vị trí tương đối trong A³',
      shortTitle: 'Vị trí tương đối A³',
      chapter: 'Ch.I',
      lessons: '§1.3',
      icon: '📐',
      desc: 'Hai mặt cắt theo giao tuyến, song song, hai đường chéo nhau, đường cắt mặt.'
    },
    {
      id: 'affine3d',
      title: '3. Biến đổi Afin trong A³',
      shortTitle: 'Biến đổi Afin 3D',
      chapter: 'Ch.I',
      lessons: '§1.1, §1.2, §1.6, §1.7',
      icon: '🧊',
      desc: 'Lập phương → Hình hộp xiên với Co giãn / Shear / Suy biến det(B)=0.'
    },
    {
      id: 'quadrics3d',
      title: '4. Thư viện 8 Mặt bậc hai 3D',
      shortTitle: '8 Mặt bậc hai 3D',
      chapter: 'Ch.I & II',
      lessons: '§1.8, §2.9',
      icon: '🌐',
      desc: 'Elipxoit, Hyperboloit 1 & 2 tầng, Nón, 2 Paraboloit, 2 Mặt trụ & đường sinh.'
    },
    {
      id: 'vectors3d',
      title: '5. Tích có hướng & Tích hỗn hợp',
      shortTitle: 'Tích có hướng & Hỗn hợp',
      chapter: 'Ch.II',
      lessons: '§2.1, §2.2, §2.3',
      icon: '🧭',
      desc: 'Quy tắc vặn nút chai a ∧ b, thể tích hình hộp (a,b,c) thuận/nghịch/đồng phẳng.'
    },
    {
      id: 'skew3d',
      title: '6. Đường vuông góc chung & Góc E³',
      shortTitle: 'Đường chéo nhau & Góc',
      chapter: 'Ch.II',
      lessons: '§2.4, §2.5',
      icon: '📏',
      desc: 'Đoạn vuông góc chung IJ duy nhất, khoảng cách điểm-mặt & góc đường-mặt.'
    },
    {
      id: 'isometry3d',
      title: '7. Phép dời hình & Đồng dạng 3D',
      shortTitle: 'Dời hình & Đồng dạng 3D',
      chapter: 'Ch.II',
      lessons: '§2.6, §2.7, §2.8',
      icon: '🪞',
      desc: 'Quay trục det=+1, Đối xứng gương det=-1 đổi hướng tam diện, Tịnh tiến, Vị tự.'
    },
    {
      id: 'sphere3d',
      title: '8. Mặt cầu 3D & Mặt phẳng đẳng phương',
      shortTitle: 'Mặt cầu & Đẳng phương',
      chapter: 'Ch.II',
      lessons: '§2.10',
      icon: '🫧',
      desc: 'Hai mặt cầu (S₁),(S₂), mặt phẳng đẳng phương ⊥ I₁I₂, phương tích & tiếp diện.'
    },
    {
      id: 'frame3d',
      title: '9. Mục tiêu Afin & Đổi Mục Tiêu 3D',
      shortTitle: 'Đổi Mục tiêu Afin 3D',
      chapter: 'Ch.I',
      lessons: '§1.1, §1.2',
      icon: '🎯',
      desc: 'Mục tiêu cũ {E₀; E₁,E₂,E₃} & mới {E\'₀; E\'₁,E\'₂,E\'₃}, công thức [x] = C[x\'] + [a₀].'
    },
    {
      id: 'menelaus3d',
      title: '10. Định lí Ménélaus, Céva & Bất biến Afin',
      shortTitle: 'Ménélaus & Céva 3D',
      chapter: 'Ch.I',
      lessons: '§1.7',
      icon: '⚖️',
      desc: 'Ménélaus (thẳng hàng, tích = 1) vs Céva (đồng quy, tích = -1) & bóp méo afin 3D.'
    },
    {
      id: 'hyperplane4d',
      title: '11. 2-Phẳng Bù Vuông Góc E⁴ (Đề 2026)',
      shortTitle: '2-Phẳng Bù Vuông Góc E⁴',
      chapter: 'Ch.II',
      lessons: '§2.4',
      icon: '🌌',
      desc: 'Bài 2 Đề 2026 chiếu 3D: (P), M(2,-1,3,1), n₁,n₂ tạo β, M₀(1,-2,2,2) & MM₀ = 2.'
    },
    {
      id: 'eigen3d',
      title: '12. Chéo Hóa Trực Giao & 3 Phương Chính',
      shortTitle: 'Chéo hóa & Phương chính',
      chapter: 'Ch.II',
      lessons: '§2.9',
      icon: '💠',
      desc: 'Xoay hệ trục về 3 vectơ riêng trực chuẩn u₁, u₂, u₃, khử số hạng chéo xᵢxⱼ.'
    },
    {
      id: 'voxel3d',
      title: '13. Khối Lập Phương Tọa Độ & Khoảng cách E³',
      shortTitle: 'Khối Tọa Độ E³',
      chapter: 'Ch.I & II',
      lessons: '§1.2, §2.3',
      icon: '🎄',
      desc: 'Đặt khối pha lê M(x,y,z), đo khoảng cách Ơclit vs Manhattan & biến dạng khung không gian Afin.'
    }
  ];

  var LESSON_MODEL_MAP = {
    '1.1': 'frame3d', '1.2': 'frame3d', '1.3': 'planes3d', '1.4': 'simplex3d',
    '1.5': 'simplex3d', '1.6': 'affine3d', '1.7': 'menelaus3d', '1.8': 'quadrics3d',
    '2.1': 'vectors3d', '2.2': 'vectors3d', '2.3': 'vectors3d', '2.4': 'hyperplane4d',
    '2.5': 'skew3d', '2.6': 'isometry3d', '2.7': 'isometry3d', '2.8': 'isometry3d',
    '2.9': 'eigen3d', '2.10': 'sphere3d'
  };

  /* ---------------------------------------------------------
     Scoped Styles for Studio & Embed
     --------------------------------------------------------- */
  function ensureStyles() {
    if (document.getElementById('afin-models3d-styles')) return;
    var style = document.createElement('style');
    style.id = 'afin-models3d-styles';
    style.textContent =
      '.m3d-studio-topbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;}' +
      '.m3d-picker-row{display:flex;align-items:center;gap:8px;flex:1;min-width:250px;max-width:520px;}' +
      '.m3d-select{flex:1;min-width:0;padding:9px 13px;border-radius:var(--radius-md,10px);border:1px solid var(--border-subtle);background:var(--bg-card);color:var(--text-primary);font-size:0.86rem;font-weight:600;cursor:pointer;outline:none;transition:border-color .15s ease;}' +
      '.m3d-select:focus{border-color:var(--gold);}' +
      '.m3d-shell{display:grid;grid-template-columns:minmax(0,1.6fr) 356px;gap:18px;align-items:start;padding-bottom:74px;}' +
      '@media(max-width:1024px){.m3d-shell{grid-template-columns:1fr;}}' +
      '.m3d-canvas-wrap{position:relative;background:var(--bg-card);border:1px solid var(--border-strong,var(--border-subtle));border-radius:var(--radius-xl,18px);padding:12px;box-shadow:var(--shadow-sm);overflow:hidden;}' +
      '.m3d-canvas{width:100%;height:560px;display:block;border-radius:var(--radius-lg,12px);background:#071511;border:1px solid rgba(52,211,153,0.18);cursor:grab;touch-action:none;}' +
      '.m3d-canvas:active{cursor:grabbing;}' +
      '.m3d-embed-card{background:var(--bg-input);border:1px solid var(--border-subtle);border-radius:16px;padding:16px;margin:0;}' +
      '.m3d-embed-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;}' +
      '.m3d-embed-title{display:flex;align-items:center;gap:8px;font-weight:600;font-size:0.94rem;color:var(--text-primary);}' +
      '.m3d-embed-canvas-wrap{position:relative;border-radius:12px;overflow:hidden;border:1px solid rgba(52,211,153,0.2);}' +
      '.m3d-embed-canvas{width:100%;height:420px;display:block;background:#071511;cursor:grab;touch-action:none;}' +
      '.m3d-embed-canvas:active{cursor:grabbing;}' +
      '.m3d-embed-controls{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-subtle);}' +
      '.m3d-toolbar{position:absolute;top:22px;right:22px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:5px;z-index:4;max-width:calc(100% - 44px);}' +
      '.m3d-embed-canvas-wrap .m3d-toolbar{top:10px;right:10px;max-width:calc(100% - 20px);}' +
      '.m3d-cam-bar{position:absolute;top:22px;left:22px;display:flex;gap:4px;z-index:4;padding:3px;border-radius:10px;background:rgba(7,19,16,0.68);border:1px solid rgba(94,234,212,0.18);backdrop-filter:blur(10px);}' +
      '.m3d-embed-canvas-wrap .m3d-cam-bar{top:10px;left:10px;}' +
      '[data-theme="snow"] .m3d-cam-bar{background:rgba(255,255,255,0.78);border-color:rgba(15,138,95,0.2);}' +
      '.m3d-cam-pill{padding:4px 9px;border:none;border-radius:7px;background:transparent;color:rgba(244,250,247,0.82);font-size:0.72rem;font-weight:700;cursor:pointer;transition:all .14s ease;}' +
      '[data-theme="snow"] .m3d-cam-pill{color:#1d4235;}' +
      '.m3d-cam-pill:hover{background:rgba(94,234,212,0.16);color:#5eead4;}' +
      '[data-theme="snow"] .m3d-cam-pill:hover{background:rgba(15,138,95,0.12);color:#0f8a5f;}' +
      '.m3d-tool-btn{padding:5px 9px;border-radius:8px;border:1px solid rgba(94,234,212,0.2);background:rgba(7,19,16,0.74);color:#ecf7f2;font-size:0.73rem;font-weight:600;cursor:pointer;backdrop-filter:blur(10px);transition:all .15s ease;}' +
      '[data-theme="snow"] .m3d-tool-btn{background:rgba(255,255,255,0.82);color:#0c231b;border-color:rgba(15,138,95,0.2);}' +
      '.m3d-tool-btn:hover{border-color:var(--gold);color:var(--gold);}' +
      '.m3d-tool-btn.active{background:var(--gold-soft);border-color:var(--gold);color:var(--gold);}' +
      '.m3d-hint{position:absolute;bottom:22px;left:22px;font-size:0.71rem;color:rgba(226,245,236,0.72);background:rgba(7,19,16,0.68);padding:4px 10px;border-radius:999px;border:1px solid rgba(94,234,212,0.16);pointer-events:none;backdrop-filter:blur(8px);}' +
      '[data-theme="snow"] .m3d-hint{background:rgba(255,255,255,0.82);color:#2c5245;border-color:rgba(15,138,95,0.18);}' +
      '.m3d-embed-canvas-wrap .m3d-hint{bottom:10px;left:10px;}' +
      '.m3d-btn-row{display:flex;flex-wrap:wrap;gap:6px;}' +
      '.m3d-pill-btn{padding:6px 10px;border-radius:8px;border:1px solid var(--border-subtle);background:var(--bg-input);color:var(--text-secondary);font-size:0.78rem;font-weight:600;cursor:pointer;transition:all .15s ease;}' +
      '.m3d-pill-btn:hover{border-color:var(--gold-border);color:var(--text-primary);}' +
      '.m3d-pill-btn.active{background:var(--gold-soft);border-color:var(--gold);color:var(--gold);}' +
      '.m3d-matrix{font-family:var(--font-mono,monospace);font-size:0.78rem;line-height:1.45;background:var(--bg-input);padding:8px 10px;border-radius:8px;border:1px solid var(--border-subtle);overflow-x:auto;}';
    document.head.appendChild(style);
  }

  /* ---------------------------------------------------------
     Runtime Instance Tracking & Helpers
     --------------------------------------------------------- */
  var activeInstances = [];
  var sessionXPGranted = false;

  function notifyExploreXP(reason) {
    if (!sessionXPGranted) {
      sessionXPGranted = true;
      if (window.AfinApp && typeof window.AfinApp.addXP === 'function') {
        window.AfinApp.addXP(15, reason || 'Khám phá Mô hình 3D trực quan');
      }
    }
    if (window.AfinApp && typeof window.AfinApp.unlockBadge === 'function') {
      window.AfinApp.unlockBadge('model3d_master');
    }
  }

  function renderMathSafe(el) {
    if (!el) return;
    if (window.AfinApp && typeof window.AfinApp.renderMath === 'function') {
      window.AfinApp.renderMath(el);
    } else if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\\\[', right: '\\\\]', display: true },
            { left: '\\\\(', right: '\\\\)', display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (e) { /* noop */ }
    }
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function fmt(n, d) {
    if (d === undefined) d = 2;
    if (!isFinite(n)) return '—';
    var v = Math.abs(n) < 1e-6 ? 0 : n;
    return v.toFixed(d);
  }

  /* ---------------------------------------------------------
     3D Vector & Matrix Math
     --------------------------------------------------------- */
  function v3(x, y, z) { return { x: x, y: y, z: z }; }
  function add3(a, b) { return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }; }
  function sub3(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
  function scale3(a, s) { return { x: a.x * s, y: a.y * s, z: a.z * s }; }
  function lerp3(a, b, t) {
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t };
  }
  function dot3(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function cross3(a, b) {
    return {
      x: a.y * b.z - a.z * b.y,
      y: a.z * b.x - a.x * b.z,
      z: a.x * b.y - a.y * b.x
    };
  }
  function norm3(a) { return Math.hypot(a.x, a.y, a.z); }
  function normalize3(a) {
    var l = norm3(a);
    return l > 1e-8 ? scale3(a, 1 / l) : v3(0, 0, 1);
  }
  function mat3MulVec(M, p) {
    return {
      x: M[0][0] * p.x + M[0][1] * p.y + M[0][2] * p.z,
      y: M[1][0] * p.x + M[1][1] * p.y + M[1][2] * p.z,
      z: M[2][0] * p.x + M[2][1] * p.y + M[2][2] * p.z
    };
  }
  function mat3Det(M) {
    return (
      M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) -
      M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) +
      M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
    );
  }

  /* ---------------------------------------------------------
     Pure Canvas 3D Projection & Painter's Algorithm Engine
     --------------------------------------------------------- */
  function makeCamera(w, h, yaw, pitch, zoom) {
    var sy = Math.sin(yaw), cy = Math.cos(yaw);
    var sp = Math.sin(pitch), cp = Math.cos(pitch);
    var dist = 9.2 / clamp(zoom || 1, 0.45, 2.6);
    var fov = Math.min(w, h) * 1.15;
    return { w: w, h: h, sy: sy, cy: cy, sp: sp, cp: cp, dist: dist, fov: fov };
  }

  function toCamSpace(p, cam) {
    var xc = -cam.sy * p.x + cam.cy * p.y;
    var yf = cam.cy * p.x + cam.sy * p.y;
    var yc = -cam.sp * yf + cam.cp * p.z;
    var zc = cam.cp * yf + cam.sp * p.z;
    return { xc: xc, yc: yc, zc: zc, depth: cam.dist - zc };
  }

  function projectCam(c, cam) {
    if (c.depth < 0.35) return null;
    var k = cam.fov / c.depth;
    return {
      x: cam.w * 0.5 + c.xc * k,
      y: cam.h * 0.5 - c.yc * k,
      depth: c.depth,
      xc: c.xc,
      yc: c.yc,
      zc: c.zc
    };
  }

  function projectPt(p, cam) {
    return projectCam(toCamSpace(p, cam), cam);
  }

  function parseRgbaShade(baseRgb, alpha, factor) {
    var r = clamp(Math.round(baseRgb[0] * factor), 0, 255);
    var g = clamp(Math.round(baseRgb[1] * factor), 0, 255);
    var b = clamp(Math.round(baseRgb[2] * factor), 0, 255);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  // Precomputed subtle ambient starfield for deep Nordic Noel 3D stage
  var STAR_DUST = [];
  for (var si = 0; si < 38; si++) {
    STAR_DUST.push({
      x: ((si * 73 + 17) % 100) / 100,
      y: ((si * 41 + 29) % 100) / 100,
      r: 0.7 + ((si * 19) % 10) * 0.14,
      p: si * 0.77
    });
  }

  function createScene(cam, viewOpts) {
    viewOpts = viewOpts || {};
    var showGrid = viewOpts.showGrid !== false;
    var showLabels = viewOpts.showLabels !== false;
    var isSnow = Boolean(viewOpts.isSnow);
    var items = [];

    function addPoly(pts3, opts) {
      opts = opts || {};
      var camPts = [];
      var scrPts = [];
      var sumDepth = 0;
      for (var i = 0; i < pts3.length; i++) {
        var cp = toCamSpace(pts3[i], cam);
        var sp = projectCam(cp, cam);
        if (!sp) return;
        camPts.push(cp);
        scrPts.push(sp);
        sumDepth += sp.depth;
      }
      var fill = opts.fill || 'rgba(56,189,248,0.28)';
      var stroke = opts.stroke || null;
      if (opts.rgb && camPts.length >= 3) {
        var e1 = { x: camPts[1].xc - camPts[0].xc, y: camPts[1].yc - camPts[0].yc, z: camPts[1].zc - camPts[0].zc };
        var e2 = { x: camPts[2].xc - camPts[0].xc, y: camPts[2].yc - camPts[0].yc, z: camPts[2].zc - camPts[0].zc };
        var n = normalize3(cross3(e1, e2));
        // Double-sided Blinn-Phong key + cool fill + specular glint + Fresnel rim sheen
        var keyL = normalize3(v3(0.42, 0.62, 0.66));
        var fillL = normalize3(v3(-0.65, -0.22, 0.45));
        var viewV = v3(0, 0, 1);
        var lambertKey = Math.abs(dot3(n, keyL));
        var lambertFill = Math.abs(dot3(n, fillL));
        var halfV = normalize3(add3(keyL, viewV));
        var spec = Math.pow(Math.abs(dot3(n, halfV)), 14) * (isSnow ? 0.36 : 0.52);
        var rim = Math.pow(1 - Math.abs(dot3(n, viewV)), 2.2) * (isSnow ? 0.16 : 0.32);

        var shade = (isSnow ? 0.62 : 0.44) + (isSnow ? 0.42 : 0.56) * lambertKey + 0.18 * lambertFill + rim;
        var br = clamp(Math.round(opts.rgb[0] * shade + 255 * spec), 0, 255);
        var bg = clamp(Math.round(opts.rgb[1] * shade + 255 * spec), 0, 255);
        var bb = clamp(Math.round(opts.rgb[2] * shade + 255 * spec), 0, 255);
        var alpha = opts.alpha !== undefined ? opts.alpha : 0.72;
        fill = 'rgba(' + br + ',' + bg + ',' + bb + ',' + alpha + ')';
        if (stroke && isSnow && stroke.indexOf('148,163,184') !== -1) {
          stroke = 'rgba(12,60,44,0.22)';
        }
      }
      items.push({
        type: 'poly',
        pts: scrPts,
        fill: fill,
        stroke: stroke,
        lineWidth: opts.lineWidth || 1,
        depth: sumDepth / pts3.length + (opts.depthBias || 0)
      });
    }

    function addLine(p1, p2, opts) {
      opts = opts || {};
      var s1 = projectPt(p1, cam);
      var s2 = projectPt(p2, cam);
      if (!s1 || !s2) return;
      items.push({
        type: 'line',
        p1: s1,
        p2: s2,
        color: opts.color || (isSnow ? 'rgba(12,35,27,0.72)' : 'rgba(226,245,236,0.88)'),
        width: opts.width || 1.7,
        dash: opts.dash || null,
        glow: opts.width >= 2.2,
        depth: (s1.depth + s2.depth) * 0.5 + (opts.depthBias || 0)
      });
    }

    function addArrow(p1, p2, opts) {
      opts = opts || {};
      var s1 = projectPt(p1, cam);
      var s2 = projectPt(p2, cam);
      if (!s1 || !s2) return;
      items.push({
        type: 'arrow',
        p1: s1,
        p2: s2,
        color: opts.color || '#38bdf8',
        width: opts.width || 2.3,
        dash: opts.dash || null,
        headSize: opts.headSize || 10,
        depth: (s1.depth + s2.depth) * 0.5 + (opts.depthBias || 0)
      });
    }

    function addPoint(p, opts) {
      opts = opts || {};
      var sp = projectPt(p, cam);
      if (!sp) return;
      items.push({
        type: 'point',
        p: sp,
        r: opts.r !== undefined ? opts.r : 5.4,
        color: opts.color || '#38bdf8',
        stroke: opts.stroke || (isSnow ? '#ffffff' : '#06130f'),
        label: showLabels ? (opts.label || '') : '',
        labelColor: opts.labelColor || (isSnow ? '#0c231b' : '#f4faf7'),
        dx: opts.dx !== undefined ? opts.dx : 10,
        dy: opts.dy !== undefined ? opts.dy : -8,
        depth: sp.depth + (opts.depthBias !== undefined ? opts.depthBias : -0.08)
      });
    }

    function addLabel(p, text, opts) {
      if (!showLabels) return;
      opts = opts || {};
      var sp = projectPt(p, cam);
      if (!sp) return;
      items.push({
        type: 'label',
        p: sp,
        text: text,
        color: opts.color || (isSnow ? '#0c231b' : '#ecf7f2'),
        font: opts.font || '700 11.5px "JetBrains Mono", monospace',
        dx: opts.dx || 0,
        dy: opts.dy || 0,
        depth: sp.depth + (opts.depthBias !== undefined ? opts.depthBias : -0.08)
      });
    }

    function addRightAngle(corner, dirA, dirB, size, color) {
      var uA = scale3(normalize3(dirA), size || 0.24);
      var uB = scale3(normalize3(dirB), size || 0.24);
      var pA = add3(corner, uA);
      var pB = add3(corner, uB);
      var pAB = add3(pA, uB);
      addLine(pA, pAB, { color: color || '#10b981', width: 1.7, depthBias: -0.05 });
      addLine(pB, pAB, { color: color || '#10b981', width: 1.7, depthBias: -0.05 });
    }

    function addFloorGrid(floorZ) {
      if (!showGrid) return;
      var fz = floorZ !== undefined ? floorZ : -2.35;
      var g = 3.0;
      for (var i = -3; i <= 3; i++) {
        var isMain = i === 0;
        var c = isSnow
          ? (isMain ? 'rgba(15,138,95,0.28)' : 'rgba(12,56,42,0.10)')
          : (isMain ? 'rgba(94,234,212,0.28)' : 'rgba(94,234,212,0.08)');
        addLine(v3(-g, i, fz), v3(g, i, fz), { color: c, width: isMain ? 1.25 : 0.9, depthBias: 0.28 });
        addLine(v3(i, -g, fz), v3(i, g, fz), { color: c, width: isMain ? 1.25 : 0.9, depthBias: 0.28 });
      }
      // Subtle glowing polar ring on the floor plane
      var ringSegs = 36;
      var ringCol = isSnow ? 'rgba(194,123,20,0.20)' : 'rgba(245,196,99,0.20)';
      for (var k = 0; k < ringSegs; k++) {
        var a0 = (k / ringSegs) * Math.PI * 2;
        var a1 = ((k + 1) / ringSegs) * Math.PI * 2;
        addLine(v3(Math.cos(a0) * 2.0, Math.sin(a0) * 2.0, fz), v3(Math.cos(a1) * 2.0, Math.sin(a1) * 2.0, fz), { color: ringCol, width: 1.0, depthBias: 0.26 });
      }
    }

    function addFloorAndAxes(floorZ, axisLen) {
      addFloorGrid(floorZ);
      var al = axisLen || 2.65;
      addLine(v3(-al * 0.65, 0, 0), v3(0, 0, 0), { color: isSnow ? 'rgba(214,47,61,0.28)' : 'rgba(240,77,88,0.32)', width: 1.1, dash: [4, 4] });
      addLine(v3(0, -al * 0.65, 0), v3(0, 0, 0), { color: isSnow ? 'rgba(15,138,95,0.28)' : 'rgba(52,211,153,0.32)', width: 1.1, dash: [4, 4] });
      addLine(v3(0, 0, -al * 0.65), v3(0, 0, 0), { color: isSnow ? 'rgba(13,133,133,0.28)' : 'rgba(56,189,248,0.34)', width: 1.1, dash: [4, 4] });
      addArrow(v3(0, 0, 0), v3(al, 0, 0), { color: isSnow ? '#d62f3d' : '#f87171', width: 1.85, headSize: 8 });
      addArrow(v3(0, 0, 0), v3(0, al, 0), { color: isSnow ? '#0f8a5f' : '#34d399', width: 1.85, headSize: 8 });
      addArrow(v3(0, 0, 0), v3(0, 0, al), { color: isSnow ? '#0284c7' : '#38bdf8', width: 1.85, headSize: 8 });
      addLabel(v3(al + 0.22, 0, 0), 'x₁', { color: isSnow ? '#b91c1c' : '#fca5a5' });
      addLabel(v3(0, al + 0.22, 0), 'x₂', { color: isSnow ? '#047857' : '#6ee7b7' });
      addLabel(v3(0, 0, al + 0.22), 'x₃', { color: isSnow ? '#0369a1' : '#7dd3fc' });
      addLabel(v3(-0.18, -0.18, -0.16), 'O', { color: isSnow ? 'rgba(12,35,27,0.68)' : 'rgba(245,196,99,0.85)', font: '700 10.5px "JetBrains Mono", monospace' });
    }

    function drawPillLabel(ctx, text, x, y, textColor, font) {
      ctx.save();
      ctx.font = font;
      var m = ctx.measureText(text);
      var padX = 5, h = 17;
      var bx = x - padX, by = y - 12.5;
      var bw = m.width + padX * 2;
      ctx.fillStyle = isSnow ? 'rgba(255,255,255,0.86)' : 'rgba(6,19,15,0.82)';
      ctx.strokeStyle = isSnow ? 'rgba(12,56,42,0.16)' : 'rgba(94,234,212,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bx, by, bw, h, 5) : ctx.rect(bx, by, bw, h);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = textColor;
      ctx.fillText(text, x, y);
      ctx.restore();
    }

    function flush(ctx) {
      // Painter's algorithm: farthest depth drawn first
      items.sort(function (a, b) { return b.depth - a.depth; });
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (it.type === 'poly') {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(it.pts[0].x, it.pts[0].y);
          for (var j = 1; j < it.pts.length; j++) ctx.lineTo(it.pts[j].x, it.pts[j].y);
          ctx.closePath();
          if (it.fill) {
            ctx.fillStyle = it.fill;
            ctx.fill();
          }
          if (it.stroke) {
            ctx.strokeStyle = it.stroke;
            ctx.lineWidth = it.lineWidth;
            ctx.stroke();
          }
          ctx.restore();
        } else if (it.type === 'line') {
          ctx.save();
          if (it.glow && !isSnow) {
            ctx.shadowColor = it.color;
            ctx.shadowBlur = 7;
          }
          ctx.strokeStyle = it.color;
          ctx.lineWidth = it.width;
          ctx.lineCap = 'round';
          if (it.dash) ctx.setLineDash(it.dash);
          ctx.beginPath();
          ctx.moveTo(it.p1.x, it.p1.y);
          ctx.lineTo(it.p2.x, it.p2.y);
          ctx.stroke();
          ctx.restore();
        } else if (it.type === 'arrow') {
          ctx.save();
          if (!isSnow && it.width >= 2.2) {
            ctx.shadowColor = it.color;
            ctx.shadowBlur = 9;
          }
          ctx.strokeStyle = it.color;
          ctx.fillStyle = it.color;
          ctx.lineWidth = it.width;
          ctx.lineCap = 'round';
          if (it.dash) ctx.setLineDash(it.dash);
          ctx.beginPath();
          ctx.moveTo(it.p1.x, it.p1.y);
          ctx.lineTo(it.p2.x, it.p2.y);
          ctx.stroke();
          ctx.setLineDash([]);
          var dx = it.p2.x - it.p1.x;
          var dy = it.p2.y - it.p1.y;
          var len = Math.hypot(dx, dy);
          if (len > 4) {
            var ang = Math.atan2(dy, dx);
            var hs = it.headSize;
            ctx.beginPath();
            ctx.moveTo(it.p2.x, it.p2.y);
            ctx.lineTo(it.p2.x - hs * Math.cos(ang - 0.36), it.p2.y - hs * Math.sin(ang - 0.36));
            ctx.lineTo(it.p2.x - hs * Math.cos(ang + 0.36), it.p2.y - hs * Math.sin(ang + 0.36));
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        } else if (it.type === 'point') {
          ctx.save();
          // Soft ambient luminous halo
          var haloR = it.r * 2.4;
          var hGrad = ctx.createRadialGradient(it.p.x, it.p.y, it.r * 0.25, it.p.x, it.p.y, haloR);
          hGrad.addColorStop(0, it.color);
          hGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = isSnow ? 0.28 : 0.48;
          ctx.fillStyle = hGrad;
          ctx.beginPath();
          ctx.arc(it.p.x, it.p.y, haloR, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;

          // Main sculpted sphere dot
          ctx.beginPath();
          ctx.arc(it.p.x, it.p.y, it.r, 0, Math.PI * 2);
          ctx.fillStyle = it.color;
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = it.stroke;
          ctx.stroke();

          // Glossy specular pinpoint highlight
          ctx.beginPath();
          ctx.arc(it.p.x - it.r * 0.28, it.p.y - it.r * 0.28, Math.max(1.1, it.r * 0.32), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.78)';
          ctx.fill();

          if (it.label) {
            drawPillLabel(ctx, it.label, it.p.x + it.dx, it.p.y + it.dy, it.labelColor, '700 11.5px "Plus Jakarta Sans", "JetBrains Mono", sans-serif');
          }
          ctx.restore();
        } else if (it.type === 'label') {
          drawPillLabel(ctx, it.text, it.p.x + it.dx, it.p.y + it.dy, it.color, it.font);
        }
      }
    }

    return {
      addPoly: addPoly,
      addLine: addLine,
      addArrow: addArrow,
      addPoint: addPoint,
      addLabel: addLabel,
      addRightAngle: addRightAngle,
      addFloorGrid: addFloorGrid,
      addFloorAndAxes: addFloorAndAxes,
      flush: flush
    };
  }

  function drawBackdrop(ctx, w, h, timeSec, isSnow) {
    ctx.clearRect(0, 0, w, h);
    var t = timeSec || 0;
    var grad = ctx.createRadialGradient(w * 0.5, h * 0.42, 18, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    if (isSnow) {
      grad.addColorStop(0, '#f7fcfa');
      grad.addColorStop(0.62, '#e6f3ee');
      grad.addColorStop(1, '#d3e8e0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle warm golden top corner sunlight
      var sun = ctx.createRadialGradient(w * 0.85, h * 0.14, 10, w * 0.85, h * 0.14, w * 0.45);
      sun.addColorStop(0, 'rgba(245, 196, 99, 0.22)');
      sun.addColorStop(1, 'rgba(245, 196, 99, 0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(15, 138, 95, 0.18)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(0.6, 0.6, w - 1.2, h - 1.2);
      return;
    }

    // Midnight Noel Aurora Studio Backdrop
    grad.addColorStop(0, '#103028');
    grad.addColorStop(0.56, '#091b16');
    grad.addColorStop(1, '#040c0a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle breathing aurora ribbons (emerald & warm starlight gold)
    var aur1 = ctx.createRadialGradient(w * (0.76 + Math.sin(t * 0.35) * 0.05), h * 0.18, 10, w * 0.76, h * 0.18, w * 0.48);
    aur1.addColorStop(0, 'rgba(52, 211, 153, 0.16)');
    aur1.addColorStop(1, 'rgba(52, 211, 153, 0)');
    ctx.fillStyle = aur1;
    ctx.fillRect(0, 0, w, h);

    var aur2 = ctx.createRadialGradient(w * 0.2, h * 0.85, 10, w * 0.2, h * 0.85, w * 0.42);
    aur2.addColorStop(0, 'rgba(245, 196, 99, 0.10)');
    aur2.addColorStop(1, 'rgba(245, 196, 99, 0)');
    ctx.fillStyle = aur2;
    ctx.fillRect(0, 0, w, h);

    // Twinkling ambient dust stars
    for (var i = 0; i < STAR_DUST.length; i++) {
      var sd = STAR_DUST[i];
      var tw = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.4 + sd.p));
      ctx.fillStyle = i % 4 === 0 ? ('rgba(245,196,99,' + tw.toFixed(2) + ')') : ('rgba(167,243,208,' + (tw * 0.78).toFixed(2) + ')');
      ctx.beginPath();
      ctx.arc(sd.x * w, sd.y * h, sd.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(52, 211, 153, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(0.6, 0.6, w - 1.2, h - 1.2);
  }

  function drawParallelogramPlane(scene, center, u, v, halfU, halfV, rgb, alpha, strokeColor) {
    var p00 = add3(center, add3(scale3(u, -halfU), scale3(v, -halfV)));
    var p10 = add3(center, add3(scale3(u, halfU), scale3(v, -halfV)));
    var p11 = add3(center, add3(scale3(u, halfU), scale3(v, halfV)));
    var p01 = add3(center, add3(scale3(u, -halfU), scale3(v, halfV)));
    // Subdivide into 2x2 patches for cleaner depth sorting on intersecting planes
    var ptsGrid = [];
    for (var i = 0; i <= 2; i++) {
      ptsGrid[i] = [];
      for (var j = 0; j <= 2; j++) {
        var fu = -halfU + i * halfU;
        var fv = -halfV + j * halfV;
        ptsGrid[i][j] = add3(center, add3(scale3(u, fu), scale3(v, fv)));
      }
    }
    for (var r = 0; r < 2; r++) {
      for (var c = 0; c < 2; c++) {
        scene.addPoly(
          [ptsGrid[r][c], ptsGrid[r + 1][c], ptsGrid[r + 1][c + 1], ptsGrid[r][c + 1]],
          { rgb: rgb, alpha: alpha, stroke: 'rgba(148,163,184,0.12)', lineWidth: 0.7 }
        );
      }
    }
    scene.addLine(p00, p10, { color: strokeColor, width: 1.4 });
    scene.addLine(p10, p11, { color: strokeColor, width: 1.4 });
    scene.addLine(p11, p01, { color: strokeColor, width: 1.4 });
    scene.addLine(p01, p00, { color: strokeColor, width: 1.4 });
  }

  /* ---------------------------------------------------------
     Default Interactive State for all 12 Models
     --------------------------------------------------------- */
  var modelState = {
    simplex3d: {
      mode: 'tetra', // 'tetra' | 'parallelepiped'
      l0: 1.0, l1: 1.0, l2: 1.0, l3: 1.0,
      tSeg: 0.45,
      shearBox: 0.45
    },
    planes3d: {
      mode: 'intersect_planes', // 'intersect_planes' | 'parallel_planes' | 'skew_lines' | 'line_plane'
      param: 52 // angle (deg) or offset
    },
    affine3d: {
      sx: 1.35, sy: 0.9, shear: 0.45, rotDeg: 20, degenerate: false,
      presetName: 'Biến dạng xiên'
    },
    quadrics3d: {
      type: 'hyperboloid1', // 'ellipsoid'|'hyperboloid1'|'hyperboloid2'|'cone'|'paraboloid_el'|'saddle'|'cyl_el'|'cyl_par'
      a: 1.15, b: 0.95, c: 0.95,
      showRulings: true,
      rulingHighlight: 0.4
    },
    vectors3d: {
      angB: 62,
      cHeight: 1.45,
      cAngle: 30,
      presetName: 'Tam diện thuận'
    },
    skew3d: {
      mode: 'common_perp', // 'common_perp' | 'point_plane' | 'line_plane_angle'
      t1: 0.95,
      t2: -0.85,
      hPoint: 1.65,
      lineAngleDeg: 38
    },
    isometry3d: {
      mode: 'reflection', // 'rotation' | 'reflection' | 'translation' | 'homothety'
      angleDeg: 110,
      shift: 1.4,
      scaleK: -1.15
    },
    sphere3d: {
      mode: 'radical', // 'radical' | 'tangent'
      r1: 1.45,
      r2: 1.15,
      dist: 1.85,
      mX: 0.25, mY: 1.05, mZ: 0.55,
      tanTheta: 38, tanPhi: 32
    },
    frame3d: {
      shiftX: -0.75,
      shiftY: -0.55,
      skew: 0.42,
      scaleP: 0.95,
      ptX: 1.15
    },
    menelaus3d: {
      mode: 'menelaus', // 'menelaus' | 'ceva'
      u: 0.30,
      v: 0.36,
      deltaW: 0.0,
      affineWarp: 0.35
    },
    hyperplane4d: {
      sliceX4: 2.0,
      wTilt: 0.48,
      tTest: 0.85
    },
    eigen3d: {
      shape: 'ellipsoid', // 'ellipsoid' | 'hyperboloid1' | 'hyperboloid2'
      alignPct: 0,
      showPlanes: true
    },
    voxel3d: {
      preset: 'coords', // 'coords' | 'portal' | 'simplex'
      mx: 1.5,
      my: 1.0,
      mz: 1.5,
      shearX: 0.0
    }
  };

  /* ---------------------------------------------------------
     12 MODEL IMPLEMENTATIONS
     --------------------------------------------------------- */
  var MODELS_IMPL = {};

  /* === 1. SIMPLEX 3D & BARYCENTER === */
  MODELS_IMPL.simplex3d = {
    getDefaults: function () {
      return {
        P: [
          v3(-1.35, -1.1, -0.85),
          v3(1.55, -0.95, -0.75),
          v3(-0.15, 1.55, -0.65),
          v3(0.05, 0.1, 1.65)
        ]
      };
    },
    compute: function (s) {
      var P = this.getDefaults().P;
      var sumL = s.l0 + s.l1 + s.l2 + s.l3;
      var valid = Math.abs(sumL) > 0.05;
      var mu = valid ? [s.l0 / sumL, s.l1 / sumL, s.l2 / sumL, s.l3 / sumL] : [0.25, 0.25, 0.25, 0.25];
      var G = v3(0, 0, 0);
      for (var i = 0; i < 4; i++) {
        G = add3(G, scale3(P[i], mu[i]));
      }
      var isInside = valid && mu.every(function (m) { return m >= -1e-5; });
      // Convexity demo segment MN inside simplex
      var M = add3(add3(scale3(P[0], 0.55), scale3(P[1], 0.25)), add3(scale3(P[2], 0.12), scale3(P[3], 0.08)));
      var N = add3(add3(scale3(P[0], 0.08), scale3(P[1], 0.15)), add3(scale3(P[2], 0.32), scale3(P[3], 0.45)));
      var K = lerp3(M, N, s.tSeg);
      var vol6 = Math.abs(dot3(sub3(P[1], P[0]), cross3(sub3(P[2], P[0]), sub3(P[3], P[0]))));
      return { P: P, sumL: sumL, valid: valid, mu: mu, G: G, isInside: isInside, M: M, N: N, K: K, vol: vol6 / 6 };
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.25, 2.45);
      if (s.mode === 'parallelepiped') {
        var O = v3(-1.1, -1.0, -0.9);
        var u = v3(2.1, 0.25, 0.1);
        var v = v3(0.35 + s.shearBox * 0.7, 1.9, 0.15);
        var w = v3(0.25 + s.shearBox * 0.5, 0.3, 1.85);
        var pts = [
          O, add3(O, u), add3(O, add3(u, v)), add3(O, v),
          add3(O, w), add3(O, add3(u, w)), add3(O, add3(add3(u, v), w)), add3(O, add3(v, w))
        ];
        var faces = [
          [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4],
          [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]
        ];
        for (var f = 0; f < faces.length; f++) {
          var fc = faces[f];
          scene.addPoly([pts[fc[0]], pts[fc[1]], pts[fc[2]], pts[fc[3]]], {
            rgb: [56, 189, 248], alpha: 0.22, stroke: 'rgba(56,189,248,0.68)', lineWidth: 1.5
          });
        }
        var centerI = lerp3(pts[0], pts[6], 0.5);
        scene.addLine(pts[0], pts[6], { color: '#f59e0b', width: 2.0, dash: [5, 4] });
        scene.addLine(pts[1], pts[7], { color: 'rgba(245,158,11,0.55)', width: 1.3, dash: [4, 4] });
        scene.addArrow(pts[0], pts[1], { color: '#38bdf8', width: 2.4 });
        scene.addArrow(pts[0], pts[3], { color: '#10b981', width: 2.4 });
        scene.addArrow(pts[0], pts[4], { color: '#f59e0b', width: 2.4 });
        scene.addPoint(pts[0], { r: 4.5, color: '#e2e8f0', label: 'A₀' });
        scene.addPoint(pts[6], { r: 4.5, color: '#f59e0b', label: "A'" });
        scene.addPoint(centerI, { r: 6.5, color: '#10b981', label: 'I (tâm)' });
        return;
      }

      var c = this.compute(s);
      var P = c.P;
      var tetraFaces = [
        { idx: [0, 1, 2], rgb: [56, 189, 248] },
        { idx: [0, 1, 3], rgb: [14, 165, 233] },
        { idx: [1, 2, 3], rgb: [16, 185, 129] },
        { idx: [0, 2, 3], rgb: [167, 139, 250] }
      ];
      for (var i = 0; i < tetraFaces.length; i++) {
        var tf = tetraFaces[i];
        scene.addPoly([P[tf.idx[0]], P[tf.idx[1]], P[tf.idx[2]]], {
          rgb: tf.rgb, alpha: 0.24, stroke: 'rgba(148,163,184,0.65)', lineWidth: 1.4
        });
      }
      var edges = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
      for (var e = 0; e < edges.length; e++) {
        scene.addLine(P[edges[e][0]], P[edges[e][1]], { color: 'rgba(226,232,240,0.72)', width: 1.6 });
      }
      // Convexity segment MN
      scene.addLine(c.M, c.N, { color: '#f59e0b', width: 2.2 });
      scene.addPoint(c.M, { r: 4.5, color: '#f59e0b', label: 'M' });
      scene.addPoint(c.N, { r: 4.5, color: '#f59e0b', label: 'N' });
      scene.addPoint(c.K, { r: 5.5, color: '#fde047', label: 'K∈MN' });

      // Vertices
      var labels = ['P₀', 'P₁', 'P₂', 'P₃'];
      for (var k = 0; k < 4; k++) {
        scene.addPoint(P[k], { r: 5.2, color: '#38bdf8', label: labels[k] });
      }

      if (c.valid) {
        for (var j = 0; j < 4; j++) {
          scene.addLine(P[j], c.G, { color: c.isInside ? 'rgba(16,185,129,0.55)' : 'rgba(244,63,94,0.55)', width: 1.3, dash: [4, 4] });
        }
        scene.addPoint(c.G, {
          r: 7.2,
          color: c.isInside ? '#10b981' : '#f43f5e',
          label: c.isInside ? 'G (trong)' : 'G (ngoài)',
          labelColor: c.isInside ? '#6ee7b7' : '#fda4af'
        });
      }
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="m3d-pill-btn ' + (s.mode === 'tetra' ? 'active' : '') + '" data-m3d-set="mode:tetra">Tứ diện & Tâm tỉ cự</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'parallelepiped' ? 'active' : '') + '" data-m3d-set="mode:parallelepiped">Hình hộp 3D</button>' +
        '</div>' +
        (s.mode === 'tetra' ? (
          '<div class="control-group"><label><span>Trọng số $\\lambda_0$ (P₀)</span><strong id="m3d-v-l0">' + fmt(s.l0, 2) + '</strong></label>' +
            '<input type="range" min="-1.5" max="3" step="0.05" value="' + s.l0 + '" data-m3d-range="l0"></div>' +
          '<div class="control-group"><label><span>Trọng số $\\lambda_1$ (P₁)</span><strong id="m3d-v-l1">' + fmt(s.l1, 2) + '</strong></label>' +
            '<input type="range" min="-1.5" max="3" step="0.05" value="' + s.l1 + '" data-m3d-range="l1"></div>' +
          '<div class="control-group"><label><span>Trọng số $\\lambda_2$ (P₂)</span><strong id="m3d-v-l2">' + fmt(s.l2, 2) + '</strong></label>' +
            '<input type="range" min="-1.5" max="3" step="0.05" value="' + s.l2 + '" data-m3d-range="l2"></div>' +
          '<div class="control-group"><label><span>Trọng số $\\lambda_3$ (P₃)</span><strong id="m3d-v-l3">' + fmt(s.l3, 2) + '</strong></label>' +
            '<input type="range" min="-1.5" max="3" step="0.05" value="' + s.l3 + '" data-m3d-range="l3"></div>' +
          '<div class="control-group"><label><span>Điểm lồi $K = (1-t)M + tN$</span><strong id="m3d-v-tSeg">' + fmt(s.tSeg, 2) + '</strong></label>' +
            '<input type="range" min="0" max="1" step="0.02" value="' + s.tSeg + '" data-m3d-range="tSeg"></div>' +
          '<div class="m3d-btn-row">' +
            '<button class="btn btn-sm btn-emerald" data-m3d-preset="centroid">Trọng tâm</button>' +
            '<button class="btn btn-sm" data-m3d-preset="face">Thuộc mặt (λ₃=0)</button>' +
            '<button class="btn btn-sm btn-amber" data-m3d-preset="outside">Ngoài đơn hình</button>' +
          '</div>'
        ) : (
          '<div class="control-group"><label><span>Độ xiên hình hộp</span><strong id="m3d-v-shearBox">' + fmt(s.shearBox, 2) + '</strong></label>' +
            '<input type="range" min="-0.8" max="1.2" step="0.05" value="' + s.shearBox + '" data-m3d-range="shearBox"></div>'
        ))
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<div class="control-group" style="min-width:170px;flex:1"><label><span>$\\lambda_0$ (kéo âm để G thoát ra!)</span><strong id="m3d-v-l0">' + fmt(s.l0, 2) + '</strong></label>' +
          '<input type="range" min="-1.5" max="3" step="0.05" value="' + s.l0 + '" data-m3d-range="l0"></div>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'tetra' ? 'active' : '') + '" data-m3d-set="mode:tetra">Đơn hình</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'parallelepiped' ? 'active' : '') + '" data-m3d-set="mode:parallelepiped">Hình hộp 3D</button>'
      );
    },
    getReadoutHtml: function (s) {
      if (s.mode === 'parallelepiped') {
        return (
          '<div class="readout-box">' +
            '<div><strong>Hình hộp afin $\\mathcal{H}(A_0; \\vec{u}, \\vec{v}, \\vec{w})$</strong></div>' +
            '<div style="margin-top:6px;">Các đường chéo chính đồng quy tại tâm $I = A_0 + \\frac{1}{2}(\\vec{u}+\\vec{v}+\\vec{w})$ (tâm tỉ cự đều 8 đỉnh).</div>' +
          '</div>'
        );
      }
      var c = this.compute(s);
      return (
        '<div class="readout-box">' +
          '<div><strong>Công thức:</strong> $G = \\dfrac{\\sum_{i=0}^3 \\lambda_i P_i}{\\sum_{i=0}^3 \\lambda_i}$</div>' +
          '<div class="invariant-status-row"><span>$\\sum \\lambda_i$</span><strong>' + fmt(c.sumL, 2) + '</strong></div>' +
          '<div class="invariant-status-row"><span>Tọa độ tỉ cự $\\mu_i$</span><span style="font-family:var(--font-mono);font-size:0.75rem;">(' +
            c.mu.map(function (m) { return fmt(m, 2); }).join(', ') + ')</span></div>' +
          '<div class="invariant-status-row"><span>Vị trí $G$</span><strong style="color:' +
            (!c.valid ? '#fbbf24' : (c.isInside ? '#34d399' : '#fb7185')) + '">' +
            (!c.valid ? 'Không xác định (∑λ=0)' : (c.isInside ? '✓ Nằm trong đơn hình lồi' : '✗ Ngoài đơn hình (có μᵢ < 0)')) +
          '</strong></div>' +
          '<div class="invariant-status-row"><span>$G(x_1, x_2, x_3)$</span><span style="font-family:var(--font-mono);">(' +
            (c.valid ? fmt(c.G.x, 2) + ', ' + fmt(c.G.y, 2) + ', ' + fmt(c.G.z, 2) : '—') + ')</span></div>' +
          '<div class="invariant-status-row"><span>Thể tích tứ diện</span><strong>' + fmt(c.vol, 2) + '</strong></div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'centroid') { s.l0 = 1; s.l1 = 1; s.l2 = 1; s.l3 = 1; }
      else if (key === 'face') { s.l0 = 1; s.l1 = 1; s.l2 = 1; s.l3 = 0; }
      else if (key === 'outside') { s.l0 = -0.85; s.l1 = 1.2; s.l2 = 1.1; s.l3 = 0.9; }
    }
  };

  /* === 2. RELATIVE POSITIONS IN A^3 === */
  MODELS_IMPL.planes3d = {
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.35, 2.5);
      var t = s.param;
      if (s.mode === 'intersect_planes') {
        var ang = (t * Math.PI) / 180;
        drawParallelogramPlane(scene, v3(0, 0, 0), v3(1, 0, 0), v3(0, 1, 0), 2.1, 1.9, [56, 189, 248], 0.25, 'rgba(56,189,248,0.8)');
        var nQ = v3(0, Math.sin(ang), Math.cos(ang));
        var vQ = v3(0, Math.cos(ang), -Math.sin(ang));
        drawParallelogramPlane(scene, v3(0, 0, 0), v3(1, 0, 0), vQ, 2.1, 1.85, [245, 158, 11], 0.26, 'rgba(245,158,11,0.85)');
        // Intersection line Delta along x1
        scene.addLine(v3(-2.35, 0, 0), v3(2.35, 0, 0), { color: '#10b981', width: 3.2, depthBias: -0.05 });
        scene.addLabel(v3(2.1, 0.12, 0.16), 'Δ = (P) ∩ (Q)', { color: '#34d399' });
        scene.addLabel(v3(-1.6, 1.5, 0.12), '(P)', { color: '#38bdf8' });
        scene.addLabel(add3(v3(-1.5, 0, 0), scale3(vQ, 1.55)), '(Q)', { color: '#fbbf24' });
        void nQ;
      } else if (s.mode === 'parallel_planes') {
        var h = (t - 20) / 45; // ~ -0.4 to 1.8
        drawParallelogramPlane(scene, v3(0, 0, -0.55), v3(1, 0.15, 0), v3(0, 1, 0.12), 2.0, 1.8, [56, 189, 248], 0.26, 'rgba(56,189,248,0.8)');
        drawParallelogramPlane(scene, v3(0, 0, -0.55 + h), v3(1, 0.15, 0), v3(0, 1, 0.12), 2.0, 1.8, [245, 158, 11], 0.26, 'rgba(245,158,11,0.85)');
        scene.addLabel(v3(1.5, 1.4, -0.55), '(P)', { color: '#38bdf8' });
        scene.addLabel(v3(1.5, 1.4, -0.55 + h + 0.12), '(Q)', { color: '#fbbf24' });
      } else if (s.mode === 'skew_lines') {
        var sep = 0.4 + (t / 90) * 1.4;
        drawParallelogramPlane(scene, v3(0, 0, -sep * 0.5), v3(1, 0, 0), v3(0, 1, 0), 2.0, 1.8, [56, 189, 248], 0.12, 'rgba(56,189,248,0.35)');
        drawParallelogramPlane(scene, v3(0, 0, sep * 0.5), v3(1, 0, 0), v3(0, 1, 0), 2.0, 1.8, [245, 158, 11], 0.12, 'rgba(245,158,11,0.35)');
        scene.addLine(v3(-2.1, -0.9, -sep * 0.5), v3(2.1, 0.9, -sep * 0.5), { color: '#38bdf8', width: 3.0 });
        scene.addLine(v3(-1.0, 1.9, sep * 0.5), v3(1.1, -1.9, sep * 0.5), { color: '#f59e0b', width: 3.0 });
        scene.addLabel(v3(1.9, 0.85, -sep * 0.5 - 0.15), 'd₁ ⊂ (P₁)', { color: '#38bdf8' });
        scene.addLabel(v3(-0.95, 1.75, sep * 0.5 + 0.18), 'd₂ ⊂ (P₂)', { color: '#fbbf24' });
      } else {
        // line_plane
        var angL = ((t - 10) * Math.PI) / 180;
        drawParallelogramPlane(scene, v3(0, 0, 0), v3(1, 0, 0), v3(0, 1, 0), 2.1, 1.9, [56, 189, 248], 0.26, 'rgba(56,189,248,0.8)');
        if (Math.abs(t - 10) < 3) {
          // Parallel above plane
          scene.addLine(v3(-2.1, -0.4, 0.95), v3(2.1, 0.6, 0.95), { color: '#f59e0b', width: 3.0 });
          scene.addLabel(v3(1.6, 0.55, 1.15), 'd ∥ (P)', { color: '#fbbf24' });
        } else {
          var dir = normalize3(v3(Math.cos(angL), 0.35, Math.sin(angL)));
          var I = v3(0.1, 0.1, 0);
          scene.addLine(add3(I, scale3(dir, -2.2)), I, { color: 'rgba(245,158,11,0.55)', width: 2.3, dash: [5, 4] });
          scene.addLine(I, add3(I, scale3(dir, 2.2)), { color: '#f59e0b', width: 3.0 });
          scene.addPoint(I, { r: 6, color: '#10b981', label: 'I = d ∩ (P)' });
        }
      }
    },
    getStudioControlsHtml: function (s) {
      var labelTxt = s.mode === 'intersect_planes' ? 'Góc giữa (P) & (Q)' :
        (s.mode === 'parallel_planes' ? 'Khoảng cách 2 mặt phẳng' :
          (s.mode === 'skew_lines' ? 'Khoảng cách 2 mặt phụ' : 'Độ nghiêng đường thẳng d'));
      return (
        '<div class="m3d-btn-row">' +
          '<button class="m3d-pill-btn ' + (s.mode === 'intersect_planes' ? 'active' : '') + '" data-m3d-set="mode:intersect_planes">2 Mặt cắt nhau</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'parallel_planes' ? 'active' : '') + '" data-m3d-set="mode:parallel_planes">2 Mặt song song</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'skew_lines' ? 'active' : '') + '" data-m3d-set="mode:skew_lines">2 Đường chéo nhau</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'line_plane' ? 'active' : '') + '" data-m3d-set="mode:line_plane">Đường &amp; Mặt</button>' +
        '</div>' +
        '<div class="control-group"><label><span>' + labelTxt + '</span><strong id="m3d-v-param">' + fmt(s.param, 0) + '</strong></label>' +
          '<input type="range" min="10" max="85" step="1" value="' + s.param + '" data-m3d-range="param"></div>'
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<button class="m3d-pill-btn ' + (s.mode === 'intersect_planes' ? 'active' : '') + '" data-m3d-set="mode:intersect_planes">Cắt nhau</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'parallel_planes' ? 'active' : '') + '" data-m3d-set="mode:parallel_planes">Song song</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'skew_lines' ? 'active' : '') + '" data-m3d-set="mode:skew_lines">Chéo nhau</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'line_plane' ? 'active' : '') + '" data-m3d-set="mode:line_plane">Đường–Mặt</button>'
      );
    },
    getReadoutHtml: function (s) {
      var map = {
        intersect_planes: ['$(P) \\cap (Q) = \\Delta$', '$r(A) = r(\\overline{A}) = 2$', 'Hệ phương trình có vô số nghiệm phụ thuộc 1 tham số (1 đường thẳng).'],
        parallel_planes: ['$(P) \\parallel (Q)$ (hoặc trùng)', '$r(A) = 1 < r(\\overline{A}) = 2$', 'Hai vectơ chỉ phương của $(P)$ và $(Q)$ trùng phương nhưng hệ vô nghiệm.'],
        skew_lines: ['$d_1$ và $d_2$ chéo nhau', '$\\text{rank}(\\vec{u}_1, \\vec{u}_2, \\overrightarrow{M_1M_2}) = 3$', 'Không tồn tại mặt phẳng nào cùng chứa cả $d_1$ và $d_2$ trong $\\mathbb{A}^3$.'],
        line_plane: [Math.abs(s.param - 10) < 3 ? '$d \\parallel (P)$' : '$d \\cap (P) = \\{I\\}$', Math.abs(s.param - 10) < 3 ? '$\\vec{u}_d \\in \\overrightarrow{(P)},\\, M_0 \\notin (P)$' : '$\\vec{u}_d \\notin \\overrightarrow{(P)}$ (độc lập)', 'Trong $\\mathbb{A}^3$, đường thẳng không nằm trong $(P)$ và không song song $(P)$ thì cắt $(P)$ tại đúng 1 điểm.']
      };
      var info = map[s.mode];
      return (
        '<div class="readout-box">' +
          '<div class="invariant-status-row"><span>Quan hệ</span><strong>' + info[0] + '</strong></div>' +
          '<div class="invariant-status-row"><span>Tiêu chuẩn đại số</span><span>' + info[1] + '</span></div>' +
          '<div style="margin-top:6px;color:var(--text-secondary);">' + info[2] + '</div>' +
        '</div>'
      );
    }
  };

  /* === 3. AFFINE TRANSFORM 3D === */
  MODELS_IMPL.affine3d = {
    getMatrix: function (s) {
      var rad = (s.rotDeg * Math.PI) / 180;
      var cr = Math.cos(rad), sr = Math.sin(rad);
      var sz = s.degenerate ? 0 : 1.05;
      // B = Rz * Shear * Scale
      var B = [
        [cr * s.sx, cr * s.shear - sr * s.sy, cr * (s.shear * 0.7)],
        [sr * s.sx, sr * s.shear + cr * s.sy, sr * (s.shear * 0.7)],
        [0, 0, sz]
      ];
      return B;
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.35, 2.55);
      var B = this.getMatrix(s);
      var bShift = v3(0.25, 0.15, 0.05);
      // Unit cube [0,1.25]^3 centered near origin: [-0.6, 0.6]^3
      var h = 0.65;
      var orig = [
        v3(-h, -h, -h), v3(h, -h, -h), v3(h, h, -h), v3(-h, h, -h),
        v3(-h, -h, h), v3(h, -h, h), v3(h, h, h), v3(-h, h, h)
      ];
      var edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
      for (var e = 0; e < edges.length; e++) {
        scene.addLine(orig[edges[e][0]], orig[edges[e][1]], { color: 'rgba(148,163,184,0.32)', width: 1.1, dash: [3, 3] });
      }
      var img = orig.map(function (p) { return add3(mat3MulVec(B, p), bShift); });
      var faces = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
      var det = mat3Det(B);
      var rgb = Math.abs(det) < 1e-4 ? [244, 63, 94] : [56, 189, 248];
      for (var f = 0; f < faces.length; f++) {
        var fc = faces[f];
        scene.addPoly([img[fc[0]], img[fc[1]], img[fc[2]], img[fc[3]]], {
          rgb: rgb, alpha: 0.28, stroke: Math.abs(det) < 1e-4 ? 'rgba(251,113,133,0.8)' : 'rgba(56,189,248,0.8)', lineWidth: 1.5
        });
      }
      // Midpoint & parallelism highlight: edge A'B' vs C'D'
      var A1 = img[0], B1 = img[1], M1 = lerp3(A1, B1, 0.5);
      var C1 = img[7], D1 = img[6];
      scene.addLine(A1, B1, { color: '#f59e0b', width: 2.8, depthBias: -0.05 });
      scene.addLine(C1, D1, { color: '#f59e0b', width: 2.8, depthBias: -0.05 });
      scene.addPoint(A1, { r: 4.5, color: '#fbbf24', label: "A'" });
      scene.addPoint(B1, { r: 4.5, color: '#fbbf24', label: "B'" });
      scene.addPoint(M1, { r: 5.5, color: '#10b981', label: "M' (trung điểm)" });
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="btn btn-sm" data-m3d-preset="scale">Co giãn</button>' +
          '<button class="btn btn-sm btn-primary" data-m3d-preset="shear">Shear 3D</button>' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="iso">Quay (Dời hình)</button>' +
          '<button class="btn btn-sm btn-amber" data-m3d-preset="degen">Suy biến det=0</button>' +
        '</div>' +
        '<div class="control-group"><label><span>Co giãn trục $x_1$ ($s_x$)</span><strong id="m3d-v-sx">' + fmt(s.sx, 2) + '</strong></label>' +
          '<input type="range" min="0.4" max="2.1" step="0.05" value="' + s.sx + '" data-m3d-range="sx"></div>' +
        '<div class="control-group"><label><span>Co giãn trục $x_2$ ($s_y$)</span><strong id="m3d-v-sy">' + fmt(s.sy, 2) + '</strong></label>' +
          '<input type="range" min="0.4" max="2.1" step="0.05" value="' + s.sy + '" data-m3d-range="sy"></div>' +
        '<div class="control-group"><label><span>Biến dạng trượt (Shear)</span><strong id="m3d-v-shear">' + fmt(s.shear, 2) + '</strong></label>' +
          '<input type="range" min="-1.1" max="1.1" step="0.05" value="' + s.shear + '" data-m3d-range="shear"></div>' +
        '<div class="control-group"><label><span>Góc xoay quanh $Ox_3$</span><strong id="m3d-v-rotDeg">' + fmt(s.rotDeg, 0) + '°</strong></label>' +
          '<input type="range" min="-90" max="90" step="2" value="' + s.rotDeg + '" data-m3d-range="rotDeg"></div>'
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<div class="control-group" style="min-width:150px;flex:1"><label><span>Độ trượt Shear</span><strong id="m3d-v-shear">' + fmt(s.shear, 2) + '</strong></label>' +
          '<input type="range" min="-1.1" max="1.1" step="0.05" value="' + s.shear + '" data-m3d-range="shear"></div>' +
        '<button class="btn btn-sm btn-amber" data-m3d-preset="degen">Suy biến det(B)=0</button>' +
        '<button class="btn btn-sm" data-m3d-preset="shear">Khôi phục</button>'
      );
    },
    getReadoutHtml: function (s) {
      var B = this.getMatrix(s);
      var det = mat3Det(B);
      var isIso = !s.degenerate && Math.abs(Math.abs(det) - 1) < 0.08 && Math.abs(s.shear) < 0.05 && Math.abs(s.sx - 1) < 0.05 && Math.abs(s.sy - 1) < 0.05;
      return (
        '<div class="readout-box">' +
          '<div><strong>Ma trận biến đổi $B$</strong> ($f(X) = BX + b$):</div>' +
          '<div class="m3d-matrix">' +
            '[ ' + fmt(B[0][0], 2) + ' &nbsp; ' + fmt(B[0][1], 2) + ' &nbsp; ' + fmt(B[0][2], 2) + ' ]<br>' +
            '[ ' + fmt(B[1][0], 2) + ' &nbsp; ' + fmt(B[1][1], 2) + ' &nbsp; ' + fmt(B[1][2], 2) + ' ]<br>' +
            '[ ' + fmt(B[2][0], 2) + ' &nbsp; ' + fmt(B[2][1], 2) + ' &nbsp; ' + fmt(B[2][2], 2) + ' ]' +
          '</div>' +
          '<div class="invariant-status-row"><span>$\\det(B)$ (tỉ số thể tích)</span><strong style="color:' + (Math.abs(det) < 1e-4 ? '#fb7185' : '#38bdf8') + '">' + fmt(det, 2) + '</strong></div>' +
          '<div class="invariant-status-row"><span>Song song &amp; Trung điểm $M\'$</span><strong style="color:#34d399;">✓ Luôn bảo toàn</strong></div>' +
          '<div class="invariant-status-row"><span>Góc $90^\\circ$ &amp; Độ dài</span><strong style="color:' + (isIso ? '#34d399' : '#fbbf24') + ';">' + (isIso ? '✓ Bảo toàn (Dời hình)' : '✗ Thay đổi') + '</strong></div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'scale') { s.sx = 1.65; s.sy = 0.65; s.shear = 0; s.rotDeg = 0; s.degenerate = false; }
      else if (key === 'shear') { s.sx = 1.05; s.sy = 1.0; s.shear = 0.7; s.rotDeg = 12; s.degenerate = false; }
      else if (key === 'iso') { s.sx = 1.0; s.sy = 1.0; s.shear = 0; s.rotDeg = 38; s.degenerate = false; }
      else if (key === 'degen') { s.sx = 1.25; s.sy = 0.9; s.shear = 0.45; s.rotDeg = 18; s.degenerate = true; }
    }
  };

  /* === 4. LIBRARY OF 8 QUADRICS 3D === */
  var QUADRIC_TYPES = [
    { key: 'ellipsoid', name: 'Elipxoit', eq: '\\frac{x_1^2}{a^2}+\\frac{x_2^2}{b^2}+\\frac{x_3^2}{c^2}=1', ruled: false },
    { key: 'hyperboloid1', name: 'Hyperboloit 1 tầng', eq: '\\frac{x_1^2}{a^2}+\\frac{x_2^2}{b^2}-\\frac{x_3^2}{c^2}=1', ruled: true },
    { key: 'hyperboloid2', name: 'Hyperboloit 2 tầng', eq: '-\\frac{x_1^2}{a^2}-\\frac{x_2^2}{b^2}+\\frac{x_3^2}{c^2}=1', ruled: false },
    { key: 'cone', name: 'Mặt nón bậc hai', eq: '\\frac{x_1^2}{a^2}+\\frac{x_2^2}{b^2}-\\frac{x_3^2}{c^2}=0', ruled: true },
    { key: 'paraboloid_el', name: 'Paraboloit eliptic', eq: '\\frac{x_1^2}{a^2}+\\frac{x_2^2}{b^2}=2x_3', ruled: false },
    { key: 'saddle', name: 'Yên ngựa (P.Hyperbol)', eq: '\\frac{x_1^2}{a^2}-\\frac{x_2^2}{b^2}=2x_3', ruled: true },
    { key: 'cyl_el', name: 'Mặt trụ eliptic', eq: '\\frac{x_1^2}{a^2}+\\frac{x_2^2}{b^2}=1', ruled: true },
    { key: 'cyl_par', name: 'Mặt trụ parabolic', eq: 'x_2^2=2a\\,x_1', ruled: true }
  ];

  MODELS_IMPL.quadrics3d = {
    addMeshGrid: function (scene, uMin, uMax, uSteps, vMin, vMax, vSteps, fn, rgb, alpha) {
      var grid = [];
      for (var i = 0; i <= uSteps; i++) {
        var u = uMin + (uMax - uMin) * (i / uSteps);
        grid[i] = [];
        for (var j = 0; j <= vSteps; j++) {
          var v = vMin + (vMax - vMin) * (j / vSteps);
          grid[i][j] = fn(u, v);
        }
      }
      for (var r = 0; r < uSteps; r++) {
        for (var c = 0; c < vSteps; c++) {
          scene.addPoly(
            [grid[r][c], grid[r + 1][c], grid[r + 1][c + 1], grid[r][c + 1]],
            { rgb: rgb, alpha: alpha, stroke: 'rgba(148,163,184,0.22)', lineWidth: 0.75 }
          );
        }
      }
    },
    addSegmentedLine: function (scene, pA, pB, segs, color, width) {
      for (var i = 0; i < segs; i++) {
        scene.addLine(lerp3(pA, pB, i / segs), lerp3(pA, pB, (i + 1) / segs), {
          color: color, width: width, depthBias: -0.04
        });
      }
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.45, 2.55);
      var a = s.a, b = s.b, c = s.c;
      var t = s.type;
      var self = this;

      if (t === 'ellipsoid') {
        this.addMeshGrid(scene, -Math.PI / 2, Math.PI / 2, 12, 0, Math.PI * 2, 22, function (th, ph) {
          return v3(a * Math.cos(th) * Math.cos(ph), b * Math.cos(th) * Math.sin(ph), c * Math.sin(th));
        }, [56, 189, 248], 0.58);
      } else if (t === 'hyperboloid1') {
        this.addMeshGrid(scene, 0, Math.PI * 2, 24, -1.05, 1.05, 10, function (u, v) {
          return v3(a * Math.cosh(v) * Math.cos(u), b * Math.cosh(v) * Math.sin(u), c * Math.sinh(v));
        }, [56, 189, 248], 0.34);
        if (s.showRulings) {
          var tmax = Math.sinh(1.05);
          for (var k = 0; k < 12; k++) {
            var alp = (k / 12) * Math.PI * 2;
            var p1a = v3(a * (Math.cos(alp) + tmax * Math.sin(alp)), b * (Math.sin(alp) - tmax * Math.cos(alp)), -c * tmax);
            var p1b = v3(a * (Math.cos(alp) - tmax * Math.sin(alp)), b * (Math.sin(alp) + tmax * Math.cos(alp)), c * tmax);
            self.addSegmentedLine(scene, p1a, p1b, 8, 'rgba(56,189,248,0.88)', 1.6);

            var p2a = v3(a * (Math.cos(alp) - tmax * Math.sin(alp)), b * (Math.sin(alp) + tmax * Math.cos(alp)), -c * tmax);
            var p2b = v3(a * (Math.cos(alp) + tmax * Math.sin(alp)), b * (Math.sin(alp) - tmax * Math.cos(alp)), c * tmax);
            self.addSegmentedLine(scene, p2a, p2b, 8, 'rgba(245,158,11,0.88)', 1.6);
          }
        }
      } else if (t === 'hyperboloid2') {
        [1, -1].forEach(function (sgn) {
          self.addMeshGrid(scene, 0, Math.PI * 2, 20, 0, 0.92, 8, function (u, v) {
            return v3(a * Math.sinh(v) * Math.cos(u), b * Math.sinh(v) * Math.sin(u), sgn * c * Math.cosh(v));
          }, sgn > 0 ? [56, 189, 248] : [245, 158, 11], 0.56);
        });
      } else if (t === 'cone') {
        this.addMeshGrid(scene, 0, Math.PI * 2, 22, -1.35, 1.35, 10, function (u, v) {
          return v3(a * v * Math.cos(u), b * v * Math.sin(u), c * v);
        }, [167, 139, 250], 0.45);
        scene.addPoint(v3(0, 0, 0), { r: 5, color: '#fbbf24', label: 'O (đỉnh)' });
      } else if (t === 'paraboloid_el') {
        this.addMeshGrid(scene, 0, Math.PI * 2, 22, 0, 1.45, 10, function (u, h) {
          var r = Math.sqrt(2 * h);
          return v3(a * r * Math.cos(u) * 0.72, b * r * Math.sin(u) * 0.72, h * c - 0.65);
        }, [16, 185, 129], 0.55);
      } else if (t === 'saddle') {
        this.addMeshGrid(scene, -1.3, 1.3, 14, -1.3, 1.3, 14, function (u, v) {
          return v3(a * u, b * v, 0.5 * c * (u * u - v * v));
        }, [56, 189, 248], 0.36);
        if (s.showRulings) {
          for (var m = -3; m <= 3; m++) {
            var u0 = m * 0.36;
            var tLo = Math.max(-1.3 - u0, u0 - 1.3);
            var tHi = Math.min(1.3 - u0, u0 + 1.3);
            if (tHi > tLo) {
              self.addSegmentedLine(
                scene,
                v3(a * (tLo + u0), b * (tLo - u0), 2 * c * u0 * tLo),
                v3(a * (tHi + u0), b * (tHi - u0), 2 * c * u0 * tHi),
                8, 'rgba(56,189,248,0.9)', 1.7
              );
            }
            var tLo2 = Math.max(-1.3 - u0, u0 - 1.3);
            var tHi2 = Math.min(1.3 - u0, u0 + 1.3);
            if (tHi2 > tLo2) {
              self.addSegmentedLine(
                scene,
                v3(a * (tLo2 + u0), b * (u0 - tLo2), 2 * c * u0 * tLo2),
                v3(a * (tHi2 + u0), b * (u0 - tHi2), 2 * c * u0 * tHi2),
                8, 'rgba(245,158,11,0.9)', 1.7
              );
            }
          }
        }
      } else if (t === 'cyl_el') {
        this.addMeshGrid(scene, 0, Math.PI * 2, 22, -1.5, 1.5, 8, function (u, v) {
          return v3(a * Math.cos(u), b * Math.sin(u), v);
        }, [56, 189, 248], 0.45);
      } else if (t === 'cyl_par') {
        this.addMeshGrid(scene, -1.35, 1.35, 16, -1.5, 1.5, 8, function (u, v) {
          return v3(0.5 * u * u - 0.5, u * Math.sqrt(Math.max(0.3, a)), v);
        }, [245, 158, 11], 0.48);
      }
    },
    getStudioControlsHtml: function (s) {
      var btns = QUADRIC_TYPES.map(function (q) {
        return '<button class="m3d-pill-btn ' + (s.type === q.key ? 'active' : '') + '" data-m3d-set="type:' + q.key + '">' + q.name + '</button>';
      }).join('');
      var hasRuledToggle = (s.type === 'hyperboloid1' || s.type === 'saddle');
      return (
        '<div class="m3d-btn-row">' + btns + '</div>' +
        '<div class="control-group"><label><span>Bán trục $a$</span><strong id="m3d-v-a">' + fmt(s.a, 2) + '</strong></label>' +
          '<input type="range" min="0.5" max="1.9" step="0.05" value="' + s.a + '" data-m3d-range="a"></div>' +
        '<div class="control-group"><label><span>Bán trục $b$</span><strong id="m3d-v-b">' + fmt(s.b, 2) + '</strong></label>' +
          '<input type="range" min="0.5" max="1.9" step="0.05" value="' + s.b + '" data-m3d-range="b"></div>' +
        '<div class="control-group"><label><span>Bán trục / Tỉ lệ $c$</span><strong id="m3d-v-c">' + fmt(s.c, 2) + '</strong></label>' +
          '<input type="range" min="0.5" max="1.8" step="0.05" value="' + s.c + '" data-m3d-range="c"></div>' +
        (hasRuledToggle ? (
          '<label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;cursor:pointer;">' +
            '<input type="checkbox" ' + (s.showRulings ? 'checked' : '') + ' data-m3d-check="showRulings">' +
            '<span>Hiện 2 họ đường sinh thẳng (Cyan &amp; Amber)</span>' +
          '</label>'
        ) : '')
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<button class="m3d-pill-btn ' + (s.type === 'ellipsoid' ? 'active' : '') + '" data-m3d-set="type:ellipsoid">Elipxoit</button>' +
        '<button class="m3d-pill-btn ' + (s.type === 'hyperboloid1' ? 'active' : '') + '" data-m3d-set="type:hyperboloid1">Hyperboloit 1 tầng</button>' +
        '<button class="m3d-pill-btn ' + (s.type === 'saddle' ? 'active' : '') + '" data-m3d-set="type:saddle">Yên ngựa</button>' +
        '<div class="control-group" style="min-width:130px;flex:1"><label><span>Bán trục $a$</span><strong id="m3d-v-a">' + fmt(s.a, 2) + '</strong></label>' +
          '<input type="range" min="0.5" max="1.9" step="0.05" value="' + s.a + '" data-m3d-range="a"></div>'
      );
    },
    getReadoutHtml: function (s) {
      var info = QUADRIC_TYPES.filter(function (q) { return q.key === s.type; })[0] || QUADRIC_TYPES[0];
      return (
        '<div class="readout-box">' +
          '<div><strong>' + info.name + '</strong></div>' +
          '<div style="margin:6px 0;">$$' + info.eq + '$$</div>' +
          '<div class="invariant-status-row"><span>Tính chất mặt kẻ</span><strong style="color:' + (info.ruled ? '#34d399' : '#94a3b8') + '">' +
            (info.ruled ? '✓ Là mặt kẻ (chứa đường thẳng)' : '✗ Không chứa đường thẳng thực') + '</strong></div>' +
          '<div class="invariant-status-row"><span>Tham số</span><span>$a=' + fmt(s.a, 2) + ',\\, b=' + fmt(s.b, 2) + ',\\, c=' + fmt(s.c, 2) + '$</span></div>' +
        '</div>'
      );
    }
  };

  /* === 5. CROSS & SCALAR TRIPLE PRODUCT (E^3) === */
  MODELS_IMPL.vectors3d = {
    compute: function (s) {
      var a = v3(1.75, 0.25, 0.0);
      var radB = (s.angB * Math.PI) / 180;
      var b = v3(1.65 * Math.cos(radB), 1.65 * Math.sin(radB), 0.0);
      var radC = (s.cAngle * Math.PI) / 180;
      var c = v3(1.1 * Math.cos(radC), 1.1 * Math.sin(radC), s.cHeight);
      var axb = cross3(a, b);
      var mixed = dot3(axb, c);
      var area = norm3(axb);
      var vol = Math.abs(mixed);
      return { a: a, b: b, c: c, axb: axb, mixed: mixed, area: area, vol: vol };
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.35, 2.55);
      var d = this.compute(s);
      var O = v3(0, 0, 0);
      var a = d.a, b = d.b, c = d.c;
      var ab = add3(a, b);
      // Base parallelogram
      scene.addPoly([O, a, ab, b], { rgb: [56, 189, 248], alpha: 0.24, stroke: 'rgba(56,189,248,0.6)', lineWidth: 1.2 });
      // Parallelepiped faces
      var topO = c, topA = add3(a, c), topB = add3(b, c), topAB = add3(ab, c);
      var boxColor = Math.abs(d.mixed) < 0.08 ? [245, 158, 11] : (d.mixed > 0 ? [16, 185, 129] : [244, 63, 94]);
      var faces = [
        [topO, topA, topAB, topB],
        [O, a, topA, topO],
        [a, ab, topAB, topA],
        [ab, b, topB, topAB],
        [b, O, topO, topB]
      ];
      for (var i = 0; i < faces.length; i++) {
        scene.addPoly(faces[i], { rgb: boxColor, alpha: 0.16, stroke: 'rgba(203,213,225,0.32)', lineWidth: 1 });
      }
      // Corkscrew arc from a to b
      var rArc = 0.55;
      var ua = normalize3(a), ub = normalize3(b);
      var prev = scale3(ua, rArc);
      for (var step = 1; step <= 8; step++) {
        var cur = scale3(normalize3(lerp3(ua, ub, step / 8)), rArc);
        scene.addLine(prev, cur, { color: '#fde047', width: 2.0, depthBias: -0.05 });
        prev = cur;
      }
      // Vectors
      scene.addArrow(O, a, { color: '#38bdf8', width: 2.8 });
      scene.addArrow(O, b, { color: '#f59e0b', width: 2.8 });
      scene.addArrow(O, c, { color: d.mixed >= 0 ? '#a78bfa' : '#fb7185', width: 2.8 });
      // Scaled cross product for clean visual fit
      var axbVis = scale3(d.axb, 0.72);
      if (norm3(axbVis) > 0.15) {
        scene.addArrow(O, axbVis, { color: '#10b981', width: 3.0 });
        scene.addRightAngle(O, a, axbVis, 0.22, '#10b981');
        scene.addRightAngle(O, b, axbVis, 0.22, '#10b981');
        scene.addLabel(axbVis, 'a ∧ b', { color: '#34d399', dx: 6, dy: -6 });
      }
      scene.addLabel(a, 'a', { color: '#38bdf8', dx: 6, dy: 4 });
      scene.addLabel(b, 'b', { color: '#fbbf24', dx: 6, dy: 4 });
      scene.addLabel(c, 'c', { color: d.mixed >= 0 ? '#c4b5fd' : '#fda4af', dx: 6, dy: -6 });
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="pos">Tam diện thuận</button>' +
          '<button class="btn btn-sm btn-amber" data-m3d-preset="neg">Tam diện nghịch</button>' +
          '<button class="btn btn-sm" data-m3d-preset="coplanar">Đồng phẳng (V=0)</button>' +
        '</div>' +
        '<div class="control-group"><label><span>Góc $(\\vec{a}, \\vec{b})$</span><strong id="m3d-v-angB">' + fmt(s.angB, 0) + '°</strong></label>' +
          '<input type="range" min="-150" max="150" step="2" value="' + s.angB + '" data-m3d-range="angB"></div>' +
        '<div class="control-group"><label><span>Cao độ $x_3$ của $\\vec{c}$</span><strong id="m3d-v-cHeight">' + fmt(s.cHeight, 2) + '</strong></label>' +
          '<input type="range" min="-1.9" max="1.9" step="0.05" value="' + s.cHeight + '" data-m3d-range="cHeight"></div>' +
        '<div class="control-group"><label><span>Góc phương vị $\\vec{c}$</span><strong id="m3d-v-cAngle">' + fmt(s.cAngle, 0) + '°</strong></label>' +
          '<input type="range" min="-180" max="180" step="5" value="' + s.cAngle + '" data-m3d-range="cAngle"></div>'
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<div class="control-group" style="min-width:155px;flex:1"><label><span>Cao độ $\\vec{c}$ (âm → nghịch!)</span><strong id="m3d-v-cHeight">' + fmt(s.cHeight, 2) + '</strong></label>' +
          '<input type="range" min="-1.9" max="1.9" step="0.05" value="' + s.cHeight + '" data-m3d-range="cHeight"></div>' +
        '<button class="btn btn-sm" data-m3d-preset="coplanar">Đồng phẳng V=0</button>' +
        '<button class="btn btn-sm btn-emerald" data-m3d-preset="pos">Thuận</button>'
      );
    },
    getReadoutHtml: function (s) {
      var d = this.compute(s);
      var orient = Math.abs(d.mixed) < 0.08 ? 'Đồng phẳng (Suy biến)' : (d.mixed > 0 ? 'Tam diện THUẬN (+)' : 'Tam diện NGHỊCH (-)');
      var col = Math.abs(d.mixed) < 0.08 ? '#fbbf24' : (d.mixed > 0 ? '#34d399' : '#fb7185');
      return (
        '<div class="readout-box">' +
          '<div class="invariant-status-row"><span>Diện tích đáy $\\|\\vec{a}\\wedge\\vec{b}\\|$</span><strong>' + fmt(d.area, 2) + '</strong></div>' +
          '<div class="invariant-status-row"><span>Tích hỗn hợp $(\\vec{a},\\vec{b},\\vec{c})$</span><strong style="color:' + col + '">' + fmt(d.mixed, 2) + '</strong></div>' +
          '<div class="invariant-status-row"><span>Thể tích hình hộp $V$</span><strong>' + fmt(d.vol, 2) + '</strong></div>' +
          '<div class="invariant-status-row"><span>Định hướng</span><strong style="color:' + col + '">' + orient + '</strong></div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'pos') { s.angB = 65; s.cHeight = 1.5; s.cAngle = 30; }
      else if (key === 'neg') { s.angB = 65; s.cHeight = -1.5; s.cAngle = 30; }
      else if (key === 'coplanar') { s.angB = 65; s.cHeight = 0; s.cAngle = 30; }
    }
  };

  /* === 6. COMMON PERPENDICULAR, DISTANCE & ANGLE (E^3) === */
  MODELS_IMPL.skew3d = {
    computePerp: function (s) {
      var M1 = v3(-0.3, -0.2, -0.65), u1 = normalize3(v3(1.0, 0.35, 0.15));
      var M2 = v3(0.25, 0.15, 0.75), u2 = normalize3(v3(-0.25, 1.0, 0.2));
      var w0 = sub3(M1, M2);
      var a = dot3(u1, u1), b = dot3(u1, u2), c = dot3(u2, u2);
      var d = dot3(u1, w0), e = dot3(u2, w0);
      var denom = a * c - b * b;
      var t1Star = (b * e - c * d) / denom;
      var t2Star = (a * e - b * d) / denom;
      var I = add3(M1, scale3(u1, t1Star));
      var J = add3(M2, scale3(u2, t2Star));
      var M = add3(I, scale3(u1, s.t1));
      var N = add3(J, scale3(u2, s.t2));
      return {
        I: I, J: J, u1: u1, u2: u2, M: M, N: N,
        distIJ: norm3(sub3(J, I)),
        distMN: norm3(sub3(N, M))
      };
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.35, 2.5);
      if (s.mode === 'common_perp') {
        var r = this.computePerp(s);
        scene.addLine(add3(r.I, scale3(r.u1, -2.1)), add3(r.I, scale3(r.u1, 2.1)), { color: '#38bdf8', width: 2.6 });
        scene.addLine(add3(r.J, scale3(r.u2, -2.1)), add3(r.J, scale3(r.u2, 2.1)), { color: '#a78bfa', width: 2.6 });
        scene.addLine(r.I, r.J, { color: '#10b981', width: 3.2, depthBias: -0.05 });
        scene.addRightAngle(r.I, r.u1, sub3(r.J, r.I), 0.24, '#10b981');
        scene.addRightAngle(r.J, r.u2, sub3(r.I, r.J), 0.24, '#10b981');
        if (r.distMN > r.distIJ + 0.02) {
          scene.addLine(r.M, r.N, { color: '#f59e0b', width: 2.0, dash: [5, 4] });
        }
        scene.addPoint(r.I, { r: 5.5, color: '#10b981', label: 'I' });
        scene.addPoint(r.J, { r: 5.5, color: '#10b981', label: 'J' });
        scene.addPoint(r.M, { r: 5, color: '#f59e0b', label: 'M∈d₁' });
        scene.addPoint(r.N, { r: 5, color: '#f59e0b', label: 'N∈d₂' });
        scene.addLabel(add3(r.I, scale3(r.u1, 1.95)), 'd₁', { color: '#38bdf8' });
        scene.addLabel(add3(r.J, scale3(r.u2, 1.95)), 'd₂', { color: '#c4b5fd' });
      } else if (s.mode === 'point_plane') {
        drawParallelogramPlane(scene, v3(0, 0, -0.5), v3(1, 0, 0), v3(0, 1, 0), 2.1, 1.9, [56, 189, 248], 0.25, 'rgba(56,189,248,0.8)');
        var H = v3(0.1, 0.1, -0.5);
        var M0 = v3(0.1, 0.1, -0.5 + s.hPoint);
        var K = v3(s.t1 * 0.9, s.t2 * 0.85, -0.5);
        scene.addLine(M0, H, { color: '#10b981', width: 3.0 });
        scene.addLine(M0, K, { color: '#f59e0b', width: 2.0, dash: [5, 4] });
        scene.addLine(H, K, { color: 'rgba(148,163,184,0.6)', width: 1.4, dash: [3, 3] });
        scene.addRightAngle(H, sub3(K, H), sub3(M0, H), 0.24, '#10b981');
        scene.addPoint(M0, { r: 6, color: '#fb7185', label: 'M₀' });
        scene.addPoint(H, { r: 5.5, color: '#10b981', label: 'H (hình chiếu)' });
        scene.addPoint(K, { r: 4.5, color: '#f59e0b', label: 'K∈(P)' });
      } else {
        drawParallelogramPlane(scene, v3(0, 0, -0.4), v3(1, 0, 0), v3(0, 1, 0), 2.1, 1.9, [56, 189, 248], 0.24, 'rgba(56,189,248,0.8)');
        var ang = (s.lineAngleDeg * Math.PI) / 180;
        var I0 = v3(-0.3, 0, -0.4);
        var u = normalize3(v3(Math.cos(ang), 0.25 * Math.cos(ang), Math.sin(ang)));
        var Ptop = add3(I0, scale3(u, 2.0));
        var Htop = v3(Ptop.x, Ptop.y, -0.4);
        scene.addLine(add3(I0, scale3(u, -1.2)), Ptop, { color: '#f59e0b', width: 2.8 });
        scene.addLine(I0, Htop, { color: '#38bdf8', width: 2.2, dash: [5, 4] });
        scene.addLine(Ptop, Htop, { color: 'rgba(16,185,129,0.75)', width: 1.6, dash: [3, 3] });
        scene.addArrow(I0, add3(I0, v3(0, 0, 1.35)), { color: '#10b981', width: 2.4 });
        scene.addRightAngle(Htop, sub3(I0, Htop), sub3(Ptop, Htop), 0.22, '#10b981');
        scene.addPoint(I0, { r: 5.5, color: '#10b981', label: 'I' });
        scene.addLabel(add3(I0, v3(0, 0, 1.45)), 'n (pháp tuyến)', { color: '#34d399' });
        scene.addLabel(Ptop, 'd', { color: '#fbbf24' });
        scene.addLabel(Htop, "d' (hình chiếu)", { color: '#38bdf8' });
      }
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="m3d-pill-btn ' + (s.mode === 'common_perp' ? 'active' : '') + '" data-m3d-set="mode:common_perp">Đoạn vuông góc chung</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'point_plane' ? 'active' : '') + '" data-m3d-set="mode:point_plane">d(M₀, (P))</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'line_plane_angle' ? 'active' : '') + '" data-m3d-set="mode:line_plane_angle">Góc (d, (P))</button>' +
        '</div>' +
        (s.mode === 'common_perp' ? (
          '<div class="control-group"><label><span>Trượt $M \\in d_1$ ($t_1$)</span><strong id="m3d-v-t1">' + fmt(s.t1, 2) + '</strong></label>' +
            '<input type="range" min="-1.6" max="1.6" step="0.05" value="' + s.t1 + '" data-m3d-range="t1"></div>' +
          '<div class="control-group"><label><span>Trượt $N \\in d_2$ ($t_2$)</span><strong id="m3d-v-t2">' + fmt(s.t2, 2) + '</strong></label>' +
            '<input type="range" min="-1.6" max="1.6" step="0.05" value="' + s.t2 + '" data-m3d-range="t2"></div>' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="snapIJ">Đưa M→I, N→J (đạt min)</button>'
        ) : s.mode === 'point_plane' ? (
          '<div class="control-group"><label><span>Chiều cao $M_0$</span><strong id="m3d-v-hPoint">' + fmt(s.hPoint, 2) + '</strong></label>' +
            '<input type="range" min="0.4" max="2.4" step="0.05" value="' + s.hPoint + '" data-m3d-range="hPoint"></div>' +
          '<div class="control-group"><label><span>Vị trí $K \\in (P)$</span><strong id="m3d-v-t1">' + fmt(s.t1, 2) + '</strong></label>' +
            '<input type="range" min="-1.6" max="1.6" step="0.05" value="' + s.t1 + '" data-m3d-range="t1"></div>'
        ) : (
          '<div class="control-group"><label><span>Góc $\\varphi = (d, (P))$</span><strong id="m3d-v-lineAngleDeg">' + fmt(s.lineAngleDeg, 0) + '°</strong></label>' +
            '<input type="range" min="5" max="85" step="1" value="' + s.lineAngleDeg + '" data-m3d-range="lineAngleDeg"></div>'
        ))
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<button class="m3d-pill-btn ' + (s.mode === 'common_perp' ? 'active' : '') + '" data-m3d-set="mode:common_perp">Vuông góc chung</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'point_plane' ? 'active' : '') + '" data-m3d-set="mode:point_plane">d(M₀,(P))</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'line_plane_angle' ? 'active' : '') + '" data-m3d-set="mode:line_plane_angle">Góc (d,(P))</button>' +
        (s.mode === 'common_perp' ? '<button class="btn btn-sm btn-emerald" data-m3d-preset="snapIJ">M→I, N→J</button>' : '')
      );
    },
    getReadoutHtml: function (s) {
      if (s.mode === 'common_perp') {
        var r = this.computePerp(s);
        return (
          '<div class="readout-box">' +
            '<div class="invariant-status-row"><span>$d(d_1,d_2) = d(I,J)$</span><strong style="color:#34d399;">' + fmt(r.distIJ, 3) + '</strong></div>' +
            '<div class="invariant-status-row"><span>$d(M,N)$ hiện tại</span><strong style="color:#fbbf24;">' + fmt(r.distMN, 3) + '</strong></div>' +
            '<div style="margin-top:6px;">Công thức: $d(d_1,d_2)=\\dfrac{|(\\vec{u}_1,\\vec{u}_2,\\overrightarrow{M_1M_2})|}{\\|\\vec{u}_1\\wedge\\vec{u}_2\\|}$. Luôn có $d(M,N) \\ge d(I,J)$!</div>' +
          '</div>'
        );
      } else if (s.mode === 'point_plane') {
        var dK = Math.hypot(s.hPoint, Math.hypot(s.t1 * 0.9 - 0.1, s.t2 * 0.85 - 0.1));
        return (
          '<div class="readout-box">' +
            '<div class="invariant-status-row"><span>$d(M_0,(P)) = M_0H$</span><strong style="color:#34d399;">' + fmt(s.hPoint, 2) + '</strong></div>' +
            '<div class="invariant-status-row"><span>$M_0K$ (đường xiên)</span><strong style="color:#fbbf24;">' + fmt(dK, 2) + '</strong></div>' +
            '<div style="margin-top:6px;">$d(M_0,(P)) = \\min_{K\\in(P)} d(M_0,K)$.</div>' +
          '</div>'
        );
      }
      var sinPhi = Math.sin((s.lineAngleDeg * Math.PI) / 180);
      return (
        '<div class="readout-box">' +
          '<div class="invariant-status-row"><span>Góc $\\varphi = (d,(P))$</span><strong style="color:#38bdf8;">' + fmt(s.lineAngleDeg, 0) + '°</strong></div>' +
          '<div class="invariant-status-row"><span>$\\sin\\varphi = \\dfrac{|\\vec{u}\\cdot\\vec{n}|}{\\|\\vec{u}\\|\\|\\vec{n}\\|}$</span><strong>' + fmt(sinPhi, 3) + '</strong></div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'snapIJ') { s.t1 = 0; s.t2 = 0; }
    }
  };

  /* === 7. ISOMETRY & SIMILARITY 3D (E^3) === */
  MODELS_IMPL.isometry3d = {
    drawAsymmetricTriad: function (scene, pts, colors, tag) {
      var O = pts[0], X = pts[1], Y = pts[2], Z = pts[3];
      // Asymmetric tetrahedron face shading to clearly show handedness
      scene.addPoly([O, X, Y], { rgb: colors.rgb, alpha: 0.25, stroke: colors.edge, lineWidth: 1.2 });
      scene.addPoly([O, X, Z], { rgb: colors.rgb, alpha: 0.20, stroke: colors.edge, lineWidth: 1.2 });
      scene.addArrow(O, X, { color: '#fb7185', width: 2.5 });
      scene.addArrow(O, Y, { color: '#34d399', width: 2.5 });
      scene.addArrow(O, Z, { color: '#38bdf8', width: 2.5 });
      scene.addPoint(O, { r: 4.5, color: '#f8fafc', label: tag.O });
      scene.addLabel(X, tag.X, { color: '#fb7185' });
      scene.addLabel(Y, tag.Y, { color: '#34d399' });
      scene.addLabel(Z, tag.Z, { color: '#38bdf8' });
    },
    transformPts: function (pts, s) {
      var mode = s.mode;
      return pts.map(function (p) {
        if (mode === 'rotation') {
          var rad = (s.angleDeg * Math.PI) / 180;
          var c = Math.cos(rad), sn = Math.sin(rad);
          return v3(c * p.x - sn * p.y, sn * p.x + c * p.y, p.z);
        }
        if (mode === 'reflection') {
          // Reflect across x2 = 0 plane
          return v3(p.x, -p.y, p.z);
        }
        if (mode === 'translation') {
          return v3(p.x + s.shift, p.y + s.shift * 0.45, p.z + 0.35);
        }
        // homothety
        return scale3(p, s.scaleK);
      });
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.35, 2.5);
      var basePts;
      if (s.mode === 'reflection') {
        // Place original strictly on x2 > 0 side so reflection across x2=0 is crystal clear
        basePts = [v3(-0.3, 0.75, -0.25), v3(0.85, 0.75, -0.25), v3(-0.3, 1.75, -0.25), v3(-0.3, 0.75, 0.95)];
        drawParallelogramPlane(scene, v3(0, 0, 0), v3(1, 0, 0), v3(0, 0, 1), 2.0, 1.8, [167, 139, 250], 0.22, 'rgba(167,139,250,0.85)');
        scene.addLabel(v3(1.65, 0.1, 1.55), 'Gương (P): x₂=0', { color: '#c4b5fd' });
      } else if (s.mode === 'translation') {
        basePts = [v3(-1.35, -0.75, -0.4), v3(-0.35, -0.75, -0.4), v3(-1.35, 0.15, -0.4), v3(-1.35, -0.75, 0.55)];
      } else {
        basePts = [v3(0.35, 0.25, -0.2), v3(1.4, 0.25, -0.2), v3(0.35, 1.15, -0.2), v3(0.35, 0.25, 0.85)];
        if (s.mode === 'rotation') {
          scene.addLine(v3(0, 0, -2.0), v3(0, 0, 2.1), { color: '#f59e0b', width: 2.8 });
          scene.addLabel(v3(0.1, 0.1, 2.0), 'Trục quay Δ (Ox₃)', { color: '#fbbf24' });
        }
      }
      var imgPts = this.transformPts(basePts, s);
      this.drawAsymmetricTriad(scene, basePts, { rgb: [56, 189, 248], edge: 'rgba(56,189,248,0.65)' }, { O: 'M', X: 'e₁', Y: 'e₂', Z: 'e₃' });
      this.drawAsymmetricTriad(scene, imgPts, { rgb: [245, 158, 11], edge: 'rgba(245,158,11,0.75)' }, { O: "M'", X: "e₁'", Y: "e₂'", Z: "e₃'" });
      if (s.mode === 'reflection' || s.mode === 'translation') {
        scene.addArrow(basePts[0], imgPts[0], { color: 'rgba(245,158,11,0.75)', width: 1.8, dash: [4, 4] });
      }
    },
    getStudioControlsHtml: function (s) {
      var ctrl = '';
      if (s.mode === 'rotation') {
        ctrl = '<div class="control-group"><label><span>Góc quay $\\varphi$</span><strong id="m3d-v-angleDeg">' + fmt(s.angleDeg, 0) + '°</strong></label>' +
          '<input type="range" min="-180" max="180" step="5" value="' + s.angleDeg + '" data-m3d-range="angleDeg"></div>';
      } else if (s.mode === 'translation') {
        ctrl = '<div class="control-group"><label><span>Độ dài tịnh tiến $\\vec{v}$</span><strong id="m3d-v-shift">' + fmt(s.shift, 2) + '</strong></label>' +
          '<input type="range" min="0.4" max="2.1" step="0.05" value="' + s.shift + '" data-m3d-range="shift"></div>';
      } else if (s.mode === 'homothety') {
        ctrl = '<div class="control-group"><label><span>Tỉ số vị tự $k$</span><strong id="m3d-v-scaleK">' + fmt(s.scaleK, 2) + '</strong></label>' +
          '<input type="range" min="-1.6" max="1.8" step="0.05" value="' + s.scaleK + '" data-m3d-range="scaleK"></div>';
      }
      return (
        '<div class="m3d-btn-row">' +
          '<button class="m3d-pill-btn ' + (s.mode === 'rotation' ? 'active' : '') + '" data-m3d-set="mode:rotation">Quay (det=+1)</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'reflection' ? 'active' : '') + '" data-m3d-set="mode:reflection">Gương (det=-1)</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'translation' ? 'active' : '') + '" data-m3d-set="mode:translation">Tịnh tiến</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'homothety' ? 'active' : '') + '" data-m3d-set="mode:homothety">Vị tự k</button>' +
        '</div>' + ctrl
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<button class="m3d-pill-btn ' + (s.mode === 'rotation' ? 'active' : '') + '" data-m3d-set="mode:rotation">Quay (+1)</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'reflection' ? 'active' : '') + '" data-m3d-set="mode:reflection">Gương (-1)</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'homothety' ? 'active' : '') + '" data-m3d-set="mode:homothety">Vị tự k</button>'
      );
    },
    getReadoutHtml: function (s) {
      var detStr = s.mode === 'homothety' ? fmt(Math.pow(s.scaleK, 3), 2) : (s.mode === 'reflection' ? '-1' : '+1');
      var cls = s.mode === 'reflection' ? 'Dời hình NGHỊCH (đổi hướng tam diện!)' :
        (s.mode === 'homothety' ? 'Đồng dạng tỉ số $|k|=' + fmt(Math.abs(s.scaleK), 2) + '$' : 'Dời hình THUẬN (bảo toàn hướng)');
      var fixedPts = s.mode === 'rotation' ? 'Trục $\\Delta$' :
        (s.mode === 'reflection' ? 'Mặt phẳng gương $(P)$' :
          (s.mode === 'translation' ? 'Không có điểm kép ($\\vec{v}\\neq\\vec{0}$)' : 'Tâm $O$ (khi $k\\neq 1$)'));
      return (
        '<div class="readout-box">' +
          '<div class="invariant-status-row"><span>$\\det(A)$</span><strong style="color:' + (s.mode === 'reflection' || (s.mode === 'homothety' && s.scaleK < 0) ? '#fb7185' : '#34d399') + '">' + detStr + '</strong></div>' +
          '<div class="invariant-status-row"><span>Phân loại</span><strong>' + cls + '</strong></div>' +
          '<div class="invariant-status-row"><span>Tập điểm kép</span><span>' + fixedPts + '</span></div>' +
        '</div>'
      );
    }
  };

  /* === 8. TWO SPHERES 3D & RADICAL PLANE (E^3) === */
  MODELS_IMPL.sphere3d = {
    drawSphereWire: function (scene, center, R, rgb, alpha) {
      var latSteps = 8, lonSteps = 14;
      var grid = [];
      for (var i = 0; i <= latSteps; i++) {
        var th = -Math.PI / 2 + (Math.PI * i) / latSteps;
        grid[i] = [];
        for (var j = 0; j <= lonSteps; j++) {
          var ph = (Math.PI * 2 * j) / lonSteps;
          grid[i][j] = v3(
            center.x + R * Math.cos(th) * Math.cos(ph),
            center.y + R * Math.cos(th) * Math.sin(ph),
            center.z + R * Math.sin(th)
          );
        }
      }
      for (var r = 0; r < latSteps; r++) {
        for (var c = 0; c < lonSteps; c++) {
          scene.addPoly([grid[r][c], grid[r + 1][c], grid[r + 1][c + 1], grid[r][c + 1]], {
            rgb: rgb, alpha: alpha, stroke: 'rgba(148,163,184,0.18)', lineWidth: 0.65
          });
        }
      }
    },
    compute: function (s) {
      var I1 = v3(-s.dist * 0.5, 0, 0);
      var I2 = v3(s.dist * 0.5, 0, 0);
      var xP = (s.r1 * s.r1 - s.r2 * s.r2) / (2 * s.dist);
      var M0 = v3(s.mX, s.mY, s.mZ);
      var d1 = norm3(sub3(M0, I1));
      var d2 = norm3(sub3(M0, I2));
      var p1 = d1 * d1 - s.r1 * s.r1;
      var p2 = d2 * d2 - s.r2 * s.r2;
      var rInterSq = s.r1 * s.r1 - Math.pow(xP + s.dist * 0.5, 2);
      return { I1: I1, I2: I2, xP: xP, M0: M0, p1: p1, p2: p2, rInter: rInterSq > 0 ? Math.sqrt(rInterSq) : 0 };
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.45, 2.55);
      if (s.mode === 'tangent') {
        var C = v3(0, 0, 0);
        this.drawSphereWire(scene, C, s.r1, [56, 189, 248], 0.36);
        var th = (s.tanTheta * Math.PI) / 180;
        var ph = (s.tanPhi * Math.PI) / 180;
        var n = v3(Math.cos(th) * Math.cos(ph), Math.cos(th) * Math.sin(ph), Math.sin(th));
        var T = scale3(n, s.r1);
        var u = normalize3(cross3(n, Math.abs(n.z) < 0.9 ? v3(0, 0, 1) : v3(1, 0, 0)));
        var v = normalize3(cross3(n, u));
        drawParallelogramPlane(scene, T, u, v, 1.35, 1.35, [16, 185, 129], 0.34, '#10b981');
        scene.addLine(C, T, { color: '#f59e0b', width: 2.5 });
        scene.addRightAngle(T, u, scale3(n, -1), 0.22, '#10b981');
        scene.addPoint(C, { r: 5, color: '#38bdf8', label: 'I₁' });
        scene.addPoint(T, { r: 6, color: '#10b981', label: 'T (tiếp điểm)' });
        return;
      }

      var c = this.compute(s);
      this.drawSphereWire(scene, c.I1, s.r1, [56, 189, 248], 0.25);
      this.drawSphereWire(scene, c.I2, s.r2, [245, 158, 11], 0.25);
      scene.addLine(c.I1, c.I2, { color: '#e2e8f0', width: 2.2 });
      scene.addPoint(c.I1, { r: 5, color: '#38bdf8', label: 'I₁' });
      scene.addPoint(c.I2, { r: 5, color: '#fbbf24', label: 'I₂' });

      // Radical plane x1 = xP
      var H = v3(c.xP, 0, 0);
      drawParallelogramPlane(scene, H, v3(0, 1, 0), v3(0, 0, 1), 1.95, 1.85, [16, 185, 129], 0.22, '#10b981');
      scene.addRightAngle(H, v3(1, 0, 0), v3(0, 0, 1), 0.24, '#10b981');
      scene.addPoint(H, { r: 4.5, color: '#10b981', label: 'H' });
      scene.addLabel(v3(c.xP, 1.65, 1.65), 'Mp đẳng phương (P)', { color: '#34d399' });

      // Intersection circle if spheres intersect
      if (c.rInter > 0.05) {
        var segs = 28;
        for (var k = 0; k < segs; k++) {
          var a1 = (k / segs) * Math.PI * 2;
          var a2 = ((k + 1) / segs) * Math.PI * 2;
          scene.addLine(
            v3(c.xP, c.rInter * Math.cos(a1), c.rInter * Math.sin(a1)),
            v3(c.xP, c.rInter * Math.cos(a2), c.rInter * Math.sin(a2)),
            { color: '#34d399', width: 2.8, depthBias: -0.05 }
          );
        }
      }

      // Moving point M0
      var onPlane = Math.abs(c.p1 - c.p2) < 0.08;
      scene.addPoint(c.M0, {
        r: 6.5,
        color: onPlane ? '#34d399' : '#fb7185',
        label: onPlane ? 'M₀ ∈ (P)' : 'M₀'
      });
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="m3d-pill-btn ' + (s.mode === 'radical' ? 'active' : '') + '" data-m3d-set="mode:radical">Mp Đẳng phương</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'tangent' ? 'active' : '') + '" data-m3d-set="mode:tangent">Mặt tiếp diện</button>' +
        '</div>' +
        '<div class="control-group"><label><span>Bán kính $R_1$</span><strong id="m3d-v-r1">' + fmt(s.r1, 2) + '</strong></label>' +
          '<input type="range" min="0.7" max="1.9" step="0.05" value="' + s.r1 + '" data-m3d-range="r1"></div>' +
        (s.mode === 'radical' ? (
          '<div class="control-group"><label><span>Bán kính $R_2$</span><strong id="m3d-v-r2">' + fmt(s.r2, 2) + '</strong></label>' +
            '<input type="range" min="0.7" max="1.9" step="0.05" value="' + s.r2 + '" data-m3d-range="r2"></div>' +
          '<div class="control-group"><label><span>Khoảng cách tâm $I_1I_2$</span><strong id="m3d-v-dist">' + fmt(s.dist, 2) + '</strong></label>' +
            '<input type="range" min="0.8" max="2.8" step="0.05" value="' + s.dist + '" data-m3d-range="dist"></div>' +
          '<div class="control-group"><label><span>Hoành độ $M_0$ ($x_1$)</span><strong id="m3d-v-mX">' + fmt(s.mX, 2) + '</strong></label>' +
            '<input type="range" min="-2.0" max="2.0" step="0.05" value="' + s.mX + '" data-m3d-range="mX"></div>' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="snapP">Đặt $M_0$ lên $(P)$</button>'
        ) : (
          '<div class="control-group"><label><span>Vĩ độ tiếp điểm $T$</span><strong id="m3d-v-tanTheta">' + fmt(s.tanTheta, 0) + '°</strong></label>' +
            '<input type="range" min="-70" max="70" step="2" value="' + s.tanTheta + '" data-m3d-range="tanTheta"></div>' +
          '<div class="control-group"><label><span>Kinh độ tiếp điểm $T$</span><strong id="m3d-v-tanPhi">' + fmt(s.tanPhi, 0) + '°</strong></label>' +
            '<input type="range" min="-180" max="180" step="5" value="' + s.tanPhi + '" data-m3d-range="tanPhi"></div>'
        ))
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<button class="m3d-pill-btn ' + (s.mode === 'radical' ? 'active' : '') + '" data-m3d-set="mode:radical">Đẳng phương</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'tangent' ? 'active' : '') + '" data-m3d-set="mode:tangent">Tiếp diện</button>' +
        (s.mode === 'radical' ? (
          '<div class="control-group" style="min-width:140px;flex:1"><label><span>$x_1(M_0)$</span><strong id="m3d-v-mX">' + fmt(s.mX, 2) + '</strong></label>' +
            '<input type="range" min="-2.0" max="2.0" step="0.05" value="' + s.mX + '" data-m3d-range="mX"></div>' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="snapP">Đưa $M_0 \\in (P)$</button>'
        ) : '')
      );
    },
    getReadoutHtml: function (s) {
      if (s.mode === 'tangent') {
        return (
          '<div class="readout-box">' +
            '<div><strong>Mặt phẳng tiếp diện $(T)$ tại $T \\in (S_1)$</strong></div>' +
            '<div style="margin-top:6px;">$\\overrightarrow{I_1 T}$ là vectơ pháp tuyến của $(T)$: $(T) \\perp I_1T$.</div>' +
          '</div>'
        );
      }
      var c = this.compute(s);
      var eq = Math.abs(c.p1 - c.p2) < 0.08;
      return (
        '<div class="readout-box">' +
          '<div class="invariant-status-row"><span>$\\mathcal{P}(M_0/(S_1))$</span><strong style="color:#38bdf8;">' + fmt(c.p1, 2) + '</strong></div>' +
          '<div class="invariant-status-row"><span>$\\mathcal{P}(M_0/(S_2))$</span><strong style="color:#fbbf24;">' + fmt(c.p2, 2) + '</strong></div>' +
          '<div class="invariant-status-row"><span>Vị trí $M_0$</span><strong style="color:' + (eq ? '#34d399' : '#fb7185') + '">' +
            (eq ? '✓ M₀ ∈ (P) (2 phương tích bằng nhau!)' : '✗ M₀ ∉ (P)') + '</strong></div>' +
          '<div style="margin-top:6px;">Trục nối tâm $I_1 I_2 \\perp (P)$, $(P): x_1 = ' + fmt(c.xP, 2) + '$.</div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'snapP') {
        s.mX = Number(((s.r1 * s.r1 - s.r2 * s.r2) / (2 * s.dist)).toFixed(2));
      }
    }
  };

  /* === 9. AFFINE FRAME & CHANGE OF FRAME 3D (§1.1, §1.2) === */
  function mat3Invert(M) {
    var d = mat3Det(M);
    if (Math.abs(d) < 1e-7) return null;
    var invD = 1 / d;
    return [
      [
        (M[1][1] * M[2][2] - M[1][2] * M[2][1]) * invD,
        (M[0][2] * M[2][1] - M[0][1] * M[2][2]) * invD,
        (M[0][1] * M[1][2] - M[0][2] * M[1][1]) * invD
      ],
      [
        (M[1][2] * M[2][0] - M[1][0] * M[2][2]) * invD,
        (M[0][0] * M[2][2] - M[0][2] * M[2][0]) * invD,
        (M[0][2] * M[1][0] - M[0][0] * M[1][2]) * invD
      ],
      [
        (M[1][0] * M[2][1] - M[1][1] * M[2][0]) * invD,
        (M[0][1] * M[2][0] - M[0][0] * M[2][1]) * invD,
        (M[0][0] * M[1][1] - M[0][1] * M[1][0]) * invD
      ]
    ];
  }

  MODELS_IMPL.frame3d = {
    compute: function (s) {
      var E0 = v3(0, 0, 0);
      var a0 = v3(s.shiftX, s.shiftY, 0.25);
      var sc = s.scaleP;
      var k = s.skew;
      // Columns of transition matrix C are [e'_1], [e'_2], [e'_3] in old basis
      var e1p = v3(sc, 0.42 * k, 0.16 * k);
      var e2p = v3(-0.36 * k, sc, 0.24 * k);
      var e3p = v3(0.28 * k, -0.22 * k, sc);
      var C = [
        [e1p.x, e2p.x, e3p.x],
        [e1p.y, e2p.y, e3p.y],
        [e1p.z, e2p.z, e3p.z]
      ];
      var detC = mat3Det(C);
      var Cinv = mat3Invert(C);
      var X = v3(s.ptX, 0.95, 1.15);
      var diff = sub3(X, a0);
      var xp = Cinv ? mat3MulVec(Cinv, diff) : v3(0, 0, 0);
      var checkX = add3(mat3MulVec(C, xp), a0);
      return {
        E0: E0, a0: a0,
        e1p: e1p, e2p: e2p, e3p: e3p,
        C: C, detC: detC, X: X, xp: xp, checkX: checkX
      };
    },
    renderScene: function (scene, s) {
      scene.addFloorGrid(-2.25);
      var d = this.compute(s);
      var E0 = d.E0;
      var lenOld = 1.45;
      var E1 = v3(lenOld, 0, 0), E2 = v3(0, lenOld, 0), E3 = v3(0, 0, lenOld);

      // Old frame {E0; E1, E2, E3} in turquoise
      var turq = '#2dd4bf';
      scene.addArrow(E0, E1, { color: turq, width: 2.5 });
      scene.addArrow(E0, E2, { color: turq, width: 2.5 });
      scene.addArrow(E0, E3, { color: turq, width: 2.5 });
      scene.addPoint(E0, { r: 5, color: turq, label: 'E₀' });
      scene.addPoint(E1, { r: 4, color: turq, label: 'E₁', labelColor: '#5eead4' });
      scene.addPoint(E2, { r: 4, color: turq, label: 'E₂', labelColor: '#5eead4' });
      scene.addPoint(E3, { r: 4, color: turq, label: 'E₃', labelColor: '#5eead4' });

      // Old coordinate box from E0 to X
      var X = d.X;
      var px = v3(X.x, 0, 0), py = v3(0, X.y, 0), pxy = v3(X.x, X.y, 0);
      scene.addLine(E0, px, { color: 'rgba(45,212,191,0.35)', width: 1.1, dash: [3, 3] });
      scene.addLine(px, pxy, { color: 'rgba(45,212,191,0.35)', width: 1.1, dash: [3, 3] });
      scene.addLine(py, pxy, { color: 'rgba(45,212,191,0.35)', width: 1.1, dash: [3, 3] });
      scene.addLine(pxy, X, { color: 'rgba(45,212,191,0.48)', width: 1.3, dash: [4, 3] });

      // Shift vector a0 = E0E'0
      var Ep0 = d.a0;
      scene.addArrow(E0, Ep0, { color: '#fb7185', width: 2.0, dash: [5, 4] });
      scene.addLabel(lerp3(E0, Ep0, 0.52), 'a₀', { color: '#fda4af', dx: 6, dy: -6 });

      // New frame {E'0; E'1, E'2, E'3} in warm bronze/gold
      var gold = '#fbbf24';
      var Ep1 = add3(Ep0, d.e1p), Ep2 = add3(Ep0, d.e2p), Ep3 = add3(Ep0, d.e3p);
      scene.addArrow(Ep0, Ep1, { color: gold, width: 2.7 });
      scene.addArrow(Ep0, Ep2, { color: gold, width: 2.7 });
      scene.addArrow(Ep0, Ep3, { color: gold, width: 2.7 });
      scene.addPoint(Ep0, { r: 5.5, color: gold, label: "E'₀", labelColor: '#fde68a' });
      scene.addPoint(Ep1, { r: 4, color: gold, label: "E'₁", labelColor: '#fde68a' });
      scene.addPoint(Ep2, { r: 4, color: gold, label: "E'₂", labelColor: '#fde68a' });
      scene.addPoint(Ep3, { r: 4, color: gold, label: "E'₃", labelColor: '#fde68a' });

      // New coordinate decomposition E'0 -> x'1 e'1 -> +x'2 e'2 -> X
      var q1 = add3(Ep0, scale3(d.e1p, d.xp.x));
      var q12 = add3(q1, scale3(d.e2p, d.xp.y));
      scene.addLine(Ep0, q1, { color: 'rgba(251,191,36,0.52)', width: 1.4, dash: [4, 3] });
      scene.addLine(q1, q12, { color: 'rgba(251,191,36,0.52)', width: 1.4, dash: [4, 3] });
      scene.addLine(q12, X, { color: 'rgba(251,191,36,0.62)', width: 1.5, dash: [4, 3] });

      // Position vectors to X
      scene.addArrow(E0, X, { color: 'rgba(45,212,191,0.75)', width: 1.8 });
      scene.addArrow(Ep0, X, { color: 'rgba(251,191,36,0.85)', width: 2.0 });
      scene.addPoint(X, { r: 6.5, color: '#f8fafc', stroke: '#f59e0b', label: 'X', labelColor: '#fef08a' });
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="identity">C = I (song song)</button>' +
          '<button class="btn btn-sm btn-amber" data-m3d-preset="skewed">Mục tiêu xiên mạnh</button>' +
          '<button class="btn btn-sm" data-m3d-preset="flipped">Đảo hướng (k âm)</button>' +
        '</div>' +
        '<div class="control-group"><label><span>Hoành độ gốc mới $E\'_0$ ($a_{01}$)</span><strong id="m3d-v-shiftX">' + fmt(s.shiftX, 2) + '</strong></label>' +
          '<input type="range" min="-1.3" max="1.2" step="0.05" value="' + s.shiftX + '" data-m3d-range="shiftX"></div>' +
        '<div class="control-group"><label><span>Tung độ gốc mới $E\'_0$ ($a_{02}$)</span><strong id="m3d-v-shiftY">' + fmt(s.shiftY, 2) + '</strong></label>' +
          '<input type="range" min="-1.3" max="1.2" step="0.05" value="' + s.shiftY + '" data-m3d-range="shiftY"></div>' +
        '<div class="control-group"><label><span>Độ lệch cơ sở mới $\\vec{e}\'_i$</span><strong id="m3d-v-skew">' + fmt(s.skew, 2) + '</strong></label>' +
          '<input type="range" min="-0.85" max="0.95" step="0.05" value="' + s.skew + '" data-m3d-range="skew"></div>' +
        '<div class="control-group"><label><span>Tỉ lệ cơ sở mới</span><strong id="m3d-v-scaleP">' + fmt(s.scaleP, 2) + '</strong></label>' +
          '<input type="range" min="0.6" max="1.45" step="0.05" value="' + s.scaleP + '" data-m3d-range="scaleP"></div>' +
        '<div class="control-group"><label><span>Hoành độ điểm $X$ ($x_1$)</span><strong id="m3d-v-ptX">' + fmt(s.ptX, 2) + '</strong></label>' +
          '<input type="range" min="-1.2" max="1.7" step="0.05" value="' + s.ptX + '" data-m3d-range="ptX"></div>'
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<div class="control-group" style="min-width:140px;flex:1"><label><span>Trượt gốc $E\'_0$ ($a_{01}$)</span><strong id="m3d-v-shiftX">' + fmt(s.shiftX, 2) + '</strong></label>' +
          '<input type="range" min="-1.3" max="1.2" step="0.05" value="' + s.shiftX + '" data-m3d-range="shiftX"></div>' +
        '<div class="control-group" style="min-width:140px;flex:1"><label><span>Độ lệch cơ sở $C$</span><strong id="m3d-v-skew">' + fmt(s.skew, 2) + '</strong></label>' +
          '<input type="range" min="-0.85" max="0.95" step="0.05" value="' + s.skew + '" data-m3d-range="skew"></div>' +
        '<button class="btn btn-sm btn-emerald" data-m3d-preset="identity">C = I</button>'
      );
    },
    getReadoutHtml: function (s) {
      var d = this.compute(s);
      var C = d.C;
      return (
        '<div class="readout-box">' +
          '<div><strong>Công thức đổi mục tiêu:</strong> $[x] = C[x\'] + [a_0]$</div>' +
          '<div class="m3d-matrix" style="margin-top:6px;">' +
            'C = [ ' + fmt(C[0][0], 2) + ' &nbsp; ' + fmt(C[0][1], 2) + ' &nbsp; ' + fmt(C[0][2], 2) + ' ] &nbsp; a₀ = [' + fmt(d.a0.x, 2) + ']<br>' +
            '&nbsp;&nbsp;&nbsp;&nbsp;[ ' + fmt(C[1][0], 2) + ' &nbsp; ' + fmt(C[1][1], 2) + ' &nbsp; ' + fmt(C[1][2], 2) + ' ] &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [' + fmt(d.a0.y, 2) + ']<br>' +
            '&nbsp;&nbsp;&nbsp;&nbsp;[ ' + fmt(C[2][0], 2) + ' &nbsp; ' + fmt(C[2][1], 2) + ' &nbsp; ' + fmt(C[2][2], 2) + ' ] &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [' + fmt(d.a0.z, 2) + ']' +
          '</div>' +
          '<div class="invariant-status-row"><span>$\\det(C)$</span><strong style="color:#fbbf24;">' + fmt(d.detC, 3) + '</strong></div>' +
          '<div class="invariant-status-row"><span>Tọa độ cũ $[x]^T$</span><strong style="color:#2dd4bf;">(' + fmt(d.X.x, 2) + ', ' + fmt(d.X.y, 2) + ', ' + fmt(d.X.z, 2) + ')</strong></div>' +
          '<div class="invariant-status-row"><span>Tọa độ mới $[x\']^T$</span><strong style="color:#fbbf24;">(' + fmt(d.xp.x, 2) + ', ' + fmt(d.xp.y, 2) + ', ' + fmt(d.xp.z, 2) + ')</strong></div>' +
          '<div class="invariant-status-row"><span>Kiểm tra $C[x\']+[a_0]$</span><span style="color:#34d399;font-family:var(--font-mono);font-size:0.75rem;">(' + fmt(d.checkX.x, 2) + ', ' + fmt(d.checkX.y, 2) + ', ' + fmt(d.checkX.z, 2) + ') ✓</span></div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'identity') { s.shiftX = -0.6; s.shiftY = -0.5; s.skew = 0; s.scaleP = 1.0; }
      else if (key === 'skewed') { s.shiftX = -0.85; s.shiftY = -0.6; s.skew = 0.72; s.scaleP = 0.9; }
      else if (key === 'flipped') { s.shiftX = -0.5; s.shiftY = 0.45; s.skew = -0.75; s.scaleP = 0.95; }
    }
  };

  /* === 10. MENELAUS, CEVA & AFFINE INVARIANCE 3D (§1.7) === */
  MODELS_IMPL.menelaus3d = {
    warpPoint: function (p, k) {
      var M = [
        [1 + 0.22 * k, 0.42 * k, 0.18 * k],
        [0.14 * k, 1 - 0.16 * k, 0.32 * k],
        [0.20 * k, -0.24 * k, 1 + 0.14 * k]
      ];
      return add3(mat3MulVec(M, p), v3(0.08 * k, -0.06 * k, 0.04 * k));
    },
    simpleRatio3D: function (X, Y, P) {
      var PX = sub3(X, P);
      var PY = sub3(Y, P);
      var denom = dot3(PY, PY);
      if (denom < 1e-8) return NaN;
      return dot3(PX, PY) / denom;
    },
    compute: function (s) {
      var self = this;
      var k = s.affineWarp;
      var A = self.warpPoint(v3(-1.35, -0.95, -0.50), k);
      var B = self.warpPoint(v3(1.45, -0.60, 0.32), k);
      var C = self.warpPoint(v3(-0.10, 1.35, 0.98), k);

      var u = s.u, v = s.v;
      var Cp = lerp3(A, B, u);
      var Ap = lerp3(B, C, v);

      var ratioK = ((1 - u) * (1 - v)) / (u * v);
      var isParallel = false;
      var wThm;
      if (s.mode === 'ceva') {
        wThm = ratioK / (ratioK + 1);
      } else {
        if (Math.abs(ratioK - 1) < 0.08) {
          isParallel = true;
          wThm = ratioK > 1 ? 12 : -12;
        } else {
          wThm = ratioK / (ratioK - 1);
        }
      }
      var w = wThm + s.deltaW;
      var Bp = lerp3(C, A, w);

      var rA = self.simpleRatio3D(B, C, Ap);
      var rB = self.simpleRatio3D(C, A, Bp);
      var rC = self.simpleRatio3D(A, B, Cp);
      var prod = rA * rB * rC;

      var S = null;
      if (s.mode === 'ceva' && Math.abs(s.deltaW) < 1e-4) {
        var al = (1 - u) * (1 - v);
        var be = u * (1 - v);
        var ga = u * v;
        var sumW = al + be + ga;
        S = scale3(add3(add3(scale3(A, al), scale3(B, be)), scale3(C, ga)), 1 / sumW);
      }

      var exactHolds = !isParallel && Math.abs(s.deltaW) < 1e-4;
      return {
        A: A, B: B, C: C,
        Ap: Ap, Bp: Bp, Cp: Cp,
        S: S, isParallel: isParallel, exactHolds: exactHolds,
        rA: rA, rB: rB, rC: rC, prod: prod,
        lenAB: norm3(sub3(B, A)), lenBC: norm3(sub3(C, B)), lenCA: norm3(sub3(A, C))
      };
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-2.35, 2.5);
      var d = this.compute(s);
      var A = d.A, B = d.B, C = d.C;

      // Triangle surface & edges
      scene.addPoly([A, B, C], { rgb: [56, 189, 248], alpha: 0.18, stroke: 'rgba(56,189,248,0.85)', lineWidth: 2.0 });
      scene.addLine(A, B, { color: '#38bdf8', width: 2.2 });
      scene.addLine(B, C, { color: '#38bdf8', width: 2.2 });
      scene.addLine(C, A, { color: '#38bdf8', width: 2.2 });

      // Extend sides if Ap, Bp, or Cp lies outside segment
      var extPts = [
        { P: d.Ap, X: B, Y: C },
        { P: d.Bp, X: C, Y: A },
        { P: d.Cp, X: A, Y: B }
      ];
      for (var i = 0; i < extPts.length; i++) {
        var ep = extPts[i];
        var dPX = norm3(sub3(ep.P, ep.X));
        var dPY = norm3(sub3(ep.P, ep.Y));
        var dXY = norm3(sub3(ep.X, ep.Y));
        if (dPX + dPY > dXY + 0.02 && !d.isParallel) {
          var anchor = dPX < dPY ? ep.X : ep.Y;
          scene.addLine(anchor, ep.P, { color: 'rgba(148,163,184,0.65)', width: 1.5, dash: [4, 4] });
        }
      }

      if (s.mode === 'ceva') {
        scene.addLine(A, d.Ap, { color: '#fbbf24', width: 2.2 });
        scene.addLine(B, d.Bp, { color: '#fbbf24', width: 2.2 });
        scene.addLine(C, d.Cp, { color: '#fbbf24', width: 2.2 });
        if (d.S) {
          scene.addPoint(d.S, { r: 6.5, color: '#10b981', label: 'S (đồng quy)', labelColor: '#6ee7b7' });
        }
      } else {
        // Menelaus transversal line through Ap, Cp, Bp
        if (!d.isParallel) {
          var dirLine = normalize3(sub3(d.Bp, d.Ap));
          var L1 = add3(d.Ap, scale3(dirLine, -0.6));
          var L2 = add3(d.Bp, scale3(dirLine, 0.45));
          if (Math.abs(s.deltaW) < 1e-4) {
            scene.addLine(L1, L2, { color: '#10b981', width: 2.6, depthBias: -0.04 });
          } else {
            scene.addLine(d.Ap, d.Cp, { color: '#f43f5e', width: 2.0, dash: [5, 4] });
            scene.addLine(d.Cp, d.Bp, { color: '#f43f5e', width: 2.0, dash: [5, 4] });
          }
        } else {
          scene.addLine(d.Ap, d.Cp, { color: '#fbbf24', width: 2.2 });
        }
      }

      scene.addPoint(A, { r: 5.2, color: '#38bdf8', label: 'A' });
      scene.addPoint(B, { r: 5.2, color: '#38bdf8', label: 'B' });
      scene.addPoint(C, { r: 5.2, color: '#38bdf8', label: 'C' });
      scene.addPoint(d.Ap, { r: 5.2, color: '#fbbf24', label: "A'" });
      scene.addPoint(d.Cp, { r: 5.2, color: '#fbbf24', label: "C'" });
      if (!d.isParallel) {
        scene.addPoint(d.Bp, { r: 5.2, color: d.exactHolds ? '#fbbf24' : '#fb7185', label: "B'" });
      }
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="m3d-pill-btn ' + (s.mode === 'menelaus' ? 'active' : '') + '" data-m3d-set="mode:menelaus">Ménélaus (tích = +1)</button>' +
          '<button class="m3d-pill-btn ' + (s.mode === 'ceva' ? 'active' : '') + '" data-m3d-set="mode:ceva">Céva (tích = −1)</button>' +
        '</div>' +
        '<div class="control-group"><label><span>Vị trí $C\'$ trên $AB$ ($u$)</span><strong id="m3d-v-u">' + fmt(s.u, 2) + '</strong></label>' +
          '<input type="range" min="0.18" max="0.82" step="0.01" value="' + s.u + '" data-m3d-range="u"></div>' +
        '<div class="control-group"><label><span>Vị trí $A\'$ trên $BC$ ($v$)</span><strong id="m3d-v-v">' + fmt(s.v, 2) + '</strong></label>' +
          '<input type="range" min="0.18" max="0.82" step="0.01" value="' + s.v + '" data-m3d-range="v"></div>' +
        '<div class="control-group"><label><span>Độ lệch $B\'$ khỏi định lí</span><strong id="m3d-v-deltaW">' + fmt(s.deltaW, 2) + '</strong></label>' +
          '<input type="range" min="-0.35" max="0.35" step="0.01" value="' + s.deltaW + '" data-m3d-range="deltaW"></div>' +
        '<div class="control-group"><label><span>Bóp méo Afin 3D (kiểm chứng bất biến)</span><strong id="m3d-v-affineWarp">' + fmt(s.affineWarp, 2) + '</strong></label>' +
          '<input type="range" min="-0.85" max="1.15" step="0.05" value="' + s.affineWarp + '" data-m3d-range="affineWarp"></div>' +
        '<div class="m3d-btn-row">' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="snap">Khớp đúng định lí (δ=0)</button>' +
          '<button class="btn btn-sm btn-amber" data-m3d-preset="warp">Bóp méo mạnh</button>' +
        '</div>'
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<button class="m3d-pill-btn ' + (s.mode === 'menelaus' ? 'active' : '') + '" data-m3d-set="mode:menelaus">Ménélaus (+1)</button>' +
        '<button class="m3d-pill-btn ' + (s.mode === 'ceva' ? 'active' : '') + '" data-m3d-set="mode:ceva">Céva (−1)</button>' +
        '<div class="control-group" style="min-width:150px;flex:1"><label><span>Bóp méo Afin 3D</span><strong id="m3d-v-affineWarp">' + fmt(s.affineWarp, 2) + '</strong></label>' +
          '<input type="range" min="-0.85" max="1.15" step="0.05" value="' + s.affineWarp + '" data-m3d-range="affineWarp"></div>'
      );
    },
    getReadoutHtml: function (s) {
      var d = this.compute(s);
      var target = s.mode === 'ceva' ? -1 : 1;
      var col = d.exactHolds ? '#34d399' : '#fb7185';
      return (
        '<div class="readout-box">' +
          '<div><strong>Tích 3 tỉ số đơn $(BCA\')(CAB\')(ABC\')$</strong></div>' +
          '<div class="invariant-status-row"><span>$(BCA\')$</span><strong>' + fmt(d.rA, 3) + '</strong></div>' +
          '<div class="invariant-status-row"><span>$(CAB\')$</span><strong>' + (d.isParallel ? '∞ (∥ AC)' : fmt(d.rB, 3)) + '</strong></div>' +
          '<div class="invariant-status-row"><span>$(ABC\')$</span><strong>' + fmt(d.rC, 3) + '</strong></div>' +
          '<div class="invariant-status-row"><span>Tích 3 tỉ số đơn</span><strong style="color:' + col + ';">' +
            (d.isParallel ? 'A\'C\' ∥ AC' : fmt(d.prod, 4)) + ' (chuẩn: ' + (target > 0 ? '+1' : '-1') + ')</strong></div>' +
          '<div class="invariant-status-row"><span>Cạnh $AB, BC, CA$ (thay đổi!)</span><span style="font-family:var(--font-mono);font-size:0.74rem;">' +
            fmt(d.lenAB, 2) + ', ' + fmt(d.lenBC, 2) + ', ' + fmt(d.lenCA, 2) + '</span></div>' +
          '<div style="margin-top:6px;color:var(--text-secondary);">Khi bóp méo afin 3D, độ dài cạnh đổi mạnh nhưng <strong>tỉ số đơn &amp; tích = ' + (target > 0 ? '+1' : '-1') + '</strong> bất biến tuyệt đối!</div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'snap') {
        s.deltaW = 0;
        if (s.mode === 'menelaus' && Math.abs(((1 - s.u) * (1 - s.v)) / (s.u * s.v) - 1) < 0.12) {
          s.u = 0.30; s.v = 0.36;
        }
      } else if (key === 'warp') {
        s.deltaW = 0;
        s.affineWarp = s.affineWarp > 0.5 ? -0.65 : 0.95;
      }
    }
  };

  /* === 11. ORTHOGONAL COMPLEMENT 2-PLANES IN E^4 (ĐỀ 2026 §2.4) === */
  MODELS_IMPL.hyperplane4d = {
    // Project 4D point (x1, x2, x3, x4) centered near M0/M into 3D scene
    proj4to3: function (x4d, wTilt) {
      var cx = x4d[0] - 1.5;
      var cy = x4d[1] + 1.5;
      var cz = x4d[2] - 2.5;
      var cw = x4d[3] - 1.5;
      var s = 0.52;
      return v3(
        s * (cx + wTilt * 0.72 * cw),
        s * (cy - wTilt * 0.52 * cw),
        s * (cz + wTilt * 0.65 * cw)
      );
    },
    x4Color: function (x4, alpha) {
      // Encode x4 in [-0.5, 3.5]: cool cyan -> emerald -> warm amber/rose
      var t = clamp((x4 + 0.5) / 4.0, 0, 1);
      var r = Math.round(56 + t * 195);
      var g = Math.round(189 - Math.abs(t - 0.5) * 70);
      var b = Math.round(248 - t * 190);
      return 'rgba(' + r + ',' + g + ',' + b + ',' + (alpha !== undefined ? alpha : 0.9) + ')';
    },
    x4Rgb: function (x4) {
      var t = clamp((x4 + 0.5) / 4.0, 0, 1);
      return [
        Math.round(56 + t * 195),
        Math.round(189 - Math.abs(t - 0.5) * 70),
        Math.round(248 - t * 190)
      ];
    },
    renderScene: function (scene, s) {
      scene.addFloorGrid(-2.35);
      var self = this;
      var M = [2, -1, 3, 1];
      var M0 = [1, -2, 2, 2];
      // Orthonormal-direction basis of (P): u1=(1,-1,1,1), u2=(-1,2,1,2)
      var u1 = [1, -1, 1, 1];
      var u2 = [-1, 2, 1, 2];
      // Orthogonal complement basis of beta: n1=(1,1,1,-1), n2=(2,1,-2,1)
      var n1 = [1, 1, 1, -1];
      var n2 = [2, 1, -2, 1];

      function lin4(base, d1, c1, d2, c2) {
        return [
          base[0] + c1 * d1[0] + c2 * d2[0],
          base[1] + c1 * d1[1] + c2 * d2[1],
          base[2] + c1 * d1[2] + c2 * d2[2],
          base[3] + c1 * d1[3] + c2 * d2[3]
        ];
      }

      // Draw 2-plane (P) grid colored by x4
      var steps = 4, rP = 1.45;
      for (var i = 0; i < steps; i++) {
        for (var j = 0; j < steps; j++) {
          var s1a = -rP + (2 * rP * i) / steps, s1b = -rP + (2 * rP * (i + 1)) / steps;
          var s2a = -rP + (2 * rP * j) / steps, s2b = -rP + (2 * rP * (j + 1)) / steps;
          var q00 = lin4(M0, u1, s1a, u2, s2a);
          var q10 = lin4(M0, u1, s1b, u2, s2a);
          var q11 = lin4(M0, u1, s1b, u2, s2b);
          var q01 = lin4(M0, u1, s1a, u2, s2b);
          var avgW = (q00[3] + q10[3] + q11[3] + q01[3]) * 0.25;
          scene.addPoly(
            [self.proj4to3(q00, s.wTilt), self.proj4to3(q10, s.wTilt), self.proj4to3(q11, s.wTilt), self.proj4to3(q01, s.wTilt)],
            { rgb: self.x4Rgb(avgW), alpha: 0.24, stroke: 'rgba(56,189,248,0.28)', lineWidth: 0.85 }
          );
        }
      }

      // Draw orthogonal complement 2-plane beta passing through M and M0
      var rB = 1.35;
      for (var bi = 0; bi < steps; bi++) {
        for (var bj = 0; bj < steps; bj++) {
          var t1a = -rB - 0.5 + (2 * rB * bi) / steps, t1b = -rB - 0.5 + (2 * rB * (bi + 1)) / steps;
          var t2a = -rB + (2 * rB * bj) / steps, t2b = -rB + (2 * rB * (bj + 1)) / steps;
          var b00 = lin4(M, n1, t1a, n2, t2a);
          var b10 = lin4(M, n1, t1b, n2, t2a);
          var b11 = lin4(M, n1, t1b, n2, t2b);
          var b01 = lin4(M, n1, t1a, n2, t2b);
          var avgWb = (b00[3] + b10[3] + b11[3] + b01[3]) * 0.25;
          scene.addPoly(
            [self.proj4to3(b00, s.wTilt), self.proj4to3(b10, s.wTilt), self.proj4to3(b11, s.wTilt), self.proj4to3(b01, s.wTilt)],
            { rgb: self.x4Rgb(avgWb), alpha: 0.20, stroke: 'rgba(245,158,11,0.34)', lineWidth: 0.85 }
          );
        }
      }

      // Highlight x4 = sliceX4 intersection lines on (P) and beta
      var cW = s.sliceX4;
      var pSliceA = self.proj4to3(lin4(M0, u1, cW - 2 - 2 * (-0.85), u2, -0.85), s.wTilt);
      var pSliceB = self.proj4to3(lin4(M0, u1, cW - 2 - 2 * 0.85, u2, 0.85), s.wTilt);
      scene.addLine(pSliceA, pSliceB, { color: self.x4Color(cW, 0.95), width: 2.8, depthBias: -0.05 });

      var bSliceA = self.proj4to3(lin4(M, n1, -1.1, n2, cW - 1 + (-1.1)), s.wTilt);
      var bSliceB = self.proj4to3(lin4(M, n1, 0.4, n2, cW - 1 + 0.4), s.wTilt);
      scene.addLine(bSliceA, bSliceB, { color: self.x4Color(cW, 0.95), width: 2.8, dash: [5, 3], depthBias: -0.05 });

      // Vectors n1, n2 from M (spanning beta = P^perp)
      var pM = self.proj4to3(M, s.wTilt);
      var pM0 = self.proj4to3(M0, s.wTilt);
      var pN1 = self.proj4to3(lin4(M, n1, 0.9, n2, 0), s.wTilt);
      var pN2 = self.proj4to3(lin4(M, n1, 0, n2, 0.7), s.wTilt);
      scene.addArrow(pM, pN1, { color: '#fbbf24', width: 2.4 });
      scene.addArrow(pM, pN2, { color: '#fb7185', width: 2.4 });
      scene.addLabel(pN1, 'n₁(1,1,1,-1)', { color: '#fde68a', dx: 6, dy: -4 });
      scene.addLabel(pN2, 'n₂(2,1,-2,1)', { color: '#fda4af', dx: 6, dy: 4 });

      // Perpendicular segment MM0 (length 2 in E^4!)
      scene.addLine(pM, pM0, { color: '#10b981', width: 3.4, depthBias: -0.06 });
      var K4 = lin4(M0, u1, s.tTest, u2, 0);
      var pK = self.proj4to3(K4, s.wTilt);
      scene.addLine(pM0, pK, { color: 'rgba(56,189,248,0.78)', width: 1.8, dash: [4, 3] });
      scene.addLine(pM, pK, { color: 'rgba(245,158,11,0.72)', width: 1.8, dash: [5, 4] });

      scene.addPoint(pM, { r: 6.5, color: '#fbbf24', label: 'M(2,-1,3,1)', labelColor: '#fde68a' });
      scene.addPoint(pM0, { r: 6.8, color: '#10b981', label: 'M₀(1,-2,2,2)', labelColor: '#6ee7b7' });
      scene.addPoint(pK, { r: 4.8, color: '#38bdf8', label: 'K∈(P)' });

      // Labels for (P) and beta
      scene.addLabel(self.proj4to3(lin4(M0, u1, 1.35, u2, -1.2), s.wTilt), '2-phẳng (P)', { color: '#38bdf8' });
      scene.addLabel(self.proj4to3(lin4(M, n1, -1.5, n2, 1.15), s.wTilt), '2-phẳng bù β ⊥ (P)', { color: '#fbbf24' });
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="atM0">Lát cắt qua M₀ (x₄=2)</button>' +
          '<button class="btn btn-sm btn-amber" data-m3d-preset="atM">Lát cắt qua M (x₄=1)</button>' +
          '<button class="btn btn-sm" data-m3d-preset="snapK">Đưa K → M₀</button>' +
        '</div>' +
        '<div class="control-group"><label><span>Lát cắt siêu phẳng $x_4 =$ (mã màu E⁴)</span><strong id="m3d-v-sliceX4">' + fmt(s.sliceX4, 2) + '</strong></label>' +
          '<input type="range" min="0" max="3" step="0.05" value="' + s.sliceX4 + '" data-m3d-range="sliceX4"></div>' +
        '<div class="control-group"><label><span>Độ mở chiếu chiều $x_4 \\to \\mathbb{R}^3$</span><strong id="m3d-v-wTilt">' + fmt(s.wTilt, 2) + '</strong></label>' +
          '<input type="range" min="0" max="1" step="0.02" value="' + s.wTilt + '" data-m3d-range="wTilt"></div>' +
        '<div class="control-group"><label><span>Trượt điểm thử $K \\in (P)$ ($t$)</span><strong id="m3d-v-tTest">' + fmt(s.tTest, 2) + '</strong></label>' +
          '<input type="range" min="-1.3" max="1.3" step="0.05" value="' + s.tTest + '" data-m3d-range="tTest"></div>'
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<div class="control-group" style="min-width:140px;flex:1"><label><span>Lát cắt $x_4$</span><strong id="m3d-v-sliceX4">' + fmt(s.sliceX4, 2) + '</strong></label>' +
          '<input type="range" min="0" max="3" step="0.05" value="' + s.sliceX4 + '" data-m3d-range="sliceX4"></div>' +
        '<div class="control-group" style="min-width:140px;flex:1"><label><span>Góc chiếu chiều $x_4$</span><strong id="m3d-v-wTilt">' + fmt(s.wTilt, 2) + '</strong></label>' +
          '<input type="range" min="0" max="1" step="0.02" value="' + s.wTilt + '" data-m3d-range="wTilt"></div>'
      );
    },
    getReadoutHtml: function (s) {
      var dMK = Math.sqrt(4 + 4 * s.tTest * s.tTest);
      return (
        '<div class="readout-box">' +
          '<div><strong>Bài 2 Đề ĐHSP 2026 ($\\mathbf{E}^4$):</strong> $(P) \\cap \\beta = \\{M_0\\}$</div>' +
          '<div class="invariant-status-row"><span>Pháp tuyến $\\vec{n}_1, \\vec{n}_2$</span><span style="font-family:var(--font-mono);font-size:0.74rem;">(1,1,1,-1) &amp; (2,1,-2,1)</span></div>' +
          '<div class="invariant-status-row"><span>Hình chiếu $M_0 = (P)\\cap\\beta$</span><strong style="color:#34d399;">(1, -2, 2, 2)</strong></div>' +
          '<div class="invariant-status-row"><span>$d(M,(P)) = \\|\\overrightarrow{MM_0}\\|$</span><strong style="color:#34d399;">2.000</strong></div>' +
          '<div class="invariant-status-row"><span>$d(M, K)$ với $K\\in(P)$</span><strong style="color:#fbbf24;">' + fmt(dMK, 3) + ' ≥ 2</strong></div>' +
          '<div class="invariant-status-row"><span>$\\overrightarrow{MM_0}\\cdot\\overrightarrow{M_0K}$ trong $\\mathbf{E}^4$</span><strong style="color:#38bdf8;">0 (⊥)</strong></div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'atM0') s.sliceX4 = 2.0;
      else if (key === 'atM') s.sliceX4 = 1.0;
      else if (key === 'snapK') s.tTest = 0.0;
    }
  };

  /* === 12. ORTHOGONAL DIAGONALIZATION & PRINCIPAL AXES (§2.9) === */
  MODELS_IMPL.eigen3d = {
    // Rodrigues rotation around axis (1,1,1)/sqrt(3) by angle theta (rad)
    rotMatrixK: function (theta) {
      var k = 1 / Math.sqrt(3);
      var c = Math.cos(theta), sn = Math.sin(theta), t = 1 - c;
      var kx = k, ky = k, kz = k;
      return [
        [c + kx * kx * t, kx * ky * t - kz * sn, kx * kz * t + ky * sn],
        [ky * kx * t + kz * sn, c + ky * ky * t, ky * kz * t - kx * sn],
        [kz * kx * t - ky * sn, kz * ky * t + kx * sn, c + kz * kz * t]
      ];
    },
    mat3Transpose: function (M) {
      return [
        [M[0][0], M[1][0], M[2][0]],
        [M[0][1], M[1][1], M[2][1]],
        [M[0][2], M[1][2], M[2][2]]
      ];
    },
    mat3Mul: function (A, B) {
      var R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      for (var i = 0; i < 3; i++) {
        for (var j = 0; j < 3; j++) {
          R[i][j] = A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j];
        }
      }
      return R;
    },
    getShapeConfig: function (shape) {
      if (shape === 'hyperboloid1') {
        return { name: 'Hyperboloit 1 tầng', lam: [1.1, 1.8, -1.2], rhs: 1.0, semi: [0.95, 0.75, 0.91] };
      }
      if (shape === 'hyperboloid2') {
        return { name: 'Hyperboloit 2 tầng', lam: [-1.4, -0.9, 1.5], rhs: 1.0, semi: [0.84, 1.05, 0.82] };
      }
      return { name: 'Elipxoit', lam: [0.65, 1.25, 2.25], rhs: 1.5, semi: [1.52, 1.10, 0.82] };
    },
    compute: function (s) {
      var cfg = this.getShapeConfig(s.shape);
      var thetaMax = Math.PI / 3; // 60 deg -> rational P = 1/3 * [[2,-1,2],[2,2,-1],[-1,2,2]]
      var t = clamp(s.alignPct / 100, 0, 1);
      var remTheta = (1 - t) * thetaMax;
      var Rrem = this.rotMatrixK(remTheta);
      var L = [
        [cfg.lam[0], 0, 0],
        [0, cfg.lam[1], 0],
        [0, 0, cfg.lam[2]]
      ];
      // Quadratic form matrix in current moving frame
      var Acurr = this.mat3Mul(this.mat3Mul(Rrem, L), this.mat3Transpose(Rrem));
      var Pfixed = this.rotMatrixK(thetaMax);
      var Rframe = this.rotMatrixK(t * thetaMax);
      return {
        cfg: cfg, t: t,
        Pfixed: Pfixed,
        Rframe: Rframe,
        Acurr: Acurr
      };
    },
    renderScene: function (scene, s) {
      scene.addFloorGrid(-2.35);
      var d = this.compute(s);
      var P = d.Pfixed;
      var u1 = v3(P[0][0], P[1][0], P[2][0]);
      var u2 = v3(P[0][1], P[1][1], P[2][1]);
      var u3 = v3(P[0][2], P[1][2], P[2][2]);

      function toWorld(localPt) {
        return add3(add3(scale3(u1, localPt.x), scale3(u2, localPt.y)), scale3(u3, localPt.z));
      }

      // Draw tilted quadric along fixed eigenvectors u1, u2, u3
      var semi = d.cfg.semi;
      if (s.shape === 'ellipsoid') {
        MODELS_IMPL.quadrics3d.addMeshGrid(scene, -Math.PI / 2, Math.PI / 2, 11, 0, Math.PI * 2, 20, function (th, ph) {
          return toWorld(v3(semi[0] * Math.cos(th) * Math.cos(ph), semi[1] * Math.cos(th) * Math.sin(ph), semi[2] * Math.sin(th)));
        }, [56, 189, 248], 0.42);
      } else if (s.shape === 'hyperboloid1') {
        MODELS_IMPL.quadrics3d.addMeshGrid(scene, 0, Math.PI * 2, 22, -0.95, 0.95, 9, function (u, v) {
          return toWorld(v3(semi[0] * Math.cosh(v) * Math.cos(u), semi[1] * Math.cosh(v) * Math.sin(u), semi[2] * Math.sinh(v)));
        }, [56, 189, 248], 0.34);
      } else {
        [1, -1].forEach(function (sgn) {
          MODELS_IMPL.quadrics3d.addMeshGrid(scene, 0, Math.PI * 2, 18, 0, 0.85, 7, function (u, v) {
            return toWorld(v3(semi[0] * Math.sinh(v) * Math.cos(u), semi[1] * Math.sinh(v) * Math.sin(u), sgn * semi[2] * Math.cosh(v)));
          }, sgn > 0 ? [56, 189, 248] : [245, 158, 11], 0.44);
        });
      }

      // Optional 3 principal symmetry planes
      if (s.showPlanes) {
        drawParallelogramPlane(scene, v3(0, 0, 0), u1, u2, 1.55, 1.55, [56, 189, 248], 0.08, 'rgba(56,189,248,0.28)');
        drawParallelogramPlane(scene, v3(0, 0, 0), u2, u3, 1.55, 1.55, [245, 158, 11], 0.08, 'rgba(245,158,11,0.28)');
        drawParallelogramPlane(scene, v3(0, 0, 0), u1, u3, 1.55, 1.55, [16, 185, 129], 0.08, 'rgba(16,185,129,0.28)');
      }

      // Old fixed axes Ox1x2x3 (faint dashed)
      var al = 2.05;
      scene.addLine(v3(0, 0, 0), v3(al, 0, 0), { color: 'rgba(251,113,133,0.36)', width: 1.3, dash: [4, 4] });
      scene.addLine(v3(0, 0, 0), v3(0, al, 0), { color: 'rgba(52,211,153,0.36)', width: 1.3, dash: [4, 4] });
      scene.addLine(v3(0, 0, 0), v3(0, 0, al), { color: 'rgba(56,189,248,0.38)', width: 1.3, dash: [4, 4] });
      scene.addLabel(v3(al + 0.14, 0, 0), 'x₁ (cũ)', { color: 'rgba(251,113,133,0.65)' });
      scene.addLabel(v3(0, al + 0.14, 0), 'x₂ (cũ)', { color: 'rgba(52,211,153,0.65)' });
      scene.addLabel(v3(0, 0, al + 0.14), 'x₃ (cũ)', { color: 'rgba(56,189,248,0.68)' });

      // 3 orthonormal eigenvectors u1, u2, u3 (principal axes)
      var ul = 1.95;
      scene.addArrow(v3(0, 0, 0), scale3(u1, ul), { color: '#fbbf24', width: 2.3 });
      scene.addArrow(v3(0, 0, 0), scale3(u2, ul), { color: '#fbbf24', width: 2.3 });
      scene.addArrow(v3(0, 0, 0), scale3(u3, ul), { color: '#fbbf24', width: 2.3 });
      scene.addLabel(scale3(u1, ul + 0.18), 'u₁', { color: '#fde68a' });
      scene.addLabel(scale3(u2, ul + 0.18), 'u₂', { color: '#fde68a' });
      scene.addLabel(scale3(u3, ul + 0.18), 'u₃', { color: '#fde68a' });

      // Rotating frame axes y1, y2, y3 moving from Ox1x2x3 -> u1,u2,u3
      var Rf = d.Rframe;
      var y1 = scale3(v3(Rf[0][0], Rf[1][0], Rf[2][0]), 2.25);
      var y2 = scale3(v3(Rf[0][1], Rf[1][1], Rf[2][1]), 2.25);
      var y3 = scale3(v3(Rf[0][2], Rf[1][2], Rf[2][2]), 2.25);
      scene.addArrow(v3(0, 0, 0), y1, { color: '#fb7185', width: 2.9 });
      scene.addArrow(v3(0, 0, 0), y2, { color: '#34d399', width: 2.9 });
      scene.addArrow(v3(0, 0, 0), y3, { color: '#38bdf8', width: 2.9 });
      scene.addLabel(scale3(y1, 1.07), 'y₁', { color: '#fda4af' });
      scene.addLabel(scale3(y2, 1.07), 'y₂', { color: '#6ee7b7' });
      scene.addLabel(scale3(y3, 1.07), 'y₃', { color: '#7dd3fc' });
    },
    getStudioControlsHtml: function (s) {
      return (
        '<div class="m3d-btn-row">' +
          '<button class="m3d-pill-btn ' + (s.shape === 'ellipsoid' ? 'active' : '') + '" data-m3d-set="shape:ellipsoid">Elipxoit</button>' +
          '<button class="m3d-pill-btn ' + (s.shape === 'hyperboloid1' ? 'active' : '') + '" data-m3d-set="shape:hyperboloid1">Hyperboloit 1 tầng</button>' +
          '<button class="m3d-pill-btn ' + (s.shape === 'hyperboloid2' ? 'active' : '') + '" data-m3d-set="shape:hyperboloid2">Hyperboloit 2 tầng</button>' +
        '</div>' +
        '<div class="control-group"><label><span>Xoay hệ trục về Phương chính</span><strong id="m3d-v-alignPct">' + fmt(s.alignPct, 0) + '%</strong></label>' +
          '<input type="range" min="0" max="100" step="1" value="' + s.alignPct + '" data-m3d-range="alignPct"></div>' +
        '<label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;cursor:pointer;">' +
          '<input type="checkbox" ' + (s.showPlanes ? 'checked' : '') + ' data-m3d-check="showPlanes">' +
          '<span>Hiện 3 mặt phẳng kính chính (mặt đối xứng)</span>' +
        '</label>' +
        '<div class="m3d-btn-row">' +
          '<button class="btn btn-sm" data-m3d-preset="old">Hệ trục cũ (0%)</button>' +
          '<button class="btn btn-sm btn-emerald" data-m3d-preset="diag">Chính tắc (100%)</button>' +
        '</div>'
      );
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<div class="control-group" style="min-width:170px;flex:1"><label><span>Xoay về Phương chính</span><strong id="m3d-v-alignPct">' + fmt(s.alignPct, 0) + '%</strong></label>' +
          '<input type="range" min="0" max="100" step="1" value="' + s.alignPct + '" data-m3d-range="alignPct"></div>' +
        '<button class="btn btn-sm" data-m3d-preset="old">0%</button>' +
        '<button class="btn btn-sm btn-emerald" data-m3d-preset="diag">100% Chính tắc</button>'
      );
    },
    getReadoutHtml: function (s) {
      var d = this.compute(s);
      var A = d.Acurr;
      var crossNorm = Math.abs(A[0][1]) + Math.abs(A[0][2]) + Math.abs(A[1][2]);
      var isDiag = crossNorm < 0.02;
      var eqStr = fmt(A[0][0], 2) + 'y₁² + ' + fmt(A[1][1], 2) + 'y₂² + ' + fmt(A[2][2], 2) + 'y₃²' +
        (isDiag ? '' : ' + ' + fmt(2 * A[0][1], 2) + 'y₁y₂ + ' + fmt(2 * A[0][2], 2) + 'y₁y₃ + ' + fmt(2 * A[1][2], 2) + 'y₂y₃') +
        ' = ' + fmt(d.cfg.rhs, 1);
      return (
        '<div class="readout-box">' +
          '<div><strong>' + d.cfg.name + '</strong> • Trị riêng $\\lambda = (' + d.cfg.lam.map(function (v) { return fmt(v, 2); }).join(', ') + ')$</div>' +
          '<div class="m3d-matrix" style="margin-top:6px;">' +
            'A = [ ' + fmt(A[0][0], 2) + ' &nbsp; ' + fmt(A[0][1], 2) + ' &nbsp; ' + fmt(A[0][2], 2) + ' ]<br>' +
            '&nbsp;&nbsp;&nbsp;&nbsp;[ ' + fmt(A[1][0], 2) + ' &nbsp; ' + fmt(A[1][1], 2) + ' &nbsp; ' + fmt(A[1][2], 2) + ' ]<br>' +
            '&nbsp;&nbsp;&nbsp;&nbsp;[ ' + fmt(A[2][0], 2) + ' &nbsp; ' + fmt(A[2][1], 2) + ' &nbsp; ' + fmt(A[2][2], 2) + ' ]' +
          '</div>' +
          '<div style="margin-top:6px;font-family:var(--font-mono);font-size:0.75rem;color:' + (isDiag ? '#34d399' : '#fbbf24') + ';">' + eqStr + '</div>' +
          '<div class="invariant-status-row"><span>Số hạng chéo $x_i x_j$</span><strong style="color:' + (isDiag ? '#34d399' : '#fb7185') + ';">' +
            (isDiag ? '✓ ĐÃ TRIỆT TIÊU (= 0)!' : '✗ Còn chéo (kéo lên 100%)') + '</strong></div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'old') s.alignPct = 0;
      else if (key === 'diag') s.alignPct = 100;
    }
  };

  /* === 13. MINECRAFT VOXEL WORLD & E³ COORDINATES === */
  var VOXEL_MATS = {
    grass:    { top: [94, 199, 73],  side: [139, 98, 68],  bottom: [110, 76, 52], stroke: 'rgba(22,34,20,0.68)' },
    stone:    { top: [136, 144, 152], side: [114, 122, 130], bottom: [92, 99, 106], stroke: 'rgba(18,22,28,0.68)' },
    gold:     { top: [248, 206, 76], side: [232, 180, 44], bottom: [190, 142, 30], stroke: 'rgba(66,46,10,0.68)' },
    diamond:  { top: [92, 232, 245], side: [62, 204, 224], bottom: [40, 165, 188], stroke: 'rgba(12,56,66,0.72)' },
    obsidian: { top: [64, 52, 92],   side: [48, 38, 72],   bottom: [34, 26, 54],  stroke: 'rgba(148,112,235,0.45)' },
    redstone: { top: [236, 86, 78],  side: [204, 62, 56],  bottom: [162, 44, 40], stroke: 'rgba(60,16,14,0.7)' }
  };

  function addVoxelCube(scene, cx, cy, cz, size, matKey, shearX) {
    var m = VOXEL_MATS[matKey] || VOXEL_MATS.stone;
    var h = (size || 0.56) * 0.5;
    var sh = shearX || 0;
    function warp(x, y, z) {
      return v3(x + sh * (z + 1.0), y, z);
    }
    var p000 = warp(cx - h, cy - h, cz - h);
    var p100 = warp(cx + h, cy - h, cz - h);
    var p110 = warp(cx + h, cy + h, cz - h);
    var p010 = warp(cx - h, cy + h, cz - h);
    var p001 = warp(cx - h, cy - h, cz + h);
    var p101 = warp(cx + h, cy - h, cz + h);
    var p111 = warp(cx + h, cy + h, cz + h);
    var p011 = warp(cx - h, cy + h, cz + h);

    var faces = [
      { pts: [p001, p101, p111, p011], rgb: m.top },
      { pts: [p000, p010, p110, p100], rgb: m.bottom },
      { pts: [p000, p100, p101, p001], rgb: m.side },
      { pts: [p100, p110, p111, p101], rgb: m.side },
      { pts: [p110, p010, p011, p111], rgb: m.side },
      { pts: [p010, p000, p001, p011], rgb: m.side }
    ];
    for (var i = 0; i < faces.length; i++) {
      scene.addPoly(faces[i].pts, { rgb: faces[i].rgb, alpha: 0.94, stroke: m.stroke, lineWidth: 1.05 });
    }
  }

  MODELS_IMPL.voxel3d = {
    compute: function (s) {
      var A = v3(-1.0, -1.0, 0.0);
      var M = v3(s.mx, s.my, s.mz);
      var dx = M.x - A.x, dy = M.y - A.y, dz = M.z - A.z;
      var dEuclid = Math.hypot(dx, dy, dz);
      var dManhattan = Math.abs(dx) + Math.abs(dy) + Math.abs(dz);
      var mid = v3((A.x + M.x) * 0.5, (A.y + M.y) * 0.5, (A.z + M.z) * 0.5);
      return { A: A, M: M, mid: mid, dEuclid: dEuclid, dManhattan: dManhattan };
    },
    renderScene: function (scene, s) {
      scene.addFloorAndAxes(-1.35, 2.2);
      var d = this.compute(s);

      if (s.preset === 'coords') {
        // Grass terrain base tiles around origin
        var baseCoords = [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [0, 1]];
        for (var i = 0; i < baseCoords.length; i++) {
          addVoxelCube(scene, baseCoords[i][0] * 0.62, baseCoords[i][1] * 0.62, -1.02, 0.58, 'grass', 0);
        }
        // Anchor Gold Block A & Movable Diamond Block M
        addVoxelCube(scene, d.A.x, d.A.y, d.A.z, 0.5, 'gold', 0);
        addVoxelCube(scene, d.M.x, d.M.y, d.M.z, 0.52, 'diamond', 0);
        addVoxelCube(scene, d.mid.x, d.mid.y, d.mid.z, 0.24, 'redstone', 0);

        // Vector OM & Euclidean segment AM
        scene.addArrow(v3(0, 0, 0), d.M, { color: '#4dd9e8', width: 2.3 });
        scene.addLine(d.A, d.M, { color: '#f5c542', width: 2.0 });
        // Orthogonal projection lines for M
        var mFloor = v3(d.M.x, d.M.y, -1.0);
        scene.addLine(d.M, mFloor, { color: 'rgba(94,199,73,0.7)', width: 1.3, dash: [4, 4] });
        scene.addLine(v3(d.M.x, 0, -1.0), mFloor, { color: 'rgba(148,163,184,0.45)', width: 1.1, dash: [3, 4] });
        scene.addLine(v3(0, d.M.y, -1.0), mFloor, { color: 'rgba(148,163,184,0.45)', width: 1.1, dash: [3, 4] });

        scene.addLabel(add3(d.A, v3(0, 0, 0.42)), 'A(-1,-1,0)', { color: '#f5c542' });
        scene.addLabel(add3(d.M, v3(0, 0, 0.44)), 'M(' + fmt(d.M.x, 1) + ',' + fmt(d.M.y, 1) + ',' + fmt(d.M.z, 1) + ')', { color: '#4dd9e8' });
        scene.addLabel(add3(d.mid, v3(0.16, 0, 0.26)), 'I (Trung điểm)', { color: '#ff8a80' });
      } else if (s.preset === 'portal') {
        // Obsidian Nether Portal Frame + Gold Corner Blocks under Affine Shear
        var sh = s.shearX;
        var blocks = [
          { x: -1.1, y: 0, z: -0.9, m: 'gold' },
          { x: -0.55, y: 0, z: -0.9, m: 'obsidian' },
          { x: 0.0, y: 0, z: -0.9, m: 'obsidian' },
          { x: 0.55, y: 0, z: -0.9, m: 'obsidian' },
          { x: 1.1, y: 0, z: -0.9, m: 'gold' },
          { x: -1.1, y: 0, z: -0.35, m: 'obsidian' },
          { x: -1.1, y: 0, z: 0.2, m: 'obsidian' },
          { x: -1.1, y: 0, z: 0.75, m: 'obsidian' },
          { x: 1.1, y: 0, z: -0.35, m: 'obsidian' },
          { x: 1.1, y: 0, z: 0.2, m: 'obsidian' },
          { x: 1.1, y: 0, z: 0.75, m: 'obsidian' },
          { x: -1.1, y: 0, z: 1.3, m: 'gold' },
          { x: -0.55, y: 0, z: 1.3, m: 'obsidian' },
          { x: 0.0, y: 0, z: 1.3, m: 'diamond' },
          { x: 0.55, y: 0, z: 1.3, m: 'obsidian' },
          { x: 1.1, y: 0, z: 1.3, m: 'gold' }
        ];
        for (var k = 0; k < blocks.length; k++) {
          var b = blocks[k];
          addVoxelCube(scene, b.x, b.y, b.z, 0.51, b.m, sh);
        }
        // Translucent purple portal membrane
        var pm = [
          v3(-0.82 + sh * 0.38, 0, -0.62),
          v3(0.82 + sh * 0.38, 0, -0.62),
          v3(0.82 + sh * 2.02, 0, 1.02),
          v3(-0.82 + sh * 2.02, 0, 1.02)
        ];
        scene.addPoly(pm, { rgb: [168, 85, 247], alpha: 0.34, stroke: '#c084fc', lineWidth: 1.3 });
        scene.addLabel(v3(sh * 2.3, 0, 1.78), 'Cổng Đá Afin (det B = 1)', { color: '#5ec749' });
      } else {
        // Stepped Voxel Simplex Pyramid + 4 Vertices + Barycenter G
        var pyr = [
          [-1, -1, -0.9, 'grass'], [0, -1, -0.9, 'grass'], [1, -1, -0.9, 'grass'],
          [-1, 0, -0.9, 'grass'],  [0, 0, -0.9, 'stone'],  [1, 0, -0.9, 'grass'],
          [-1, 1, -0.9, 'grass'],  [0, 1, -0.9, 'grass'],  [1, 1, -0.9, 'grass'],
          [-0.45, -0.45, -0.32, 'stone'], [0.45, -0.45, -0.32, 'stone'],
          [-0.45, 0.45, -0.32, 'stone'],  [0.45, 0.45, -0.32, 'stone'],
          [0, 0, 0.26, 'gold'], [0, 0, 0.86, 'diamond']
        ];
        for (var j = 0; j < pyr.length; j++) {
          addVoxelCube(scene, pyr[j][0] * 0.72, pyr[j][1] * 0.72, pyr[j][2], 0.54, pyr[j][3], s.shearX);
        }
        var P0 = v3(-0.95, -0.95, -0.9), P1 = v3(0.95, -0.95, -0.9), P2 = v3(0, 0.95, -0.9), P3 = v3(s.shearX * 2.1, 0, 1.15);
        var G = v3((P0.x + P1.x + P2.x + P3.x) / 4, (P0.y + P1.y + P2.y + P3.y) / 4, (P0.z + P1.z + P2.z + P3.z) / 4);
        scene.addLine(P0, P1, { color: '#5ec749', width: 1.5 });
        scene.addLine(P1, P2, { color: '#5ec749', width: 1.5 });
        scene.addLine(P2, P0, { color: '#5ec749', width: 1.5 });
        scene.addLine(P0, P3, { color: '#4dd9e8', width: 1.5 });
        scene.addLine(P1, P3, { color: '#4dd9e8', width: 1.5 });
        scene.addLine(P2, P3, { color: '#4dd9e8', width: 1.5 });
        scene.addPoint(G, { r: 6, color: '#e8534a', label: 'G (Trọng tâm)', labelColor: '#ffb4ad' });
      }
    },
    getStudioControlsHtml: function (s) {
      var h =
        '<div class="m3d-btn-row">' +
          '<button class="m3d-pill-btn ' + (s.preset === 'coords' ? 'active' : '') + '" data-m3d-set="preset:coords">Tọa độ Kim Cương</button>' +
          '<button class="m3d-pill-btn ' + (s.preset === 'portal' ? 'active' : '') + '" data-m3d-set="preset:portal">Cổng Đá Afin</button>' +
          '<button class="m3d-pill-btn ' + (s.preset === 'simplex' ? 'active' : '') + '" data-m3d-set="preset:simplex">Tháp Đơn Hình</button>' +
        '</div>';
      if (s.preset === 'coords') {
        h +=
          '<div class="control-group"><label><span>Tọa độ $x_M$ (Khối Kim Cương)</span><strong id="m3d-v-mx">' + fmt(s.mx, 2) + '</strong></label>' +
            '<input type="range" min="-2" max="2" step="0.5" value="' + s.mx + '" data-m3d-range="mx"></div>' +
          '<div class="control-group"><label><span>Tọa độ $y_M$</span><strong id="m3d-v-my">' + fmt(s.my, 2) + '</strong></label>' +
            '<input type="range" min="-2" max="2" step="0.5" value="' + s.my + '" data-m3d-range="my"></div>' +
          '<div class="control-group"><label><span>Độ cao $z_M$</span><strong id="m3d-v-mz">' + fmt(s.mz, 2) + '</strong></label>' +
            '<input type="range" min="-0.5" max="2" step="0.5" value="' + s.mz + '" data-m3d-range="mz"></div>';
      } else {
        h +=
          '<div class="control-group"><label><span>Độ trượt Afin (Shear $k$)</span><strong id="m3d-v-shearX">' + fmt(s.shearX, 2) + '</strong></label>' +
            '<input type="range" min="-0.6" max="0.6" step="0.05" value="' + s.shearX + '" data-m3d-range="shearX"></div>' +
          '<div class="m3d-btn-row">' +
            '<button class="btn btn-sm" data-m3d-preset="resetShear">Thẳng đứng ($k=0$)</button>' +
            '<button class="btn btn-sm btn-emerald" data-m3d-preset="warpShear">Nghiêng Afin ($k=0.45$)</button>' +
          '</div>';
      }
      return h;
    },
    getEmbedControlsHtml: function (s) {
      return (
        '<button class="m3d-pill-btn ' + (s.preset === 'coords' ? 'active' : '') + '" data-m3d-set="preset:coords">Tọa độ E³</button>' +
        '<button class="m3d-pill-btn ' + (s.preset === 'portal' ? 'active' : '') + '" data-m3d-set="preset:portal">Cổng Đá Afin</button>' +
        '<button class="m3d-pill-btn ' + (s.preset === 'simplex' ? 'active' : '') + '" data-m3d-set="preset:simplex">Tháp Đơn Hình</button>'
      );
    },
    getReadoutHtml: function (s) {
      var d = this.compute(s);
      if (s.preset === 'coords') {
        return (
          '<div class="readout-box">' +
            '<div><strong>Khối Vàng</strong> $A(-1, -1, 0)$ → <strong>Kim Cương</strong> $M(' + fmt(d.M.x, 1) + ', ' + fmt(d.M.y, 1) + ', ' + fmt(d.M.z, 1) + ')$</div>' +
            '<div class="invariant-status-row"><span>Khoảng cách Ơclit $d(A,M)$</span><strong style="color:#4dd9e8">' + fmt(d.dEuclid, 3) + ' khối</strong></div>' +
            '<div class="invariant-status-row"><span>Khoảng cách bước khối ($L_1$)</span><strong style="color:#5ec749">' + fmt(d.dManhattan, 2) + ' khối</strong></div>' +
            '<div class="invariant-status-row"><span>Trung điểm Redstone $I$</span><strong style="color:#f5c542">(' + fmt(d.mid.x, 2) + ', ' + fmt(d.mid.y, 2) + ', ' + fmt(d.mid.z, 2) + ')</strong></div>' +
          '</div>'
        );
      }
      return (
        '<div class="readout-box">' +
          '<div><strong>Phép biến đổi trượt Afin:</strong> $x\' = x + ' + fmt(s.shearX, 2) + '(z+1)$</div>' +
          '<div class="invariant-status-row"><span>Định thức $\\det(B)$</span><strong style="color:#5ec749">1.00 (Bảo toàn thể tích)</strong></div>' +
          '<div class="invariant-status-row"><span>Tính song song &amp; Trung điểm</span><strong style="color:#4dd9e8">✓ Bất biến Afin</strong></div>' +
          '<div class="invariant-status-row"><span>Góc vuông khung cổng</span><strong style="color:' + (Math.abs(s.shearX) < 0.02 ? '#5ec749' : '#f5c542') + '">' + (Math.abs(s.shearX) < 0.02 ? '✓ Vuông 90° (Ơclit)' : '✗ Biến dạng (Không bất biến Afin)') + '</strong></div>' +
        '</div>'
      );
    },
    applyPreset: function (s, key) {
      if (key === 'resetShear') s.shearX = 0;
      else if (key === 'warpShear') s.shearX = 0.45;
    }
  };

  /* ---------------------------------------------------------
     Interactive 3D Instance Lifecycle (Studio & Embed)
     --------------------------------------------------------- */
  function syncInstanceCanvasSize(inst) {
    var canvas = inst.canvas;
    if (!canvas) return;
    var wrap = canvas.parentElement;
    var fallbackW = inst.isEmbed ? 520 : 700;
    var fallbackH = inst.isEmbed ? 340 : 480;
    var w = Math.floor(canvas.clientWidth || (wrap ? wrap.clientWidth - 24 : 0) || (inst.container ? inst.container.clientWidth : 0) || fallbackW);
    var h = Math.floor(canvas.clientHeight || fallbackH);
    if (w < 200) w = fallbackW;
    if (h < 220) h = fallbackH;
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr) || inst.dpr !== dpr) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    inst.width = w;
    inst.height = h;
    inst.dpr = dpr;
    inst.ctx = canvas.getContext('2d');
    if (inst.ctx) inst.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function addInstListener(inst, target, type, fn, opts) {
    if (!target) return;
    target.addEventListener(type, fn, opts);
    inst.cleanups.push(function () {
      target.removeEventListener(type, fn, opts);
    });
  }

  function bindCameraInteraction(inst) {
    var canvas = inst.canvas;
    var drag = null;

    addInstListener(inst, canvas, 'pointerdown', function (ev) {
      drag = { x: ev.clientX, y: ev.clientY };
      inst.velYaw = 0;
      inst.velPitch = 0;
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* noop */ }
      }
      notifyExploreXP('Xoay & tương tác Mô hình 3D');
    });

    addInstListener(inst, canvas, 'pointermove', function (ev) {
      if (!drag) return;
      var dx = ev.clientX - drag.x;
      var dy = ev.clientY - drag.y;
      inst.yaw += dx * 0.01;
      inst.pitch = clamp(inst.pitch + dy * 0.01, -1.42, 1.42);
      inst.velYaw = dx * 0.0085;
      inst.velPitch = dy * 0.0075;
      drag.x = ev.clientX;
      drag.y = ev.clientY;
    });

    function stopDrag(ev) {
      if (drag && canvas.releasePointerCapture) {
        try { canvas.releasePointerCapture(ev.pointerId); } catch (e) { /* noop */ }
      }
      drag = null;
    }
    addInstListener(inst, canvas, 'pointerup', stopDrag);
    addInstListener(inst, canvas, 'pointercancel', stopDrag);

    addInstListener(inst, canvas, 'wheel', function (ev) {
      ev.preventDefault();
      var delta = ev.deltaY > 0 ? -0.10 : 0.10;
      inst.zoom = clamp(inst.zoom + delta, 0.52, 2.35);
      notifyExploreXP('Zoom Mô hình 3D');
    }, { passive: false });
  }

  function bindToolbarButtons(inst, rootEl) {
    if (!rootEl) return;
    var zoomIn = rootEl.querySelector('[data-m3d-cam="zoomIn"]');
    var zoomOut = rootEl.querySelector('[data-m3d-cam="zoomOut"]');
    var autoBtn = rootEl.querySelector('[data-m3d-cam="auto"]');
    var gridBtn = rootEl.querySelector('[data-m3d-cam="grid"]');
    var lblBtn = rootEl.querySelector('[data-m3d-cam="labels"]');
    var shotBtn = rootEl.querySelector('[data-m3d-cam="snap"]');
    var resetBtn = rootEl.querySelector('[data-m3d-cam="reset"]');

    if (zoomIn) addInstListener(inst, zoomIn, 'click', function () {
      inst.zoom = clamp(inst.zoom + 0.18, 0.52, 2.35);
      notifyExploreXP();
    });
    if (zoomOut) addInstListener(inst, zoomOut, 'click', function () {
      inst.zoom = clamp(inst.zoom - 0.18, 0.52, 2.35);
      notifyExploreXP();
    });
    if (autoBtn) addInstListener(inst, autoBtn, 'click', function () {
      inst.autoRotate = !inst.autoRotate;
      autoBtn.classList.toggle('active', inst.autoRotate);
      notifyExploreXP();
    });
    if (gridBtn) addInstListener(inst, gridBtn, 'click', function () {
      inst.showGrid = !inst.showGrid;
      gridBtn.classList.toggle('active', inst.showGrid);
    });
    if (lblBtn) addInstListener(inst, lblBtn, 'click', function () {
      inst.showLabels = !inst.showLabels;
      lblBtn.classList.toggle('active', inst.showLabels);
    });
    if (shotBtn) addInstListener(inst, shotBtn, 'click', function () {
      if (!inst.canvas) return;
      var a = document.createElement('a');
      a.href = inst.canvas.toDataURL('image/png');
      a.download = 'afin-3d-' + inst.modelId + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (window.AfinApp && typeof window.AfinApp.showToast === 'function') {
        window.AfinApp.showToast('Đã lưu ảnh mô hình 3D (' + inst.modelId + '.png)');
      }
    });
    if (resetBtn) addInstListener(inst, resetBtn, 'click', function () {
      inst.targetYaw = 0.66;
      inst.targetPitch = 0.42;
      inst.targetZoom = 1.0;
      inst.velYaw = 0;
      inst.velPitch = 0;
    });

    rootEl.querySelectorAll('[data-m3d-angle]').forEach(function (btn) {
      addInstListener(inst, btn, 'click', function () {
        var ang = btn.getAttribute('data-m3d-angle');
        inst.velYaw = 0; inst.velPitch = 0;
        inst.autoRotate = false;
        if (autoBtn) autoBtn.classList.remove('active');
        if (ang === 'iso') { inst.targetYaw = 0.66; inst.targetPitch = 0.42; }
        else if (ang === 'front') { inst.targetYaw = 0.0; inst.targetPitch = 0.08; }
        else if (ang === 'top') { inst.targetYaw = 0.0; inst.targetPitch = 1.38; }
      });
    });
  }

  function bindModelControls(inst, controlsRoot, readoutRoot, rebuildControlsFn) {
    if (!controlsRoot) return;
    var impl = MODELS_IMPL[inst.modelId];
    var s = modelState[inst.modelId];

    function refreshReadoutOnly() {
      if (readoutRoot && impl.getReadoutHtml) {
        readoutRoot.innerHTML = impl.getReadoutHtml(s);
        renderMathSafe(readoutRoot);
      }
    }

    controlsRoot.querySelectorAll('[data-m3d-range]').forEach(function (inp) {
      addInstListener(inst, inp, 'input', function () {
        var key = inp.getAttribute('data-m3d-range');
        s[key] = parseFloat(inp.value);
        var valEl = controlsRoot.querySelector('#m3d-v-' + key);
        if (valEl) {
          var isDeg = key.toLowerCase().indexOf('deg') !== -1 || key === 'angB' || key === 'cAngle' || key === 'tanTheta' || key === 'tanPhi';
          valEl.textContent = isDeg ? fmt(s[key], 0) + '°' : (key === 'alignPct' ? fmt(s[key], 0) + '%' : fmt(s[key], 2));
        }
        refreshReadoutOnly();
        notifyExploreXP('Điều chỉnh tham số Mô hình 3D');
      });
    });

    controlsRoot.querySelectorAll('[data-m3d-check]').forEach(function (chk) {
      addInstListener(inst, chk, 'change', function () {
        var key = chk.getAttribute('data-m3d-check');
        s[key] = chk.checked;
        refreshReadoutOnly();
        notifyExploreXP();
      });
    });

    controlsRoot.querySelectorAll('[data-m3d-set]').forEach(function (btn) {
      addInstListener(inst, btn, 'click', function () {
        var parts = btn.getAttribute('data-m3d-set').split(':');
        s[parts[0]] = parts[1];
        notifyExploreXP('Chuyển chế độ Mô hình 3D');
        rebuildControlsFn();
      });
    });

    controlsRoot.querySelectorAll('[data-m3d-preset]').forEach(function (btn) {
      addInstListener(inst, btn, 'click', function () {
        var key = btn.getAttribute('data-m3d-preset');
        if (impl.applyPreset) impl.applyPreset(s, key);
        notifyExploreXP('Thử nghiệm Preset Mô hình 3D');
        rebuildControlsFn();
      });
    });
  }

  function startInstanceLoop(inst) {
    var startMs = performance.now();
    function drawFrame(nowMs) {
      if (!inst.canvas) return;
      syncInstanceCanvasSize(inst);
      var timeSec = ((nowMs || performance.now()) - startMs) * 0.001;

      // Smooth camera presets transition
      if (inst.targetYaw !== null && inst.targetYaw !== undefined) {
        inst.yaw += (inst.targetYaw - inst.yaw) * 0.14;
        if (Math.abs(inst.targetYaw - inst.yaw) < 0.003) { inst.yaw = inst.targetYaw; inst.targetYaw = null; }
      }
      if (inst.targetPitch !== null && inst.targetPitch !== undefined) {
        inst.pitch += (inst.targetPitch - inst.pitch) * 0.14;
        if (Math.abs(inst.targetPitch - inst.pitch) < 0.003) { inst.pitch = inst.targetPitch; inst.targetPitch = null; }
      }
      if (inst.targetZoom !== null && inst.targetZoom !== undefined) {
        inst.zoom += (inst.targetZoom - inst.zoom) * 0.14;
        if (Math.abs(inst.targetZoom - inst.zoom) < 0.003) { inst.zoom = inst.targetZoom; inst.targetZoom = null; }
      }

      // Smooth inertia spin after releasing mouse/stylus
      if (inst.velYaw && Math.abs(inst.velYaw) > 0.0002) {
        inst.yaw += inst.velYaw;
        inst.velYaw *= 0.91;
      } else {
        inst.velYaw = 0;
        if (inst.autoRotate && inst.targetYaw === null) inst.yaw += 0.0055;
      }
      if (inst.velPitch && Math.abs(inst.velPitch) > 0.0002) {
        inst.pitch = clamp(inst.pitch + inst.velPitch, -1.42, 1.42);
        inst.velPitch *= 0.91;
      } else {
        inst.velPitch = 0;
      }

      var ctx = inst.ctx;
      if (ctx) {
        var isSnow = document.documentElement.getAttribute('data-theme') === 'snow';
        drawBackdrop(ctx, inst.width, inst.height, timeSec, isSnow);
        var cam = makeCamera(inst.width, inst.height, inst.yaw, inst.pitch, inst.zoom);
        var scene = createScene(cam, {
          showGrid: inst.showGrid !== false,
          showLabels: inst.showLabels !== false,
          isSnow: isSnow,
          timeSec: timeSec
        });
        var impl = MODELS_IMPL[inst.modelId];
        if (impl && impl.renderScene) {
          impl.renderScene(scene, modelState[inst.modelId]);
        }
        scene.flush(ctx);
      }
    }
    function tick(nowMs) {
      if (!inst.canvas) return;
      drawFrame(nowMs);
      inst.rafId = window.requestAnimationFrame(tick);
    }
    drawFrame(startMs);
    inst.rafId = window.requestAnimationFrame(tick);
  }

  function destroyInstance(inst) {
    if (!inst) return;
    if (inst.rafId !== null) {
      window.cancelAnimationFrame(inst.rafId);
      inst.rafId = null;
    }
    if (inst.resizeObserver) {
      try { inst.resizeObserver.disconnect(); } catch (e) { /* noop */ }
      inst.resizeObserver = null;
    }
    while (inst.cleanups.length) {
      var fn = inst.cleanups.pop();
      try { fn(); } catch (e) { /* noop */ }
    }
    inst.canvas = null;
    inst.ctx = null;
    if (inst.container) {
      inst.container.innerHTML = '';
      inst.container = null;
    }
  }

  function toolbarHtml(autoRotate, showGrid, showLabels) {
    var sg = showGrid !== false;
    var sl = showLabels !== false;
    return (
      '<div class="m3d-cam-bar" role="group" aria-label="Góc nhìn nhanh">' +
        '<button class="m3d-cam-pill" data-m3d-angle="iso" title="Góc nhìn 3D cân đối">Iso</button>' +
        '<button class="m3d-cam-pill" data-m3d-angle="front" title="Nhìn trực diện">Trước</button>' +
        '<button class="m3d-cam-pill" data-m3d-angle="top" title="Nhìn từ trên xuống">Trên</button>' +
      '</div>' +
      '<div class="m3d-toolbar">' +
        '<button class="m3d-tool-btn ' + (sg ? 'active' : '') + '" data-m3d-cam="grid" title="Ẩn / Hiện lưới sàn">Lưới</button>' +
        '<button class="m3d-tool-btn ' + (sl ? 'active' : '') + '" data-m3d-cam="labels" title="Ẩn / Hiện nhãn điểm">Nhãn</button>' +
        '<button class="m3d-tool-btn" data-m3d-cam="zoomIn" title="Phóng to">+</button>' +
        '<button class="m3d-tool-btn" data-m3d-cam="zoomOut" title="Thu nhỏ">−</button>' +
        '<button class="m3d-tool-btn ' + (autoRotate ? 'active' : '') + '" data-m3d-cam="auto" title="Tự xoay 360°">⟳</button>' +
        '<button class="m3d-tool-btn" data-m3d-cam="snap" title="Tải ảnh mô hình 3D (PNG)">PNG</button>' +
        '<button class="m3d-tool-btn" data-m3d-cam="reset" title="Đặt lại góc nhìn">⌖</button>' +
      '</div>' +
      '<div class="m3d-hint">Kéo xoay có quán tính • Cuộn để Zoom</div>'
    );
  }

  /* ---------------------------------------------------------
     PUBLIC API: mountStudio, mountEmbed, unmount
     --------------------------------------------------------- */
  function unmount() {
    while (activeInstances.length) {
      destroyInstance(activeInstances.pop());
    }
  }

  function mountStudio(containerEl, initialModelId) {
    ensureStyles();
    unmount();
    if (!containerEl) return;

    var startId = MODELS_IMPL[initialModelId] ? initialModelId : LIST[0].id;
    var studioFilter = 'all'; // 'all' | '1' | '2'
    var inst = {
      isEmbed: false,
      container: containerEl,
      modelId: startId,
      canvas: null,
      ctx: null,
      width: 700,
      height: 500,
      dpr: 1,
      yaw: 0.66,
      pitch: 0.42,
      zoom: 1.0,
      targetYaw: null,
      targetPitch: null,
      targetZoom: null,
      velYaw: 0,
      velPitch: 0,
      autoRotate: true,
      showGrid: true,
      showLabels: true,
      rafId: null,
      resizeObserver: null,
      cleanups: []
    };
    activeInstances.push(inst);

    function filteredModels() {
      return LIST.filter(function (m) {
        if (studioFilter === '1') return m.chapter.indexOf('I') !== -1 && m.chapter === 'Ch.I' || (m.chapter === 'Ch.I & II');
        if (studioFilter === '2') return m.chapter.indexOf('II') !== -1;
        return true;
      });
    }

    function renderModelSelect() {
      var sel = document.getElementById('m3d-model-select');
      if (!sel) return;
      var items = filteredModels();
      sel.innerHTML = items.map(function (m) {
        return '<option value="' + m.id + '" ' + (m.id === inst.modelId ? 'selected' : '') + '>' + m.title + ' (' + m.lessons + ')</option>';
      }).join('');
    }

    function selectModelById(nextId) {
      if (nextId && MODELS_IMPL[nextId] && nextId !== inst.modelId) {
        inst.modelId = nextId;
        var sel = document.getElementById('m3d-model-select');
        if (sel) sel.value = nextId;
        notifyExploreXP('Khám phá Mô hình 3D: ' + nextId);
        rebuildStudioPanel();
      }
    }

    function renderStudioChrome() {
      containerEl.innerHTML =
        '<div class="m3d-studio-topbar">' +
          '<div class="m3d-picker-row">' +
            '<select class="m3d-select" id="m3d-model-select" aria-label="Chọn mô hình 3D"></select>' +
            '<button class="icon-btn" id="m3d-prev-btn" title="Mô hình trước">‹</button>' +
            '<button class="icon-btn" id="m3d-next-btn" title="Mô hình tiếp">›</button>' +
          '</div>' +
          '<div class="segmented-control">' +
            '<button class="seg-btn active" data-m3d-filter="all">Tất cả (' + LIST.length + ')</button>' +
            '<button class="seg-btn" data-m3d-filter="1">Ch.I</button>' +
            '<button class="seg-btn" data-m3d-filter="2">Ch.II</button>' +
          '</div>' +
        '</div>' +
        '<div class="m3d-shell">' +
          '<div class="m3d-canvas-wrap">' +
            '<canvas class="m3d-canvas" id="m3d-studio-canvas"></canvas>' +
            toolbarHtml(inst.autoRotate) +
          '</div>' +
          '<aside class="lab-controls-panel" id="m3d-studio-panel"></aside>' +
        '</div>';

      inst.canvas = document.getElementById('m3d-studio-canvas');
      syncInstanceCanvasSize(inst);

      if (typeof window.ResizeObserver === 'function' && inst.canvas && inst.canvas.parentElement) {
        inst.resizeObserver = new window.ResizeObserver(function () {
          syncInstanceCanvasSize(inst);
        });
        inst.resizeObserver.observe(inst.canvas.parentElement);
      }
      addInstListener(inst, window, 'resize', function () { syncInstanceCanvasSize(inst); });
      bindCameraInteraction(inst);
      bindToolbarButtons(inst, containerEl);

      var selEl = document.getElementById('m3d-model-select');
      if (selEl) {
        addInstListener(inst, selEl, 'change', function () {
          selectModelById(selEl.value);
        });
      }
      var prevBtn = document.getElementById('m3d-prev-btn');
      var nextBtn = document.getElementById('m3d-next-btn');
      if (prevBtn) {
        addInstListener(inst, prevBtn, 'click', function () {
          var items = filteredModels();
          var cur = items.findIndex(function (x) { return x.id === inst.modelId; });
          if (items.length) selectModelById(items[(cur - 1 + items.length) % items.length].id);
        });
      }
      if (nextBtn) {
        addInstListener(inst, nextBtn, 'click', function () {
          var items = filteredModels();
          var cur = items.findIndex(function (x) { return x.id === inst.modelId; });
          if (items.length) selectModelById(items[(cur + 1) % items.length].id);
        });
      }

      containerEl.querySelectorAll('[data-m3d-filter]').forEach(function (fBtn) {
        addInstListener(inst, fBtn, 'click', function () {
          studioFilter = fBtn.getAttribute('data-m3d-filter') || 'all';
          containerEl.querySelectorAll('[data-m3d-filter]').forEach(function (b) {
            b.classList.toggle('active', b === fBtn);
          });
          var items = filteredModels();
          if (items.length && !items.some(function (x) { return x.id === inst.modelId; })) {
            inst.modelId = items[0].id;
            rebuildStudioPanel();
          }
          renderModelSelect();
        });
      });

      renderModelSelect();
      rebuildStudioPanel();
    }

    function rebuildStudioPanel() {
      var panel = document.getElementById('m3d-studio-panel');
      if (!panel) return;
      // Clean previous panel listeners only by re-rendering panel and re-attaching via fresh sub-listeners
      var meta = LIST.filter(function (m) { return m.id === inst.modelId; })[0];
      var impl = MODELS_IMPL[inst.modelId];
      var s = modelState[inst.modelId];

      panel.innerHTML =
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
            '<span class="tag tag-amber">' + meta.chapter + ' • ' + meta.lessons + '</span>' +
          '</div>' +
          '<h3 style="margin:8px 0 4px;font-size:1.05rem;">' + meta.title + '</h3>' +
          '<p style="margin:0;font-size:0.8rem;color:var(--text-muted);">' + meta.desc + '</p>' +
        '</div>' +
        '<div id="m3d-studio-controls" style="display:flex;flex-direction:column;gap:12px;">' +
          impl.getStudioControlsHtml(s) +
        '</div>' +
        '<div id="m3d-studio-readout">' +
          impl.getReadoutHtml(s) +
        '</div>';

      renderMathSafe(panel);
      bindModelControls(
        inst,
        document.getElementById('m3d-studio-controls'),
        document.getElementById('m3d-studio-readout'),
        rebuildStudioPanel
      );
    }

    renderStudioChrome();
    startInstanceLoop(inst);
  }

  function mountEmbed(containerEl, modelId) {
    ensureStyles();
    if (!containerEl) return;
    // Remove any previous instance attached to this same container
    for (var i = activeInstances.length - 1; i >= 0; i--) {
      if (activeInstances[i].container === containerEl) {
        destroyInstance(activeInstances.splice(i, 1)[0]);
      }
    }

    var targetId = MODELS_IMPL[modelId] ? modelId : LIST[0].id;
    var meta = LIST.filter(function (m) { return m.id === targetId; })[0];
    var uid = 'm3d-emb-' + Math.random().toString(36).slice(2, 8);

    var inst = {
      isEmbed: true,
      container: containerEl,
      modelId: targetId,
      canvas: null,
      ctx: null,
      width: 520,
      height: 400,
      dpr: 1,
      yaw: 0.66,
      pitch: 0.42,
      zoom: 1.0,
      targetYaw: null,
      targetPitch: null,
      targetZoom: null,
      velYaw: 0,
      velPitch: 0,
      autoRotate: true,
      showGrid: true,
      showLabels: true,
      rafId: null,
      resizeObserver: null,
      cleanups: []
    };
    activeInstances.push(inst);

    containerEl.innerHTML =
      '<div class="m3d-embed-card">' +
        '<div class="m3d-embed-header">' +
          '<div class="m3d-embed-title">' +
            '<span>Mô hình 3D: ' + meta.shortTitle + '</span>' +
            '<span class="tag tag-amber">' + meta.lessons + '</span>' +
          '</div>' +
          '<button class="btn btn-sm btn-primary" id="' + uid + '-expand">Mở toàn màn hình 3D</button>' +
        '</div>' +
        '<div class="m3d-embed-body">' +
          '<div class="m3d-embed-canvas-wrap">' +
            '<canvas class="m3d-embed-canvas" id="' + uid + '-canvas"></canvas>' +
            toolbarHtml(inst.autoRotate) +
          '</div>' +
          '<div class="m3d-embed-side">' +
            '<div class="m3d-embed-controls" id="' + uid + '-controls"></div>' +
            '<div class="m3d-embed-readout" id="' + uid + '-readout"></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    inst.canvas = document.getElementById(uid + '-canvas');
    syncInstanceCanvasSize(inst);

    if (typeof window.ResizeObserver === 'function' && inst.canvas && inst.canvas.parentElement) {
      inst.resizeObserver = new window.ResizeObserver(function () {
        syncInstanceCanvasSize(inst);
      });
      inst.resizeObserver.observe(inst.canvas.parentElement);
    }
    addInstListener(inst, window, 'resize', function () { syncInstanceCanvasSize(inst); });
    bindCameraInteraction(inst);
    bindToolbarButtons(inst, containerEl);

    var expandBtn = document.getElementById(uid + '-expand');
    if (expandBtn) {
      addInstListener(inst, expandBtn, 'click', function () {
        if (window.AfinApp && typeof window.AfinApp.navigate === 'function') {
          window.AfinApp.navigate('models3d', { modelId: inst.modelId });
        }
      });
    }

    function rebuildEmbedControls() {
      var ctrlEl = document.getElementById(uid + '-controls');
      var readEl = document.getElementById(uid + '-readout');
      var impl = MODELS_IMPL[inst.modelId];
      var s = modelState[inst.modelId];
      if (ctrlEl) {
        ctrlEl.innerHTML = impl.getEmbedControlsHtml(s);
        renderMathSafe(ctrlEl);
      }
      if (readEl) {
        readEl.innerHTML = impl.getReadoutHtml(s);
        renderMathSafe(readEl);
      }
      bindModelControls(inst, ctrlEl, readEl, rebuildEmbedControls);
    }

    rebuildEmbedControls();
    startInstanceLoop(inst);
  }

  window.AfinApp.Models3D = {
    LIST: LIST,
    LESSON_MODEL_MAP: LESSON_MODEL_MAP,
    mountStudio: mountStudio,
    mountEmbed: mountEmbed,
    unmount: unmount
  };
})();
