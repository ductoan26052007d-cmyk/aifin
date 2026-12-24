/* =========================================================
   Chapter I Bespoke Interactive 2D/3D Self-Study Visuals
   19 Interactive Models filling every remaining unit of §1.1–§1.8
   Registers into window.AfinApp.SELF_STUDY_VISUALS
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;
  App.SELF_STUDY_VISUALS = App.SELF_STUDY_VISUALS || {};
  const V = App.SELF_STUDY_VISUALS;

  /* ---------- Shared Micro-Utilities ---------- */
  function fmt(n, d) {
    const k = d == null ? 1 : d;
    const v = Math.abs(n) < 1e-9 ? 0 : n;
    return v.toFixed(k);
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function drawDragRing(ctx, x, y, r, color) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, (r || 6) + 5, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.restore();
  }

  function drawLabelPill(ctx, text, x, y, color, bg) {
    ctx.save();
    ctx.font = '700 11px "JetBrains Mono", monospace';
    const m = ctx.measureText(text);
    const padX = 5, h = 16;
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.rect(x - padX, y - 12, m.width + padX * 2, h);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawFacesSorted3D(ctx, faces) {
    faces.sort(function (a, b) { return b.z - a.z; });
    for (let i = 0; i < faces.length; i++) {
      const f = faces[i];
      ctx.beginPath();
      for (let j = 0; j < f.pts.length; j++) {
        if (j === 0) ctx.moveTo(f.pts[j].x, f.pts[j].y);
        else ctx.lineTo(f.pts[j].x, f.pts[j].y);
      }
      ctx.closePath();
      if (f.fill) {
        ctx.fillStyle = f.fill;
        ctx.fill();
      }
      if (f.stroke) {
        ctx.strokeStyle = f.stroke;
        ctx.lineWidth = f.lw || 1.2;
        ctx.stroke();
      }
    }
  }

  function avgZ(pts) {
    let s = 0;
    for (let i = 0; i < pts.length; i++) s += pts[i].z;
    return s / pts.length;
  }

  /* =========================================================
     1. vis-1.1-u1: Hệ thức Chasles & Quy tắc hình bình hành
     ========================================================= */
  V['vis-1.1-u1'] = function (el, H) {
    let M = { x: -2.5, y: -1.0 };
    let N = { x: 0.5, y: 1.5 };
    let P = { x: 3.0, y: -0.5 };
    let showPara = false;
    let layout = { cx: 240, cy: 125, u: 36, w: 560, h: 225 };

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.1: Hệ thức Chasles &amp; Quy tắc hình bình hành</strong><span class="ss-vis-hint">Kéo trực tiếp các điểm M, N, P trên lưới để kiểm chứng MN + NP = MP</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="btn btn-sm btn-ghost" id="v11u1-para">Xếp thành hình bình hành</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v11u1-reset">Đặt lại điểm</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v11u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v11u1-out');
    const paraBtn = el.querySelector('#v11u1-para');

    function toScr(pt) {
      return { x: layout.cx + pt.x * layout.u, y: layout.cy - pt.y * layout.u };
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      const u = Math.min(36, Math.max(24, w / 14));
      layout = { cx: w * 0.46, cy: h * 0.56, u: u, w: w, h: h };
      H.drawGrid(ctx, w, h, layout.cx, layout.cy, u, pal);

      const sM = toScr(M), sN = toScr(N), sP = toScr(P);
      const mn = { x: N.x - M.x, y: N.y - M.y };
      const np = { x: P.x - N.x, y: P.y - N.y };
      const mp = { x: P.x - M.x, y: P.y - M.y };

      // Parallelogram overlay: A=M, B=N, C=P, D = M + P - N so AB = DC <=> AD = BC
      if (showPara) {
        const D = { x: M.x + P.x - N.x, y: M.y + P.y - N.y };
        const sD = toScr(D);
        ctx.beginPath();
        ctx.moveTo(sM.x, sM.y);
        ctx.lineTo(sN.x, sN.y);
        ctx.lineTo(sP.x, sP.y);
        ctx.lineTo(sD.x, sD.y);
        ctx.closePath();
        ctx.fillStyle = pal.goldSoft;
        ctx.fill();

        ctx.save();
        ctx.setLineDash([5, 4]);
        H.drawArrow(ctx, sD.x, sD.y, sP.x, sP.y, pal.gold, 2.0);
        H.drawArrow(ctx, sM.x, sM.y, sD.x, sD.y, pal.cyan, 2.0);
        ctx.restore();
        H.drawDot(ctx, sD.x, sD.y, 5, pal.violet, 'D(' + fmt(D.x, 1) + ',' + fmt(D.y, 1) + ')', pal, 8, 14);
      }

      H.drawArrow(ctx, sM.x, sM.y, sN.x, sN.y, pal.gold, 2.8);
      H.drawArrow(ctx, sN.x, sN.y, sP.x, sP.y, pal.cyan, 2.8);
      H.drawArrow(ctx, sM.x, sM.y, sP.x, sP.y, pal.emerald, 3.0);

      // Midpoint labels for vectors
      drawLabelPill(ctx, showPara ? 'AB' : 'MN', (sM.x + sN.x) / 2 - 12, (sM.y + sN.y) / 2 - 8, pal.gold, pal.bg);
      drawLabelPill(ctx, showPara ? 'BC' : 'NP', (sN.x + sP.x) / 2 + 6, (sN.y + sP.y) / 2 - 8, pal.cyan, pal.bg);
      drawLabelPill(ctx, showPara ? 'AC = AB+BC' : 'MP = MN+NP', (sM.x + sP.x) / 2 - 28, (sM.y + sP.y) / 2 + 16, pal.emerald, pal.bg);

      drawDragRing(ctx, sM.x, sM.y, 6, pal.gold);
      drawDragRing(ctx, sN.x, sN.y, 6, pal.cyan);
      drawDragRing(ctx, sP.x, sP.y, 6, pal.emerald);

      H.drawDot(ctx, sM.x, sM.y, 6, pal.gold, (showPara ? 'A/M' : 'M') + '(' + fmt(M.x, 1) + ',' + fmt(M.y, 1) + ')', pal, -58, 16);
      H.drawDot(ctx, sN.x, sN.y, 6, pal.cyan, (showPara ? 'B/N' : 'N') + '(' + fmt(N.x, 1) + ',' + fmt(N.y, 1) + ')', pal, 10, -10);
      H.drawDot(ctx, sP.x, sP.y, 6, pal.emerald, (showPara ? 'C/P' : 'P') + '(' + fmt(P.x, 1) + ',' + fmt(P.y, 1) + ')', pal, 10, 14);

      let html =
        '<span class="tag tag-emerald">Chasles: (' + fmt(mn.x, 1) + ', ' + fmt(mn.y, 1) + ') + (' + fmt(np.x, 1) + ', ' + fmt(np.y, 1) + ') = (' + fmt(mp.x, 1) + ', ' + fmt(mp.y, 1) + ') ✓</span>';
      if (showPara) {
        html += '<span class="tag tag-amber">Hình bình hành: AB = DC = (' + fmt(mn.x, 1) + ', ' + fmt(mn.y, 1) + ') ⇔ AD = BC = (' + fmt(np.x, 1) + ', ' + fmt(np.y, 1) + ')</span>';
      } else {
        html += '<span>Kéo M, N, P bất kỳ — điểm nối đuôi N luôn triệt tiêu!</span>';
      }
      out.innerHTML = html;
    }

    const unbind = H.bindDrag2D(
      cvs,
      function () {
        const sM = toScr(M), sN = toScr(N), sP = toScr(P);
        return [
          { id: 'M', x: sM.x, y: sM.y },
          { id: 'N', x: sN.x, y: sN.y },
          { id: 'P', x: sP.x, y: sP.y }
        ];
      },
      function (id, px, py) {
        const gx = Math.round(((px - layout.cx) / layout.u) * 2) / 2;
        const gy = Math.round(((layout.cy - py) / layout.u) * 2) / 2;
        const limX = Math.floor((layout.w * 0.44) / layout.u * 2) / 2;
        const limY = 2.5;
        const nx = clamp(gx, -limX, limX);
        const ny = clamp(gy, -limY, limY);
        if (id === 'M') { M.x = nx; M.y = ny; }
        else if (id === 'N') { N.x = nx; N.y = ny; }
        else if (id === 'P') { P.x = nx; P.y = ny; }
        draw();
      }
    );

    paraBtn.addEventListener('click', function () {
      showPara = !showPara;
      if (showPara) {
        M = { x: -3.0, y: -0.5 };
        N = { x: -0.5, y: 1.5 };
        P = { x: 2.5, y: 1.0 };
        paraBtn.classList.add('active');
        paraBtn.textContent = 'Ẩn hình bình hành';
      } else {
        paraBtn.classList.remove('active');
        paraBtn.textContent = 'Xếp thành hình bình hành';
      }
      draw();
    });

    el.querySelector('#v11u1-reset').addEventListener('click', function () {
      M = { x: -2.5, y: -1.0 };
      N = { x: 0.5, y: 1.5 };
      P = { x: 3.0, y: -0.5 };
      showPara = false;
      paraBtn.classList.remove('active');
      paraBtn.textContent = 'Xếp thành hình bình hành';
      draw();
    });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     2. vis-1.1-u3: 3D Tiêu chuẩn định thức 4 điểm trong A³
     ========================================================= */
  V['vis-1.1-u3'] = function (el, H) {
    let hVal = 1.0;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §1.1: Tiêu chuẩn định thức 4 điểm trong A³</strong><span class="ss-vis-tag-3d">3D · Kéo xoay</span><span class="ss-vis-hint">Trượt cao độ h của A₃ về 0 để thấy tứ diện xẹp thành mặt phẳng và det(4×4) = 0</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Cao độ h(A₃): <strong id="v11u3-h">1.0</strong><input type="range" id="v11u3-sh" min="-1.2" max="1.4" step="0.1" value="1.0" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v11u3-flat">Ép đồng phẳng (h=0)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v11u3-rst">Khôi phục (h=1.0)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v11u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v11u3-out');
    const slider = el.querySelector('#v11u3-sh');
    const hLbl = el.querySelector('#v11u3-h');

    function updateReadout() {
      const det4 = 1.3 * 1.3 * hVal;
      const flat = Math.abs(hVal) < 0.01;
      if (flat) {
        out.innerHTML =
          '<span class="tag tag-rose">det(4×4) = 0 → PHỤ THUỘC! (4 điểm đồng phẳng)</span>' +
          '<span>Thể tích V = 0 · A₃ nằm gọn trên mặt phẳng (A₀A₁A₂)</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-emerald">det(4×4) = ' + fmt(det4, 2) + ' ≠ 0 → ĐỘC LẬP (Tạo tứ diện)</span>' +
          '<span>Thể tích V = |det|/6 = ' + fmt(Math.abs(det4) / 6, 3) + '</span>';
      }
    }

    const orbit = H.createOrbit3D(cvs, 0.78, -0.38, function (o) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, cy = h * 0.62, sc = Math.min(w, h) * 0.34;
      const pr = function (x, y, z) { return o.project(x - 0.35, y - 0.15, z - 0.35, cx, cy, sc); };

      // Base reference plane y = 0
      const pBL = pr(-0.25, 0, -0.25), pBR = pr(1.55, 0, -0.25), pTR = pr(1.55, 0, 1.55), pTL = pr(-0.25, 0, 1.55);
      ctx.beginPath();
      ctx.moveTo(pBL.x, pBL.y); ctx.lineTo(pBR.x, pBR.y); ctx.lineTo(pTR.x, pTR.y); ctx.lineTo(pTL.x, pTL.y);
      ctx.closePath();
      ctx.fillStyle = pal.grid;
      ctx.fill();
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Axes shifted identically
      const o0 = pr(0, 0, 0);
      const ax = pr(1.65, 0, 0), ay = pr(0, 1.55, 0), az = pr(0, 0, 1.65);
      H.drawArrow(ctx, o0.x, o0.y, ax.x, ax.y, pal.axis, 1.2);
      H.drawArrow(ctx, o0.x, o0.y, ay.x, ay.y, pal.axis, 1.2);
      H.drawArrow(ctx, o0.x, o0.y, az.x, az.y, pal.axis, 1.2);

      const A0 = pr(0, 0, 0);
      const A1 = pr(1.3, 0, 0);
      const A2 = pr(0, 0, 1.3);
      const A3 = pr(0.4, hVal, 0.4);
      const foot = pr(0.4, 0, 0.4);
      const flat = Math.abs(hVal) < 0.01;

      const fillMain = flat ? pal.roseSoft : pal.goldSoft;
      const fillAlt = flat ? pal.roseSoft : pal.cyanSoft;
      const edgeCol = flat ? pal.rose : pal.gold;

      const faces = [
        { pts: [A0, A1, A2], z: avgZ([A0, A1, A2]), fill: fillAlt, stroke: edgeCol, lw: 1.4 },
        { pts: [A0, A1, A3], z: avgZ([A0, A1, A3]), fill: fillMain, stroke: edgeCol, lw: 1.4 },
        { pts: [A0, A2, A3], z: avgZ([A0, A2, A3]), fill: fillMain, stroke: edgeCol, lw: 1.4 },
        { pts: [A1, A2, A3], z: avgZ([A1, A2, A3]), fill: fillAlt, stroke: edgeCol, lw: 1.4 }
      ];
      drawFacesSorted3D(ctx, faces);

      // Altitude drop line
      if (!flat) {
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(A3.x, A3.y); ctx.lineTo(foot.x, foot.y); ctx.stroke();
        ctx.restore();
        H.drawDot(ctx, foot.x, foot.y, 3, pal.muted, '', pal);
      }

      H.drawArrow(ctx, A0.x, A0.y, A1.x, A1.y, pal.gold, 2.2);
      H.drawArrow(ctx, A0.x, A0.y, A2.x, A2.y, pal.cyan, 2.2);
      H.drawArrow(ctx, A0.x, A0.y, A3.x, A3.y, flat ? pal.rose : pal.emerald, 2.5);

      H.drawDot(ctx, A0.x, A0.y, 4.5, pal.text, 'A0(0,0,0)', pal, -58, 14);
      H.drawDot(ctx, A1.x, A1.y, 4.5, pal.gold, 'A1', pal, 8, 4);
      H.drawDot(ctx, A2.x, A2.y, 4.5, pal.cyan, 'A2', pal, 8, 10);
      H.drawDot(ctx, A3.x, A3.y, 6, flat ? pal.rose : pal.emerald, 'A3(h=' + fmt(hVal, 1) + ')', pal, 9, -8);
    });

    slider.addEventListener('input', function (e) {
      hVal = Number(e.target.value);
      hLbl.textContent = fmt(hVal, 1);
      updateReadout();
      orbit.redraw();
    });
    el.querySelector('#v11u3-flat').addEventListener('click', function () {
      hVal = 0; slider.value = 0; hLbl.textContent = '0.0';
      updateReadout(); orbit.redraw();
    });
    el.querySelector('#v11u3-rst').addEventListener('click', function () {
      hVal = 1.0; slider.value = 1.0; hLbl.textContent = '1.0';
      updateReadout(); orbit.redraw();
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     3. vis-1.2-u1: Tọa độ afin (x₁, x₂) trên lưới nghiêng
     ========================================================= */
  V['vis-1.2-u1'] = function (el, H) {
    let x1 = 2.0, x2 = 1.5;
    // Skewed basis in unit math space
    const e1 = { x: 1.15, y: 0.14 };
    const e2 = { x: 0.48, y: 0.96 };
    const detE = e1.x * e2.y - e2.x * e1.y;
    let layout = { cx: 160, cy: 168, u: 44, w: 560, h: 225 };

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.2: Tọa độ afin (x₁, x₂) trên lưới nghiêng</strong><span class="ss-vis-hint">Kéo trực tiếp điểm X để thấy phép chiếu song song theo phương e₁, e₂ đọc ra tọa độ afin</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="btn btn-sm btn-ghost" data-p="1,0">Đỉnh E₁ (1, 0)</button>' +
      '  <button class="btn btn-sm btn-ghost" data-p="0,1">Đỉnh E₂ (0, 1)</button>' +
      '  <button class="btn btn-sm btn-ghost" data-p="0.5,0.5">Trung điểm (0.5, 0.5)</button>' +
      '  <button class="btn btn-sm btn-ghost" data-p="2,1.5">X (2, 1.5)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v12u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v12u1-out');

    function affToScr(a, b) {
      const mx = a * e1.x + b * e2.x;
      const my = a * e1.y + b * e2.y;
      return { x: layout.cx + mx * layout.u, y: layout.cy - my * layout.u };
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      const u = Math.min(48, Math.max(32, w / 11.5));
      layout = { cx: w * 0.28, cy: h * 0.74, u: u, w: w, h: h };

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      // Skewed affine grid
      ctx.lineWidth = 1;
      for (let k = -3; k <= 6; k++) {
        ctx.strokeStyle = k === 0 ? pal.axis : pal.grid;
        ctx.lineWidth = k === 0 ? 1.5 : 1;
        const a1 = affToScr(k, -3), a2 = affToScr(k, 5);
        ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
        const b1 = affToScr(-3, k), b2 = affToScr(6, k);
        ctx.beginPath(); ctx.moveTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
      }

      const O = affToScr(0, 0);
      const E1 = affToScr(1, 0);
      const E2 = affToScr(0, 1);
      const P1 = affToScr(x1, 0);
      const P2 = affToScr(0, x2);
      const X = affToScr(x1, x2);

      // Parallelogram fill
      ctx.beginPath();
      ctx.moveTo(O.x, O.y); ctx.lineTo(P1.x, P1.y); ctx.lineTo(X.x, X.y); ctx.lineTo(P2.x, P2.y);
      ctx.closePath();
      ctx.fillStyle = pal.goldSoft;
      ctx.fill();

      // Dashed parallel projection lines onto e1, e2 axes
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(P1.x, P1.y); ctx.lineTo(X.x, X.y); ctx.stroke();
      ctx.strokeStyle = pal.gold;
      ctx.beginPath(); ctx.moveTo(P2.x, P2.y); ctx.lineTo(X.x, X.y); ctx.stroke();
      ctx.restore();

      // Component segments along axes
      ctx.strokeStyle = pal.gold; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(P1.x, P1.y); ctx.stroke();
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(P2.x, P2.y); ctx.stroke();

      // Unit basis arrows
      H.drawArrow(ctx, O.x, O.y, E1.x, E1.y, pal.gold, 2.2);
      H.drawArrow(ctx, O.x, O.y, E2.x, E2.y, pal.cyan, 2.2);
      H.drawArrow(ctx, O.x, O.y, X.x, X.y, pal.emerald, 2.5);

      H.drawDot(ctx, O.x, O.y, 4.5, pal.text, 'E0(0,0)', pal, -50, 16);
      H.drawDot(ctx, E1.x, E1.y, 3.8, pal.gold, 'e1', pal, -4, 15);
      H.drawDot(ctx, E2.x, E2.y, 3.8, pal.cyan, 'e2', pal, -22, -4);
      H.drawDot(ctx, P1.x, P1.y, 4, pal.gold, fmt(x1, 1) + 'e1', pal, -8, 17);
      H.drawDot(ctx, P2.x, P2.y, 4, pal.cyan, fmt(x2, 1) + 'e2', pal, -44, 4);

      drawDragRing(ctx, X.x, X.y, 6.5, pal.emerald);
      H.drawDot(ctx, X.x, X.y, 6.5, pal.emerald, 'X(' + fmt(x1, 1) + ', ' + fmt(x2, 1) + ')', pal, 10, -8);

      out.innerHTML =
        '<span class="tag tag-emerald">E₀X = ' + fmt(x1, 1) + '·e₁ + ' + fmt(x2, 1) + '·e₂</span>' +
        '<span class="tag tag-amber">Tọa độ afin: x₁ = ' + fmt(x1, 1) + ', x₂ = ' + fmt(x2, 1) + '</span>' +
        '<span>Chiếu SONG SONG trục nghiêng (không phải vuông góc!)</span>';
    }

    const unbind = H.bindDrag2D(
      cvs,
      function () {
        const X = affToScr(x1, x2);
        return [{ id: 'X', x: X.x, y: X.y }];
      },
      function (id, px, py) {
        const mx = (px - layout.cx) / layout.u;
        const my = (layout.cy - py) / layout.u;
        const a = (mx * e2.y - e2.x * my) / detE;
        const b = (e1.x * my - mx * e1.y) / detE;
        x1 = clamp(Math.round(a * 10) / 10, -1.2, 4.2);
        x2 = clamp(Math.round(b * 10) / 10, -0.6, 2.4);
        draw();
      }
    );

    el.querySelectorAll('[data-p]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const parts = btn.dataset.p.split(',');
        x1 = Number(parts[0]);
        x2 = Number(parts[1]);
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     4. vis-1.2-u3: Kiểm chứng bẫy C vs C* ở tam giác ABC
     ========================================================= */
  V['vis-1.2-u3'] = function (el, H) {
    const tests = {
      B: { name: 'Đỉnh B', xp: [1, 0], trueLbl: 'B(1, 0)' },
      C: { name: 'Đỉnh C', xp: [0, 1], trueLbl: 'C(0, 1)' },
      M: { name: 'Trung điểm M', xp: [0.5, 0.5], trueLbl: 'M(0.5, 0.5)' },
      G: { name: 'Gốc mới G', xp: [0, 0], trueLbl: 'G(0.33, 0.33)' }
    };
    let activeKey = 'B';

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.2: Kiểm chứng bẫy đổi mục tiêu {A; B, C} → {G; B, C}</strong><span class="ss-vis-hint">Bấm từng điểm thử để so sánh công thức ĐÚNG [x] = C*[x\'] + [a₀] với bẫy quên gốc +[a₀]</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-t="B">Đỉnh B (x\'=1,0)</button>' +
      '  <button class="seg-btn" data-t="C">Đỉnh C (x\'=0,1)</button>' +
      '  <button class="seg-btn" data-t="M">Trung điểm M (0.5, 0.5)</button>' +
      '  <button class="seg-btn" data-t="G">Gốc G (0,0)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v12u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v12u3-out');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      // Left zone: Triangle ABC in visual affine frame
      const leftW = w * 0.52;
      const ox = leftW * 0.16, oy = h * 0.80;
      const e1x = leftW * 0.68, e1y = 0;
      const e2x = leftW * 0.24, e2y = -h * 0.62;
      const mapPt = function (u, v) {
        return { x: ox + u * e1x + v * e2x, y: oy + u * e1y + v * e2y };
      };

      const pA = mapPt(0, 0), pB = mapPt(1, 0), pC = mapPt(0, 1);
      const pG = mapPt(1 / 3, 1 / 3), pM = mapPt(0.5, 0.5);

      // Triangle fill
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.lineTo(pC.x, pC.y); ctx.closePath();
      ctx.fillStyle = pal.goldSoft; ctx.fill();
      ctx.strokeStyle = pal.gold; ctx.lineWidth = 1.8; ctx.stroke();

      // Old basis muted, new basis {G; GB, GC} cyan
      H.drawArrow(ctx, pA.x, pA.y, pB.x, pB.y, pal.muted, 1.5);
      H.drawArrow(ctx, pA.x, pA.y, pC.x, pC.y, pal.muted, 1.5);
      H.drawArrow(ctx, pG.x, pG.y, pB.x, pB.y, pal.cyan, 2.2);
      H.drawArrow(ctx, pG.x, pG.y, pC.x, pC.y, pal.cyan, 2.2);

      // Evaluate C*[x'] + [a0] (correct) vs C*[x'] (trap: wrong origin A instead of G!)
      const t = tests[activeKey];
      const xp1 = t.xp[0], xp2 = t.xp[1];
      const cx1 = (2 / 3) * xp1 + (-1 / 3) * xp2;
      const cx2 = (-1 / 3) * xp1 + (2 / 3) * xp2;
      const ok1 = cx1 + 1 / 3, ok2 = cx2 + 1 / 3;
      const bad1 = cx1, bad2 = cx2;

      const pOk = mapPt(ok1, ok2);
      const pBad = mapPt(bad1, bad2);

      // Error displacement arrow from trap point to true point (+a0)
      ctx.save();
      ctx.setLineDash([4, 3]);
      H.drawArrow(ctx, pBad.x, pBad.y, pOk.x, pOk.y, pal.rose, 2.0);
      ctx.restore();

      H.drawDot(ctx, pA.x, pA.y, 4.5, pal.text, 'A(0,0)', pal, -44, 14);
      H.drawDot(ctx, pB.x, pB.y, 4.5, pal.gold, 'B(1,0)', pal, 8, 6);
      H.drawDot(ctx, pC.x, pC.y, 4.5, pal.gold, 'C(0,1)', pal, -8, -10);
      H.drawDot(ctx, pG.x, pG.y, 4.5, pal.cyan, 'G(1/3,1/3)', pal, -66, -6);
      H.drawDot(ctx, pM.x, pM.y, 3.5, pal.muted, 'M', pal, 8, -4);

      H.drawDot(ctx, pBad.x, pBad.y, 6, pal.rose, 'SAI!', pal, -34, -8);
      H.drawDot(ctx, pOk.x, pOk.y, 7, pal.emerald, 'ĐÚNG', pal, 9, -8);

      // Right comparison panel inside canvas
      const rx = w * 0.54, rw = w * 0.44;
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(rx - 8, 12); ctx.lineTo(rx - 8, h - 12); ctx.stroke();

      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.muted;
      ctx.fillText('C*=[2/3 -1/3; -1/3 2/3]', rx, 26);
      ctx.fillText("a₀=(1/3,1/3)  x'=(" + xp1 + ',' + xp2 + ')', rx, 44);

      // Correct box
      ctx.fillStyle = pal.emeraldSoft;
      ctx.fillRect(rx, 58, rw, 66);
      ctx.strokeStyle = pal.emerald;
      ctx.strokeRect(rx, 58, rw, 66);
      ctx.fillStyle = pal.emerald;
      ctx.fillText("✓ ĐÚNG: C*[x'] + [a₀]", rx + 7, 76);
      ctx.fillStyle = pal.text;
      ctx.fillText('=(' + fmt(cx1, 2) + ',' + fmt(cx2, 2) + ')+(0.33,0.33)', rx + 7, 94);
      ctx.fillStyle = pal.emerald;
      ctx.fillText('=(' + fmt(ok1, 2) + ',' + fmt(ok2, 2) + ') ' + t.trueLbl, rx + 7, 113);

      // Trap box
      ctx.fillStyle = pal.roseSoft;
      ctx.fillRect(rx, 136, rw, 68);
      ctx.strokeStyle = pal.rose;
      ctx.strokeRect(rx, 136, rw, 68);
      ctx.fillStyle = pal.rose;
      ctx.fillText('✕ BẪY: Quên +[a₀] (sai gốc)', rx + 7, 154);
      ctx.fillStyle = pal.text;
      ctx.fillText("C*[x']=(" + fmt(bad1, 2) + ', ' + fmt(bad2, 2) + ')', rx + 7, 173);
      ctx.fillStyle = pal.rose;
      ctx.fillText('Lệch −a₀ = (−1/3, −1/3)!', rx + 7, 192);

      out.innerHTML =
        '<span class="tag tag-emerald">Thử ' + t.name + ': ĐÚNG = (' + fmt(ok1, 2) + ', ' + fmt(ok2, 2) + ') ✓</span>' +
        '<span class="tag tag-rose">Quên +[a₀]: (' + fmt(bad1, 2) + ', ' + fmt(bad2, 2) + ') ✕</span>' +
        '<span>Mẹo thi: Luôn thử x\'=(0,0) phải ra G và x\'=(1,0) phải ra B!</span>';
    }

    el.querySelectorAll('[data-t]').forEach(function (b) {
      b.addEventListener('click', function () {
        activeKey = b.dataset.t;
        el.querySelectorAll('[data-t]').forEach(function (x) { x.classList.toggle('active', x === b); });
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     5. vis-1.3-u1: 3D Các cái phẳng m-chiều (m = 0, 1, 2, 3)
     ========================================================= */
  V['vis-1.3-u1'] = function (el, H) {
    let dim = 2;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §1.3: Các cái phẳng m-chiều trong A³ (m = 0, 1, 2, 3)</strong><span class="ss-vis-tag-3d">3D · Kéo xoay</span><span class="ss-vis-hint">Quan sát điểm gốc I, không gian phương V(α) và đúng m+1 điểm độc lập xác định m-phẳng</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn" data-d="0">0-phẳng (Điểm)</button>' +
      '  <button class="seg-btn" data-d="1">1-phẳng (Đường thẳng)</button>' +
      '  <button class="seg-btn active" data-d="2">2-phẳng (Mặt phẳng)</button>' +
      '  <button class="seg-btn" data-d="3">3-phẳng (A³)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v13u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v13u1-out');

    function updateReadout() {
      const names = ['Điểm (0-phẳng)', 'Đường thẳng (1-phẳng)', 'Mặt phẳng (2-phẳng)', 'Toàn bộ A³ (3-phẳng)'];
      const dirs = ['V(α) = {0}', 'V(α) = span(u₁)', 'V(α) = span(u₁, u₂)', 'V(α) = span(u₁, u₂, u₃) = V³'];
      out.innerHTML =
        '<span class="tag tag-emerald">' + names[dim] + ' · Cần ' + (dim + 1) + ' điểm độc lập</span>' +
        '<span class="tag tag-cyan">' + dirs[dim] + '</span>' +
        '<span>Số PT tổng quát trong A³: 3 − ' + dim + ' = ' + (3 - dim) + '</span>';
    }

    const orbit = H.createOrbit3D(cvs, 0.68, -0.36, function (o) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, cy = h * 0.54, sc = Math.min(w, h) * 0.34;
      o.drawAxes3D(ctx, cx, cy, sc, pal, 1.5);
      const pr = function (p) { return o.project(p[0], p[1], p[2], cx, cy, sc); };

      const I = [-0.25, 0.25, -0.2];
      const u1 = [1.05, 0.15, 0.2];
      const u2 = [0.15, 0.25, 1.0];
      const u3 = [-0.1, 0.95, 0.15];
      const add = function (a, b, k) {
        const f = k == null ? 1 : k;
        return [a[0] + b[0] * f, a[1] + b[1] * f, a[2] + b[2] * f];
      };

      const pI = pr(I);
      if (dim === 0) {
        drawDragRing(ctx, pI.x, pI.y, 7, pal.emerald);
        H.drawDot(ctx, pI.x, pI.y, 7, pal.emerald, 'I = P0 (dim=0)', pal, 12, -6);
      } else if (dim === 1) {
        const pL1 = pr(add(I, u1, -1.1)), pL2 = pr(add(I, u1, 1.45));
        const pP1 = pr(add(I, u1, 1));
        // Direction subspace alpha_vec through O
        const o0 = pr([0, 0, 0]), ov1 = pr(u1);
        ctx.save(); ctx.setLineDash([4, 4]);
        H.drawArrow(ctx, o0.x, o0.y, ov1.x, ov1.y, pal.muted, 1.5);
        ctx.restore();

        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(pL1.x, pL1.y); ctx.lineTo(pL2.x, pL2.y); ctx.stroke();
        H.drawArrow(ctx, pI.x, pI.y, pP1.x, pP1.y, pal.gold, 2.8);
        H.drawDot(ctx, pI.x, pI.y, 5.5, pal.emerald, 'I=P0', pal, -40, -8);
        H.drawDot(ctx, pP1.x, pP1.y, 5.5, pal.gold, 'P1 (u1)', pal, 8, -8);
      } else if (dim === 2) {
        const c0 = pr(add(add(I, u1, -0.6), u2, -0.6));
        const c1 = pr(add(add(I, u1, 1.35), u2, -0.6));
        const c2 = pr(add(add(I, u1, 1.35), u2, 1.35));
        const c3 = pr(add(add(I, u1, -0.6), u2, 1.35));
        drawFacesSorted3D(ctx, [{ pts: [c0, c1, c2, c3], z: avgZ([c0, c1, c2, c3]), fill: pal.cyanSoft, stroke: pal.cyan, lw: 1.8 }]);

        // Subtle grid on the 2-plane
        ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
        for (let g = -0.2; g <= 1.2; g += 0.35) {
          const a = pr(add(add(I, u1, g), u2, -0.6)), b = pr(add(add(I, u1, g), u2, 1.35));
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        const pP1 = pr(add(I, u1, 1)), pP2 = pr(add(I, u2, 1));
        H.drawArrow(ctx, pI.x, pI.y, pP1.x, pP1.y, pal.gold, 2.5);
        H.drawArrow(ctx, pI.x, pI.y, pP2.x, pP2.y, pal.emerald, 2.5);
        H.drawDot(ctx, pI.x, pI.y, 5.5, pal.text, 'I=P0', pal, -42, 12);
        H.drawDot(ctx, pP1.x, pP1.y, 5, pal.gold, 'P1', pal, 8, 4);
        H.drawDot(ctx, pP2.x, pP2.y, 5, pal.emerald, 'P2', pal, 8, 10);
      } else {
        // 3-plane: translucent cube spanning A^3 + 4 independent points P0..P3
        const B0 = [-0.85, -0.75, -0.85];
        const sz = 1.7;
        const vtx = [
          [0, 0, 0], [sz, 0, 0], [sz, 0, sz], [0, 0, sz],
          [0, sz, 0], [sz, sz, 0], [sz, sz, sz], [0, sz, sz]
        ].map(function (d) { return pr([B0[0] + d[0], B0[1] + d[1], B0[2] + d[2]]); });
        const fIdx = [
          [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4],
          [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4]
        ];
        const faces = fIdx.map(function (idx) {
          const pts = idx.map(function (k) { return vtx[k]; });
          return { pts: pts, z: avgZ(pts), fill: pal.goldSoft, stroke: pal.axis, lw: 1.1 };
        });
        drawFacesSorted3D(ctx, faces);

        const pP1 = pr(add(I, u1, 0.9)), pP2 = pr(add(I, u2, 0.9)), pP3 = pr(add(I, u3, 0.9));
        H.drawArrow(ctx, pI.x, pI.y, pP1.x, pP1.y, pal.gold, 2.4);
        H.drawArrow(ctx, pI.x, pI.y, pP2.x, pP2.y, pal.cyan, 2.4);
        H.drawArrow(ctx, pI.x, pI.y, pP3.x, pP3.y, pal.emerald, 2.4);
        H.drawDot(ctx, pI.x, pI.y, 5, pal.text, 'I=P0', pal, -42, 12);
        H.drawDot(ctx, pP1.x, pP1.y, 5, pal.gold, 'P1', pal, 7, 4);
        H.drawDot(ctx, pP2.x, pP2.y, 5, pal.cyan, 'P2', pal, 7, 10);
        H.drawDot(ctx, pP3.x, pP3.y, 5, pal.emerald, 'P3', pal, 7, -8);
      }
    });

    el.querySelectorAll('[data-d]').forEach(function (b) {
      b.addEventListener('click', function () {
        dim = Number(b.dataset.d);
        el.querySelectorAll('[data-d]').forEach(function (x) { x.classList.toggle('active', x === b); });
        updateReadout();
        orbit.redraw();
      });
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     6. vis-1.3-u2: PT tham số ↔ PT tổng quát của đường thẳng
     ========================================================= */
  V['vis-1.3-u2'] = function (el, H) {
    let tVal = 1.0;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.3: PT tham số X(t) = (1+2t, 2−t) ↔ PT tổng quát x₁ + 2x₂ − 5 = 0</strong><span class="ss-vis-hint">Trượt t ∈ [−2, 3] để kiểm chứng mọi điểm X(t) đều thỏa mãn đồng nhất phương trình tổng quát</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Tham số t = <strong id="v13u2-t">1.0</strong><input type="range" id="v13u2-st" min="-2" max="3" step="0.1" value="1.0" /></label>' +
      '  <button class="btn btn-sm btn-ghost" data-tv="-1">t = −1</button>' +
      '  <button class="btn btn-sm btn-ghost" data-tv="0">t = 0 (gốc A)</button>' +
      '  <button class="btn btn-sm btn-ghost" data-tv="2.5">t = 2.5</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v13u2-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v13u2-out');
    const slider = el.querySelector('#v13u2-st');
    const tLbl = el.querySelector('#v13u2-t');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      const u = Math.min(34, Math.max(20, w / 15.5));
      const cx = w * 0.34, cy = h * 0.68;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);

      const scr = function (x, y) { return { x: cx + x * u, y: cy - y * u }; };

      // Full line x1 + 2x2 - 5 = 0
      const pL1 = scr(-5, 5), pL2 = scr(11, -3);
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(pL1.x, pL1.y); ctx.lineTo(pL2.x, pL2.y); ctx.stroke();

      // Integer t ticks on line
      ctx.font = '600 10px "JetBrains Mono", monospace';
      for (let ti = -2; ti <= 3; ti++) {
        const pt = scr(1 + 2 * ti, 2 - ti);
        H.drawDot(ctx, pt.x, pt.y, 2.8, pal.muted, '', pal);
        ctx.fillStyle = pal.muted;
        ctx.fillText('t=' + ti, pt.x + 4, pt.y - 8);
      }

      const A = scr(1, 2);
      const U = scr(3, 1); // A + u where u=(2,-1)
      const x1 = 1 + 2 * tVal, x2 = 2 - tVal;
      const X = scr(x1, x2);

      // Projections of X(t) to axes
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = pal.emerald; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(X.x, X.y); ctx.lineTo(X.x, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X.x, X.y); ctx.lineTo(cx, X.y); ctx.stroke();
      ctx.restore();

      H.drawArrow(ctx, A.x, A.y, U.x, U.y, pal.gold, 2.4);
      if (Math.abs(tVal) > 0.05) {
        H.drawArrow(ctx, A.x, A.y, X.x, X.y, pal.emerald, 2.8);
      }

      H.drawDot(ctx, A.x, A.y, 5, pal.gold, 'A(1,2)', pal, -50, -8);
      H.drawDot(ctx, X.x, X.y, 6.5, pal.emerald, 'X(' + fmt(x1, 1) + ', ' + fmt(x2, 1) + ')', pal, 10, 14);
      drawLabelPill(ctx, 'u=(2,−1)', (A.x + U.x) / 2 + 6, (A.y + U.y) / 2 - 10, pal.gold, pal.bg);

      const check = x1 + 2 * x2 - 5;
      out.innerHTML =
        '<span class="tag tag-cyan">X(' + fmt(tVal, 1) + ') = (' + fmt(x1, 1) + ', ' + fmt(x2, 1) + ')</span>' +
        '<span class="tag tag-emerald">Kiểm tra: ' + fmt(x1, 1) + ' + 2(' + fmt(x2, 1) + ') − 5 = ' + fmt(check, 2) + ' ≡ 0 ✓</span>';
    }

    slider.addEventListener('input', function (e) {
      tVal = Number(e.target.value);
      tLbl.textContent = fmt(tVal, 1);
      draw();
    });
    el.querySelectorAll('[data-tv]').forEach(function (b) {
      b.addEventListener('click', function () {
        tVal = Number(b.dataset.tv);
        slider.value = tVal;
        tLbl.textContent = fmt(tVal, 1);
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     7. vis-1.3-u4: 3D Giao Siêu phẳng với m-phẳng trong A³
     ========================================================= */
  V['vis-1.3-u4'] = function (el, H) {
    let mode = 'plane';

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §1.3: Giao Siêu phẳng H với m-phẳng trong A³</strong><span class="ss-vis-tag-3d">3D · Kéo xoay</span><span class="ss-vis-hint">Siêu phẳng (2-phẳng) chỉ có thể cắt m-phẳng theo (m−1)-phẳng hoặc song song — KHÔNG bao giờ chéo nhau!</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-m="plane">Mặt cắt Mặt → Đường (2→1)</button>' +
      '  <button class="seg-btn" data-m="line">Đường cắt Mặt → Điểm (1→0)</button>' +
      '  <button class="seg-btn" data-m="parallel">Song song (Giao = ∅)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v13u4-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v13u4-out');

    function updateReadout() {
      if (mode === 'plane') {
        out.innerHTML =
          '<span class="tag tag-emerald">Giao = 1-phẳng (Đường thẳng d = α ∩ H)</span>' +
          '<span>dim α = 2, V(α) ⊄ V(H) ⇒ dim(α ∩ H) = 2 − 1 = 1</span>';
      } else if (mode === 'line') {
        out.innerHTML =
          '<span class="tag tag-emerald">Giao = 0-phẳng (Điểm duy nhất I = d ∩ H)</span>' +
          '<span>dim d = 1, V(d) ⊄ V(H) ⇒ dim(d ∩ H) = 1 − 1 = 0</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-rose">Giao = ∅ (α // H vì V(α) ⊂ V(H))</span>' +
          '<span>Siêu phẳng H có dim = n−1 nên KHÔNG BAO GIỜ chéo nhau với m-phẳng!</span>';
      }
    }

    const orbit = H.createOrbit3D(cvs, 0.72, -0.36, function (o) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, cy = h * 0.54, sc = Math.min(w, h) * 0.34;
      const pr = function (x, y, z) { return o.project(x, y, z, cx, cy, sc); };

      const H0 = pr(-1.35, 0, -1.25), H1 = pr(1.35, 0, -1.25), H2 = pr(1.35, 0, 1.25), H3 = pr(-1.35, 0, 1.25);

      if (mode === 'plane') {
        // Split plane alpha into upper (x >= 0) and lower (x <= 0) halves for clean depth sort with H
        const al0 = pr(-1.0, -0.85, -1.15), al1 = pr(0, 0, -1.15), al2 = pr(0, 0, 1.15), al3 = pr(-1.0, -0.85, 1.15);
        const au0 = pr(0, 0, -1.15), au1 = pr(1.0, 0.85, -1.15), au2 = pr(1.0, 0.85, 1.15), au3 = pr(0, 0, 1.15);
        const faces = [
          { pts: [H0, H1, H2, H3], z: avgZ([H0, H1, H2, H3]), fill: pal.cyanSoft, stroke: pal.cyan, lw: 1.6 },
          { pts: [al0, al1, al2, al3], z: avgZ([al0, al1, al2, al3]), fill: pal.goldSoft, stroke: pal.gold, lw: 1.5 },
          { pts: [au0, au1, au2, au3], z: avgZ([au0, au1, au2, au3]), fill: pal.goldSoft, stroke: pal.gold, lw: 1.5 }
        ];
        drawFacesSorted3D(ctx, faces);

        // Glowing intersection line along x=0, y=0
        const dA = pr(0, 0, -1.25), dB = pr(0, 0, 1.25), dMid = pr(0, 0, 0);
        ctx.save();
        ctx.strokeStyle = pal.emeraldSoft; ctx.lineWidth = 9;
        ctx.beginPath(); ctx.moveTo(dA.x, dA.y); ctx.lineTo(dB.x, dB.y); ctx.stroke();
        ctx.strokeStyle = pal.emerald; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(dA.x, dA.y); ctx.lineTo(dB.x, dB.y); ctx.stroke();
        ctx.restore();
        H.drawDot(ctx, dMid.x, dMid.y, 4.5, pal.emerald, 'α ∩ H (1-phẳng)', pal, 10, -8);
      } else if (mode === 'line') {
        const Pbot = pr(-0.45, -1.05, -0.35), Pint = pr(0.1, 0, 0.05), Ptop = pr(0.65, 1.05, 0.45);
        // Draw bottom part dashed, then H plane, then top part solid
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(Pbot.x, Pbot.y); ctx.lineTo(Pint.x, Pint.y); ctx.stroke();
        ctx.restore();

        drawFacesSorted3D(ctx, [{ pts: [H0, H1, H2, H3], z: 0, fill: pal.cyanSoft, stroke: pal.cyan, lw: 1.8 }]);

        ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(Pint.x, Pint.y); ctx.lineTo(Ptop.x, Ptop.y); ctx.stroke();

        // Glowing intersection dot I
        ctx.beginPath(); ctx.arc(Pint.x, Pint.y, 11, 0, Math.PI * 2);
        ctx.fillStyle = pal.emeraldSoft; ctx.fill();
        H.drawDot(ctx, Pint.x, Pint.y, 6, pal.emerald, 'I = d ∩ H (0-phẳng)', pal, 12, -6);
        H.drawDot(ctx, Ptop.x, Ptop.y, 4, pal.gold, 'd (1-phẳng)', pal, 8, -4);
      } else {
        // Parallel upper plane alpha at y = 0.85
        const U0 = pr(-1.15, 0.85, -1.05), U1 = pr(1.15, 0.85, -1.05), U2 = pr(1.15, 0.85, 1.05), U3 = pr(-1.15, 0.85, 1.05);
        const faces = [
          { pts: [H0, H1, H2, H3], z: avgZ([H0, H1, H2, H3]), fill: pal.cyanSoft, stroke: pal.cyan, lw: 1.6 },
          { pts: [U0, U1, U2, U3], z: avgZ([U0, U1, U2, U3]), fill: pal.roseSoft, stroke: pal.rose, lw: 1.8 }
        ];
        drawFacesSorted3D(ctx, faces);

        // Dashed vertical gap indicators
        const pairs = [
          [pr(-0.8, 0, -0.7), pr(-0.8, 0.85, -0.7)],
          [pr(0.8, 0, 0.7), pr(0.8, 0.85, 0.7)]
        ];
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.4;
        pairs.forEach(function (prPair) {
          ctx.beginPath(); ctx.moveTo(prPair[0].x, prPair[0].y); ctx.lineTo(prPair[1].x, prPair[1].y); ctx.stroke();
        });
        ctx.restore();
        const topC = pr(0, 0.85, 0), botC = pr(0, 0, 0);
        H.drawDot(ctx, topC.x, topC.y, 4, pal.rose, 'α // H', pal, 8, -8);
        H.drawDot(ctx, botC.x, botC.y, 4, pal.cyan, 'Siêu phẳng H', pal, 8, 12);
      }
    });

    el.querySelectorAll('[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.dataset.m;
        el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === b); });
        updateReadout();
        orbit.redraw();
      });
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     8. vis-1.4-u2: Quy tắc kết hợp Tâm tỉ cự
     ========================================================= */
  V['vis-1.4-u2'] = function (el, H) {
    let step = 0;
    let la = 2, lb = 3;
    const lc = 2, ld = 1;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.4: Quy tắc kết hợp Tâm tỉ cự</strong><span class="ss-vis-hint">Chuyển từng bước gom (A, B) → H(λA+λB) và thay đổi λA, λB: điểm G KHÔNG HỀ DỊCH CHUYỂN!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-st="0">Bước 0: 4 điểm A,B,C,D</button>' +
      '  <button class="seg-btn" data-st="1">Bước 1: Gom (A,B) → H(λA+λB)</button>' +
      '  <button class="seg-btn" data-st="2">Bước 2: Tâm (H,C,D) = G</button>' +
      '  <label>λA: <strong id="v14u2-a">2</strong><input type="range" id="v14u2-sa" min="1" max="5" step="1" value="2" /></label>' +
      '  <label>λB: <strong id="v14u2-b">3</strong><input type="range" id="v14u2-sb" min="1" max="5" step="1" value="3" /></label>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v14u2-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v14u2-out');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const A = { x: w * 0.18, y: h * 0.22 };
      const B = { x: w * 0.24, y: h * 0.80 };
      const C = { x: w * 0.78, y: h * 0.22 };
      const D = { x: w * 0.80, y: h * 0.78 };

      const lh = la + lb;
      const tot = lh + lc + ld;
      const Hpt = { x: (la * A.x + lb * B.x) / lh, y: (la * A.y + lb * B.y) / lh };
      const G = { x: (la * A.x + lb * B.x + lc * C.x + ld * D.x) / tot, y: (la * A.y + lb * B.y + lc * C.y + ld * D.y) / tot };
      const G2 = { x: (lh * Hpt.x + lc * C.x + ld * D.x) / tot, y: (lh * Hpt.y + lc * C.y + ld * D.y) / tot };

      // Quad outline
      ctx.beginPath();
      ctx.moveTo(A.x, A.y); ctx.lineTo(C.x, C.y); ctx.lineTo(D.x, D.y); ctx.lineTo(B.x, B.y); ctx.closePath();
      ctx.fillStyle = step === 0 ? pal.goldSoft : pal.grid;
      ctx.fill();
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.2; ctx.stroke();

      if (step === 0) {
        ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.gold; ctx.lineWidth = 1.6;
        [A, B, C, D].forEach(function (P) { ctx.beginPath(); ctx.moveTo(G.x, G.y); ctx.lineTo(P.x, P.y); ctx.stroke(); });
        ctx.restore();
      } else if (step === 1) {
        // Highlight grouping (A, B) -> H
        ctx.strokeStyle = pal.gold; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        // Dashed envelope oval around A, B
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = pal.gold; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse((A.x + B.x) / 2, (A.y + B.y) / 2, 34, Math.hypot(A.x - B.x, A.y - B.y) * 0.62, Math.atan2(B.y - A.y, B.x - A.x) - Math.PI / 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        H.drawDot(ctx, Hpt.x, Hpt.y, 7, pal.cyan, 'H(λA+λB=' + lh + ')', pal, 12, 4);
      } else {
        // Triangle HCD -> G2 === G
        ctx.beginPath();
        ctx.moveTo(Hpt.x, Hpt.y); ctx.lineTo(C.x, C.y); ctx.lineTo(D.x, D.y); ctx.closePath();
        ctx.fillStyle = pal.cyanSoft; ctx.fill();
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.0; ctx.stroke();

        ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.emerald; ctx.lineWidth = 1.8;
        [Hpt, C, D].forEach(function (P) { ctx.beginPath(); ctx.moveTo(G2.x, G2.y); ctx.lineTo(P.x, P.y); ctx.stroke(); });
        ctx.restore();
        H.drawDot(ctx, Hpt.x, Hpt.y, 6.5, pal.cyan, 'H(' + lh + ')', pal, 10, 4);
      }

      // Vertices
      const dimAB = step === 2;
      H.drawDot(ctx, A.x, A.y, 5, dimAB ? pal.muted : pal.gold, 'A(' + la + ')', pal, -44, -6);
      H.drawDot(ctx, B.x, B.y, 5, dimAB ? pal.muted : pal.gold, 'B(' + lb + ')', pal, -44, 16);
      H.drawDot(ctx, C.x, C.y, 5, pal.gold, 'C(' + lc + ')', pal, 10, -4);
      H.drawDot(ctx, D.x, D.y, 5, pal.gold, 'D(' + ld + ')', pal, 10, 14);

      // Fixed crosshair + emerald bullseye at G
      ctx.strokeStyle = pal.emerald; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(G.x, G.y, 12, 0, Math.PI * 2); ctx.stroke();
      H.drawDot(ctx, G.x, G.y, 6.5, pal.emerald, 'G (tổng=' + tot + ')', pal, 14, -8);

      const err = Math.hypot(G.x - G2.x, G.y - G2.y);
      if (step === 0) {
        out.innerHTML =
          '<span class="tag tag-amber">Bước 0: G = tâm tỉ cự {A(' + la + '), B(' + lb + '), C(2), D(1)}</span>' +
          '<span>Tổng trọng số Σλ = ' + tot + '</span>';
      } else if (step === 1) {
        out.innerHTML =
          '<span class="tag tag-cyan">Bước 1: Gom (A, B) → H trên đoạn AB mang tổng trọng số ' + la + ' + ' + lb + ' = ' + lh + '</span>' +
          '<span>Vị trí G được giữ nguyên làm mốc so sánh!</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-emerald">Bước 2: Tâm tỉ cự {H(' + lh + '), C(2), D(1)} trùng khít G (Δ = ' + fmt(err, 2) + ') ✓</span>' +
          '<span>Quy tắc kết hợp đúng với mọi λA, λB!</span>';
      }
    }

    el.querySelectorAll('[data-st]').forEach(function (b) {
      b.addEventListener('click', function () {
        step = Number(b.dataset.st);
        el.querySelectorAll('[data-st]').forEach(function (x) { x.classList.toggle('active', x === b); });
        draw();
      });
    });
    el.querySelector('#v14u2-sa').addEventListener('input', function (e) {
      la = Number(e.target.value); el.querySelector('#v14u2-a').textContent = la; draw();
    });
    el.querySelector('#v14u2-sb').addEventListener('input', function (e) {
      lb = Number(e.target.value); el.querySelector('#v14u2-b').textContent = lb; draw();
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     9. vis-1.4-u3: 3D 7 đường đồng quy trong Tứ diện ABCD
     ========================================================= */
  V['vis-1.4-u3'] = function (el, H) {
    let mode = 'all';

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §1.4: 7 đường đồng quy tại Trọng tâm G của Tứ diện ABCD</strong><span class="ss-vis-tag-3d">3D · Kéo xoay</span><span class="ss-vis-hint">Nhóm (1,1,1,1) thành (1,3) ra 4 đường trọng tuyến, nhóm (2,2) ra 3 đường trung bình — cả 7 đồng quy tại G!</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn" data-m="med4">4 đường đỉnh – trọng tâm mặt đối</button>' +
      '  <button class="seg-btn" data-m="mid3">3 đường trung điểm cạnh đối</button>' +
      '  <button class="seg-btn active" data-m="all">Cả 7 đường đồng quy tại G</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v14u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v14u3-out');

    function updateReadout() {
      if (mode === 'med4') {
        out.innerHTML =
          '<span class="tag tag-amber">4 đường AG_A, BG_B, CG_C, DG_D (nhóm 1 + 3)</span>' +
          '<span>Tỉ số đơn (G A G_A) = −3 (G chia đoạn theo tỉ lệ 3 : 1 từ đỉnh)</span>';
      } else if (mode === 'mid3') {
        out.innerHTML =
          '<span class="tag tag-cyan">3 đường M_AB·M_CD, M_AC·M_BD, M_AD·M_BC (nhóm 2 + 2)</span>' +
          '<span>G là trung điểm chung của cả 3 đoạn nối trung điểm cặp cạnh đối!</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-emerald">Cả 7 đường (4 vàng + 3 lam) đồng quy tại G = (A+B+C+D)/4</span>' +
          '<span>Chứng minh trong 3 dòng nhờ quy tắc kết hợp tâm tỉ cự!</span>';
      }
    }

    const avg = function (arr) {
      const n = arr.length;
      let x = 0, y = 0, z = 0;
      for (let i = 0; i < n; i++) { x += arr[i][0]; y += arr[i][1]; z += arr[i][2]; }
      return [x / n, y / n, z / n];
    };

    const A = [0.0, 1.15, 0.0];
    const B = [-1.05, -0.62, 0.72];
    const C = [1.05, -0.62, 0.62];
    const D = [0.04, -0.62, -1.08];
    const G = avg([A, B, C, D]);
    const GA = avg([B, C, D]), GB = avg([A, C, D]), GC = avg([A, B, D]), GD = avg([A, B, C]);
    const MAB = avg([A, B]), MCD = avg([C, D]);
    const MAC = avg([A, C]), MBD = avg([B, D]);
    const MAD = avg([A, D]), MBC = avg([B, C]);

    const orbit = H.createOrbit3D(cvs, 0.62, -0.34, function (o) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, cy = h * 0.54, sc = Math.min(w, h) * 0.36;
      const pr = function (p) { return o.project(p[0], p[1], p[2], cx, cy, sc); };

      const pA = pr(A), pB = pr(B), pC = pr(C), pD = pr(D), pG = pr(G);

      // Translucent tetrahedron faces
      const faces = [
        { pts: [pB, pC, pD], z: avgZ([pB, pC, pD]), fill: pal.grid, stroke: pal.axis, lw: 1.3 },
        { pts: [pA, pB, pC], z: avgZ([pA, pB, pC]), fill: pal.grid, stroke: pal.axis, lw: 1.3 },
        { pts: [pA, pC, pD], z: avgZ([pA, pC, pD]), fill: pal.grid, stroke: pal.axis, lw: 1.3 },
        { pts: [pA, pD, pB], z: avgZ([pA, pD, pB]), fill: pal.grid, stroke: pal.axis, lw: 1.3 }
      ];
      drawFacesSorted3D(ctx, faces);

      if (mode === 'med4' || mode === 'all') {
        const medPairs = [
          [pA, pr(GA), 'GA'], [pB, pr(GB), 'GB'], [pC, pr(GC), 'GC'], [pD, pr(GD), 'GD']
        ];
        ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.0;
        medPairs.forEach(function (pair) {
          ctx.beginPath(); ctx.moveTo(pair[0].x, pair[0].y); ctx.lineTo(pair[1].x, pair[1].y); ctx.stroke();
          H.drawDot(ctx, pair[1].x, pair[1].y, 3.6, pal.gold, mode === 'med4' ? pair[2] : '', pal, 6, 4);
        });
      }

      if (mode === 'mid3' || mode === 'all') {
        const midPairs = [
          [pr(MAB), pr(MCD)], [pr(MAC), pr(MBD)], [pr(MAD), pr(MBC)]
        ];
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2;
        midPairs.forEach(function (pair) {
          ctx.beginPath(); ctx.moveTo(pair[0].x, pair[0].y); ctx.lineTo(pair[1].x, pair[1].y); ctx.stroke();
          H.drawDot(ctx, pair[0].x, pair[0].y, 3.6, pal.cyan, '', pal);
          H.drawDot(ctx, pair[1].x, pair[1].y, 3.6, pal.cyan, '', pal);
        });
      }

      H.drawDot(ctx, pA.x, pA.y, 4.5, pal.text, 'A', pal, -4, -10);
      H.drawDot(ctx, pB.x, pB.y, 4.5, pal.text, 'B', pal, -16, 12);
      H.drawDot(ctx, pC.x, pC.y, 4.5, pal.text, 'C', pal, 8, 12);
      H.drawDot(ctx, pD.x, pD.y, 4.5, pal.text, 'D', pal, 8, -4);

      ctx.beginPath(); ctx.arc(pG.x, pG.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = pal.emeraldSoft; ctx.fill();
      H.drawDot(ctx, pG.x, pG.y, 6, pal.emerald, 'G', pal, 10, -6);
    });

    el.querySelectorAll('[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.dataset.m;
        el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === b); });
        updateReadout();
        orbit.redraw();
      });
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     10. vis-1.5-u1: Tập lồi vs Tập không lồi
     ========================================================= */
  V['vis-1.5-u1'] = function (el, H) {
    let shape = 'crescent';
    // Normalized relative to canvas center (rx, ry in pixels-ish)
    let P = { x: 6, y: -64 };
    let Q = { x: 6, y: 64 };
    let geom = { cx: 280, cy: 112, w: 560, h: 225 };

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.5: Tập lồi vs Tập không lồi</strong><span class="ss-vis-hint">Kéo trực tiếp hai điểm P, Q bên trong hình để kiểm tra đoạn thẳng PQ có lòi ra ngoài không!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn" data-sh="triangle">Tam giác (Lồi)</button>' +
      '  <button class="seg-btn active" data-sh="crescent">Trăng khuyết (Không lồi)</button>' +
      '  <button class="seg-btn" data-sh="lens">Giao 2 đĩa tròn (Lồi)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v15u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v15u1-out');

    function inShape(rx, ry) {
      if (shape === 'triangle') {
        const A = { x: 0, y: -82 }, B = { x: -118, y: 74 }, C = { x: 118, y: 74 };
        const s1 = (rx - B.x) * (A.y - B.y) - (A.x - B.x) * (ry - B.y);
        const s2 = (rx - C.x) * (B.y - C.y) - (B.x - C.x) * (ry - C.y);
        const s3 = (rx - A.x) * (C.y - A.y) - (C.x - A.x) * (ry - A.y);
        return (s1 <= 0 && s2 <= 0 && s3 <= 0) || (s1 >= 0 && s2 >= 0 && s3 >= 0);
      }
      if (shape === 'crescent') {
        const d1 = Math.hypot(rx + 18, ry);
        const d2 = Math.hypot(rx - 36, ry);
        return d1 <= 86 && d2 >= 66;
      }
      // lens: intersection of two disks centered at (-44, 0) and (+44, 0), R = 86
      return Math.hypot(rx + 44, ry) <= 86 && Math.hypot(rx - 44, ry) <= 86;
    }

    function clampInside(rx, ry, prev) {
      if (inShape(rx, ry)) return { x: rx, y: ry };
      // Binary search from safe interior point or previous valid point
      let lo = { x: prev.x, y: prev.y }, hi = { x: rx, y: ry };
      if (!inShape(lo.x, lo.y)) {
        lo = shape === 'crescent' ? { x: -72, y: 0 } : { x: 0, y: 0 };
      }
      for (let i = 0; i < 14; i++) {
        const mid = { x: (lo.x + hi.x) / 2, y: (lo.y + hi.y) / 2 };
        if (inShape(mid.x, mid.y)) lo = mid;
        else hi = mid;
      }
      return lo;
    }

    function resetPts() {
      if (shape === 'triangle') { P = { x: -58, y: 42 }; Q = { x: 46, y: 12 }; }
      else if (shape === 'crescent') { P = { x: 6, y: -64 }; Q = { x: 6, y: 64 }; }
      else { P = { x: -12, y: -48 }; Q = { x: 18, y: 46 }; }
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      geom = { cx: w * 0.5, cy: h * 0.52, w: w, h: h };
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = geom.cx, cy = geom.cy;

      // Draw shape S
      ctx.save();
      if (shape === 'triangle') {
        ctx.beginPath();
        ctx.moveTo(cx, cy - 82); ctx.lineTo(cx - 118, cy + 74); ctx.lineTo(cx + 118, cy + 74); ctx.closePath();
        ctx.fillStyle = pal.goldSoft; ctx.fill();
        ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.2; ctx.stroke();
      } else if (shape === 'crescent') {
        // Draw crescent via evenodd / arc intersection
        const R1 = 86, R2 = 66, c1x = cx - 18, c2x = cx + 36, dx = c2x - c1x;
        const cosA = (R1 * R1 + dx * dx - R2 * R2) / (2 * R1 * dx);
        const ang1 = Math.acos(clamp(cosA, -1, 1));
        const cosB = (R2 * R2 + dx * dx - R1 * R1) / (2 * R2 * dx);
        const ang2 = Math.acos(clamp(cosB, -1, 1));
        ctx.beginPath();
        ctx.arc(c1x, cy, R1, ang1, Math.PI * 2 - ang1, false);
        ctx.arc(c2x, cy, R2, Math.PI + ang2, Math.PI - ang2, true);
        ctx.closePath();
        ctx.fillStyle = pal.goldSoft; ctx.fill();
        ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.2; ctx.stroke();
      } else {
        // Faint dashed full disks + solid intersection lens
        const R = 86, c1x = cx - 44, c2x = cx + 44;
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(c1x, cy, R, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(c2x, cy, R, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();

        const ang = Math.acos(44 / R);
        ctx.beginPath();
        ctx.arc(c1x, cy, R, -ang, ang, false);
        ctx.arc(c2x, cy, R, Math.PI - ang, Math.PI + ang, false);
        ctx.closePath();
        ctx.fillStyle = pal.cyanSoft; ctx.fill();
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2; ctx.stroke();
      }
      ctx.restore();

      // Sample segment PQ finely and color inside vs outside!
      const N = 80;
      let outCount = 0;
      let outMid = null;
      for (let i = 0; i < N; i++) {
        const t0 = i / N, t1 = (i + 1) / N, tm = (t0 + t1) / 2;
        const mx = P.x + (Q.x - P.x) * tm, my = P.y + (Q.y - P.y) * tm;
        const inside = inShape(mx, my);
        if (!inside) {
          outCount++;
          if (!outMid) outMid = { x: cx + mx, y: cy + my };
        }
        ctx.strokeStyle = inside ? pal.emerald : pal.rose;
        ctx.lineWidth = inside ? 2.8 : 4.2;
        ctx.beginPath();
        ctx.moveTo(cx + P.x + (Q.x - P.x) * t0, cy + P.y + (Q.y - P.y) * t0);
        ctx.lineTo(cx + P.x + (Q.x - P.x) * t1, cy + P.y + (Q.y - P.y) * t1);
        ctx.stroke();
      }

      const sP = { x: cx + P.x, y: cy + P.y };
      const sQ = { x: cx + Q.x, y: cy + Q.y };
      const pCol = outCount > 0 ? pal.rose : pal.emerald;
      drawDragRing(ctx, sP.x, sP.y, 6, pCol);
      drawDragRing(ctx, sQ.x, sQ.y, 6, pCol);
      H.drawDot(ctx, sP.x, sP.y, 6, pCol, 'P', pal, -20, -6);
      H.drawDot(ctx, sQ.x, sQ.y, 6, pCol, 'Q', pal, 10, 10);

      if (outCount > 0) {
        if (outMid) drawLabelPill(ctx, 'Lòi ra ngoài!', outMid.x + 12, outMid.y, pal.rose, pal.bg);
        out.innerHTML =
          '<span class="tag tag-rose">Đoạn PQ lòi ra ngoài → KHÔNG LỒI!</span>' +
          '<span>Tồn tại điểm trên đoạn PQ nằm ngoài tập S (phần tô đỏ).</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-emerald">Đoạn PQ nằm gọn trong S ✓</span>' +
          '<span>' + (shape === 'crescent' ? 'Thử kéo P, Q ra hai đầu sừng trăng khuyết để bắt quả tang!' : 'Với mọi P, Q ∈ S đoạn PQ đều nằm trọn trong S → TẬP LỒI!') + '</span>';
      }
    }

    const unbind = H.bindDrag2D(
      cvs,
      function () {
        return [
          { id: 'P', x: geom.cx + P.x, y: geom.cy + P.y },
          { id: 'Q', x: geom.cx + Q.x, y: geom.cy + Q.y }
        ];
      },
      function (id, px, py) {
        const rx = px - geom.cx, ry = py - geom.cy;
        if (id === 'P') P = clampInside(rx, ry, P);
        else if (id === 'Q') Q = clampInside(rx, ry, Q);
        draw();
      }
    );

    el.querySelectorAll('[data-sh]').forEach(function (b) {
      b.addEventListener('click', function () {
        shape = b.dataset.sh;
        el.querySelectorAll('[data-sh]').forEach(function (x) { x.classList.toggle('active', x === b); });
        resetPts();
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     11. vis-1.5-u3: 3D Đơn hình m-chiều & Tính lồi
     ========================================================= */
  V['vis-1.5-u3'] = function (el, H) {
    let m = 3;
    let tVal = 0.45;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §1.5: Đơn hình m-chiều &amp; Tính lồi (Σλᵢ = 1, λᵢ ≥ 0)</strong><span class="ss-vis-tag-3d">3D · Kéo xoay</span><span class="ss-vis-hint">Trượt t ∈ [0, 1] để thấy điểm X = tM + (1−t)N luôn có mọi tọa độ tỉ cự λᵢ ≥ 0</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn" data-m="1">1-đơn hình</button>' +
      '  <button class="seg-btn" data-m="2">2-đơn hình</button>' +
      '  <button class="seg-btn active" data-m="3">3-đơn hình (Tứ diện)</button>' +
      '  <label>t = <strong id="v15u3-t">0.45</strong><input type="range" id="v15u3-st" min="0" max="1" step="0.02" value="0.45" /></label>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v15u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v15u3-out');
    const slider = el.querySelector('#v15u3-st');
    const tLbl = el.querySelector('#v15u3-t');

    const presets = {
      1: {
        verts: [[-1.1, -0.35, -0.45], [1.1, 0.55, 0.45]],
        bM: [0.85, 0.15], bN: [0.15, 0.85]
      },
      2: {
        verts: [[-1.1, -0.55, 0.65], [1.1, -0.45, 0.55], [0.0, 1.0, -0.65]],
        bM: [0.65, 0.25, 0.10], bN: [0.10, 0.25, 0.65]
      },
      3: {
        verts: [[-1.05, -0.62, 0.72], [1.05, -0.62, 0.62], [0.05, -0.62, -1.08], [0.0, 1.15, 0.0]],
        bM: [0.62, 0.20, 0.10, 0.08], bN: [0.08, 0.14, 0.20, 0.58]
      }
    };

    function combine(verts, weights) {
      let x = 0, y = 0, z = 0;
      for (let i = 0; i < verts.length; i++) {
        x += verts[i][0] * weights[i];
        y += verts[i][1] * weights[i];
        z += verts[i][2] * weights[i];
      }
      return [x, y, z];
    }

    function updateReadout() {
      const p = presets[m];
      const lam = p.bM.map(function (v, i) { return tVal * v + (1 - tVal) * p.bN[i]; });
      const str = lam.map(function (v) { return fmt(v, 2); }).join(', ');
      out.innerHTML =
        '<span class="tag tag-emerald">X = tM + (1−t)N ∈ ' + m + '-đơn hình (' + (m + 1) + ' đỉnh) ✓</span>' +
        '<span class="tag tag-cyan">λ(X) = (' + str + ') · Σλᵢ = 1.00, mọi λᵢ ≥ 0</span>';
    }

    const orbit = H.createOrbit3D(cvs, 0.68, -0.36, function (o) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, cy = h * 0.54, sc = Math.min(w, h) * 0.36;
      const pr = function (pt) { return o.project(pt[0], pt[1], pt[2], cx, cy, sc); };

      const p = presets[m];
      const P = p.verts.map(pr);

      if (m === 1) {
        ctx.strokeStyle = pal.gold; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(P[0].x, P[0].y); ctx.lineTo(P[1].x, P[1].y); ctx.stroke();
      } else if (m === 2) {
        drawFacesSorted3D(ctx, [{ pts: [P[0], P[1], P[2]], z: avgZ(P), fill: pal.goldSoft, stroke: pal.gold, lw: 2.0 }]);
      } else {
        const fIdx = [[0, 1, 2], [0, 1, 3], [1, 2, 3], [2, 0, 3]];
        const faces = fIdx.map(function (fi) {
          const pts = fi.map(function (k) { return P[k]; });
          return { pts: pts, z: avgZ(pts), fill: pal.goldSoft, stroke: pal.gold, lw: 1.6 };
        });
        drawFacesSorted3D(ctx, faces);
      }

      P.forEach(function (pt, idx) {
        H.drawDot(ctx, pt.x, pt.y, 4.5, pal.gold, 'P' + idx, pal, 8, idx === 3 ? -8 : 10);
      });

      const wX = p.bM.map(function (v, i) { return tVal * v + (1 - tVal) * p.bN[i]; });
      const pM = pr(combine(p.verts, p.bM));
      const pN = pr(combine(p.verts, p.bN));
      const pX = pr(combine(p.verts, wX));

      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(pM.x, pM.y); ctx.lineTo(pN.x, pN.y); ctx.stroke();

      H.drawDot(ctx, pM.x, pM.y, 5, pal.cyan, 'M', pal, -18, 6);
      H.drawDot(ctx, pN.x, pN.y, 5, pal.violet, 'N', pal, 8, -4);
      ctx.beginPath(); ctx.arc(pX.x, pX.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = pal.emeraldSoft; ctx.fill();
      H.drawDot(ctx, pX.x, pX.y, 6, pal.emerald, 'X(t)', pal, 10, -8);
    });

    el.querySelectorAll('[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        m = Number(b.dataset.m);
        el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === b); });
        updateReadout();
        orbit.redraw();
      });
    });
    slider.addEventListener('input', function (e) {
      tVal = Number(e.target.value);
      tLbl.textContent = fmt(tVal, 2);
      updateReadout();
      orbit.redraw();
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     12. vis-1.5-u4: 3D Hình hộp m-chiều (2^m đỉnh)
     ========================================================= */
  V['vis-1.5-u4'] = function (el, H) {
    let m = 3;
    let l1 = 0.7, l2 = 0.65, l3 = 0.6;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §1.5: Hình hộp m-chiều (2ᵐ đỉnh · 0 ≤ λᵢ ≤ 1 độc lập)</strong><span class="ss-vis-tag-3d">3D · Kéo xoay</span><span class="ss-vis-hint">Trượt độc lập λ₁, λ₂, λ₃ ∈ [0, 1] — chú ý tổng Σλᵢ có thể vượt 1 mà M vẫn nằm trong hình hộp!</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn" data-m="1">1-hộp (2 đỉnh)</button>' +
      '  <button class="seg-btn" data-m="2">2-hộp (4 đỉnh)</button>' +
      '  <button class="seg-btn active" data-m="3">3-hộp (8 đỉnh)</button>' +
      '  <label>λ₁:<strong id="v15u4-l1">0.7</strong><input type="range" id="v15u4-s1" min="0" max="1" step="0.05" value="0.7" /></label>' +
      '  <label id="v15u4-w2">λ₂:<strong id="v15u4-l2">0.65</strong><input type="range" id="v15u4-s2" min="0" max="1" step="0.05" value="0.65" /></label>' +
      '  <label id="v15u4-w3">λ₃:<strong id="v15u4-l3">0.6</strong><input type="range" id="v15u4-s3" min="0" max="1" step="0.05" value="0.6" /></label>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v15u4-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v15u4-out');
    const w2 = el.querySelector('#v15u4-w2');
    const w3 = el.querySelector('#v15u4-w3');

    const P0 = [-0.95, -0.68, -0.78];
    const v1 = [1.45, 0.12, 0.14];
    const v2 = [0.24, 0.14, 1.32];
    const v3 = [0.32, 1.24, 0.18];

    function pt3(a, b, c) {
      return [
        P0[0] + a * v1[0] + b * v2[0] + c * v3[0],
        P0[1] + a * v1[1] + b * v2[1] + c * v3[1],
        P0[2] + a * v1[2] + b * v2[2] + c * v3[2]
      ];
    }

    function updateUI() {
      w2.style.opacity = m >= 2 ? '1' : '0.35';
      w3.style.opacity = m >= 3 ? '1' : '0.35';
      const sumL = l1 + (m >= 2 ? l2 : 0) + (m >= 3 ? l3 : 0);
      const verts = Math.pow(2, m);
      const beyondSimplex = m >= 2 && sumL > 1.001;
      out.innerHTML =
        '<span class="tag tag-cyan">' + m + '-hộp: 2^' + m + ' = ' + verts + ' đỉnh</span>' +
        '<span class="tag ' + (beyondSimplex ? 'tag-amber' : 'tag-emerald') + '">Σλᵢ = ' + fmt(sumL, 2) + (beyondSimplex ? ' > 1 (Ngoài đơn hình, VẪN TRONG HỘP!)' : ' ≤ 1 (Nằm trong cả đơn hình & hộp)') + '</span>';
    }

    const orbit = H.createOrbit3D(cvs, 0.65, -0.36, function (o) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, cy = h * 0.54, sc = Math.min(w, h) * 0.34;
      const pr = function (p) { return o.project(p[0], p[1], p[2], cx, cy, sc); };

      const p000 = pr(pt3(0, 0, 0));
      const p100 = pr(pt3(1, 0, 0));
      const p010 = pr(pt3(0, 1, 0));
      const p110 = pr(pt3(1, 1, 0));
      const p001 = pr(pt3(0, 0, 1));
      const p101 = pr(pt3(1, 0, 1));
      const p011 = pr(pt3(0, 1, 1));
      const p111 = pr(pt3(1, 1, 1));

      if (m === 1) {
        ctx.strokeStyle = pal.gold; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(p000.x, p000.y); ctx.lineTo(p100.x, p100.y); ctx.stroke();
        H.drawDot(ctx, p000.x, p000.y, 4.5, pal.text, 'P0', pal, -24, 12);
        H.drawDot(ctx, p100.x, p100.y, 4.5, pal.gold, 'P1', pal, 8, 6);
      } else if (m === 2) {
        drawFacesSorted3D(ctx, [
          { pts: [p000, p100, p110, p010], z: avgZ([p000, p100, p110, p010]), fill: pal.cyanSoft, stroke: pal.cyan, lw: 1.8 }
        ]);
        // Dashed simplex boundary diagonal P1-P2
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.gold; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(p100.x, p100.y); ctx.lineTo(p010.x, p010.y); ctx.stroke();
        ctx.restore();
        [p000, p100, p010, p110].forEach(function (pt, idx) {
          H.drawDot(ctx, pt.x, pt.y, 4, idx === 0 ? pal.text : pal.cyan, idx === 0 ? 'P0' : '', pal, -22, 12);
        });
      } else {
        const faces = [
          [p000, p100, p110, p010], [p001, p101, p111, p011],
          [p000, p100, p101, p001], [p010, p110, p111, p011],
          [p000, p010, p011, p001], [p100, p110, p111, p101]
        ].map(function (pts) {
          return { pts: pts, z: avgZ(pts), fill: pal.cyanSoft, stroke: pal.cyan, lw: 1.4 };
        });
        drawFacesSorted3D(ctx, faces);
        [p000, p100, p010, p110, p001, p101, p011, p111].forEach(function (pt, idx) {
          H.drawDot(ctx, pt.x, pt.y, 3.6, idx === 0 ? pal.text : pal.cyan, idx === 0 ? 'P0' : '', pal, -22, 12);
        });
      }

      // Draw component path from P0 to M
      const q1 = pr(pt3(l1, 0, 0));
      const q2 = pr(pt3(l1, m >= 2 ? l2 : 0, 0));
      const q3 = pr(pt3(l1, m >= 2 ? l2 : 0, m >= 3 ? l3 : 0));

      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.gold; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p000.x, p000.y); ctx.lineTo(q1.x, q1.y);
      if (m >= 2) ctx.lineTo(q2.x, q2.y);
      if (m >= 3) ctx.lineTo(q3.x, q3.y);
      ctx.stroke();
      ctx.restore();

      H.drawArrow(ctx, p000.x, p000.y, q3.x, q3.y, pal.emerald, 2.4);
      H.drawDot(ctx, q3.x, q3.y, 6, pal.emerald, 'M', pal, 10, -8);
    });

    el.querySelectorAll('[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        m = Number(b.dataset.m);
        el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === b); });
        updateUI(); orbit.redraw();
      });
    });
    el.querySelector('#v15u4-s1').addEventListener('input', function (e) { l1 = Number(e.target.value); el.querySelector('#v15u4-l1').textContent = fmt(l1, 2); updateUI(); orbit.redraw(); });
    el.querySelector('#v15u4-s2').addEventListener('input', function (e) { l2 = Number(e.target.value); el.querySelector('#v15u4-l2').textContent = fmt(l2, 2); updateUI(); orbit.redraw(); });
    el.querySelector('#v15u4-s3').addEventListener('input', function (e) { l3 = Number(e.target.value); el.querySelector('#v15u4-l3').textContent = fmt(l3, 2); updateUI(); orbit.redraw(); });

    updateUI();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     13. vis-1.6-u1: Ánh xạ afin M'N' = φ(MN) (Split 2-Panel)
     ========================================================= */
  V['vis-1.6-u1'] = function (el, H) {
    const M = { x: -1.3, y: -0.7 };
    let N = { x: 1.3, y: 1.1 };
    // Linear part phi(u) = B*u, translation b = (0.35, -0.25)
    let singular = false;
    let layout = { cxL: 140, cyL: 118, cxR: 420, cyR: 118, u: 38, halfW: 280 };

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.6: Ánh xạ afin &amp; Ánh xạ liên kết M\'N\' = φ(MN)</strong><span class="ss-vis-hint">Kéo điểm N ở khung trái (A²) để thấy M\'N\' = φ(MN) và trung điểm I\' luôn được bảo toàn bên khung phải (A\'²)</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-sg="0">Phép biến đổi afin (det B = 1.18 ≠ 0)</button>' +
      '  <button class="seg-btn" data-sg="1">Ánh xạ afin suy biến (chiếu, det B = 0)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v16u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v16u1-out');

    function phi(ux, uy) {
      if (singular) return { x: 0.9 * ux + 0.45 * uy, y: 0.4 * ux + 0.2 * uy };
      return { x: 1.05 * ux - 0.45 * uy, y: 0.35 * ux + 0.95 * uy };
    }
    function fMap(pt) {
      const p = phi(pt.x, pt.y);
      return { x: p.x + 0.3, y: p.y - 0.2 };
    }

    function drawSubGrid(ctx, x0, subW, h, cx, cy, u, pal) {
      ctx.save();
      ctx.beginPath(); ctx.rect(x0, 0, subW, h); ctx.clip();
      ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
      for (let x = cx; x < x0 + subW; x += u) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let x = cx - u; x > x0; x -= u) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = cy; y < h; y += u) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + subW, y); ctx.stroke(); }
      for (let y = cy - u; y > 0; y -= u) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + subW, y); ctx.stroke(); }
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(x0, cy); ctx.lineTo(x0 + subW, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
      ctx.restore();
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      const halfW = w * 0.5;
      const u = Math.min(38, Math.max(22, halfW / 7.2));
      layout = { cxL: halfW * 0.5, cyL: h * 0.56, cxR: halfW + halfW * 0.5, cyR: h * 0.56, u: u, halfW: halfW };

      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, w, h);
      drawSubGrid(ctx, 0, halfW - 2, h, layout.cxL, layout.cyL, u, pal);
      drawSubGrid(ctx, halfW + 2, halfW - 2, h, layout.cxR, layout.cyR, u, pal);

      // Center divider
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, h); ctx.stroke();
      drawLabelPill(ctx, 'A² (nguồn)', 10, 18, pal.gold, pal.bg);
      drawLabelPill(ctx, "A'² (ảnh)", halfW + 10, 18, pal.cyan, pal.bg);
      drawLabelPill(ctx, 'f →', halfW - 12, h * 0.52, pal.emerald, pal.bg);

      const toL = function (p) { return { x: layout.cxL + p.x * u, y: layout.cyL - p.y * u }; };
      const toR = function (p) { return { x: layout.cxR + p.x * u, y: layout.cyR - p.y * u }; };

      const I = { x: (M.x + N.x) / 2, y: (M.y + N.y) / 2 };
      const M2 = fMap(M), N2 = fMap(N), I2 = fMap(I);

      const sM = toL(M), sN = toL(N), sI = toL(I);
      const sM2 = toR(M2), sN2 = toR(N2), sI2 = toR(I2);

      // Left panel
      H.drawArrow(ctx, sM.x, sM.y, sN.x, sN.y, pal.gold, 2.8);
      H.drawDot(ctx, sM.x, sM.y, 5, pal.text, 'M', pal, -18, 14);
      H.drawDot(ctx, sI.x, sI.y, 4.5, pal.cyan, 'I', pal, -14, -10);
      drawDragRing(ctx, sN.x, sN.y, 6, pal.gold);
      H.drawDot(ctx, sN.x, sN.y, 6, pal.gold, 'N', pal, 9, -8);

      // Right panel
      if (singular) {
        // Show collapsed image line
        const pL1 = toR(fMap({ x: -3, y: -1 })), pL2 = toR(fMap({ x: 3, y: 1 }));
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.rose; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(pL1.x, pL1.y); ctx.lineTo(pL2.x, pL2.y); ctx.stroke();
        ctx.restore();
      }
      H.drawArrow(ctx, sM2.x, sM2.y, sN2.x, sN2.y, singular ? pal.rose : pal.emerald, 2.8);
      H.drawDot(ctx, sM2.x, sM2.y, 5, pal.text, "M'", pal, -20, 14);
      H.drawDot(ctx, sI2.x, sI2.y, 4.5, pal.cyan, "I'", pal, -16, -10);
      H.drawDot(ctx, sN2.x, sN2.y, 5.5, singular ? pal.rose : pal.emerald, "N'", pal, 8, -8);

      const mn = { x: N.x - M.x, y: N.y - M.y };
      const mn2 = phi(mn.x, mn.y);
      out.innerHTML =
        '<span class="tag tag-amber">MN = (' + fmt(mn.x, 1) + ', ' + fmt(mn.y, 1) + ')</span>' +
        '<span class="tag ' + (singular ? 'tag-rose' : 'tag-emerald') + '">M\'N\' = φ(MN) = (' + fmt(mn2.x, 2) + ', ' + fmt(mn2.y, 2) + ')</span>' +
        '<span>Trung điểm I\' = (M\'+N\')/2 bảo toàn tuyệt đối ✓</span>';
    }

    const unbind = H.bindDrag2D(
      cvs,
      function () {
        const sN = { x: layout.cxL + N.x * layout.u, y: layout.cyL - N.y * layout.u };
        return [{ id: 'N', x: sN.x, y: sN.y }];
      },
      function (id, px, py) {
        const gx = (px - layout.cxL) / layout.u;
        const gy = (layout.cyL - py) / layout.u;
        const maxX = (layout.halfW * 0.44) / layout.u;
        N.x = clamp(Math.round(gx * 10) / 10, -maxX, maxX);
        N.y = clamp(Math.round(gy * 10) / 10, -2.0, 2.0);
        draw();
      }
    );

    el.querySelectorAll('[data-sg]').forEach(function (b) {
      b.addEventListener('click', function () {
        singular = b.dataset.sg === '1';
        el.querySelectorAll('[data-sg]').forEach(function (x) { x.classList.toggle('active', x === b); });
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     14. vis-1.6-u3: Dựng Phép Afin duy nhất từ 3 điểm độc lập
     ========================================================= */
  V['vis-1.6-u3'] = function (el, H) {
    const Ap = { x: 0.4, y: -0.6 };
    const Bp = { x: 2.4, y: 0.2 };
    let Cp = { x: 0.9, y: 1.5 };
    let layout = { cxR: 340, cyR: 138, u: 44, w: 560, h: 225 };

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.6: Dựng Phép Afin duy nhất từ 3 cặp điểm A→A\', B→B\', C→C\'</strong><span class="ss-vis-hint">Kéo đỉnh C\' bên phải — thử kéo C\' nằm đúng trên đường thẳng A\'B\' để thấy det B = 0!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="btn btn-sm btn-ghost" id="v16u3-col">Ép C\' thẳng hàng A\'B\' (det B = 0)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v16u3-rst">Khôi phục C\'</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v16u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v16u3-out');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      const u = Math.min(46, Math.max(28, w / 12.5));
      layout = { cxR: w * 0.56, cyR: h * 0.64, u: u, w: w, h: h };
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, w, h);

      // Left side: Source canonical triangle A(0,0), B(1,0), C(0,1)
      const cxL = w * 0.14, cyL = h * 0.72, uL = Math.min(82, w * 0.18);
      const sA = { x: cxL, y: cyL };
      const sB = { x: cxL + uL, y: cyL };
      const sC = { x: cxL, y: cyL - uL };

      ctx.beginPath();
      ctx.moveTo(sA.x, sA.y); ctx.lineTo(sB.x, sB.y); ctx.lineTo(sC.x, sC.y); ctx.closePath();
      ctx.fillStyle = pal.goldSoft; ctx.fill();
      ctx.strokeStyle = pal.gold; ctx.lineWidth = 2; ctx.stroke();
      H.drawDot(ctx, sA.x, sA.y, 4.5, pal.gold, 'A(0,0)', pal, -38, 16);
      H.drawDot(ctx, sB.x, sB.y, 4.5, pal.gold, 'B(1,0)', pal, -8, 16);
      H.drawDot(ctx, sC.x, sC.y, 4.5, pal.gold, 'C(0,1)', pal, -14, -10);

      // Divider arrow
      const divX = w * 0.39;
      H.drawArrow(ctx, divX - 24, h * 0.50, divX + 18, h * 0.50, pal.muted, 2);
      drawLabelPill(ctx, 'f(x)=Bx+b', divX - 30, h * 0.50 - 12, pal.cyan, pal.bg);

      // Right side: Target plane
      const toR = function (p) { return { x: layout.cxR + p.x * u, y: layout.cyR - p.y * u }; };
      const pA = toR(Ap), pB = toR(Bp), pC = toR(Cp);

      // Matrix B columns = [A'B', A'C']
      const b11 = Bp.x - Ap.x, b21 = Bp.y - Ap.y;
      const b12 = Cp.x - Ap.x, b22 = Cp.y - Ap.y;
      const detB = b11 * b22 - b12 * b21;
      const deg = Math.abs(detB) < 0.12;

      // Dashed collinear trap line A'B'
      const L1 = toR({ x: Ap.x - b11 * 1.2, y: Ap.y - b21 * 1.2 });
      const L2 = toR({ x: Ap.x + b11 * 2.2, y: Ap.y + b21 * 2.2 });
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = deg ? pal.rose : pal.axis; ctx.lineWidth = deg ? 2 : 1.2;
      ctx.beginPath(); ctx.moveTo(L1.x, L1.y); ctx.lineTo(L2.x, L2.y); ctx.stroke();
      ctx.restore();

      // Target triangle + interior median grid showing collapse
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y); ctx.lineTo(pB.x, pB.y); ctx.lineTo(pC.x, pC.y); ctx.closePath();
      ctx.fillStyle = deg ? pal.roseSoft : pal.cyanSoft; ctx.fill();
      ctx.strokeStyle = deg ? pal.rose : pal.cyan; ctx.lineWidth = 2.2; ctx.stroke();

      H.drawArrow(ctx, pA.x, pA.y, pB.x, pB.y, pal.cyan, 2.2);
      H.drawArrow(ctx, pA.x, pA.y, pC.x, pC.y, deg ? pal.rose : pal.emerald, 2.4);

      H.drawDot(ctx, pA.x, pA.y, 4.5, pal.cyan, "A'", pal, -20, 14);
      H.drawDot(ctx, pB.x, pB.y, 4.5, pal.cyan, "B'", pal, 8, 6);
      drawDragRing(ctx, pC.x, pC.y, 6.5, deg ? pal.rose : pal.emerald);
      H.drawDot(ctx, pC.x, pC.y, 6.5, deg ? pal.rose : pal.emerald, "C'", pal, 10, -8);

      // Matrix readout card on canvas top-right
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.muted;
      ctx.fillText('B = [' + fmt(b11, 1) + '  ' + fmt(b12, 1) + ' ; ' + fmt(b21, 1) + '  ' + fmt(b22, 1) + ']', w * 0.48, 22);

      if (deg) {
        out.innerHTML =
          '<span class="tag tag-rose">det B = 0.00 (Bẫy: A\', B\', C\' thẳng hàng → KHÔNG song ánh!)</span>' +
          '<span>Ảnh bị bẹp thành 1 đường thẳng — không phải phép biến đổi afin!</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-emerald">det B = ' + fmt(detB, 2) + ' ≠ 0 → Duy nhất 1 phép biến đổi afin ✓</span>' +
          '<span>Cột 1 của B = A\'B\', Cột 2 = A\'C\', [b] = A\'</span>';
      }
    }

    const unbind = H.bindDrag2D(
      cvs,
      function () {
        const pC = { x: layout.cxR + Cp.x * layout.u, y: layout.cyR - Cp.y * layout.u };
        return [{ id: 'Cp', x: pC.x, y: pC.y }];
      },
      function (id, px, py) {
        let nx = (px - layout.cxR) / layout.u;
        let ny = (layout.cyR - py) / layout.u;
        nx = clamp(nx, -0.4, (layout.w - layout.cxR - 22) / layout.u);
        ny = clamp(ny, -1.5, 2.2);
        // Gentle magnetic snap to line A'B' when very close
        const vx = Bp.x - Ap.x, vy = Bp.y - Ap.y, len = Math.hypot(vx, vy) || 1;
        const dist = Math.abs((nx - Ap.x) * vy - (ny - Ap.y) * vx) / len;
        if (dist < 0.10) {
          const t = ((nx - Ap.x) * vx + (ny - Ap.y) * vy) / (len * len);
          nx = Ap.x + t * vx;
          ny = Ap.y + t * vy;
        }
        Cp.x = Math.round(nx * 20) / 20;
        Cp.y = Math.round(ny * 20) / 20;
        draw();
      }
    );

    el.querySelector('#v16u3-col').addEventListener('click', function () {
      Cp = { x: 1.4, y: -0.2 }; // Exact midpoint of A'(0.4,-0.6) and B'(2.4,0.2)
      draw();
    });
    el.querySelector('#v16u3-rst').addEventListener('click', function () {
      Cp = { x: 0.9, y: 1.5 };
      draw();
    });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     15. vis-1.7-u1: Máy thử Bất biến Afin (Biến dạng trực tiếp)
     ========================================================= */
  V['vis-1.7-u1'] = function (el, H) {
    let sVal = 0.55;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.7: Máy thử Bất biến Afin (Biến dạng trực tiếp)</strong><span class="ss-vis-hint">Trượt s để áp dụng phép trượt &amp; co giãn afin lên đường tròn, góc 90°, song song và trọng tâm</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Biến dạng afin s = <strong id="v17u1-s">0.55</strong><input type="range" id="v17u1-ss" min="0" max="1.4" step="0.05" value="0.55" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v17u1-zero">Nguyên bản (s = 0)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v17u1-max">Biến dạng mạnh (s = 1.2)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v17u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v17u1-out');
    const slider = el.querySelector('#v17u1-ss');
    const sLbl = el.querySelector('#v17u1-s');

    function draw() {
      const pal = H.getThemePalette();
      const st = H.setupHiDPICanvas(cvs, 225);
      const ctx = st.ctx, w = st.w, h = st.h;
      ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, w, h);

      const u = Math.min(34, Math.max(21, w / 16.5));
      const cx = w * 0.5, cy = h * 0.54;
      const sx = 1 + 0.28 * sVal;
      const sh = 0.52 * sVal;
      const sy = 1 - 0.16 * sVal;
      const T = function (x, y) {
        const tx = sx * x + sh * y;
        const ty = sy * y;
        return { x: cx + tx * u, y: cy - ty * u };
      };
      const deformed = sVal > 0.02;

      // 1. Left motif: Circle + Square (with right angle) + Parallel rails
      const cCenter = [-4.2, 0.2], R = 1.25;
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const pt = T(cCenter[0] + R * Math.cos(a), cCenter[1] + R * Math.sin(a));
        if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.fillStyle = deformed ? pal.roseSoft : pal.cyanSoft; ctx.fill();
      ctx.strokeStyle = deformed ? pal.rose : pal.cyan; ctx.lineWidth = 2.2; ctx.stroke();

      // Square next to circle at x in [-2.2, -0.2], y in [-1.0, 1.0]
      const sq = [T(-2.1, -1.0), T(-0.2, -1.0), T(-0.2, 0.9), T(-2.1, 0.9)];
      ctx.beginPath();
      sq.forEach(function (p, i) { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.closePath();
      ctx.fillStyle = pal.goldSoft; ctx.fill();
      ctx.strokeStyle = pal.gold; ctx.lineWidth = 1.8; ctx.stroke();

      // Parallel pair highlight (top & bottom edges of square extended)
      const p1a = T(-2.4, -1.55), p1b = T(-0.1, -1.55);
      const p2a = T(-2.4, -2.05), p2b = T(-0.1, -2.05);
      ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(p1a.x, p1a.y); ctx.lineTo(p1b.x, p1b.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(p2a.x, p2a.y); ctx.lineTo(p2b.x, p2b.y); ctx.stroke();

      // Angle at bottom-left corner of square
      const vX = { x: sq[1].x - sq[0].x, y: sq[1].y - sq[0].y };
      const vY = { x: sq[3].x - sq[0].x, y: sq[3].y - sq[0].y };
      const cosAng = (vX.x * vY.x + vX.y * vY.y) / ((Math.hypot(vX.x, vX.y) || 1) * (Math.hypot(vY.x, vY.y) || 1));
      const angDeg = Math.acos(clamp(cosAng, -1, 1)) * 180 / Math.PI;
      H.drawRightAngle(ctx, sq[0].x, sq[0].y, vX.x, vX.y, vY.x, vY.y, 13, deformed ? pal.rose : pal.emerald);

      // 2. Right motif: Triangle with 3 medians, midpoints & centroid G
      const A = [1.4, -1.2], B = [4.6, -1.2], C = [2.6, 1.8];
      const Mbc = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
      const Mca = [(C[0] + A[0]) / 2, (C[1] + A[1]) / 2];
      const Mab = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];

      const tA = T(A[0], A[1]), tB = T(B[0], B[1]), tC = T(C[0], C[1]);
      const tMbc = T(Mbc[0], Mbc[1]), tMca = T(Mca[0], Mca[1]), tMab = T(Mab[0], Mab[1]), tG = T(G[0], G[1]);

      ctx.beginPath(); ctx.moveTo(tA.x, tA.y); ctx.lineTo(tB.x, tB.y); ctx.lineTo(tC.x, tC.y); ctx.closePath();
      ctx.fillStyle = pal.emeraldSoft; ctx.fill();
      ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2; ctx.stroke();

      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = pal.emerald; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(tA.x, tA.y); ctx.lineTo(tMbc.x, tMbc.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tB.x, tB.y); ctx.lineTo(tMca.x, tMca.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tC.x, tC.y); ctx.lineTo(tMab.x, tMab.y); ctx.stroke();
      ctx.restore();

      H.drawDot(ctx, tMbc.x, tMbc.y, 3.5, pal.cyan, '', pal);
      H.drawDot(ctx, tMca.x, tMca.y, 3.5, pal.cyan, '', pal);
      H.drawDot(ctx, tMab.x, tMab.y, 3.5, pal.cyan, '', pal);
      H.drawDot(ctx, tG.x, tG.y, 5.5, pal.emerald, 'G', pal, 8, -6);

      // Compact labels
      const cLbl = T(cCenter[0], cCenter[1] + R + 0.35);
      drawLabelPill(ctx, deformed ? 'Elip (méo!)' : 'Đường tròn', cLbl.x - 32, cLbl.y, deformed ? pal.rose : pal.cyan, pal.bg);
      drawLabelPill(ctx, Math.round(angDeg) + '°', sq[0].x + 18, sq[0].y - 16, deformed ? pal.rose : pal.emerald, pal.bg);
      drawLabelPill(ctx, 'Song song ✓', p1a.x + 6, p2a.y + 14, pal.emerald, pal.bg);

      if (!deformed) {
        out.innerHTML =
          '<span class="tag tag-cyan">Nguyên bản (s = 0)</span>' +
          '<span>Trượt s > 0 để thấy góc 90° &amp; đường tròn bị phá vỡ, còn song song &amp; trọng tâm giữ nguyên!</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-emerald">Còn nguyên: Song song, Trung điểm, Trọng tâm G</span>' +
          '<span class="tag tag-rose">Bị phá vỡ: Góc 90° → ' + Math.round(angDeg) + '°, Đường tròn → Elip</span>';
      }
    }

    slider.addEventListener('input', function (e) { sVal = Number(e.target.value); sLbl.textContent = fmt(sVal, 2); draw(); });
    el.querySelector('#v17u1-zero').addEventListener('click', function () { sVal = 0; slider.value = 0; sLbl.textContent = '0.00'; draw(); });
    el.querySelector('#v17u1-max').addEventListener('click', function () { sVal = 1.2; slider.value = 1.2; sLbl.textContent = '1.20'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     16. vis-1.7-u3: Tại sao tập Phép vị tự KHÔNG lập thành nhóm?
     ========================================================= */
  V['vis-1.7-u3'] = function (el, H) {
    let k1 = 1.4;
    const k2 = 0.5;
    const O1 = { x: -3.2, y: -0.6 };
    const O2 = { x: 1.4, y: 0.4 };
    const tri = [{ x: -2.0, y: -1.1 }, { x: -0.7, y: -1.0 }, { x: -1.5, y: 0.3 }];

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.7: Tại sao tập Phép vị tự KHÔNG lập thành nhóm?</strong><span class="ss-vis-hint">Hợp thành H(O₂, k₂=0.5) ∘ H(O₁, k₁) — bấm đặt bẫy k₁·k₂ = 1 để thấy kết quả biến thành phép TỊNH TIẾN!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Tỉ số k₁ = <strong id="v17u3-k">1.4</strong> (k₂ = 0.5)<input type="range" id="v17u3-sk" min="0.5" max="2.0" step="0.1" value="1.4" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v17u3-trap">Đặt bẫy k₁·k₂ = 1</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v17u3-norm">Thử k₁ = 1.4</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v17u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v17u3-out');
    const slider = el.querySelector('#v17u3-sk');
    const kLbl = el.querySelector('#v17u3-k');

    function hom(P, O, k) {
      return { x: O.x + k * (P.x - O.x), y: O.y + k * (P.y - O.y) };
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      const u = Math.min(40, Math.max(24, w / 13.5));
      const cx = w * 0.46, cy = h * 0.58;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);

      const scr = function (p) { return { x: cx + p.x * u, y: cy - p.y * u }; };
      const prod = k1 * k2;
      const isTrans = Math.abs(prod - 1) < 0.015;

      const t1 = tri.map(function (P) { return hom(P, O1, k1); });
      const t2 = t1.map(function (P) { return hom(P, O2, k2); });

      function drawPoly(pts, fill, stroke, dash, labels) {
        ctx.save();
        if (dash) ctx.setLineDash([4, 3]);
        ctx.beginPath();
        pts.forEach(function (P, i) { const p = scr(P); if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        ctx.strokeStyle = stroke; ctx.lineWidth = dash ? 1.4 : 2.2; ctx.stroke();
        ctx.restore();
        if (labels) {
          pts.forEach(function (P, i) { const p = scr(P); H.drawDot(ctx, p.x, p.y, 3.8, stroke, labels[i], pal, 6, -5); });
        }
      }

      // Intermediate image dashed
      drawPoly(t1, null, pal.muted, true, null);
      // Original triangle
      drawPoly(tri, pal.goldSoft, pal.gold, false, ['A', 'B', 'C']);
      // Final image
      drawPoly(t2, isTrans ? pal.roseSoft : pal.cyanSoft, isTrans ? pal.rose : pal.cyan, false, ["A''", "B''", "C''"]);

      const sO1 = scr(O1), sO2 = scr(O2);
      H.drawDot(ctx, sO1.x, sO1.y, 4.5, pal.gold, 'O1', pal, -22, 14);
      H.drawDot(ctx, sO2.x, sO2.y, 4.5, pal.cyan, 'O2', pal, 8, -8);

      if (isTrans) {
        // Pure translation: draw parallel equal displacement arrows A->A'', B->B'', C->C''
        for (let i = 0; i < 3; i++) {
          const a = scr(tri[i]), b = scr(t2[i]);
          H.drawArrow(ctx, a.x, a.y, b.x, b.y, pal.rose, 2.4);
        }
        const vx = (1 - k2) * (O2.x - O1.x), vy = (1 - k2) * (O2.y - O1.y);
        drawLabelPill(ctx, '3 vectơ // bằng nhau (Tịnh tiến!)', cx - 60, 22, pal.rose, pal.bg);
        out.innerHTML =
          '<span class="tag tag-rose">k₁·k₂ = 1.00 → PHÉP TỊNH TIẾN v = (' + fmt(vx, 1) + ', ' + fmt(vy, 1) + ') ≠ 0</span>' +
          '<span>Không có tâm vị tự ⇒ Tập phép vị tự KHÔNG đóng kín (KHÔNG là nhóm)!</span>';
      } else {
        // Fixed homothety center O*
        const ox = ((1 - k2) * O2.x + k2 * (1 - k1) * O1.x) / (1 - prod);
        const oy = ((1 - k2) * O2.y + k2 * (1 - k1) * O1.y) / (1 - prod);
        const sOs = scr({ x: ox, y: oy });
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.emerald; ctx.lineWidth = 1.3;
        for (let i = 0; i < 3; i++) {
          const p0 = scr(tri[i]), p2 = scr(t2[i]);
          ctx.beginPath(); ctx.moveTo(sOs.x, sOs.y); ctx.lineTo(p0.x, p0.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        }
        ctx.restore();
        if (sOs.x > -20 && sOs.x < w + 20 && sOs.y > -20 && sOs.y < h + 20) {
          H.drawDot(ctx, sOs.x, sOs.y, 6, pal.emerald, 'Tâm O*', pal, 9, -6);
        }
        out.innerHTML =
          '<span class="tag tag-emerald">k₁·k₂ = ' + fmt(prod, 2) + ' ≠ 1 → Phép vị tự tâm O*, tỉ số ' + fmt(prod, 2) + '</span>' +
          '<span>Các đường AA\'\', BB\'\', CC\'\' đồng quy tại tâm O*</span>';
      }
    }

    slider.addEventListener('input', function (e) { k1 = Number(e.target.value); kLbl.textContent = fmt(k1, 1); draw(); });
    el.querySelector('#v17u3-trap').addEventListener('click', function () { k1 = 2.0; slider.value = 2.0; kLbl.textContent = '2.0'; draw(); });
    el.querySelector('#v17u3-norm').addEventListener('click', function () { k1 = 1.4; slider.value = 1.4; kLbl.textContent = '1.4'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     17. vis-1.8-u1: Phòng thí nghiệm Ma trận đối xứng A (Conics)
     ========================================================= */
  V['vis-1.8-u1'] = function (el, H) {
    let a11 = 1.0, a12 = 0.5, a22 = 1.0;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.8: Phòng thí nghiệm Ma trận đối xứng A (a₁₁x² + 2a₁₂xy + a₂₂y² = 1)</strong><span class="ss-vis-hint">Trượt a₁₁, a₁₂ (= ½ hệ số xy), a₂₂ để quan sát dạng conic đổi theo dấu định thức det A</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>a₁₁:<strong id="v18u1-11">1.00</strong><input type="range" id="v18u1-s11" min="-2" max="2.5" step="0.25" value="1" /></label>' +
      '  <label>a₁₂ (½xy):<strong id="v18u1-12">0.50</strong><input type="range" id="v18u1-s12" min="-2" max="2" step="0.25" value="0.5" /></label>' +
      '  <label>a₂₂:<strong id="v18u1-22">1.00</strong><input type="range" id="v18u1-s22" min="-2" max="2.5" step="0.25" value="1" /></label>' +
      '  <button class="btn btn-sm btn-ghost" data-pr="1,0.5,1">Elip</button>' +
      '  <button class="btn btn-sm btn-ghost" data-pr="1,0.5,-1">Hypebol</button>' +
      '  <button class="btn btn-sm btn-ghost" data-pr="1,1,1">Song song (det=0)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v18u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v18u1-out');
    const s11 = el.querySelector('#v18u1-s11'), s12 = el.querySelector('#v18u1-s12'), s22 = el.querySelector('#v18u1-s22');
    const l11 = el.querySelector('#v18u1-11'), l12 = el.querySelector('#v18u1-12'), l22 = el.querySelector('#v18u1-22');

    function fVal(x, y) {
      return a11 * x * x + 2 * a12 * x * y + a22 * y * y - 1;
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      const u = Math.min(42, Math.max(26, w / 12));
      const cx = w * 0.56, cy = h * 0.52;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);

      const detA = a11 * a22 - a12 * a12;
      const trA = a11 + a22;
      let kind = '', tagCls = 'tag-emerald', curveCol = pal.emerald;
      if (Math.abs(a11) < 1e-6 && Math.abs(a12) < 1e-6 && Math.abs(a22) < 1e-6) {
        kind = 'Phương trình vô nghiệm (0 = 1)'; tagCls = 'tag-rose'; curveCol = pal.rose;
      } else if (detA > 0.01) {
        if (trA > 0) { kind = 'ELIP thực (det A > 0)'; tagCls = 'tag-emerald'; curveCol = pal.emerald; }
        else { kind = 'Elip ẢO (rỗng trong R², det A > 0, tr < 0)'; tagCls = 'tag-rose'; curveCol = pal.rose; }
      } else if (detA < -0.01) {
        kind = 'HYPEBOL (det A < 0)'; tagCls = 'tag-cyan'; curveCol = pal.cyan;
      } else {
        if (trA > 0.01) { kind = 'Cặp ĐƯỜNG SONG SONG (det A = 0)'; tagCls = 'tag-amber'; curveCol = pal.gold; }
        else { kind = 'Cặp đường song song ẢO (det A = 0, tr < 0)'; tagCls = 'tag-rose'; curveCol = pal.rose; }
      }

      // Marching squares contour extraction for F(x, y) = 0
      const nx = 96, ny = 52;
      const dx = w / nx, dy = h / ny;
      ctx.strokeStyle = curveCol;
      ctx.lineWidth = 2.6;
      ctx.beginPath();

      for (let iy = 0; iy < ny; iy++) {
        const py0 = iy * dy, py1 = (iy + 1) * dy;
        const y0 = (cy - py0) / u, y1 = (cy - py1) / u;
        for (let ix = 0; ix < nx; ix++) {
          const px0 = ix * dx, px1 = (ix + 1) * dx;
          const x0 = (px0 - cx) / u, x1 = (px1 - cx) / u;
          const v00 = fVal(x0, y0), v10 = fVal(x1, y0), v11 = fVal(x1, y1), v01 = fVal(x0, y1);
          const pts = [];
          if ((v00 <= 0) !== (v10 <= 0)) { const t = v00 / (v00 - v10); pts.push([px0 + t * dx, py0]); }
          if ((v10 <= 0) !== (v11 <= 0)) { const t = v10 / (v10 - v11); pts.push([px1, py0 + t * dy]); }
          if ((v11 <= 0) !== (v01 <= 0)) { const t = v11 / (v11 - v01); pts.push([px1 - t * dx, py1]); }
          if ((v01 <= 0) !== (v00 <= 0)) { const t = v01 / (v01 - v00); pts.push([px0, py1 - t * dy]); }
          if (pts.length === 2) {
            ctx.moveTo(pts[0][0], pts[0][1]);
            ctx.lineTo(pts[1][0], pts[1][1]);
          } else if (pts.length === 4) {
            ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]);
            ctx.moveTo(pts[2][0], pts[2][1]); ctx.lineTo(pts[3][0], pts[3][1]);
          }
        }
      }
      ctx.stroke();

      // Draw compact Matrix A badge on top-left
      ctx.fillStyle = pal.bg;
      ctx.fillRect(10, 10, 152, 62);
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(10, 10, 152, 62);
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold;
      ctx.fillText('Ma trận đối xứng A:', 18, 26);
      ctx.fillStyle = pal.text;
      ctx.fillText('⎡ ' + fmt(a11, 2) + '   ' + fmt(a12, 2) + ' ⎤', 22, 44);
      ctx.fillText('⎣ ' + fmt(a12, 2) + '   ' + fmt(a22, 2) + ' ⎦', 22, 62);

      const s2a12 = 2 * a12;
      out.innerHTML =
        '<span class="tag ' + tagCls + '">' + kind + '</span>' +
        '<span class="tag tag-cyan">det A = ' + fmt(detA, 2) + '</span>' +
        '<span>PT: ' + fmt(a11, 2) + 'x² ' + (s2a12 >= 0 ? '+ ' : '− ') + fmt(Math.abs(s2a12), 2) + 'xy ' + (a22 >= 0 ? '+ ' : '− ') + fmt(Math.abs(a22), 2) + 'y² = 1</span>';
    }

    function sync() {
      l11.textContent = fmt(a11, 2); l12.textContent = fmt(a12, 2); l22.textContent = fmt(a22, 2);
      s11.value = a11; s12.value = a12; s22.value = a22;
      draw();
    }
    s11.addEventListener('input', function (e) { a11 = Number(e.target.value); sync(); });
    s12.addEventListener('input', function (e) { a12 = Number(e.target.value); sync(); });
    s22.addEventListener('input', function (e) { a22 = Number(e.target.value); sync(); });
    el.querySelectorAll('[data-pr]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = b.dataset.pr.split(',').map(Number);
        a11 = p[0]; a12 = p[1]; a22 = p[2];
        sync();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     18. vis-1.8-u2: Siêu phẳng kính & Trung điểm dây cung // c
     ========================================================= */
  V['vis-1.8-u2'] = function (el, H) {
    let alphaDeg = 35;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §1.8: Đường kính liên hợp &amp; Trung điểm dây cung song song c</strong><span class="ss-vis-hint">Xoay góc α của vectơ chỉ phương dây cung c trên elip x²/4 + y² = 1 để thấy cả 5 trung điểm thẳng hàng!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Góc α của c = <strong id="v18u2-a">35°</strong><input type="range" id="v18u2-sa" min="0" max="175" step="5" value="35" /></label>' +
      '  <button class="btn btn-sm btn-ghost" data-ag="0">0° (Trục chính)</button>' +
      '  <button class="btn btn-sm btn-ghost" data-ag="45">45° (Chéo)</button>' +
      '  <button class="btn btn-sm btn-ghost" data-ag="90">90° (Trục phụ)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v18u2-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v18u2-out');
    const slider = el.querySelector('#v18u2-sa');
    const aLbl = el.querySelector('#v18u2-a');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      const u = Math.min(72, Math.max(46, w / 8.2));
      const cx = w * 0.5, cy = h * 0.52;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);

      const scr = function (x, y) { return { x: cx + x * u, y: cy - y * u }; };

      // Ellipse x^2/4 + y^2 = 1 => rx = 2u, ry = u
      ctx.beginPath();
      ctx.ellipse(cx, cy, 2 * u, u, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.goldSoft; ctx.fill();
      ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.4; ctx.stroke();

      const rad = (alphaDeg * Math.PI) / 180;
      const c1 = Math.cos(rad), c2 = Math.sin(rad);
      // Conjugate diameter: (c1/4)x + c2*y = 0 => direction (-4*c2, c1)
      const rMax = 1 / Math.sqrt(4 * c2 * c2 + c1 * c1);
      const ux = -4 * c2 * rMax, uy = c1 * rMax; // boundary point on conjugate diameter
      const cAc = (c1 * c1) / 4 + c2 * c2;

      // Draw 5 parallel chords & glowing cyan midpoints
      const frac = [-0.74, -0.37, 0, 0.37, 0.74];
      const mids = [];
      for (let i = 0; i < frac.length; i++) {
        const f = frac[i];
        const mx = f * ux, my = f * uy;
        const tk = Math.sqrt(Math.max(0, (1 - f * f) / cAc));
        const p1 = scr(mx - tk * c1, my - tk * c2);
        const p2 = scr(mx + tk * c1, my + tk * c2);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        mids.push(scr(mx, my));
      }

      // Draw conjugate diameter line extending past ellipse
      const d1 = scr(-1.35 * ux, -1.35 * uy), d2 = scr(1.35 * ux, 1.35 * uy);
      ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(d1.x, d1.y); ctx.lineTo(d2.x, d2.y); ctx.stroke();

      // Draw glowing cyan midpoints
      mids.forEach(function (mp) {
        ctx.beginPath(); ctx.arc(mp.x, mp.y, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = pal.cyanSoft; ctx.fill();
        H.drawDot(ctx, mp.x, mp.y, 4.5, pal.cyan, '', pal);
      });
      H.drawDot(ctx, cx, cy, 5, pal.emerald, 'O(0,0)', pal, 10, 14);

      // Direction vector c indicator in top-left corner
      const icx = 52, icy = 44, clen = 28;
      H.drawArrow(ctx, icx - c1 * clen * 0.5, icy + c2 * clen * 0.5, icx + c1 * clen * 0.5, icy - c2 * clen * 0.5, pal.gold, 2.4);
      drawLabelPill(ctx, 'c', icx + 18, icy - 4, pal.gold, pal.bg);

      const coefX = c1 / 4, coefY = c2;
      out.innerHTML =
        '<span class="tag tag-emerald">Đường kính [c]*(A[x]+[a]) = 0: ' + fmt(coefX, 2) + 'x + ' + fmt(coefY, 2) + 'y = 0</span>' +
        '<span class="tag tag-cyan">Đi qua tâm O &amp; cả 5 trung điểm dây cung // c ✓</span>';
    }

    slider.addEventListener('input', function (e) { alphaDeg = Number(e.target.value); aLbl.textContent = alphaDeg + '°'; draw(); });
    el.querySelectorAll('[data-ag]').forEach(function (b) {
      b.addEventListener('click', function () {
        alphaDeg = Number(b.dataset.ag);
        slider.value = alphaDeg;
        aLbl.textContent = alphaDeg + '°';
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     19. vis-1.8-u4: 3D Hai mặt kẻ bậc hai & 2 họ Đường sinh thẳng
     ========================================================= */
  V['vis-1.8-u4'] = function (el, H) {
    let surf = 'hyp1';
    let uVal = 0.25;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §1.8: Hai mặt kẻ bậc hai &amp; 2 họ Đường sinh thẳng</strong><span class="ss-vis-tag-3d">3D · Kéo xoay</span><span class="ss-vis-hint">Trượt u để quét hai đường thẳng (d) vàng &amp; (d\') lam nằm trọn vẹn trên mặt cong 3D!</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-sf="hyp1">Hypeboloit 1 tầng</button>' +
      '  <button class="seg-btn" data-sf="saddle">Paraboloit Hypebolic (Yên ngựa)</button>' +
      '  <label>Quét đường sinh u = <strong id="v18u4-u">0.25</strong><input type="range" id="v18u4-su" min="0" max="1" step="0.02" value="0.25" /></label>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v18u4-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v18u4-out');
    const slider = el.querySelector('#v18u4-su');
    const uLbl = el.querySelector('#v18u4-u');

    function updateReadout() {
      if (surf === 'hyp1') {
        out.innerHTML =
          '<span class="tag tag-amber">Hypeboloit 1 tầng: x² + y² − z² = 1</span>' +
          '<span class="tag tag-emerald">2 đường sinh thẳng (d) vàng &amp; (d\') lam cắt nhau tại P trên mặt cong!</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-cyan">Paraboloit Hypebolic (Yên ngựa): x² − y² = 2z</span>' +
          '<span class="tag tag-emerald">Phân tích (x−y)(x+y) = 2z sinh ra 2 họ đường thẳng (d) &amp; (d\')!</span>';
      }
    }

    const orbit = H.createOrbit3D(cvs, 0.58, -0.36, function (o) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, cy = h * 0.52, sc = Math.min(w, h) * 0.36;
      const pr = function (x, y, z) { return o.project(x, y, z, cx, cy, sc); };

      if (surf === 'hyp1') {
        // Hyperboloid of 1 sheet: x^2 + z^2 - y^2 = 1 (y is vertical up) scaled by k = 0.65
        const k = 0.64, tMax = 1.35;
        const rule1 = function (th, t) { return pr(k * (Math.cos(th) - t * Math.sin(th)), k * t, k * (Math.sin(th) + t * Math.cos(th))); };
        const rule2 = function (th, t) { return pr(k * (Math.cos(th) + t * Math.sin(th)), k * t, k * (Math.sin(th) - t * Math.cos(th))); };

        // Wireframe ruling mesh
        ctx.lineWidth = 1;
        for (let i = 0; i < 18; i++) {
          const th = (i / 18) * Math.PI * 2;
          const a1 = rule1(th, -tMax), b1 = rule1(th, tMax);
          ctx.strokeStyle = pal.goldSoft;
          ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();

          const a2 = rule2(th, -tMax), b2 = rule2(th, tMax);
          ctx.strokeStyle = pal.cyanSoft;
          ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
        }

        // Waist & top/bottom rings
        [-tMax, 0, tMax].forEach(function (tv) {
          const rad = k * Math.sqrt(1 + tv * tv);
          ctx.strokeStyle = tv === 0 ? pal.axis : pal.grid;
          ctx.lineWidth = tv === 0 ? 1.5 : 1.1;
          ctx.beginPath();
          for (let j = 0; j <= 40; j++) {
            const a = (j / 40) * Math.PI * 2;
            const p = pr(rad * Math.cos(a), k * tv, rad * Math.sin(a));
            if (j === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          }
          ctx.closePath(); ctx.stroke();
        });

        // Active sweeping straight ruling lines (d) & (d') meeting at waist point P(th)
        const thA = uVal * Math.PI * 2;
        const d1a = rule1(thA, -tMax * 1.12), d1b = rule1(thA, tMax * 1.12);
        const d2a = rule2(thA, -tMax * 1.12), d2b = rule2(thA, tMax * 1.12);
        const pInt = rule1(thA, 0);

        ctx.strokeStyle = pal.gold; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(d1a.x, d1a.y); ctx.lineTo(d1b.x, d1b.y); ctx.stroke();
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(d2a.x, d2a.y); ctx.lineTo(d2b.x, d2b.y); ctx.stroke();

        H.drawDot(ctx, d1b.x, d1b.y, 4, pal.gold, '(d)', pal, 6, -4);
        H.drawDot(ctx, d2b.x, d2b.y, 4, pal.cyan, "(d')", pal, 6, -4);
        H.drawDot(ctx, pInt.x, pInt.y, 5.5, pal.emerald, 'P', pal, 8, 4);
      } else {
        // Hyperbolic paraboloid (saddle): y_up = S * (x^2 - z^2) on diamond patch (a, b) in [-R, R]^2
        // Ruling 1 (fixed a): x(t) = a + t, z(t) = t - a, y_up = S * 4 * a * t  (t = b in [-R, R])
        // Ruling 2 (fixed b): x(t) = b + t, z(t) = b - t, y_up = S * 4 * b * t  (t = a in [-R, R])
        const S = 0.42, R = 0.85;
        const sad1 = function (a, t) { return pr(a + t, S * 4 * a * t, t - a); };
        const sad2 = function (b, t) { return pr(b + t, S * 4 * b * t, b - t); };

        // Saddle wireframe mesh from both straight ruling families
        ctx.lineWidth = 1.05;
        for (let i = -6; i <= 6; i++) {
          const v = (i / 6) * R;
          const a1 = sad1(v, -R), b1 = sad1(v, R);
          ctx.strokeStyle = pal.goldSoft;
          ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();

          const a2 = sad2(v, -R), b2 = sad2(v, R);
          ctx.strokeStyle = pal.cyanSoft;
          ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
        }

        // Active sweeping rulings (d) and (d') — P always lies strictly inside [-R, R] on both!
        const aAct = -0.72 + 1.44 * uVal;
        const bAct = 0.62 - 1.24 * uVal;
        const p1a = sad1(aAct, -R * 1.08), p1b = sad1(aAct, R * 1.08);
        const p2a = sad2(bAct, -R * 1.08), p2b = sad2(bAct, R * 1.08);
        const pInt = pr(aAct + bAct, S * 4 * aAct * bAct, bAct - aAct);

        ctx.strokeStyle = pal.gold; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(p1a.x, p1a.y); ctx.lineTo(p1b.x, p1b.y); ctx.stroke();
        ctx.strokeStyle = pal.cyan; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(p2a.x, p2a.y); ctx.lineTo(p2b.x, p2b.y); ctx.stroke();

        H.drawDot(ctx, p1b.x, p1b.y, 4, pal.gold, '(d)', pal, 6, -4);
        H.drawDot(ctx, p2b.x, p2b.y, 4, pal.cyan, "(d')", pal, 6, -4);
        H.drawDot(ctx, pInt.x, pInt.y, 5.5, pal.emerald, 'P', pal, 8, -6);
      }
    });

    el.querySelectorAll('[data-sf]').forEach(function (b) {
      b.addEventListener('click', function () {
        surf = b.dataset.sf;
        el.querySelectorAll('[data-sf]').forEach(function (x) { x.classList.toggle('active', x === b); });
        updateReadout();
        orbit.redraw();
      });
    });
    slider.addEventListener('input', function (e) {
      uVal = Number(e.target.value);
      uLbl.textContent = fmt(uVal, 2);
      orbit.redraw();
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };
})();
