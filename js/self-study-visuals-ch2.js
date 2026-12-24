/* =========================================================
   Chapter II Self-Study Interactive Visual Labs (23 New Models)
   Registers into window.AfinApp.SELF_STUDY_VISUALS
   Contract: fn(el, H) -> { redraw, destroy }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;
  App.SELF_STUDY_VISUALS = App.SELF_STUDY_VISUALS || {};
  const V = App.SELF_STUDY_VISUALS;

  /* ----- Local shared drawing utilities ----- */
  function drawDragRing(ctx, x, y, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function p3(proj, mx, my, mz, cx, cy, sc) {
    // Map math right-handed (mx, my, mz) -> orbit3D (x=mx, y_up=mz, z_depth=my)
    return proj(mx, mz, my, cx, cy, sc);
  }

  function drawPoly2D(ctx, pts, fill, stroke, lw, dash) {
    if (!pts || pts.length < 2) return;
    ctx.save();
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.6; ctx.stroke(); }
    ctx.restore();
  }

  function drawLineSeg(ctx, x1, y1, x2, y2, color, lw, dash) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw || 1.8;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawRightAngle3D(ctx, proj, cx, cy, sc, P, u, v, size, color) {
    const uL = Math.hypot(u[0], u[1], u[2]) || 1;
    const vL = Math.hypot(v[0], v[1], v[2]) || 1;
    const ua = [(u[0] / uL) * size, (u[1] / uL) * size, (u[2] / uL) * size];
    const vb = [(v[0] / vL) * size, (v[1] / vL) * size, (v[2] / vL) * size];
    const q1 = p3(proj, P[0] + ua[0], P[1] + ua[1], P[2] + ua[2], cx, cy, sc);
    const q2 = p3(proj, P[0] + ua[0] + vb[0], P[1] + ua[1] + vb[1], P[2] + ua[2] + vb[2], cx, cy, sc);
    const q3 = p3(proj, P[0] + vb[0], P[1] + vb[1], P[2] + vb[2], cx, cy, sc);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(q1.x, q1.y);
    ctx.lineTo(q2.x, q2.y);
    ctx.lineTo(q3.x, q3.y);
    ctx.stroke();
    ctx.restore();
  }

  function clamp(val, lo, hi) {
    return Math.max(lo, Math.min(hi, val));
  }

  /* =========================================================
     1. vis-2.1-u2 (3D): Tích có hướng a ^ b & Thể tích (a, b, c)
     ========================================================= */
  V['vis-2.1-u2'] = function (el, H) {
    let cz = 1.1;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §2.1: Tích có hướng a ∧ b &amp; Tích hỗn hợp (a, b, c)<span class="ss-vis-tag-3d">3D · Kéo xoay</span></strong><span class="ss-vis-hint">Trượt cao độ c_z để đổi dấu thể tích định hướng (a, b, c)</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Cao độ c_z = <strong id="v21u2-cz">1.1</strong><input type="range" id="v21u2-scz" min="-1.5" max="1.8" step="0.1" value="1.1" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v21u2-flat">Ép đồng phẳng (c_z = 0)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v21u2-flip">Đảo dấu (−c_z)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v21u2-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v21u2-out');
    const lblCz = el.querySelector('#v21u2-cz');
    const rngCz = el.querySelector('#v21u2-scz');

    const a = [1.5, 0.0, 0.0];
    const b = [0.35, 1.2, 0.0];
    const axb = [0.0, 0.0, a[0] * b[1] - a[1] * b[0]]; // (0, 0, 1.8)

    function updateReadout() {
      const S = axb[2];
      const vol = S * cz;
      const isFlat = Math.abs(cz) < 0.02;
      const tagCls = isFlat ? 'tag-amber' : (vol > 0 ? 'tag-emerald' : 'tag-rose');
      const status = isFlat
        ? 'Đồng phẳng (= 0)'
        : (vol > 0 ? 'Tam diện thuận (> 0)' : 'Tam diện nghịch (< 0)');
      out.innerHTML =
        '<span class="tag ' + tagCls + '">(a, b, c) = ' + (vol >= 0 && !isFlat ? '+' : '') + vol.toFixed(2) + ' · ' + status + '</span>' +
        '<span>S đáy = |a ∧ b| = ' + S.toFixed(2) + ' · V = |S·c_z| = ' + Math.abs(vol).toFixed(2) + '</span>';
    }

    const orbit = H.createOrbit3D(cvs, 0.68, -0.44, function (cam) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.48, cy = h * 0.56, sc = Math.min(54, w * 0.11);
      cam.drawAxes3D(ctx, cx, cy, sc, pal, 1.85);

      const c = [0.35, 0.25, cz];
      const P = function (x, y, z) { return p3(cam.project, x, y, z, cx, cy, sc); };
      const add = function (u, v) { return [u[0] + v[0], u[1] + v[1], u[2] + v[2]]; };

      const v0 = [0, 0, 0];
      const vA = a;
      const vB = b;
      const vAB = add(a, b);
      const vC = c;
      const vAC = add(a, c);
      const vBC = add(b, c);
      const vABC = add(vAB, c);

      const pts = [v0, vA, vAB, vB, vC, vAC, vABC, vBC].map(function (pt) {
        return P(pt[0], pt[1], pt[2]);
      });

      const isFlat = Math.abs(cz) < 0.02;
      const boxFill = isFlat ? pal.goldSoft : (cz > 0 ? pal.emeraldSoft : pal.roseSoft);
      const boxEdge = isFlat ? pal.gold : (cz > 0 ? pal.emerald : pal.rose);

      const faceDefs = [
        { idx: [0, 1, 2, 3], fill: pal.goldSoft, stroke: pal.gold, lw: 1.5 }, // Base (a,b)
        { idx: [4, 5, 6, 7], fill: boxFill, stroke: boxEdge, lw: 1.2 },
        { idx: [0, 1, 5, 4], fill: boxFill, stroke: boxEdge, lw: 1.1 },
        { idx: [1, 2, 6, 5], fill: boxFill, stroke: boxEdge, lw: 1.1 },
        { idx: [2, 3, 7, 6], fill: boxFill, stroke: boxEdge, lw: 1.1 },
        { idx: [3, 0, 4, 7], fill: boxFill, stroke: boxEdge, lw: 1.1 }
      ];

      const facesToDraw = isFlat ? [faceDefs[0]] : faceDefs.map(function (f) {
        let zAvg = 0;
        for (let i = 0; i < 4; i++) zAvg += pts[f.idx[i]].z;
        return { def: f, z: zAvg / 4 };
      }).sort(function (f1, f2) { return f2.z - f1.z; }).map(function (o) { return o.def; });

      facesToDraw.forEach(function (f) {
        drawPoly2D(ctx, f.idx.map(function (k) { return pts[k]; }), f.fill, f.stroke, f.lw);
      });

      // Altitude h dropped from tip of c onto base plane z=0
      if (!isFlat) {
        const cFoot = P(c[0], c[1], 0);
        drawLineSeg(ctx, pts[4].x, pts[4].y, cFoot.x, cFoot.y, pal.muted, 1.3, [4, 3]);
        drawRightAngle3D(ctx, cam.project, cx, cy, sc, [c[0], c[1], 0], [0, 0, cz > 0 ? 1 : -1], [-1, 0, 0], 0.16, pal.muted);
      }

      // Vectors a, b, a^b, c
      const pO = pts[0];
      const pG = P(axb[0], axb[1], axb[2]);
      H.drawArrow(ctx, pO.x, pO.y, pts[1].x, pts[1].y, pal.gold, 2.5);
      H.drawArrow(ctx, pO.x, pO.y, pts[3].x, pts[3].y, pal.cyan, 2.5);
      H.drawArrow(ctx, pO.x, pO.y, pG.x, pG.y, pal.violet, 2.4);
      H.drawArrow(ctx, pO.x, pO.y, pts[4].x, pts[4].y, boxEdge, 2.6);

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold; ctx.fillText('a', pts[1].x + 6, pts[1].y + 4);
      ctx.fillStyle = pal.cyan; ctx.fillText('b', pts[3].x + 6, pts[3].y + 4);
      ctx.fillStyle = pal.violet; ctx.fillText('a∧b', pG.x + 6, pG.y - 4);
      ctx.fillStyle = boxEdge; ctx.fillText('c', pts[4].x + 7, pts[4].y + (cz >= 0 ? -5 : 12));
    });

    rngCz.addEventListener('input', function (e) {
      cz = Number(e.target.value);
      lblCz.textContent = cz.toFixed(1);
      updateReadout();
      orbit.redraw();
    });
    el.querySelector('#v21u2-flat').addEventListener('click', function () {
      cz = 0;
      rngCz.value = 0;
      lblCz.textContent = '0.0';
      updateReadout();
      orbit.redraw();
    });
    el.querySelector('#v21u2-flip').addEventListener('click', function () {
      cz = Math.abs(cz) < 0.05 ? -1.1 : clamp(-cz, -1.5, 1.8);
      rngCz.value = cz;
      lblCz.textContent = cz.toFixed(1);
      updateReadout();
      orbit.redraw();
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     2. vis-2.1-u3 (2D): Bẫy a ^ c = b ^ c nhưng a != b!
     ========================================================= */
  V['vis-2.1-u3'] = function (el, H) {
    let t = 0.8;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.1: Bẫy a ∧ c = b ∧ c nhưng a ≠ b!</strong><span class="ss-vis-hint">Trượt t để dịch đầu mút b = a + t·c song song c — diện tích hai hình bình hành luôn bằng nhau!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Tham số t (b = a + t·c): <strong id="v21u3-t">0.8</strong><input type="range" id="v21u3-st" min="-1.5" max="1.5" step="0.1" value="0.8" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v21u3-zero">Đặt t = 0 (a = b)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v21u3-trap">Phản ví dụ t = 1.0</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v21u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v21u3-out');
    const lblT = el.querySelector('#v21u3-t');
    const rngT = el.querySelector('#v21u3-st');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      const u = Math.min(46, (w - 60) / 6.8);
      const cx = w * 0.36, cy = h * 0.78;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);

      const toS = function (x, y) { return { x: cx + x * u, y: cy - y * u }; };

      const cVec = [1.5, 0];
      const aVec = [0.4, 1.6];
      const bVec = [aVec[0] + t * cVec[0], aVec[1]];
      const same = Math.abs(t) < 0.02;

      // Parallel locus line y = 1.6
      const yLine = cy - aVec[1] * u;
      drawLineSeg(ctx, 18, yLine, w - 18, yLine, pal.muted, 1.2, [5, 4]);
      ctx.fillStyle = pal.muted;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText('Quỹ tích b = a + t·c (∥ c)', 22, yLine - 7);

      const pO = toS(0, 0);
      const pC = toS(cVec[0], cVec[1]);
      const pA = toS(aVec[0], aVec[1]);
      const pAC = toS(aVec[0] + cVec[0], aVec[1]);
      const pB = toS(bVec[0], bVec[1]);
      const pBC = toS(bVec[0] + cVec[0], bVec[1]);

      // Parallelogram (a, c)
      drawPoly2D(ctx, [pO, pC, pAC, pA], pal.goldSoft, pal.gold, 1.8);
      // Parallelogram (b, c)
      drawPoly2D(ctx, [pO, pC, pBC, pB], same ? pal.emeraldSoft : pal.cyanSoft, same ? pal.emerald : pal.cyan, 1.8, same ? null : [6, 3]);

      // Common altitude h = 1.6
      const hX = toS(aVec[0], 0);
      drawLineSeg(ctx, pA.x, pA.y, hX.x, hX.y, pal.emerald, 1.4, [3, 3]);
      H.drawRightAngle(ctx, hX.x, hX.y, 1, 0, 0, -1, 9, pal.emerald);
      ctx.fillStyle = pal.emerald;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('h=1.6', hX.x + 6, (pA.y + hX.y) / 2 + 4);

      // Difference vector b - a = t*c
      if (!same) {
        H.drawArrow(ctx, pA.x, pA.y, pB.x, pB.y, pal.violet, 2.2);
        ctx.fillStyle = pal.violet;
        ctx.fillText('t·c', (pA.x + pB.x) / 2 - 8, pA.y - 9);
      }

      // Main vectors
      H.drawArrow(ctx, pO.x, pO.y, pC.x, pC.y, pal.emerald, 2.8);
      H.drawArrow(ctx, pO.x, pO.y, pA.x, pA.y, pal.gold, 2.5);
      H.drawArrow(ctx, pO.x, pO.y, pB.x, pB.y, same ? pal.emerald : pal.rose, 2.5);

      H.drawDot(ctx, pO.x, pO.y, 4, pal.text, 'O', pal, -15, 14);
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.emerald; ctx.fillText('c (đáy = 1.5)', pC.x + 6, pC.y + 15);
      ctx.fillStyle = pal.gold; ctx.fillText('a', pA.x - 14, pA.y - 6);
      if (!same) {
        ctx.fillStyle = pal.rose; ctx.fillText('b', pB.x + 7, pB.y - 6);
      }

      const area = Math.abs(aVec[0] * cVec[1] - aVec[1] * cVec[0]); // 2.40
      out.innerHTML =
        '<span class="tag tag-emerald">|a ∧ c| = |b ∧ c| = ' + area.toFixed(2) + ' (CÙNG ĐÁY &amp; CHIỀU CAO!)</span>' +
        '<span class="tag ' + (same ? 'tag-emerald' : 'tag-rose') + '">' +
        (same ? 't = 0 ⇒ b = a' : 't = ' + t.toFixed(1) + ' ≠ 0 ⇒ b ≠ a (CẤM giản ước c!)') +
        '</span>';
    }

    rngT.addEventListener('input', function (e) {
      t = Number(e.target.value);
      lblT.textContent = t.toFixed(1);
      draw();
    });
    el.querySelector('#v21u3-zero').addEventListener('click', function () {
      t = 0; rngT.value = 0; lblT.textContent = '0.0'; draw();
    });
    el.querySelector('#v21u3-trap').addEventListener('click', function () {
      t = 1.0; rngT.value = 1.0; lblT.textContent = '1.0'; draw();
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     3. vis-2.2-u1 (2D Drag): 4 Tiên đề Tích vô hướng & Cauchy-Schwarz
     ========================================================= */
  V['vis-2.2-u1'] = function (el, H) {
    let ax = 2.2, ay = 0.8;
    let bx = 0.9, by = 1.8;
    let lam = 1.5;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.2: 4 Tiên đề Tích vô hướng &amp; BĐT Cauchy-Schwarz</strong><span class="ss-vis-hint">Kéo trực tiếp đầu mút vectơ a, b trên hình và chỉnh λ để kiểm chứng!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Hệ số λ = <strong id="v22u1-l">1.5</strong><input type="range" id="v22u1-sl" min="-1.5" max="2.0" step="0.5" value="1.5" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v22u1-col">Cùng phương (dấu =)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v22u1-ort">Vuông góc (a·b = 0)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v22u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v22u1-out');
    const lblL = el.querySelector('#v22u1-l');
    const rngL = el.querySelector('#v22u1-sl');

    let view = { cx: 220, cy: 140, u: 38 };

    function toS(x, y) { return { x: view.cx + x * view.u, y: view.cy - y * view.u }; }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      view.u = Math.min(40, (w - 90) / 10.5);
      view.cx = w * 0.36;
      view.cy = h * 0.60;
      H.drawGrid(ctx, w, h, view.cx, view.cy, view.u, pal);

      const pO = toS(0, 0);
      const pA = toS(ax, ay);
      const pB = toS(bx, by);
      const pLA = toS(lam * ax, lam * ay);

      const dot = ax * bx + ay * by;
      const nA = Math.hypot(ax, ay);
      const nB = Math.hypot(bx, by);
      const prod = nA * nB;
      const absDot = Math.abs(dot);
      const isCol = prod > 0.05 && Math.abs(absDot - prod) < 0.06;
      const isOrt = Math.abs(dot) < 0.08;

      // Orthogonal projection of a onto line b
      if (nB > 0.1) {
        const k = dot / (nB * nB);
        const px = k * bx, py = k * by;
        const pProj = toS(px, py);
        drawLineSeg(ctx, pO.x - bx * 60, pO.y + by * 60, pO.x + bx * 60, pO.y - by * 60, pal.grid, 1.2, [4, 4]);
        drawLineSeg(ctx, pA.x, pA.y, pProj.x, pProj.y, pal.muted, 1.3, [4, 3]);
        if (Math.hypot(pA.x - pProj.x, pA.y - pProj.y) > 8) {
          H.drawRightAngle(ctx, pProj.x, pProj.y, bx, -by, pA.x - pProj.x, pA.y - pProj.y, 8, pal.muted);
        }
      }

      // Scaled vector lambda*a
      if (Math.abs(lam - 1) > 0.01 && Math.abs(lam) > 0.01) {
        H.drawArrow(ctx, pO.x, pO.y, pLA.x, pLA.y, pal.violet, 2.0);
        ctx.fillStyle = pal.violet;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('λa', pLA.x + 6, pLA.y - 5);
      }

      // Main vectors a, b
      H.drawArrow(ctx, pO.x, pO.y, pA.x, pA.y, pal.gold, 2.6);
      H.drawArrow(ctx, pO.x, pO.y, pB.x, pB.y, pal.cyan, 2.6);

      drawDragRing(ctx, pA.x, pA.y, pal.gold);
      drawDragRing(ctx, pB.x, pB.y, pal.cyan);
      H.drawDot(ctx, pA.x, pA.y, 6, pal.gold, 'a(' + ax.toFixed(1) + ',' + ay.toFixed(1) + ')', pal, 11, -6);
      H.drawDot(ctx, pB.x, pB.y, 6, pal.cyan, 'b(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')', pal, 11, -6);
      H.drawDot(ctx, pO.x, pO.y, 3.5, pal.text, 'O', pal, -14, 14);

      // Cauchy-Schwarz visual meter in top-right corner
      const boxW = Math.min(185, w * 0.34);
      const bx0 = w - boxW - 12, by0 = 12;
      ctx.save();
      ctx.fillStyle = pal.bg;
      ctx.globalAlpha = 0.88;
      ctx.fillRect(bx0, by0, boxW, 66);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = isCol ? pal.emerald : pal.axis;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(bx0, by0, boxW, 66);

      ctx.fillStyle = pal.text;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('BĐT Cauchy-Schwarz', bx0 + 8, by0 + 16);
      const ratio = prod > 1e-4 ? clamp(absDot / prod, 0, 1) : 0;
      const barW = boxW - 16;
      ctx.fillStyle = pal.grid;
      ctx.fillRect(bx0 + 8, by0 + 25, barW, 10);
      ctx.fillStyle = isCol ? pal.emerald : (isOrt ? pal.violet : pal.cyan);
      ctx.fillRect(bx0 + 8, by0 + 25, barW * ratio, 10);
      ctx.fillStyle = pal.muted;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText('|a·b|=' + absDot.toFixed(2) + ' ≤ |a||b|=' + prod.toFixed(2), bx0 + 8, by0 + 52);
      ctx.restore();

      const lamDot = (lam * ax) * bx + (lam * ay) * by;
      out.innerHTML =
        '<span class="tag ' + (isCol ? 'tag-emerald' : 'tag-cyan') + '">|a·b| = ' + absDot.toFixed(2) + (isCol ? ' = ' : ' ≤ ') + '|a|·|b| = ' + prod.toFixed(2) + '</span>' +
        '<span class="tag tag-amber">(λa)·b = λ(a·b) = ' + lamDot.toFixed(2) + '</span>' +
        '<span>a·a = |a|² = ' + (nA * nA).toFixed(2) + ' ≥ 0</span>';
    }

    const unbind = H.bindDrag2D(cvs, function () {
      const pA = toS(ax, ay), pB = toS(bx, by);
      return [{ id: 'a', x: pA.x, y: pA.y }, { id: 'b', x: pB.x, y: pB.y }];
    }, function (id, sx, sy) {
      const mx = clamp((sx - view.cx) / view.u, -3.5, 4.5);
      const my = clamp((view.cy - sy) / view.u, -2.2, 2.8);
      if (id === 'a') { ax = mx; ay = my; }
      else { bx = mx; by = my; }
      draw();
    });

    rngL.addEventListener('input', function (e) {
      lam = Number(e.target.value);
      lblL.textContent = lam.toFixed(1);
      draw();
    });
    el.querySelector('#v22u1-col').addEventListener('click', function () {
      ax = 2.0; ay = 1.0; bx = 3.0; by = 1.5; draw();
    });
    el.querySelector('#v22u1-ort').addEventListener('click', function () {
      ax = 2.0; ay = 1.0; bx = -1.0; by = 2.0; draw();
    });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     4. vis-2.2-u2 (3D): Phẳng con cảm sinh trong E^3
     ========================================================= */
  V['vis-2.2-u2'] = function (el, H) {
    const presets = [28, 52, 10, 68];
    let presetIdx = 0;
    let tiltDeg = presets[0];

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §2.2: Phẳng con cảm sinh α ⊂ E³ luôn là không gian E²<span class="ss-vis-tag-3d">3D · Kéo xoay</span></strong><span class="ss-vis-hint">Nghiêng mặt phẳng α (không qua O) — đường tròn và tam giác vuông bên trong vẫn nguyên vẹn!</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Góc nghiêng phẳng α: <strong id="v22u2-t">28°</strong><input type="range" id="v22u2-st" min="0" max="75" step="5" value="28" /></label>' +
      '  <button class="btn btn-sm btn-primary" id="v22u2-btn">Nghiêng phẳng α</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v22u2-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v22u2-out');
    const lblT = el.querySelector('#v22u2-t');
    const rngT = el.querySelector('#v22u2-st');

    function updateReadout() {
      out.innerHTML =
        '<span class="tag tag-emerald">∠C = 90.0° · R = 0.85 (Bất biến mọi góc nghiêng!)</span>' +
        '<span>AC² + BC² = AB² = 2.89 · O ∉ α vẫn cảm sinh E²!</span>';
    }

    const orbit = H.createOrbit3D(cvs, 0.72, -0.40, function (cam) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.50, cy = h * 0.56, sc = Math.min(56, w * 0.115);
      cam.drawAxes3D(ctx, cx, cy, sc, pal, 1.75);

      const P = function (v) { return p3(cam.project, v[0], v[1], v[2], cx, cy, sc); };
      const rad = (tiltDeg * Math.PI) / 180;
      const yawP = 0.35; // slight azimuthal twist for rich 3D look

      // Build exact orthonormal frame {u1, u2, n} for tilted plane alpha
      const u1 = [Math.cos(yawP), Math.sin(yawP), 0];
      const vTmp = [-Math.sin(yawP), Math.cos(yawP), 0];
      const u2 = [vTmp[0] * Math.cos(rad), vTmp[1] * Math.cos(rad), Math.sin(rad)];
      const n = [-vTmp[0] * Math.sin(rad), -vTmp[1] * Math.sin(rad), Math.cos(rad)];

      // Center of plane shifted off origin (O not in alpha)
      const C0 = [0.22, 0.12, 0.58];
      const ptOnPlane = function (a, b) {
        return [
          C0[0] + a * u1[0] + b * u2[0],
          C0[1] + a * u1[1] + b * u2[1],
          C0[2] + a * u1[2] + b * u2[2]
        ];
      };

      // Draw translucent plane patch alpha
      const L = 1.45, Wp = 1.25;
      const corners = [
        ptOnPlane(-L, -Wp), ptOnPlane(L, -Wp),
        ptOnPlane(L, Wp), ptOnPlane(-L, Wp)
      ].map(P);
      drawPoly2D(ctx, corners, pal.cyanSoft, pal.cyan, 1.8);

      // Subtle embedded grid on alpha
      for (let g = -1; g <= 1; g += 0.5) {
        const a1 = P(ptOnPlane(g, -Wp)), a2 = P(ptOnPlane(g, Wp));
        drawLineSeg(ctx, a1.x, a1.y, a2.x, a2.y, pal.grid, 1);
        const b1 = P(ptOnPlane(-L, g)), b2 = P(ptOnPlane(L, g));
        drawLineSeg(ctx, b1.x, b1.y, b2.x, b2.y, pal.grid, 1);
      }

      // True Euclidean circle embedded in alpha (R = 0.85)
      const R = 0.85;
      const circPts = [];
      for (let i = 0; i <= 40; i++) {
        const th = (i / 40) * Math.PI * 2;
        circPts.push(P(ptOnPlane(R * Math.cos(th), R * Math.sin(th))));
      }
      drawPoly2D(ctx, circPts, pal.goldSoft, pal.gold, 2.0);

      // Inscribed Thales right triangle ABC inside circle (AB is diameter -> angle C = 90 deg!)
      const A3 = ptOnPlane(-R, 0);
      const B3 = ptOnPlane(R, 0);
      const phiC = 1.05;
      const C3 = ptOnPlane(R * Math.cos(phiC), R * Math.sin(phiC));
      const pA = P(A3), pB = P(B3), pC = P(C3);
      drawPoly2D(ctx, [pA, pB, pC], pal.emeraldSoft, pal.emerald, 2.2);

      // True 3D right angle square at C
      const CA = [A3[0] - C3[0], A3[1] - C3[1], A3[2] - C3[2]];
      const CB = [B3[0] - C3[0], B3[1] - C3[1], B3[2] - C3[2]];
      drawRightAngle3D(ctx, cam.project, cx, cy, sc, C3, CA, CB, 0.20, pal.emerald);

      // Normal vector from C0
      const pC0 = P(C0);
      const pN = P([C0[0] + n[0] * 0.85, C0[1] + n[1] * 0.85, C0[2] + n[2] * 0.85]);
      H.drawArrow(ctx, pC0.x, pC0.y, pN.x, pN.y, pal.rose, 2.0);

      // Origin O clearly off plane
      const pO = P([0, 0, 0]);
      H.drawDot(ctx, pO.x, pO.y, 4, pal.text, 'O ∉ α', pal, -38, 14);
      H.drawDot(ctx, pA.x, pA.y, 4, pal.gold, 'A', pal, -14, 4);
      H.drawDot(ctx, pB.x, pB.y, 4, pal.gold, 'B', pal, 6, 4);
      H.drawDot(ctx, pC.x, pC.y, 4.5, pal.emerald, 'C (90°)', pal, 6, -6);
      ctx.fillStyle = pal.cyan;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText('α ≅ E²', corners[2].x + 5, corners[2].y);
    });

    rngT.addEventListener('input', function (e) {
      tiltDeg = Number(e.target.value);
      lblT.textContent = tiltDeg + '°';
      orbit.redraw();
    });
    el.querySelector('#v22u2-btn').addEventListener('click', function () {
      presetIdx = (presetIdx + 1) % presets.length;
      tiltDeg = presets[presetIdx];
      rngT.value = tiltDeg;
      lblT.textContent = tiltDeg + '°';
      orbit.redraw();
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     5. vis-2.3-u1 (2D): Đổi Mục tiêu Trực chuẩn & C*C = I
     ========================================================= */
  V['vis-2.3-u1'] = function (el, H) {
    let theta = 35;
    let detSign = 1; // +1 rotation, -1 reflection

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.3: Đổi Mục tiêu Trực chuẩn &amp; Ma trận Trực giao C*C = I</strong><span class="ss-vis-hint">Xoay {e\'₁, e\'₂} trên đường tròn đơn vị và đối chiếu det C = ±1</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Góc xoay θ = <strong id="v23u1-th">35°</strong><input type="range" id="v23u1-sth" min="0" max="360" step="5" value="35" /></label>' +
      '  <button class="seg-btn active" data-det="1">det C = +1 (Quay thuận)</button>' +
      '  <button class="seg-btn" data-det="-1">det C = −1 (Phản xạ nghịch)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v23u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v23u1-out');
    const lblTh = el.querySelector('#v23u1-th');
    const rngTh = el.querySelector('#v23u1-sth');

    function fmt(v) {
      const r = Math.abs(v) < 0.005 ? 0 : v;
      return (r >= 0 ? ' ' : '') + r.toFixed(2);
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.28, cy = h * 0.53;
      const R = Math.min(72, w * 0.16);
      const rad = (theta * Math.PI) / 180;
      const c = Math.cos(rad), sn = Math.sin(rad);

      // Reference axes + unit circle
      drawLineSeg(ctx, cx - R - 20, cy, cx + R + 22, cy, pal.grid, 1.1);
      drawLineSeg(ctx, cx, cy - R - 18, cx, cy + R + 18, pal.grid, 1.1);
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Original basis e1, e2 (muted)
      H.drawArrow(ctx, cx, cy, cx + R, cy, pal.muted, 1.6);
      H.drawArrow(ctx, cx, cy, cx, cy - R, pal.muted, 1.6);
      ctx.fillStyle = pal.muted;
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.fillText('e₁', cx + R + 5, cy + 4);
      ctx.fillText('e₂', cx - 16, cy - R - 4);

      // New orthonormal basis (rows of C)
      const e1p = [c, sn];
      const e2p = detSign === 1 ? [-sn, c] : [sn, -c];

      // Mirror axis if reflection
      if (detSign === -1) {
        const mAng = rad / 2;
        const mL = R + 18;
        drawLineSeg(ctx, cx - mL * Math.cos(mAng), cy + mL * Math.sin(mAng), cx + mL * Math.cos(mAng), cy - mL * Math.sin(mAng), pal.roseSoft, 2.2, [5, 4]);
      }

      const p1x = cx + e1p[0] * R, p1y = cy - e1p[1] * R;
      const p2x = cx + e2p[0] * R, p2y = cy - e2p[1] * R;
      const col2 = detSign === 1 ? pal.cyan : pal.rose;

      // Angle arc theta
      if (theta > 0 && theta < 360) {
        ctx.save();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, -rad, 0);
        ctx.stroke();
        ctx.restore();
      }

      // 90-degree square between e'1 and e'2
      H.drawRightAngle(ctx, cx, cy, p1x - cx, p1y - cy, p2x - cx, p2y - cy, 12, pal.emerald);

      H.drawArrow(ctx, cx, cy, p1x, p1y, pal.gold, 2.8);
      H.drawArrow(ctx, cx, cy, p2x, p2y, col2, 2.8);
      H.drawDot(ctx, cx, cy, 3.5, pal.text, '', pal);

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold; ctx.fillText("e'₁", p1x + e1p[0] * 12 - 8, p1y - e1p[1] * 12 + 4);
      ctx.fillStyle = col2; ctx.fillText("e'₂", p2x + e2p[0] * 12 - 8, p2y - e2p[1] * 12 + 4);

      // Right Panel: Live Orthogonal Matrix C & C*C = I check
      const rx = w * 0.54;
      ctx.fillStyle = pal.text;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText('Ma trận chuyển C (theo hàng):', rx, 34);

      // Matrix brackets
      const my = 50, mh = 56, mw = Math.min(180, w * 0.38);
      ctx.strokeStyle = pal.axis; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(rx + 8, my); ctx.lineTo(rx, my); ctx.lineTo(rx, my + mh); ctx.lineTo(rx + 8, my + mh);
      ctx.moveTo(rx + mw - 8, my); ctx.lineTo(rx + mw, my); ctx.lineTo(rx + mw, my + mh); ctx.lineTo(rx + mw - 8, my + mh);
      ctx.stroke();

      ctx.font = '700 12.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold;
      ctx.fillText(fmt(e1p[0]) + '   ' + fmt(e1p[1]), rx + 14, my + 22);
      ctx.fillStyle = col2;
      ctx.fillText(fmt(e2p[0]) + '   ' + fmt(e2p[1]), rx + 14, my + 46);

      // Verification rows
      const dot12 = e1p[0] * e2p[0] + e1p[1] * e2p[1];
      const n1 = Math.hypot(e1p[0], e1p[1]);
      const n2 = Math.hypot(e2p[0], e2p[1]);
      ctx.font = '600 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.emerald;
      ctx.fillText('✓ |e\'₁| = ' + n1.toFixed(2) + ', |e\'₂| = ' + n2.toFixed(2), rx, 132);
      ctx.fillText('✓ e\'₁ · e\'₂ = ' + Math.abs(dot12).toFixed(2) + ' (90°)', rx, 154);
      ctx.fillText('✓ C*·C = C·C* = I₂ (C⁻¹ = C*)', rx, 176);
      ctx.fillStyle = detSign === 1 ? pal.cyan : pal.rose;
      ctx.fillText('det C = ' + (detSign === 1 ? '+1 (Giữ hướng)' : '−1 (Đổi hướng)'), rx, 198);

      out.innerHTML =
        '<span class="tag tag-emerald">C*C = I₂ ⇒ Ma trận trực giao</span>' +
        '<span class="tag ' + (detSign === 1 ? 'tag-cyan' : 'tag-rose') + '">det C = ' + (detSign === 1 ? '+1 (Quay thuận)' : '−1 (Phản xạ nghịch)') + '</span>';
    }

    rngTh.addEventListener('input', function (e) {
      theta = Number(e.target.value);
      lblTh.textContent = theta + '°';
      draw();
    });
    el.querySelectorAll('[data-det]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        detSign = Number(btn.dataset.det);
        el.querySelectorAll('[data-det]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     6. vis-2.3-u3 (2D Drag): BĐT Tam giác & Điều kiện thẳng hàng (Gram)
     ========================================================= */
  V['vis-2.3-u3'] = function (el, H) {
    let nx = 0.4, ny = 1.5;
    const mx = -2.0, my = 0.0;
    const px = 2.0, py = 0.0;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.3: Bất đẳng thức Tam giác &amp; Định thức Gram det G</strong><span class="ss-vis-hint">Kéo trực tiếp điểm N — đặt N lên đoạn MP để thấy dấu "=" và det G = 0!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="btn btn-sm btn-primary" id="v23u3-seg">Đặt N trên đoạn MP</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v23u3-out">Thẳng hàng ngoài đoạn</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v23u3-tri">Tam giác thường</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v23u3-out2"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v23u3-out2');
    let view = { cx: 260, cy: 155, u: 48 };
    function toS(x, y) { return { x: view.cx + x * view.u, y: view.cy - y * view.u }; }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      view.u = Math.min(54, (w - 80) / 8.0);
      view.cx = w * 0.50;
      view.cy = h * 0.68;
      H.drawGrid(ctx, w, h, view.cx, view.cy, view.u, pal);

      const pM = toS(mx, my), pP = toS(px, py), pN = toS(nx, ny);

      // Extended dashed line MP
      drawLineSeg(ctx, 16, pM.y, w - 16, pM.y, pal.muted, 1.2, [5, 4]);

      const dMN = Math.hypot(nx - mx, ny - my);
      const dNP = Math.hypot(px - nx, py - ny);
      const dMP = Math.hypot(px - mx, py - my); // 4.00
      const u1 = nx - mx, u2 = ny - my;
      const v1 = px - mx, v2 = py - my;
      const uu = u1 * u1 + u2 * u2;
      const vv = v1 * v1 + v2 * v2;
      const uv = u1 * v1 + u2 * v2;
      const detG = Math.max(0, uu * vv - uv * uv);

      const isCol = detG < 0.05;
      const onSeg = isCol && Math.abs((dMN + dNP) - dMP) < 0.04;

      // Triangle MNP fill
      if (!isCol) {
        drawPoly2D(ctx, [pM, pN, pP], pal.goldSoft, null);
      }

      // Segment MP
      drawLineSeg(ctx, pM.x, pM.y, pP.x, pP.y, pal.cyan, 3.0);
      // Segments MN and NP
      drawLineSeg(ctx, pM.x, pM.y, pN.x, pN.y, onSeg ? pal.emerald : pal.gold, 2.4);
      drawLineSeg(ctx, pN.x, pN.y, pP.x, pP.y, onSeg ? pal.emerald : pal.gold, 2.4);

      // Labels on sides
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.cyan;
      ctx.fillText('d(M,P) = ' + dMP.toFixed(2), (pM.x + pP.x) / 2 - 42, pM.y + 18);
      if (!isCol) {
        ctx.fillStyle = pal.gold;
        ctx.fillText(dMN.toFixed(2), (pM.x + pN.x) / 2 - 26, (pM.y + pN.y) / 2 - 6);
        ctx.fillText(dNP.toFixed(2), (pP.x + pN.x) / 2 + 8, (pP.y + pN.y) / 2 - 6);
      }

      const colN = onSeg ? pal.emerald : (isCol ? pal.violet : pal.rose);
      drawDragRing(ctx, pN.x, pN.y, colN);
      H.drawDot(ctx, pM.x, pM.y, 5, pal.cyan, 'M', pal, -16, 16);
      H.drawDot(ctx, pP.x, pP.y, 5, pal.cyan, 'P', pal, 8, 16);
      H.drawDot(ctx, pN.x, pN.y, 6.5, colN, 'N', pal, 10, -10);

      out.innerHTML =
        '<span class="tag ' + (onSeg ? 'tag-emerald' : 'tag-amber') + '">d(M,N)+d(N,P) = ' + (dMN + dNP).toFixed(2) + (onSeg ? ' = ' : ' > ') + 'd(M,P) = ' + dMP.toFixed(2) + '</span>' +
        '<span class="tag ' + (isCol ? 'tag-emerald' : 'tag-cyan') + '">det G = ' + detG.toFixed(2) + (isCol ? ' (= 0 · Thẳng hàng!)' : ' (> 0 · Độc lập)') + '</span>';
    }

    const unbind = H.bindDrag2D(cvs, function () {
      const pN = toS(nx, ny);
      return [{ id: 'N', x: pN.x, y: pN.y }];
    }, function (id, sx, sy) {
      nx = clamp((sx - view.cx) / view.u, -3.5, 3.5);
      let rawY = clamp((view.cy - sy) / view.u, -1.0, 2.5);
      if (Math.abs(rawY) < 0.14) rawY = 0; // gentle magnetic snap to line MP
      ny = rawY;
      draw();
    });

    el.querySelector('#v23u3-seg').addEventListener('click', function () { nx = 0.4; ny = 0; draw(); });
    el.querySelector('#v23u3-out').addEventListener('click', function () { nx = 3.1; ny = 0; draw(); });
    el.querySelector('#v23u3-tri').addEventListener('click', function () { nx = 0.4; ny = 1.5; draw(); });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     7. vis-2.4-u2 (3D): Đường vuông góc chung 2 đường thẳng chéo nhau
     ========================================================= */
  V['vis-2.4-u2'] = function (el, H) {
    let t1 = 1.0, t2 = -0.9;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §2.4: Đường vuông góc chung IJ của 2 đường thẳng chéo nhau<span class="ss-vis-tag-3d">3D · Kéo xoay</span></strong><span class="ss-vis-hint">Trượt M(t₁) ∈ Δ₁ và N(t₂) ∈ Δ₂ để thấy d(M, N) đạt cực tiểu duy nhất tại IJ!</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>M(t₁) ∈ Δ₁: <strong id="v24u2-t1">1.0</strong><input type="range" id="v24u2-st1" min="-1.5" max="1.5" step="0.1" value="1.0" /></label>' +
      '  <label>N(t₂) ∈ Δ₂: <strong id="v24u2-t2">-0.9</strong><input type="range" id="v24u2-st2" min="-1.5" max="1.5" step="0.1" value="-0.9" /></label>' +
      '  <button class="btn btn-sm btn-primary" id="v24u2-min">Về đường vuông góc chung IJ</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v24u2-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v24u2-out');
    const lbl1 = el.querySelector('#v24u2-t1'), rng1 = el.querySelector('#v24u2-st1');
    const lbl2 = el.querySelector('#v24u2-t2'), rng2 = el.querySelector('#v24u2-st2');
    const H_GAP = 1.5; // z_top - z_bot

    function updateReadout() {
      const dMN = Math.sqrt(t1 * t1 + t2 * t2 + H_GAP * H_GAP);
      const isMin = Math.abs(t1) < 0.02 && Math.abs(t2) < 0.02;
      out.innerHTML =
        '<span class="tag ' + (isMin ? 'tag-emerald' : 'tag-rose') + '">d(M, N) = √(' + t1.toFixed(1) + '² + ' + t2.toFixed(1) + '² + 1.5²) = ' + dMN.toFixed(2) + (isMin ? ' (CỰC TIỂU = d(I,J)!)' : '') + '</span>' +
        '<span class="tag tag-cyan">d(Δ₁, Δ₂) = d(I, J) = 1.50 (IJ ⊥ Δ₁, IJ ⊥ Δ₂)</span>';
    }

    const orbit = H.createOrbit3D(cvs, 0.70, -0.38, function (cam) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.50, cy = h * 0.54, sc = Math.min(58, w * 0.12);
      const P = function (x, y, z) { return p3(cam.project, x, y, z, cx, cy, sc); };
      const zBot = -H_GAP / 2, zTop = H_GAP / 2;

      // Translucent bottom & top parallel guide planes
      const S = 1.55;
      const botQuad = [P(-S, -S, zBot), P(S, -S, zBot), P(S, S, zBot), P(-S, S, zBot)];
      const topQuad = [P(-S, -S, zTop), P(S, -S, zTop), P(S, S, zTop), P(-S, S, zTop)];
      drawPoly2D(ctx, botQuad, pal.goldSoft, pal.grid, 1);
      drawPoly2D(ctx, topQuad, pal.cyanSoft, pal.grid, 1);

      // Line Delta_1 in bottom plane along x-axis
      const d1a = P(-1.75, 0, zBot), d1b = P(1.75, 0, zBot);
      drawLineSeg(ctx, d1a.x, d1a.y, d1b.x, d1b.y, pal.gold, 2.8);
      // Line Delta_2 in top plane along y-axis
      const d2a = P(0, -1.75, zTop), d2b = P(0, 1.75, zTop);
      drawLineSeg(ctx, d2a.x, d2a.y, d2b.x, d2b.y, pal.cyan, 2.8);

      // Common perpendicular IJ
      const pI = P(0, 0, zBot), pJ = P(0, 0, zTop);
      drawLineSeg(ctx, pI.x, pI.y, pJ.x, pJ.y, pal.emerald, 3.0);
      drawRightAngle3D(ctx, cam.project, cx, cy, sc, [0, 0, zBot], [1, 0, 0], [0, 0, 1], 0.22, pal.emerald);
      drawRightAngle3D(ctx, cam.project, cx, cy, sc, [0, 0, zTop], [0, 1, 0], [0, 0, -1], 0.22, pal.emerald);

      // Moving points M(t1) and N(t2)
      const pM = P(t1, 0, zBot), pN = P(0, t2, zTop);
      const isMin = Math.abs(t1) < 0.02 && Math.abs(t2) < 0.02;
      if (!isMin) {
        drawLineSeg(ctx, pM.x, pM.y, pN.x, pN.y, pal.rose, 2.4, [6, 3]);
      }

      H.drawDot(ctx, pI.x, pI.y, 4.5, pal.emerald, 'I', pal, -15, 13);
      H.drawDot(ctx, pJ.x, pJ.y, 4.5, pal.emerald, 'J', pal, -15, -6);
      if (!isMin) {
        H.drawDot(ctx, pM.x, pM.y, 5.5, pal.rose, 'M(t₁)', pal, 7, 12);
        H.drawDot(ctx, pN.x, pN.y, 5.5, pal.rose, 'N(t₂)', pal, 7, -6);
      }

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold; ctx.fillText('Δ₁', d1b.x + 6, d1b.y + 4);
      ctx.fillStyle = pal.cyan; ctx.fillText('Δ₂', d2b.x + 6, d2b.y + 4);
    });

    rng1.addEventListener('input', function (e) { t1 = Number(e.target.value); lbl1.textContent = t1.toFixed(1); updateReadout(); orbit.redraw(); });
    rng2.addEventListener('input', function (e) { t2 = Number(e.target.value); lbl2.textContent = t2.toFixed(1); updateReadout(); orbit.redraw(); });
    el.querySelector('#v24u2-min').addEventListener('click', function () {
      t1 = 0; t2 = 0; rng1.value = 0; rng2.value = 0; lbl1.textContent = '0.0'; lbl2.textContent = '0.0';
      updateReadout(); orbit.redraw();
    });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     8. vis-2.4-u3 (2D Drag): Khoảng cách điểm I đến 3x + 4y - 6 = 0
     ========================================================= */
  V['vis-2.4-u3'] = function (el, H) {
    let ix = 3.0, iy = 2.0;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.4: Khoảng cách điểm I(x₀, y₀) đến 3x + 4y − 6 = 0</strong><span class="ss-vis-hint">Kéo trực tiếp điểm I(x₀, y₀) quanh đường thẳng để thấy chân chiếu H &amp; công thức chia |n| = 5!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="btn btn-sm btn-ghost" id="v24u3-p1">I(3, 2)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v24u3-on">Đặt I ∈ α (d = 0)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v24u3-neg">Sang phía âm I(−1, −1)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v24u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v24u3-out');
    let view = { cx: 230, cy: 140, u: 34 };
    function toS(x, y) { return { x: view.cx + x * view.u, y: view.cy - y * view.u }; }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      view.u = Math.min(36, (w - 70) / 11.5);
      view.cx = w * 0.42;
      view.cy = h * 0.62;
      H.drawGrid(ctx, w, h, view.cx, view.cy, view.u, pal);

      // Line 3x + 4y - 6 = 0 -> y = (6 - 3x) / 4
      const xMin = -view.cx / view.u - 1, xMax = (w - view.cx) / view.u + 1;
      const l1 = toS(xMin, (6 - 3 * xMin) / 4);
      const l2 = toS(xMax, (6 - 3 * xMax) / 4);
      drawLineSeg(ctx, l1.x, l1.y, l2.x, l2.y, pal.cyan, 2.6);

      // Normal vector n = (3, 4) drawn cleanly from (0, 1.5)
      const nBase = toS(0, 1.5);
      const nTip = toS(0 + 3 * 0.36, 1.5 + 4 * 0.36);
      H.drawArrow(ctx, nBase.x, nBase.y, nTip.x, nTip.y, pal.rose, 2.2);
      H.drawRightAngle(ctx, nBase.x, nBase.y, 4, 3, 3, -4, 9, pal.rose);
      ctx.fillStyle = pal.rose;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('n=(3,4), |n|=5', nTip.x + 6, nTip.y + 2);

      // Perpendicular projection H of I onto 3x + 4y - 6 = 0
      const val = 3 * ix + 4 * iy - 6;
      const hx = ix - (3 * val) / 25;
      const hy = iy - (4 * val) / 25;
      const dist = Math.abs(val) / 5;

      const pI = toS(ix, iy);
      const pH = toS(hx, hy);
      const onLine = dist < 0.05;

      if (!onLine) {
        drawLineSeg(ctx, pI.x, pI.y, pH.x, pH.y, pal.emerald, 2.5);
        H.drawRightAngle(ctx, pH.x, pH.y, 4, 3, pI.x - pH.x, pI.y - pH.y, 10, pal.emerald);
        ctx.fillStyle = pal.emerald;
        ctx.font = '700 11.5px "JetBrains Mono", monospace';
        ctx.fillText('d=' + dist.toFixed(2), (pI.x + pH.x) / 2 + 8, (pI.y + pH.y) / 2);
      }

      drawDragRing(ctx, pI.x, pI.y, pal.gold);
      H.drawDot(ctx, pH.x, pH.y, 4.5, pal.emerald, 'H', pal, -15, 14);
      H.drawDot(ctx, pI.x, pI.y, 6.5, pal.gold, 'I(' + ix.toFixed(1) + ',' + iy.toFixed(1) + ')', pal, 11, -8);

      ctx.fillStyle = pal.cyan;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      const lblP = toS(-2.2, (6 - 3 * -2.2) / 4);
      ctx.fillText('α: 3x+4y−6=0', clamp(lblP.x, 12, w - 120), clamp(lblP.y - 10, 18, h - 14));

      out.innerHTML =
        '<span class="tag ' + (onLine ? 'tag-emerald' : 'tag-cyan') + '">d(I, α) = |3(' + ix.toFixed(1) + ') + 4(' + iy.toFixed(1) + ') − 6| / 5 = |' + val.toFixed(2) + '| / 5 = ' + dist.toFixed(2) + '</span>' +
        '<span>H(' + hx.toFixed(2) + ', ' + hy.toFixed(2) + ')</span>';
    }

    const unbind = H.bindDrag2D(cvs, function () {
      const pI = toS(ix, iy);
      return [{ id: 'I', x: pI.x, y: pI.y }];
    }, function (id, sx, sy) {
      ix = clamp((sx - view.cx) / view.u, -4.0, 5.5);
      iy = clamp((view.cy - sy) / view.u, -2.2, 3.2);
      draw();
    });

    el.querySelector('#v24u3-p1').addEventListener('click', function () { ix = 3.0; iy = 2.0; draw(); });
    el.querySelector('#v24u3-on').addEventListener('click', function () { ix = 2.0; iy = 0.0; draw(); });
    el.querySelector('#v24u3-neg').addEventListener('click', function () { ix = -1.0; iy = -1.0; draw(); });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     9. vis-2.4-u4 (2D): So sánh Bù vuông góc: E^3 vs E^4
     ========================================================= */
  V['vis-2.4-u4'] = function (el, H) {
    let isE4 = true;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.4: So sánh Bù vuông góc hai 2-phẳng trong E³ vs E⁴</strong><span class="ss-vis-hint">Chuyển đổi để thấy tại sao trong E⁴ hai 2-phẳng có thể cắt nhau tại đúng 1 điểm!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn" data-dim="3">Trong E³: 2-phẳng + 2-phẳng → cắt theo ĐƯỜNG THẲNG</button>' +
      '  <button class="seg-btn active" data-dim="4">Trong E⁴: 2-phẳng ⊕ 2-phẳng → cắt đúng 1 ĐIỂM!</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v24u4-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v24u4-out');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      // Divider
      const midX = w * 0.49;
      drawLineSeg(ctx, midX, 16, midX, h - 16, pal.grid, 1.2, [4, 4]);

      // LEFT SIDE: Orthogonal Dimension Slots
      ctx.fillStyle = pal.text;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText(isE4 ? 'Ngăn chiều trực giao của E⁴ (n = 4)' : 'Ngăn chiều trực giao của E³ (n = 3)', 18, 28);

      const nSlots = isE4 ? 4 : 3;
      const slotW = Math.min(50, (midX - 50) / nSlots - 8);
      const gap = 8;
      const startX = 20;
      const slotY = 82, slotH = 44;

      for (let i = 0; i < nSlots; i++) {
        const sx = startX + i * (slotW + gap);
        const inA = i < 2;
        const inB = isE4 ? (i >= 2) : (i >= 1);
        const overlap = inA && inB;
        ctx.fillStyle = overlap ? pal.roseSoft : (inA ? pal.goldSoft : pal.cyanSoft);
        ctx.strokeStyle = overlap ? pal.rose : (inA ? pal.gold : pal.cyan);
        ctx.lineWidth = overlap ? 2.4 : 1.8;
        ctx.fillRect(sx, slotY, slotW, slotH);
        ctx.strokeRect(sx, slotY, slotW, slotH);

        ctx.fillStyle = pal.text;
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillText('e' + (i + 1), sx + slotW / 2 - 9, slotY + 27);
      }

      // Brackets above for alpha, below for beta
      const aEnd = startX + 2 * slotW + gap;
      ctx.strokeStyle = pal.gold; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, slotY - 8); ctx.lineTo(startX, slotY - 16);
      ctx.lineTo(aEnd, slotY - 16); ctx.lineTo(aEnd, slotY - 8);
      ctx.stroke();
      ctx.fillStyle = pal.gold; ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('α (dim = 2)', startX + 10, slotY - 22);

      const bStart = isE4 ? (startX + 2 * (slotW + gap)) : (startX + (slotW + gap));
      const bEnd = bStart + 2 * slotW + gap;
      ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bStart, slotY + slotH + 8); ctx.lineTo(bStart, slotY + slotH + 16);
      ctx.lineTo(bEnd, slotY + slotH + 16); ctx.lineTo(bEnd, slotY + slotH + 8);
      ctx.stroke();
      ctx.fillStyle = pal.cyan;
      ctx.fillText('β (dim = 2)', bStart + 10, slotY + slotH + 31);

      // Summary text on left
      ctx.font = '700 11px "JetBrains Mono", monospace';
      if (isE4) {
        ctx.fillStyle = pal.emerald;
        ctx.fillText('✓ Không chồng chiều: V(α) ∩ V(β) = {0}', 20, 186);
        ctx.fillText('✓ V(α) ⊥ V(β) và 2 + 2 = 4 ⇒ BÙ VUÔNG GÓC', 20, 204);
      } else {
        ctx.fillStyle = pal.rose;
        ctx.fillText('✗ Bắt buộc chồng e₂: V(α) ∩ V(β) ≠ {0}', 20, 186);
        ctx.fillText('✗ 2 + 2 = 4 > 3 ⇒ Không bù vuông góc', 20, 204);
      }

      // RIGHT SIDE: Geometric Intersection Visual
      const rx = midX + (w - midX) * 0.50;
      const ry = h * 0.56;
      ctx.fillStyle = pal.text;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText(isE4 ? 'Giao trong E⁴: ĐÚNG 1 ĐIỂM' : 'Giao trong E³: 1 ĐƯỜNG THẲNG', midX + 18, 28);

      if (!isE4) {
        // Two 3D-style planes intersecting along a vertical/tilted line
        const pAlpha = [
          { x: rx - 90, y: ry + 26 }, { x: rx + 65, y: ry + 48 },
          { x: rx + 92, y: ry - 14 }, { x: rx - 62, y: ry - 36 }
        ];
        const pBeta = [
          { x: rx - 40, y: ry - 64 }, { x: rx + 50, y: ry - 48 },
          { x: rx + 35, y: ry + 64 }, { x: rx - 55, y: ry + 48 }
        ];
        drawPoly2D(ctx, pAlpha, pal.goldSoft, pal.gold, 1.8);
        drawPoly2D(ctx, pBeta, pal.cyanSoft, pal.cyan, 1.8);
        // Intersection line segment
        drawLineSeg(ctx, rx - 46, ry - 4, rx + 42, ry + 12, pal.rose, 3.4);
        ctx.fillStyle = pal.rose; ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('α ∩ β = đường thẳng Δ', rx - 70, ry + 78);
        ctx.fillStyle = pal.gold; ctx.fillText('α', rx - 82, ry + 18);
        ctx.fillStyle = pal.cyan; ctx.fillText('β', rx + 26, ry - 52);

        out.innerHTML =
          '<span class="tag tag-rose">E³: dim α + dim β = 4 > 3</span>' +
          '<span>Hai 2-phẳng không thể vuông góc hoàn toàn — giao nhau là cả một đường thẳng (vô số điểm)!</span>';
      } else {
        // Two 2-planes touching ONLY at a single orthogonal point M0
        const pA4 = [
          { x: rx - 102, y: ry + 18 }, { x: rx - 4, y: ry - 4 },
          { x: rx - 32, y: ry - 56 }, { x: rx - 118, y: ry - 32 }
        ];
        const pB4 = [
          { x: rx - 4, y: ry - 4 }, { x: rx + 96, y: ry - 26 },
          { x: rx + 110, y: ry + 34 }, { x: rx + 14, y: ry + 56 }
        ];
        drawPoly2D(ctx, pA4, pal.goldSoft, pal.gold, 2.0);
        drawPoly2D(ctx, pB4, pal.cyanSoft, pal.cyan, 2.0);
        // Right angle badge at single intersection point
        H.drawRightAngle(ctx, rx - 4, ry - 4, -22, -26, 28, -8, 12, pal.emerald);
        H.drawDot(ctx, rx - 4, ry - 4, 7, pal.emerald, 'M₀ = α ∩ β (duy nhất!)', pal, -68, -22);
        ctx.fillStyle = pal.gold; ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('α = span{e₁,e₂}', rx - 110, ry + 36);
        ctx.fillStyle = pal.cyan;
        ctx.fillText('β = span{e₃,e₄}', rx + 16, ry + 74);

        out.innerHTML =
          '<span class="tag tag-emerald">E⁴: V(α) ⊕ V(β) = E⁴ (Bù vuông góc!)</span>' +
          '<span>Mọi vectơ của α đều trực giao mọi vectơ của β, và α ∩ β = {M₀} duy nhất!</span>';
      }
    }

    el.querySelectorAll('[data-dim]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        isE4 = btn.dataset.dim === '4';
        el.querySelectorAll('[data-dim]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     10. vis-2.5-u1 (2D): Góc 2 vectơ [0, pi] vs Góc 2 đường thẳng [0, pi/2]
     ========================================================= */
  V['vis-2.5-u1'] = function (el, H) {
    let phi = 120;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.5: Góc 2 vectơ [0, π] vs Góc 2 đường thẳng [0, π/2]</strong><span class="ss-vis-hint">Trượt v vượt quá 90° để thấy vai trò của trị tuyệt đối |u·v| khi tính góc đường thẳng!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Góc xoay v (φ) = <strong id="v25u1-p">120°</strong><input type="range" id="v25u1-sp" min="0" max="180" step="5" value="120" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v25u1-obt">Góc tù 120°</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v25u1-ac">Góc nhọn 45°</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v25u1-90">Vuông 90°</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v25u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v25u1-out');
    const lblP = el.querySelector('#v25u1-p'), rngP = el.querySelector('#v25u1-sp');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const midX = w * 0.50;
      drawLineSeg(ctx, midX, 14, midX, h - 14, pal.grid, 1.2, [4, 4]);

      const rad = (phi * Math.PI) / 180;
      const cosPhi = Math.cos(rad);
      const theta = phi <= 90 ? phi : 180 - phi;
      const cosTh = Math.abs(cosPhi);
      const isObt = phi > 90;
      const R = Math.min(72, w * 0.145);

      // --- LEFT: Angle between 2 VECTORS [0, 180] ---
      const lx = w * 0.25, ly = h * 0.66;
      ctx.fillStyle = pal.text;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillText('1. Góc 2 VECTƠ: φ ∈ [0°, 180°]', 14, 24);

      // Sector for vector angle phi
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.arc(lx, ly, 36, -rad, 0);
      ctx.closePath();
      ctx.fillStyle = isObt ? pal.roseSoft : pal.emeraldSoft;
      ctx.fill();
      ctx.strokeStyle = isObt ? pal.rose : pal.emerald;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(lx, ly, 36, -rad, 0);
      ctx.stroke();

      H.drawArrow(ctx, lx, ly, lx + R, ly, pal.gold, 2.6);
      H.drawArrow(ctx, lx, ly, lx + R * Math.cos(rad), ly - R * Math.sin(rad), pal.cyan, 2.6);
      H.drawDot(ctx, lx, ly, 3.5, pal.text, '', pal);

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold; ctx.fillText('u', lx + R + 6, ly + 4);
      ctx.fillStyle = pal.cyan; ctx.fillText('v', lx + (R + 10) * Math.cos(rad) - 4, ly - (R + 10) * Math.sin(rad) + 4);
      ctx.fillStyle = isObt ? pal.rose : pal.emerald;
      ctx.fillText('φ = ' + phi + '°', lx - 22, ly - 44);
      ctx.fillStyle = pal.muted;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('cos φ = (u·v)/(|u||v|) = ' + cosPhi.toFixed(3), 16, h - 16);

      // --- RIGHT: Angle between 2 LINES [0, 90] ---
      const rx = w * 0.75, ry = h * 0.57;
      ctx.fillStyle = pal.text;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillText('2. Góc 2 ĐƯỜNG THẲNG: θ ∈ [0°, 90°]', midX + 14, 24);

      const L = Math.min(82, w * 0.165);
      // Acute sector: phi <= 90 -> [0, -rad]; phi > 90 -> [-PI, -rad]
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      if (!isObt) {
        ctx.arc(rx, ry, 36, -rad, 0);
      } else {
        ctx.arc(rx, ry, 36, -Math.PI, -rad);
      }
      ctx.closePath();
      ctx.fillStyle = pal.emeraldSoft;
      ctx.fill();
      ctx.strokeStyle = pal.emerald;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      if (!isObt) ctx.arc(rx, ry, 36, -rad, 0);
      else ctx.arc(rx, ry, 36, -Math.PI, -rad);
      ctx.stroke();

      // Both full lines
      drawLineSeg(ctx, rx - L, ry, rx + L, ry, pal.gold, 2.4);
      drawLineSeg(ctx, rx - L * Math.cos(rad), ry + L * Math.sin(rad), rx + L * Math.cos(rad), ry - L * Math.sin(rad), pal.cyan, 2.4);

      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold; ctx.fillText('Δ₁', rx + L - 16, ry + 16);
      ctx.fillStyle = pal.cyan; ctx.fillText('Δ₂', rx + (L - 8) * Math.cos(rad) + 6, ry - (L - 8) * Math.sin(rad));
      ctx.fillStyle = pal.emerald;
      ctx.fillText('θ = ' + theta + '°', rx + (isObt ? -72 : 40), ry - 18);
      ctx.fillStyle = pal.muted;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('cos θ = |u·v|/(|u||v|) = +' + cosTh.toFixed(3), midX + 16, h - 16);

      out.innerHTML =
        '<span class="tag ' + (isObt ? 'tag-rose' : 'tag-emerald') + '">Vectơ: φ = ' + phi + '° (cos φ = ' + cosPhi.toFixed(3) + (isObt ? ' < 0: TÙ!' : ')') + '</span>' +
        '<span class="tag tag-emerald">Đường thẳng: θ = ' + theta + '° (cos θ = +' + cosTh.toFixed(3) + ' ≥ 0: NHỌN/VUÔNG)</span>';
    }

    rngP.addEventListener('input', function (e) { phi = Number(e.target.value); lblP.textContent = phi + '°'; draw(); });
    el.querySelector('#v25u1-obt').addEventListener('click', function () { phi = 120; rngP.value = 120; lblP.textContent = '120°'; draw(); });
    el.querySelector('#v25u1-ac').addEventListener('click', function () { phi = 45; rngP.value = 45; lblP.textContent = '45°'; draw(); });
    el.querySelector('#v25u1-90').addEventListener('click', function () { phi = 90; rngP.value = 90; lblP.textContent = '90°'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     11. vis-2.5-u3 (2D): Góc 2 Siêu phẳng = Góc 2 Pháp tuyến n1, n2
     ========================================================= */
  V['vis-2.5-u3'] = function (el, H) {
    let phi = 35;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.5: Góc hai siêu phẳng ∠(α, β) = Góc hai pháp tuyến ∠(n₁, n₂)</strong><span class="ss-vis-hint">Xoay nghiêng siêu phẳng β để thấy cặp góc nhọn giữa (α, β) và (n₁, n₂) luôn bằng nhau!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Góc nghiêng φ = <strong id="v25u3-p">35°</strong><input type="range" id="v25u3-sp" min="0" max="90" step="5" value="35" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v25u3-60">Đặt 60°</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v25u3-90">Vuông góc 90°</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v25u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v25u3-out');
    const lblP = el.querySelector('#v25u3-p'), rngP = el.querySelector('#v25u3-sp');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.50, cy = h * 0.65;
      const rad = (phi * Math.PI) / 180;
      const L = Math.min(155, w * 0.31);
      const nL = 94;

      // Angle sectors (both equal to phi!)
      if (phi > 0) {
        // Between alpha (0) and beta (-rad)
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 46, -rad, 0); ctx.closePath();
        ctx.fillStyle = pal.emeraldSoft; ctx.fill();
        ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(cx, cy, 46, -rad, 0); ctx.stroke();

        // Between n1 (-PI/2) and n2 (-PI/2 - rad)
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 46, -Math.PI / 2 - rad, -Math.PI / 2); ctx.closePath();
        ctx.fillStyle = pal.emeraldSoft; ctx.fill();
        ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(cx, cy, 46, -Math.PI / 2 - rad, -Math.PI / 2); ctx.stroke();
      }

      // Hyperplanes alpha and beta
      drawLineSeg(ctx, cx - L, cy, cx + L, cy, pal.cyan, 2.8);
      drawLineSeg(ctx, cx - L * Math.cos(rad), cy + L * Math.sin(rad), cx + L * Math.cos(rad), cy - L * Math.sin(rad), pal.gold, 2.8);

      // Right angle markers: n1 perp alpha, n2 perp beta
      H.drawRightAngle(ctx, cx, cy, 1, 0, 0, -1, 10, pal.cyan);
      H.drawRightAngle(ctx, cx, cy, Math.cos(rad), -Math.sin(rad), -Math.sin(rad), -Math.cos(rad), 13, pal.gold);

      // Normals n1, n2
      const n1x = cx, n1y = cy - nL;
      const n2x = cx - nL * Math.sin(rad), n2y = cy - nL * Math.cos(rad);
      H.drawArrow(ctx, cx, cy, n1x, n1y, pal.cyan, 2.5);
      H.drawArrow(ctx, cx, cy, n2x, n2y, pal.gold, 2.5);
      H.drawDot(ctx, cx, cy, 4, pal.text, '', pal);

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.cyan;
      ctx.fillText('α', cx + L - 14, cy + 16);
      ctx.fillText('n₁ ⊥ α', n1x + 8, n1y + 4);
      ctx.fillStyle = pal.gold;
      ctx.fillText('β', cx + L * Math.cos(rad) + 6, cy - L * Math.sin(rad) + 4);
      ctx.fillText('n₂ ⊥ β', n2x - 52, n2y - 4);

      if (phi > 0) {
        ctx.fillStyle = pal.emerald;
        ctx.fillText('φ=' + phi + '°', cx + 52 * Math.cos(rad / 2), cy - 52 * Math.sin(rad / 2) + 4);
        ctx.fillText('φ=' + phi + '°', cx - 64 * Math.sin(rad / 2) - 24, cy - 64 * Math.cos(rad / 2));
      }

      out.innerHTML =
        '<span class="tag tag-emerald">∠(α, β) = ∠(n₁, n₂) = ' + phi + '°</span>' +
        '<span>Công thức COS: cos φ = |n₁·n₂| / (|n₁||n₂|) = ' + Math.cos(rad).toFixed(3) + '</span>';
    }

    rngP.addEventListener('input', function (e) { phi = Number(e.target.value); lblP.textContent = phi + '°'; draw(); });
    el.querySelector('#v25u3-60').addEventListener('click', function () { phi = 60; rngP.value = 60; lblP.textContent = '60°'; draw(); });
    el.querySelector('#v25u3-90').addEventListener('click', function () { phi = 90; rngP.value = 90; lblP.textContent = '90°'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     12. vis-2.6-u1 (2D): Bảo toàn khoảng cách <=> Bảo toàn tích vô hướng
     ========================================================= */
  V['vis-2.6-u1'] = function (el, H) {
    let t = 0.75;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.6: Bảo toàn khoảng cách ⇔ Bảo toàn tích vô hướng</strong><span class="ss-vis-hint">Trượt để dời &amp; xoay ΔIMN → ΔI\'M\'N\' — 3 cạnh không đổi nên đẳng thức cực hóa luôn bất biến!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Biến đổi dời hình f: <strong id="v26u1-t">75%</strong><input type="range" id="v26u1-st" min="0" max="1" step="0.05" value="0.75" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v26u1-full">Xem trọn (100%)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v26u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v26u1-out');
    const lblT = el.querySelector('#v26u1-t'), rngT = el.querySelector('#v26u1-st');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      const u = Math.min(44, (w - 80) / 8.8);
      const cx = w * 0.22, cy = h * 0.72;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);

      // Base triangle I(0,0), M(2.2, 0.3), N(0.7, 1.8)
      const I0 = [0, 0], M0 = [2.2, 0.3], N0 = [0.7, 1.8];
      const ang = t * 1.05;
      const dx = t * 4.4, dy = t * 0.25;
      const xf = function (p) {
        return [
          p[0] * Math.cos(ang) - p[1] * Math.sin(ang) + dx,
          p[0] * Math.sin(ang) + p[1] * Math.cos(ang) + dy
        ];
      };
      const toS = function (p) { return { x: cx + p[0] * u, y: cy - p[1] * u }; };

      const I1 = xf(I0), M1 = xf(M0), N1 = xf(N0);
      const sI0 = toS(I0), sM0 = toS(M0), sN0 = toS(N0);
      const sI1 = toS(I1), sM1 = toS(M1), sN1 = toS(N1);

      // Motion guide
      if (t > 0.05) {
        drawLineSeg(ctx, sI0.x, sI0.y, sI1.x, sI1.y, pal.muted, 1.3, [4, 4]);
      }

      // Draw original triangle
      drawPoly2D(ctx, [sI0, sM0, sN0], pal.goldSoft, pal.gold, 2.0);
      H.drawArrow(ctx, sI0.x, sI0.y, sM0.x, sM0.y, pal.gold, 2.3);
      H.drawArrow(ctx, sI0.x, sI0.y, sN0.x, sN0.y, pal.gold, 2.3);

      // Draw transformed triangle
      drawPoly2D(ctx, [sI1, sM1, sN1], pal.cyanSoft, pal.cyan, 2.2);
      H.drawArrow(ctx, sI1.x, sI1.y, sM1.x, sM1.y, pal.cyan, 2.4);
      H.drawArrow(ctx, sI1.x, sI1.y, sN1.x, sN1.y, pal.cyan, 2.4);

      // Angle arcs at I and I'
      const a0m = Math.atan2(sM0.y - sI0.y, sM0.x - sI0.x);
      const a0n = Math.atan2(sN0.y - sI0.y, sN0.x - sI0.x);
      ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sI0.x, sI0.y, 20, a0n, a0m); ctx.stroke();
      const a1m = Math.atan2(sM1.y - sI1.y, sM1.x - sI1.x);
      const a1n = Math.atan2(sN1.y - sI1.y, sN1.x - sI1.x);
      ctx.beginPath(); ctx.arc(sI1.x, sI1.y, 20, a1n, a1m); ctx.stroke();

      H.drawDot(ctx, sI0.x, sI0.y, 4.5, pal.gold, 'I', pal, -14, 14);
      H.drawDot(ctx, sM0.x, sM0.y, 4.5, pal.gold, 'M', pal, 6, 12);
      H.drawDot(ctx, sN0.x, sN0.y, 4.5, pal.gold, 'N', pal, -6, -9);

      H.drawDot(ctx, sI1.x, sI1.y, 4.5, pal.cyan, "I'", pal, -14, 15);
      H.drawDot(ctx, sM1.x, sM1.y, 4.5, pal.cyan, "M'", pal, 7, 4);
      H.drawDot(ctx, sN1.x, sN1.y, 4.5, pal.cyan, "N'", pal, -18, -8);

      const IM = Math.hypot(M0[0], M0[1]);
      const IN = Math.hypot(N0[0], N0[1]);
      const MN = Math.hypot(N0[0] - M0[0], N0[1] - M0[1]);
      const dotPolar = 0.5 * (IM * IM + IN * IN - MN * MN);

      out.innerHTML =
        '<span class="tag tag-emerald">IM·IN = ½(IM²+IN²−MN²) = ' + dotPolar.toFixed(2) + ' = I\'M\'·I\'N\'</span>' +
        '<span>IM=' + IM.toFixed(2) + ', IN=' + IN.toFixed(2) + ', MN=' + MN.toFixed(2) + ' (Không đổi!)</span>';
    }

    rngT.addEventListener('input', function (e) { t = Number(e.target.value); lblT.textContent = Math.round(t * 100) + '%'; draw(); });
    el.querySelector('#v26u1-full').addEventListener('click', function () { t = 1; rngT.value = 1; lblT.textContent = '100%'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     13. vis-2.6-u2 (2D): Phép dời hình Loại 1 (det=+1) vs Loại 2 (det=-1)
     ========================================================= */
  V['vis-2.6-u2'] = function (el, H) {
    let kind = 1;
    let deg = 55;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.6: Phép dời hình Loại 1 (det = +1) vs Loại 2 (det = −1)</strong><span class="ss-vis-hint">Quan sát lá cờ chữ F bất đối xứng &amp; mũi tên xoay chiều A → B → C!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-k="1">Quay thuận (Loại 1, det = +1)</button>' +
      '  <button class="seg-btn" data-k="2">Đối xứng trục (Loại 2, det = −1)</button>' +
      '  <label>Góc θ = <strong id="v26u2-d">55°</strong><input type="range" id="v26u2-sd" min="0" max="180" step="5" value="55" /></label>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v26u2-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v26u2-out');
    const lblD = el.querySelector('#v26u2-d'), rngD = el.querySelector('#v26u2-sd');

    // Asymmetric F-flag polygon in math coords
    const fShape = [
      [-2.1, -0.5], [-1.75, -0.5], [-1.75, 0.25], [-1.15, 0.25],
      [-1.15, 0.55], [-1.75, 0.55], [-1.75, 0.9], [-0.95, 0.9],
      [-0.95, 1.25], [-2.1, 1.25]
    ];
    const orientPts = [[-2.1, -0.5], [-0.95, 0.25], [-2.1, 1.25]]; // A, B, C (CCW!)

    function drawOrientArc(ctx, pts, color, ccw) {
      const gx = (pts[0].x + pts[1].x + pts[2].x) / 3;
      const gy = (pts[0].y + pts[1].y + pts[2].y) / 3;
      const r = 13;
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 1.9;
      ctx.beginPath();
      if (ccw) ctx.arc(gx, gy, r, 0.3, Math.PI * 1.65, true);
      else ctx.arc(gx, gy, r, -0.3, Math.PI * 1.35, false);
      ctx.stroke();
      const endAng = ccw ? Math.PI * 1.65 : Math.PI * 1.35;
      const ex = gx + r * Math.cos(endAng), ey = gy + r * Math.sin(endAng);
      const tanAng = endAng + (ccw ? -Math.PI / 2 : Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - 6 * Math.cos(tanAng - 0.5), ey - 6 * Math.sin(tanAng - 0.5));
      ctx.lineTo(ex - 6 * Math.cos(tanAng + 0.5), ey - 6 * Math.sin(tanAng + 0.5));
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      const u = Math.min(39, (w - 80) / 8.8);
      const cx = w * 0.50, cy = h * 0.50;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);
      const toS = function (p) { return { x: cx + p[0] * u, y: cy - p[1] * u }; };

      const rad = (deg * Math.PI) / 180;
      const xf = function (p) {
        if (kind === 1) {
          // Counterclockwise rotation by -rad (or +rad? Let's use -rad so F rotates nicely into right half!)
          const a = -rad - 0.6;
          return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
        } else {
          // Reflection across line at angle (PI/2 - rad/2) -> axis tilts cleanly through origin
          const axAng = Math.PI / 2 - rad * 0.35;
          const c2 = Math.cos(2 * axAng), s2 = Math.sin(2 * axAng);
          return [p[0] * c2 + p[1] * s2, p[0] * s2 - p[1] * c2];
        }
      };

      // Draw mirror axis if kind === 2
      if (kind === 2) {
        const axAng = Math.PI / 2 - rad * 0.35;
        const L = 135;
        drawLineSeg(ctx, cx - L * Math.cos(axAng), cy + L * Math.sin(axAng), cx + L * Math.cos(axAng), cy - L * Math.sin(axAng), pal.rose, 2.2, [6, 4]);
      } else {
        H.drawDot(ctx, cx, cy, 5, pal.emerald, 'Tâm O', pal, 7, 14);
      }

      const origPoly = fShape.map(toS);
      const imgPoly = fShape.map(function (p) { return toS(xf(p)); });
      const origTri = orientPts.map(toS);
      const imgTri = orientPts.map(function (p) { return toS(xf(p)); });

      drawPoly2D(ctx, origPoly, pal.goldSoft, pal.gold, 2.2);
      drawPoly2D(ctx, imgPoly, kind === 1 ? pal.emeraldSoft : pal.roseSoft, kind === 1 ? pal.emerald : pal.rose, 2.2);

      ['A', 'B', 'C'].forEach(function (nm, i) {
        H.drawDot(ctx, origTri[i].x, origTri[i].y, 3.6, pal.gold, nm, pal, -13, -4);
        H.drawDot(ctx, imgTri[i].x, imgTri[i].y, 3.6, kind === 1 ? pal.emerald : pal.rose, nm + "'", pal, 6, -4);
      });

      drawOrientArc(ctx, origTri, pal.gold, true);
      drawOrientArc(ctx, imgTri, kind === 1 ? pal.emerald : pal.rose, kind === 1);

      out.innerHTML = kind === 1
        ? '<span class="tag tag-emerald">Loại 1 · det A = +1 (Quay thuận)</span><span>Chiều A→B→C GIỮ NGUYÊN (ngược kim đồng hồ) · Lá cờ F không bị lật ngược!</span>'
        : '<span class="tag tag-rose">Loại 2 · det A = −1 (Đối xứng trục)</span><span>Chiều A\'→B\'→C\' ĐẢO NGƯỢC (cùng kim đồng hồ) · Lá cờ F bị lật gương!</span>';
    }

    el.querySelectorAll('[data-k]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        kind = Number(btn.dataset.k);
        el.querySelectorAll('[data-k]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        draw();
      });
    });
    rngD.addEventListener('input', function (e) { deg = Number(e.target.value); lblD.textContent = deg + '°'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     14. vis-2.6-u4 (2D): Bẫy Đối xứng trục vs Đối xứng trượt
     ========================================================= */
  V['vis-2.6-u4'] = function (el, H) {
    let b1 = 1.4;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.6: Bẫy Đối xứng trục vs Đối xứng trượt (Tập điểm kép)</strong><span class="ss-vis-hint">Trượt b₁ trong x\'₁ = x₁ + b₁, x\'₂ = −x₂ để xem trục Ox có còn là tập điểm kép không!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Tịnh tiến song song trục b₁ = <strong id="v26u4-b">1.4</strong><input type="range" id="v26u4-sb" min="0" max="2.5" step="0.1" value="1.4" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v26u4-0">b₁ = 0 (Đối xứng trục)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v26u4-g">b₁ = 1.5 (Đối xứng trượt)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v26u4-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v26u4-out');
    const lblB = el.querySelector('#v26u4-b'), rngB = el.querySelector('#v26u4-sb');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      const u = Math.min(44, (w - 60) / 8.8);
      const cx = w * 0.36, cy = h * 0.52;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);
      const toS = function (x, y) { return { x: cx + x * u, y: cy - y * u }; };

      const isRef = Math.abs(b1) < 0.02;

      // Mirror axis Ox
      drawLineSeg(ctx, 14, cy, w - 14, cy, isRef ? pal.emerald : pal.rose, isRef ? 3.8 : 2.2, isRef ? null : [7, 4]);

      // Sample points K on axis Ox
      const ks = [-1.8, -0.2, 1.4];
      ks.forEach(function (kx, i) {
        const pK = toS(kx, 0);
        if (isRef) {
          ctx.save();
          ctx.strokeStyle = pal.emerald; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(pK.x, pK.y, 9, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
          H.drawDot(ctx, pK.x, pK.y, 4.5, pal.emerald, 'K' + (i + 1) + "=K'" + (i + 1), pal, -18, -12);
        } else {
          const pKp = toS(kx + b1, 0);
          H.drawArrow(ctx, pK.x, pK.y, pKp.x, pKp.y, pal.rose, 2.0);
          H.drawDot(ctx, pK.x, pK.y, 3.8, pal.gold, 'K' + (i + 1), pal, -8, -10);
          H.drawDot(ctx, pKp.x, pKp.y, 3.8, pal.rose, "K'" + (i + 1), pal, -8, 16);
        }
      });

      // Triangle above Ox -> flipped & slid below Ox
      const tri = [[-2.0, 0.45], [-0.8, 0.45], [-1.75, 1.55]];
      const midTri = tri.map(function (p) { return [p[0], -p[1]]; });
      const imgTri = tri.map(function (p) { return [p[0] + b1, -p[1]]; });

      drawPoly2D(ctx, tri.map(function (p) { return toS(p[0], p[1]); }), pal.goldSoft, pal.gold, 2.0);
      if (!isRef) {
        drawPoly2D(ctx, midTri.map(function (p) { return toS(p[0], p[1]); }), 'transparent', pal.muted, 1.4, [4, 3]);
        const cMid = toS(-1.5, -0.9), cImg = toS(-1.5 + b1, -0.9);
        H.drawArrow(ctx, cMid.x, cMid.y, cImg.x, cImg.y, pal.cyan, 2.0);
      }
      drawPoly2D(ctx, imgTri.map(function (p) { return toS(p[0], p[1]); }), isRef ? pal.emeraldSoft : pal.cyanSoft, isRef ? pal.emerald : pal.cyan, 2.2);

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold; ctx.fillText('H', toS(-1.55, 0.95).x, toS(-1.55, 0.95).y);
      ctx.fillStyle = isRef ? pal.emerald : pal.cyan; ctx.fillText("H'", toS(-1.55 + b1, -1.05).x, toS(-1.55 + b1, -1.05).y);

      out.innerHTML = isRef
        ? '<span class="tag tag-emerald">b₁ = 0: Vô số điểm kép (cả trục Ox) → ĐỐI XỨNG TRỤC</span><span>Mọi K ∈ Ox đều thỏa f(K) = K!</span>'
        : '<span class="tag tag-rose">b₁ = ' + b1.toFixed(1) + ' ≠ 0: Không có điểm kép → ĐỐI XỨNG TRƯỢT!</span><span>Mọi điểm trên Ox đều bị đẩy trượt thêm +' + b1.toFixed(1) + '!</span>';
    }

    rngB.addEventListener('input', function (e) { b1 = Number(e.target.value); lblB.textContent = b1.toFixed(1); draw(); });
    el.querySelector('#v26u4-0').addEventListener('click', function () { b1 = 0; rngB.value = 0; lblB.textContent = '0.0'; draw(); });
    el.querySelector('#v26u4-g').addEventListener('click', function () { b1 = 1.5; rngB.value = 1.5; lblB.textContent = '1.5'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     15. vis-2.7-u1 (2D): Bằng nhau (D^2) vs Tương đương Afin (A^2)
     ========================================================= */
  V['vis-2.7-u1'] = function (el, H) {
    let mode = 'D';
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.7: Bằng nhau qua D² vs Tương đương Afin qua A²</strong><span class="ss-vis-hint">So sánh các đại lượng giữ nguyên và bị phá vỡ giữa hai tam giác!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-m="D">Bằng nhau qua D² (Giữ 3 cạnh &amp; 3 góc)</button>' +
      '  <button class="seg-btn" data-m="A">Tương đương Afin qua A² (Đổi cạnh/góc, giữ G &amp; tỉ số đơn)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v27u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v27u1-out');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const u = Math.min(26, (w - 80) / 18.5);
      const ly = h * 0.72, lx = w * 0.14;

      // Left fixed 3-4-5 right triangle A(0,0), B(4,0), C(0,3)
      const A = { x: lx, y: ly };
      const B = { x: lx + 4 * u, y: ly };
      const C = { x: lx, y: ly - 3 * u };
      const M = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
      const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };

      drawPoly2D(ctx, [A, B, C], pal.goldSoft, pal.gold, 2.2);
      drawLineSeg(ctx, A.x, A.y, M.x, M.y, pal.emerald, 1.4, [4, 3]);
      H.drawRightAngle(ctx, A.x, A.y, 1, 0, 0, -1, 11, pal.emerald);
      H.drawDot(ctx, G.x, G.y, 4.5, pal.emerald, 'G', pal, 6, -4);
      H.drawDot(ctx, M.x, M.y, 3.8, pal.emerald, 'M', pal, 6, -4);
      H.drawDot(ctx, A.x, A.y, 4, pal.gold, 'A (90°)', pal, -10, 16);
      H.drawDot(ctx, B.x, B.y, 4, pal.gold, 'B', pal, 6, 12);
      H.drawDot(ctx, C.x, C.y, 4, pal.gold, 'C', pal, -14, -6);

      ctx.fillStyle = pal.gold; ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('4', (A.x + B.x) / 2 - 4, A.y + 15);
      ctx.fillText('3', A.x - 14, (A.y + C.y) / 2 + 4);
      ctx.fillText('5', (B.x + C.x) / 2 + 8, (B.y + C.y) / 2 - 10);

      // Center mapping arrow
      const arrY = h * 0.48;
      H.drawArrow(ctx, w * 0.42, arrY, w * 0.56, arrY, mode === 'D' ? pal.emerald : pal.gold, 2.4);
      ctx.fillStyle = mode === 'D' ? pal.emerald : pal.gold;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillText(mode === 'D' ? 'f ∈ D²' : 'f ∈ A²', w * 0.455, arrY - 10);

      // Right transformed triangle
      const rx = w * 0.66, ry = h * 0.72;
      let A1, B1, C1;
      if (mode === 'D') {
        const ang = -0.45;
        const rot = function (x, y) {
          return { x: rx + (x * Math.cos(ang) - y * Math.sin(ang)) * u, y: ry - (x * Math.sin(ang) + y * Math.cos(ang)) * u };
        };
        A1 = rot(0, 0); B1 = rot(4, 0); C1 = rot(0, 3);
      } else {
        // Affine shear + stretch -> acute triangle with different sides and angle != 90
        A1 = { x: rx - 0.5 * u, y: ry };
        B1 = { x: rx + 4.8 * u, y: ry - 0.4 * u };
        C1 = { x: rx + 1.8 * u, y: ry - 3.6 * u };
      }
      const M1 = { x: (B1.x + C1.x) / 2, y: (B1.y + C1.y) / 2 };
      const G1 = { x: (A1.x + B1.x + C1.x) / 3, y: (A1.y + B1.y + C1.y) / 3 };

      drawPoly2D(ctx, [A1, B1, C1], mode === 'D' ? pal.emeraldSoft : pal.cyanSoft, mode === 'D' ? pal.emerald : pal.cyan, 2.2);
      drawLineSeg(ctx, A1.x, A1.y, M1.x, M1.y, pal.emerald, 1.4, [4, 3]);
      if (mode === 'D') {
        H.drawRightAngle(ctx, A1.x, A1.y, B1.x - A1.x, B1.y - A1.y, C1.x - A1.x, C1.y - A1.y, 11, pal.emerald);
      }
      H.drawDot(ctx, G1.x, G1.y, 4.5, pal.emerald, "G'", pal, 6, -4);
      H.drawDot(ctx, M1.x, M1.y, 3.8, pal.emerald, "M'", pal, 6, -4);

      const ab1 = Math.hypot(B1.x - A1.x, B1.y - A1.y) / u;
      const ac1 = Math.hypot(C1.x - A1.x, C1.y - A1.y) / u;
      const bc1 = Math.hypot(C1.x - B1.x, C1.y - B1.y) / u;
      const angA1 = Math.acos(((B1.x - A1.x) * (C1.x - A1.x) + (B1.y - A1.y) * (C1.y - A1.y)) / ((ab1 * u) * (ac1 * u))) * 180 / Math.PI;

      H.drawDot(ctx, A1.x, A1.y, 4, mode === 'D' ? pal.emerald : pal.rose, "A' (" + Math.round(angA1) + '°)', pal, -14, 17);
      H.drawDot(ctx, B1.x, B1.y, 4, pal.cyan, "B'", pal, 6, 12);
      H.drawDot(ctx, C1.x, C1.y, 4, pal.cyan, "C'", pal, -10, -8);

      ctx.fillStyle = mode === 'D' ? pal.emerald : pal.rose;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText(ab1.toFixed(1), (A1.x + B1.x) / 2, (A1.y + B1.y) / 2 + 15);
      ctx.fillText(ac1.toFixed(1), (A1.x + C1.x) / 2 - 24, (A1.y + C1.y) / 2);
      ctx.fillText(bc1.toFixed(1), (B1.x + C1.x) / 2 + 8, (B1.y + C1.y) / 2 - 8);

      out.innerHTML = mode === 'D'
        ? '<span class="tag tag-emerald">Bằng nhau (D²): 3 cạnh (3–4–5) &amp; góc 90° GIỮ NGUYÊN</span><span>Cũng tự động tương đương Afin (vì D² ⊂ A²).</span>'
        : '<span class="tag tag-rose">Đổi cạnh (' + ac1.toFixed(1) + '–' + ab1.toFixed(1) + '–' + bc1.toFixed(1) + ') &amp; đổi góc (' + Math.round(angA1) + '° ≠ 90°)</span><span class="tag tag-emerald">Vẫn giữ Trọng tâm G\' &amp; Tỉ số đơn (B\'M\'C\') = −1!</span>';
    }

    el.querySelectorAll('[data-m]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.dataset.m;
        el.querySelectorAll('[data-m]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     16. vis-2.7-u3 (2D): Bộ lọc Kiểm tra Tính Afin (6 yếu tố + morph)
     ========================================================= */
  V['vis-2.7-u3'] = function (el, H) {
    let prop = 'altitude';
    let sVal = 1.0;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.7: Bộ lọc Kiểm tra Tính Afin trước khi dùng Hình tương đương</strong><span class="ss-vis-hint">Chọn yếu tố hình học và trượt biến hình sang Δ đều — xem ảnh afin f(X) có trùng yếu tố thật X\' không!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn" data-p="centroid">Trọng tâm G</button>' +
      '  <button class="seg-btn" data-p="median">Trung tuyến</button>' +
      '  <button class="seg-btn" data-p="ratio">Tỉ số đơn</button>' +
      '  <button class="seg-btn active" data-p="altitude">Đường cao ⊥</button>' +
      '  <button class="seg-btn" data-p="bisector">Phân giác góc</button>' +
      '  <button class="seg-btn" data-p="circum">Tâm ngoại tiếp</button>' +
      '</div>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Biến đổi afin f (Δ thường → Δ đều): <strong id="v27u3-s">100%</strong><input type="range" id="v27u3-ss" min="0" max="1" step="0.05" value="1" /></label>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v27u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v27u3-out');
    const lblS = el.querySelector('#v27u3-s'), rngS = el.querySelector('#v27u3-ss');

    function baryCoords(P, A, B, C) {
      const det = (B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1]);
      const beta = ((P[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (P[1] - A[1])) / det;
      const gamma = ((B[0] - A[0]) * (P[1] - A[1]) - (P[0] - A[0]) * (B[1] - A[1])) / det;
      return [1 - beta - gamma, beta, gamma];
    }
    function fromBary(b, A, B, C) {
      return [b[0] * A[0] + b[1] * B[0] + b[2] * C[0], b[0] * A[1] + b[1] * B[1] + b[2] * C[1]];
    }
    function footAlt(A, B, C) {
      const dx = C[0] - B[0], dy = C[1] - B[1];
      const t = ((A[0] - B[0]) * dx + (A[1] - B[1]) * dy) / (dx * dx + dy * dy);
      return [B[0] + t * dx, B[1] + t * dy];
    }
    function footBis(A, B, C) {
      const cLen = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const bLen = Math.hypot(C[0] - A[0], C[1] - A[1]);
      return [(bLen * B[0] + cLen * C[0]) / (bLen + cLen), (bLen * B[1] + cLen * C[1]) / (bLen + cLen)];
    }
    function circumcenter(A, B, C) {
      const D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
      const a2 = A[0] * A[0] + A[1] * A[1], b2 = B[0] * B[0] + B[1] * B[1], c2 = C[0] * C[0] + C[1] * C[1];
      return [
        (a2 * (B[1] - C[1]) + b2 * (C[1] - A[1]) + c2 * (A[1] - B[1])) / D,
        (a2 * (C[0] - B[0]) + b2 * (A[0] - C[0]) + c2 * (B[0] - A[0])) / D
      ];
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.50, cy = h * 0.56;
      const scX = Math.min(1, (w - 50) / 290);
      // Skewed original triangle T0
      const A0 = [cx - 95 * scX, cy - 72], B0 = [cx - 120 * scX, cy + 62], C0 = [cx + 132 * scX, cy + 56];
      // Equilateral target triangle T1
      const R = 80;
      const A1 = [cx, cy - R];
      const B1 = [cx - R * Math.cos(Math.PI / 6), cy + R * Math.sin(Math.PI / 6)];
      const C1 = [cx + R * Math.cos(Math.PI / 6), cy + R * Math.sin(Math.PI / 6)];

      const lerp = function (p, q) { return [p[0] + (q[0] - p[0]) * sVal, p[1] + (q[1] - p[1]) * sVal]; };
      const A = lerp(A0, A1), B = lerp(B0, B1), C = lerp(C0, C1);

      // Triangle
      drawPoly2D(ctx, [{ x: A[0], y: A[1] }, { x: B[0], y: B[1] }, { x: C[0], y: C[1] }], pal.goldSoft, pal.gold, 2.2);

      const valid = (prop === 'centroid' || prop === 'median' || prop === 'ratio');

      if (prop === 'centroid') {
        const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
        drawLineSeg(ctx, A[0], A[1], (B[0] + C[0]) / 2, (B[1] + C[1]) / 2, pal.emerald, 1.3, [4, 3]);
        drawLineSeg(ctx, B[0], B[1], (A[0] + C[0]) / 2, (A[1] + C[1]) / 2, pal.emerald, 1.3, [4, 3]);
        drawLineSeg(ctx, C[0], C[1], (A[0] + B[0]) / 2, (A[1] + B[1]) / 2, pal.emerald, 1.3, [4, 3]);
        H.drawDot(ctx, G[0], G[1], 6.5, pal.emerald, "f(G) ≡ G'", pal, 9, -6);
      } else if (prop === 'median') {
        const M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
        drawLineSeg(ctx, A[0], A[1], M[0], M[1], pal.emerald, 2.8);
        H.drawDot(ctx, M[0], M[1], 5.5, pal.emerald, "f(M) ≡ M'", pal, 8, 12);
      } else if (prop === 'ratio') {
        // Point D on BC with BD : DC = 1 : 3 -> D = (3B + C)/4
        const D = [(3 * B[0] + C[0]) / 4, (3 * B[1] + C[1]) / 4];
        drawLineSeg(ctx, A[0], A[1], D[0], D[1], pal.emerald, 2.4);
        H.drawDot(ctx, D[0], D[1], 6, pal.emerald, "f(D) ≡ D' (tỉ số −1/3)", pal, -26, 17);
      } else if (prop === 'altitude') {
        const H0 = footAlt(A0, B0, C0);
        const fH = fromBary(baryCoords(H0, A0, B0, C0), A, B, C);
        const Ht = footAlt(A, B, C);
        drawLineSeg(ctx, A[0], A[1], Ht[0], Ht[1], pal.cyan, 2.0, [5, 4]);
        H.drawRightAngle(ctx, Ht[0], Ht[1], C[0] - B[0], C[1] - B[1], A[0] - Ht[0], A[1] - Ht[1], 10, pal.cyan);
        drawLineSeg(ctx, A[0], A[1], fH[0], fH[1], pal.rose, 2.6);
        H.drawDot(ctx, Ht[0], Ht[1], 4.5, pal.cyan, "H' (đúng 90°)", pal, 6, 14);
        H.drawDot(ctx, fH[0], fH[1], 5.5, pal.rose, 'f(H) (LỆCH!)', pal, -68, 15);
      } else if (prop === 'bisector') {
        const L0 = footBis(A0, B0, C0);
        const fL = fromBary(baryCoords(L0, A0, B0, C0), A, B, C);
        const Lt = footBis(A, B, C);
        drawLineSeg(ctx, A[0], A[1], Lt[0], Lt[1], pal.cyan, 2.0, [5, 4]);
        drawLineSeg(ctx, A[0], A[1], fL[0], fL[1], pal.rose, 2.6);
        H.drawDot(ctx, Lt[0], Lt[1], 4.5, pal.cyan, "L' (phân giác thật)", pal, 6, 14);
        H.drawDot(ctx, fL[0], fL[1], 5.5, pal.rose, 'f(L) (LỆCH!)', pal, -72, 15);
      } else if (prop === 'circum') {
        const O0 = circumcenter(A0, B0, C0);
        const r0 = Math.hypot(A0[0] - O0[0], A0[1] - O0[1]);
        const fO = fromBary(baryCoords(O0, A0, B0, C0), A, B, C);
        const Ot = circumcenter(A, B, C);
        const rt = Math.hypot(A[0] - Ot[0], A[1] - Ot[1]);
        // True circumcircle of morphed triangle
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = pal.cyan; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(Ot[0], Ot[1], rt, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        // Affine image of original circumcircle (ellipse!)
        const ellPts = [];
        for (let i = 0; i <= 48; i++) {
          const th = (i / 48) * Math.PI * 2;
          const pt0 = [O0[0] + r0 * Math.cos(th), O0[1] + r0 * Math.sin(th)];
          const mapped = fromBary(baryCoords(pt0, A0, B0, C0), A, B, C);
          ellPts.push({ x: mapped[0], y: mapped[1] });
        }
        drawPoly2D(ctx, ellPts, 'transparent', pal.rose, 1.8);
        H.drawDot(ctx, Ot[0], Ot[1], 4.5, pal.cyan, "O' (tâm thật)", pal, 8, -4);
        H.drawDot(ctx, fO[0], fO[1], 5.5, pal.rose, 'f(O) (LỆCH!)', pal, 8, 12);
      }

      H.drawDot(ctx, A[0], A[1], 4.5, pal.gold, 'A', pal, -5, -10);
      H.drawDot(ctx, B[0], B[1], 4.5, pal.gold, 'B', pal, -15, 6);
      H.drawDot(ctx, C[0], C[1], 4.5, pal.gold, 'C', pal, 7, 6);

      out.innerHTML = valid
        ? '<span class="tag tag-emerald">HỢP LỆ — Dùng được Hình tương đương Afin!</span><span>Ảnh f(X) luôn trùng khít yếu tố tương ứng X\' của Δ đều!</span>'
        : '<span class="tag tag-rose">KHÔNG BẤT BIẾN AFIN — BẪY THI!</span><span>Ảnh f(X) tách lệch khỏi X\' khi biến đổi — TUYỆT ĐỐI CẤM dùng phép afin!</span>';
    }

    el.querySelectorAll('[data-p]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        prop = btn.dataset.p;
        el.querySelectorAll('[data-p]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        draw();
      });
    });
    rngS.addEventListener('input', function (e) { sVal = Number(e.target.value); lblS.textContent = Math.round(sVal * 100) + '%'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     17. vis-2.8-u1 (2D): Phép đồng dạng tỉ số k (d'=k*d, u'*v'=k^2 u*v)
     ========================================================= */
  V['vis-2.8-u1'] = function (el, H) {
    let k = 1.4;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.8: Phép đồng dạng tỉ số k (d\' = k·d, u\'·v\' = k² u·v)</strong><span class="ss-vis-hint">Trượt tỉ số k — 3 góc giữ nguyên 37°–53°–90°, cạnh nhân k, tích vô hướng &amp; diện tích nhân k²!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Tỉ số đồng dạng k = <strong id="v28u1-k">1.4</strong><input type="range" id="v28u1-sk" min="0.5" max="2.2" step="0.1" value="1.4" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v28u1-1">k = 1.0 (Dời hình)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v28u1-2">k = 2.0 (×4 diện tích)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v28u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v28u1-out');
    const lblK = el.querySelector('#v28u1-k'), rngK = el.querySelector('#v28u1-sk');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const u = Math.min(16, (w - 80) / 26);
      // Left: Original 3-4-5 right triangle
      const lx = w * 0.14, ly = h * 0.72;
      const A = { x: lx, y: ly };
      const B = { x: lx + 4 * u, y: ly };
      const C = { x: lx, y: ly - 3 * u };

      drawPoly2D(ctx, [A, B, C], pal.goldSoft, pal.gold, 2.2);
      H.drawRightAngle(ctx, A.x, A.y, 1, 0, 0, -1, 9, pal.emerald);
      H.drawDot(ctx, A.x, A.y, 3.8, pal.gold, 'A (90°)', pal, -12, 15);
      H.drawDot(ctx, B.x, B.y, 3.8, pal.gold, 'B (37°)', pal, 5, 13);
      H.drawDot(ctx, C.x, C.y, 3.8, pal.gold, 'C (53°)', pal, -8, -8);

      ctx.fillStyle = pal.gold; ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('4', (A.x + B.x) / 2 - 4, A.y - 4);
      ctx.fillText('3', A.x - 13, (A.y + C.y) / 2 + 4);
      ctx.fillText('5', (B.x + C.x) / 2 + 6, (B.y + C.y) / 2 - 6);

      // Mapping arrow
      H.drawArrow(ctx, w * 0.36, h * 0.50, w * 0.48, h * 0.50, pal.cyan, 2.2);
      ctx.fillStyle = pal.cyan; ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('k = ' + k.toFixed(1), w * 0.39, h * 0.50 - 9);

      // Right: Scaled by k + rotated 20 deg
      const ang = 0.35;
      const rx = w * 0.62, ry = h * 0.78;
      const mapPt = function (x, y) {
        const xr = (x * Math.cos(ang) - y * Math.sin(ang)) * k;
        const yr = (x * Math.sin(ang) + y * Math.cos(ang)) * k;
        return { x: rx + xr * u, y: ry - yr * u };
      };
      const A1 = mapPt(0, 0), B1 = mapPt(4, 0), C1 = mapPt(0, 3);
      drawPoly2D(ctx, [A1, B1, C1], pal.cyanSoft, pal.cyan, 2.4);
      H.drawRightAngle(ctx, A1.x, A1.y, B1.x - A1.x, B1.y - A1.y, C1.x - A1.x, C1.y - A1.y, clamp(9 * k, 7, 15), pal.emerald);

      H.drawDot(ctx, A1.x, A1.y, 4, pal.cyan, "A' (90°)", pal, -14, 16);
      H.drawDot(ctx, B1.x, B1.y, 4, pal.cyan, "B' (37°)", pal, 6, 4);
      H.drawDot(ctx, C1.x, C1.y, 4, pal.cyan, "C' (53°)", pal, -12, -8);

      ctx.fillStyle = pal.cyan; ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText((4 * k).toFixed(1), (A1.x + B1.x) / 2 + 2, (A1.y + B1.y) / 2 + 14);
      ctx.fillText((3 * k).toFixed(1), (A1.x + C1.x) / 2 - 26, (A1.y + C1.y) / 2);
      ctx.fillText((5 * k).toFixed(1), (B1.x + C1.x) / 2 + 6, (B1.y + C1.y) / 2 - 6);

      const k2 = k * k;
      // BA . BC = 4 * 4 = 16, Area = 6
      out.innerHTML =
        '<span class="tag tag-emerald">Góc: 37°, 53°, 90° (Bất biến!)</span>' +
        '<span class="tag tag-cyan">Cạnh ×' + k.toFixed(1) + ' (' + (5 * k).toFixed(1) + '/5)</span>' +
        '<span class="tag tag-amber">u\'·v\' = ' + k2.toFixed(2) + '(u·v) = ' + (16 * k2).toFixed(1) + ' · S\' = ' + (6 * k2).toFixed(1) + ' (×k²)</span>';
    }

    rngK.addEventListener('input', function (e) { k = Number(e.target.value); lblK.textContent = k.toFixed(1); draw(); });
    el.querySelector('#v28u1-1').addEventListener('click', function () { k = 1.0; rngK.value = 1.0; lblK.textContent = '1.0'; draw(); });
    el.querySelector('#v28u1-2').addEventListener('click', function () { k = 2.0; rngK.value = 2.0; lblK.textContent = '2.0'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     18. vis-2.8-u3 (2D): Kiểm tra nhanh Ma trận Đồng dạng (2 cột)
     ========================================================= */
  V['vis-2.8-u3'] = function (el, H) {
    const cases = {
      sim: {
        label: 'B = [[8, −1], [1, 8]]',
        c1: [8, 1], c2: [-1, 8],
        scale: 10.5,
        kStr: '√65 ≈ 8.06',
        b2Str: '65·I₂'
      },
      shear: {
        label: 'B = [[2, 1], [0, 2]]',
        c1: [2, 0], c2: [1, 2],
        scale: 34,
        kStr: '—',
        b2Str: '[[4, 2], [2, 5]]'
      },
      stretch: {
        label: 'B = [[2, 0], [0, 1]]',
        c1: [2, 0], c2: [0, 1],
        scale: 42,
        kStr: '—',
        b2Str: 'diag(4, 1)'
      }
    };
    let cur = 'sim';

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.8: Kiểm tra nhanh Ma trận Đồng dạng từ 2 cột</strong><span class="ss-vis-hint">Phải thỏa ĐỒNG THỜI 2 điều kiện: c₁ ⊥ c₂ VÀ |c₁| = |c₂| = k!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-c="sim">B = [[8,−1],[1,8]] (Đồng dạng)</button>' +
      '  <button class="seg-btn" data-c="shear">B = [[2,1],[0,2]] (Trượt)</button>' +
      '  <button class="seg-btn" data-c="stretch">B = [[2,0],[0,1]] (Co giãn)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v28u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v28u3-out');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cs = cases[cur];
      const c1 = cs.c1, c2 = cs.c2;
      const n1 = Math.hypot(c1[0], c1[1]);
      const n2 = Math.hypot(c2[0], c2[1]);
      const dot = c1[0] * c2[0] + c1[1] * c2[1];
      const okOrtho = Math.abs(dot) < 1e-6;
      const okLen = Math.abs(n1 - n2) < 1e-6;
      const isSim = okOrtho && okLen;

      // Left plot of column vectors & transformed unit square
      const cx = w * 0.25, cy = h * 0.72;
      const sc = Math.min(cs.scale, (w * 0.22) / Math.max(n1, n2));
      const toS = function (v) { return { x: cx + v[0] * sc, y: cy - v[1] * sc }; };

      // Reference circle of radius |c1| so equal/unequal norm is instant!
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = okLen ? pal.emerald : pal.rose;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx, cy, n1 * sc, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const pO = { x: cx, y: cy };
      const p1 = toS(c1), p2 = toS(c2);
      const p12 = toS([c1[0] + c2[0], c1[1] + c2[1]]);

      // Image of unit square
      drawPoly2D(ctx, [pO, p1, p12, p2], isSim ? pal.emeraldSoft : pal.roseSoft, isSim ? pal.emerald : pal.rose, 1.6);

      if (okOrtho) {
        H.drawRightAngle(ctx, pO.x, pO.y, p1.x - pO.x, p1.y - pO.y, p2.x - pO.x, p2.y - pO.y, 11, pal.emerald);
      } else {
        const a1 = Math.atan2(p1.y - pO.y, p1.x - pO.x);
        const a2 = Math.atan2(p2.y - pO.y, p2.x - pO.x);
        ctx.strokeStyle = pal.rose; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(pO.x, pO.y, 20, a2, a1); ctx.stroke();
      }

      H.drawArrow(ctx, pO.x, pO.y, p1.x, p1.y, pal.gold, 2.7);
      H.drawArrow(ctx, pO.x, pO.y, p2.x, p2.y, okLen && okOrtho ? pal.cyan : pal.rose, 2.7);
      H.drawDot(ctx, pO.x, pO.y, 3.5, pal.text, 'O', pal, -14, 14);

      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold; ctx.fillText('c₁(' + c1[0] + ',' + c1[1] + ')', p1.x + 6, p1.y + 4);
      ctx.fillStyle = isSim ? pal.cyan : pal.rose; ctx.fillText('c₂(' + c2[0] + ',' + c2[1] + ')', p2.x + 6, p2.y - 4);

      // Right panel checklist
      const rx = w * 0.53;
      ctx.fillStyle = pal.text;
      ctx.font = '700 12.5px "JetBrains Mono", monospace';
      ctx.fillText(cs.label, rx, 36);

      ctx.font = '600 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = okOrtho ? pal.emerald : pal.rose;
      ctx.fillText((okOrtho ? '✓ ' : '✗ ') + 'c₁ · c₂ = ' + dot + (okOrtho ? ' (Vuông góc!)' : ' ≠ 0 (KHÔNG vuông!)'), rx, 72);

      ctx.fillStyle = okLen ? pal.emerald : pal.rose;
      ctx.fillText((okLen ? '✓ ' : '✗ ') + '|c₁| = ' + n1.toFixed(2) + (okLen ? ' = ' : ' ≠ ') + '|c₂| = ' + n2.toFixed(2), rx, 102);

      ctx.fillStyle = pal.muted;
      ctx.fillText('B*·B = ' + cs.b2Str, rx, 134);

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = isSim ? pal.emerald : pal.rose;
      ctx.fillText(isSim ? '⇒ PHÉP ĐỒNG DẠNG k = ' + cs.kStr : '⇒ KHÔNG PHẢI ĐỒNG DẠNG!', rx, 174);

      if (cur === 'sim') {
        out.innerHTML = '<span class="tag tag-emerald">ĐỒNG DẠNG tỉ số k = √65 ≈ 8.06</span><span>B*B = 65·I₂ — nhớ lấy căn √65 (không phải 65)!</span>';
      } else if (cur === 'shear') {
        out.innerHTML = '<span class="tag tag-rose">KHÔNG ĐỒNG DẠNG (Phép trượt)</span><span>2 cột không vuông góc (c₁·c₂ = 2 ≠ 0) và khác độ dài!</span>';
      } else {
        out.innerHTML = '<span class="tag tag-rose">KHÔNG ĐỒNG DẠNG (Co giãn lệch)</span><span>Tuy c₁ ⊥ c₂ nhưng |c₁| = 2 ≠ |c₂| = 1 ⇒ B*B = diag(4,1) ≠ k²I₂!</span>';
      }
    }

    el.querySelectorAll('[data-c]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cur = btn.dataset.c;
        el.querySelectorAll('[data-c]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     19. vis-2.9-u1 (2D): Elip — Luôn tương đương Afin, Bằng nhau Ơclit khi a2=2
     ========================================================= */
  V['vis-2.9-u1'] = function (el, H) {
    let a2 = 1.4;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.9: Elip — Luôn tương đương Afin, chỉ Bằng nhau Ơclit khi trùng bán trục</strong><span class="ss-vis-hint">Trượt bán trục lớn a₂ của (E₂) để so sánh trực tiếp với (E₁): a₁ = 2, b₁ = 1!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Bán trục a₂ của (E₂) = <strong id="v29u1-a">1.4</strong><input type="range" id="v29u1-sa" min="1.0" max="2.8" step="0.1" value="1.4" /></label>' +
      '  <button class="btn btn-sm btn-primary" id="v29u1-eq">Đặt a₂ = 2 (Bằng nhau Ơclit)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v29u1-cir">Đặt a₂ = 1 (Đường tròn)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v29u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v29u1-out');
    const lblA = el.querySelector('#v29u1-a'), rngA = el.querySelector('#v29u1-sa');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const u = Math.min(36, (w - 90) / 12.2);
      const cy = h * 0.54;
      const lx = w * 0.25, rx = w * 0.74;
      const eq = Math.abs(a2 - 2.0) < 0.02;

      // Left fixed ellipse (E1): a1 = 2, b1 = 1
      drawLineSeg(ctx, lx - 2.4 * u, cy, lx + 2.4 * u, cy, pal.grid, 1.1);
      drawLineSeg(ctx, lx, cy - 1.5 * u, lx, cy + 1.5 * u, pal.grid, 1.1);
      ctx.beginPath();
      ctx.ellipse(lx, cy, 2.0 * u, 1.0 * u, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.goldSoft; ctx.fill();
      ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.4; ctx.stroke();

      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold;
      ctx.fillText('(E₁): x²/4 + y²/1 = 1', lx - 72, 26);
      ctx.fillStyle = pal.muted;
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.fillText('a₁ = 2.0, b₁ = 1.0', lx - 56, h - 18);

      // Right variable ellipse (E2): a2, b2 = 1 + ghost outline of (E1)
      drawLineSeg(ctx, rx - 3.0 * u, cy, rx + 3.0 * u, cy, pal.grid, 1.1);
      drawLineSeg(ctx, rx, cy - 1.5 * u, rx, cy + 1.5 * u, pal.grid, 1.1);

      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(rx, cy, 2.0 * u, 1.0 * u, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.ellipse(rx, cy, a2 * u, 1.0 * u, 0, 0, Math.PI * 2);
      ctx.fillStyle = eq ? pal.emeraldSoft : pal.cyanSoft; ctx.fill();
      ctx.strokeStyle = eq ? pal.emerald : pal.cyan; ctx.lineWidth = 2.5; ctx.stroke();

      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = eq ? pal.emerald : pal.cyan;
      ctx.fillText('(E₂): x²/' + (a2 * a2).toFixed(2) + ' + y²/1 = 1', rx - 82, 26);
      ctx.fillStyle = pal.muted;
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.fillText('a₂ = ' + a2.toFixed(1) + ', b₂ = 1.0', rx - 56, h - 18);

      // Center badges
      const mx = w * 0.495;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.emerald;
      ctx.fillText('~ Afin: ✓', mx - 30, cy - 14);
      ctx.fillStyle = eq ? pal.emerald : pal.rose;
      ctx.fillText(eq ? '≅ Ơclit: ✓' : '≅ Ơclit: ✗', mx - 34, cy + 16);

      out.innerHTML =
        '<span class="tag tag-emerald">Tương đương Afin: LUÔN ĐÚNG (X²+Y²=1)</span>' +
        '<span class="tag ' + (eq ? 'tag-emerald' : 'tag-rose') + '">' +
        (eq ? 'Bằng nhau Ơclit: ĐÚNG (a₂ = a₁ = 2.0, khớp λ₁ = 1/4!)' : 'Bằng nhau Ơclit: SAI (a₂ = ' + a2.toFixed(1) + ' ≠ 2.0 ⇒ khác bán trục!)') +
        '</span>';
    }

    rngA.addEventListener('input', function (e) { a2 = Number(e.target.value); lblA.textContent = a2.toFixed(1); draw(); });
    el.querySelector('#v29u1-eq').addEventListener('click', function () { a2 = 2.0; rngA.value = 2.0; lblA.textContent = '2.0'; draw(); });
    el.querySelector('#v29u1-cir').addEventListener('click', function () { a2 = 1.0; rngA.value = 1.0; lblA.textContent = '1.0'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     20. vis-2.9-u3 (3D): Chéo hóa trực giao Mặt trụ Parabolic (Ví dụ SGK)
     ========================================================= */
  V['vis-2.9-u3'] = function (el, H) {
    let canonicalView = true;
    let sliceX1 = 0.0;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa 3D §2.9: Mặt trụ Parabolic √3·X₃² + X₂ = 0 (Ví dụ SGK)<span class="ss-vis-tag-3d">3D · Kéo xoay</span></strong><span class="ss-vis-hint">Quan sát 3 trục riêng trực chuẩn u₁(λ=0), u₂(λ=0), u₃(λ=6) và thiết diện parabol!</span></div>' +
      '<canvas class="ss-vis-canvas ss-vis-3d" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn active" data-v="canon">Hệ trục chính tắc (u₁, u₂, u₃)</button>' +
      '  <button class="seg-btn" data-v="orig">Hệ trục gốc (x₁, x₂, x₃)</button>' +
      '  <label>Thiết diện X₁ = <strong id="v29u3-s">0.0</strong><input type="range" id="v29u3-ss" min="-1.1" max="1.1" step="0.1" value="0" /></label>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v29u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v29u3-out');
    const lblS = el.querySelector('#v29u3-s'), rngS = el.querySelector('#v29u3-ss');

    // Textbook exact orthonormal eigenvectors:
    // u1 = (1/sqrt2, -1/sqrt2, 0), u2 = (1/sqrt3, 1/sqrt3, -1/sqrt3), u3 = (1/sqrt6, 1/sqrt6, 2/sqrt6)
    const sq2 = Math.SQRT2, sq3 = Math.sqrt(3), sq6 = Math.sqrt(6);
    const u1 = [1 / sq2, -1 / sq2, 0];
    const u2 = [1 / sq3, 1 / sq3, -1 / sq3];
    const u3 = [1 / sq6, 1 / sq6, 2 / sq6];

    function updateReadout() {
      out.innerHTML =
        '<span class="tag tag-emerald">√3·X₃² + X₂ = 0 (Mặt trụ Parabolic)</span>' +
        '<span>u₁⊥u₂ (λ=0 bội 2 · đã trực giao hóa!) · u₃ (λ=6)</span>';
    }

    const orbit = H.createOrbit3D(cvs, 0.78, -0.40, function (cam) {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 250);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.50, cy = h * 0.56, sc = Math.min(54, w * 0.11);

      // Map canonical (X1, X2, X3) into 3D display coordinates
      function toWorld(X1, X2, X3) {
        if (canonicalView) {
          // Put X1 along x, X3 along y, X2 along vertical z (shifted slightly up so parabola sits nicely)
          return [X1, X3, X2 + 0.55];
        } else {
          // True original (x1, x2, x3) = X1*u1 + (X2+0.5)*u2 + X3*u3
          const Y2 = X2 + 0.45;
          return [
            X1 * u1[0] + Y2 * u2[0] + X3 * u3[0],
            X1 * u1[1] + Y2 * u2[1] + X3 * u3[1],
            X1 * u1[2] + Y2 * u2[2] + X3 * u3[2]
          ];
        }
      }
      const P = function (v) { return p3(cam.project, v[0], v[1], v[2], cx, cy, sc); };

      if (!canonicalView) {
        cam.drawAxes3D(ctx, cx, cy, sc, pal, 1.65);
      }

      // Build parabolic cylinder mesh: X2 = -sqrt(3) * X3^2 (scaled subtly for viewport readability: X2 = -1.25 * X3^2 fits exact shape nicely, let's use exact -sqrt(3)*X3^2 with X3 in [-0.82, 0.82] -> X2 in [-1.16, 0]!)
      const nU = 8, nV = 12;
      const x1Min = -1.15, x1Max = 1.15;
      const x3Min = -0.82, x3Max = 0.82;

      const grid = [];
      for (let i = 0; i <= nU; i++) {
        const row = [];
        const X1 = x1Min + (i / nU) * (x1Max - x1Min);
        for (let j = 0; j <= nV; j++) {
          const X3 = x3Min + (j / nV) * (x3Max - x3Min);
          const X2 = -sq3 * X3 * X3;
          row.push(P(toWorld(X1, X2, X3)));
        }
        grid.push(row);
      }

      // Collect and depth-sort quads
      const quads = [];
      for (let i = 0; i < nU; i++) {
        for (let j = 0; j < nV; j++) {
          const q = [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]];
          const zAvg = (q[0].z + q[1].z + q[2].z + q[3].z) / 4;
          quads.push({ pts: q, z: zAvg });
        }
      }
      quads.sort(function (a, b) { return b.z - a.z; });
      quads.forEach(function (q) {
        drawPoly2D(ctx, q.pts, pal.cyanSoft, pal.cyan, 0.75);
      });

      // Highlight movable parabolic cross-section at X1 = sliceX1
      const slicePts = [];
      for (let j = 0; j <= 24; j++) {
        const X3 = x3Min + (j / 24) * (x3Max - x3Min);
        const X2 = -sq3 * X3 * X3;
        slicePts.push(P(toWorld(sliceX1, X2, X3)));
      }
      ctx.save();
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      for (let j = 0; j < slicePts.length; j++) {
        if (j === 0) ctx.moveTo(slicePts[j].x, slicePts[j].y);
        else ctx.lineTo(slicePts[j].x, slicePts[j].y);
      }
      ctx.stroke();
      ctx.restore();

      // Vertex ridge line (X2 = 0, X3 = 0) parallel to u1
      const rA = P(toWorld(x1Min, 0, 0)), rB = P(toWorld(x1Max, 0, 0));
      drawLineSeg(ctx, rA.x, rA.y, rB.x, rB.y, pal.emerald, 2.2, [5, 3]);

      // Orthonormal eigenvector axes u1 (lambda=0), u2 (lambda=0), u3 (lambda=6) from vertex origin
      const oW = P(toWorld(0, 0, 0));
      const pU1 = P(toWorld(1.5, 0, 0));
      const pU2 = P(toWorld(0, 1.15, 0));
      const pU3 = P(toWorld(0, 0, 1.35));

      H.drawArrow(ctx, oW.x, oW.y, pU1.x, pU1.y, pal.gold, 2.5);
      H.drawArrow(ctx, oW.x, oW.y, pU2.x, pU2.y, pal.emerald, 2.5);
      H.drawArrow(ctx, oW.x, oW.y, pU3.x, pU3.y, pal.rose, 2.5);

      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.gold; ctx.fillText('u₁(λ=0)', pU1.x + 5, pU1.y + 4);
      ctx.fillStyle = pal.emerald; ctx.fillText('u₂(λ=0)', pU2.x + 5, pU2.y - 4);
      ctx.fillStyle = pal.rose; ctx.fillText('u₃(λ=6)', pU3.x + 5, pU3.y + 4);
    });

    el.querySelectorAll('[data-v]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        canonicalView = btn.dataset.v === 'canon';
        el.querySelectorAll('[data-v]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        orbit.redraw();
      });
    });
    rngS.addEventListener('input', function (e) { sliceX1 = Number(e.target.value); lblS.textContent = sliceX1.toFixed(1); orbit.redraw(); });

    updateReadout();
    return { redraw: orbit.redraw, destroy: orbit.destroy };
  };

  /* =========================================================
     21. vis-2.10-u1 (2D): Siêu cầu Thực / Điểm / Ảo & Siêu tiếp diện
     ========================================================= */
  V['vis-2.10-u1'] = function (el, H) {
    let a0 = 0.0;
    let angDeg = 40;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.10: Siêu cầu Thực / Điểm / Ảo &amp; Siêu tiếp diện tại M₀</strong><span class="ss-vis-hint">Trượt a₀ trong x² + y² − 4x + a₀ = 0 (R² = 4 − a₀) và xoay M₀ để xem tiếp diện ⊥ IM₀!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Hệ số a₀ = <strong id="v210u1-a">0.0</strong><input type="range" id="v210u1-sa" min="-4" max="6" step="0.5" value="0" /></label>' +
      '  <label>Điểm M₀ (góc): <strong id="v210u1-g">40°</strong><input type="range" id="v210u1-sg" min="0" max="360" step="10" value="40" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v210u1-r">Thực (a₀=0)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v210u1-p">Điểm (a₀=4)</button>' +
      '  <button class="btn btn-sm btn-ghost" id="v210u1-i">Ảo (a₀=5.5)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v210u1-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v210u1-out');
    const lblA = el.querySelector('#v210u1-a'), rngA = el.querySelector('#v210u1-sa');
    const lblG = el.querySelector('#v210u1-g'), rngG = el.querySelector('#v210u1-sg');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      const u = Math.min(31, (w - 80) / 13.5);
      const cx = w * 0.36, cy = h * 0.54;
      H.drawGrid(ctx, w, h, cx, cy, u, pal);
      const toS = function (x, y) { return { x: cx + x * u, y: cy - y * u }; };

      const pI = toS(2, 0);
      const R2 = 4 - a0;

      if (R2 > 0.01) {
        const R = Math.sqrt(R2);
        // Real sphere
        ctx.beginPath();
        ctx.arc(pI.x, pI.y, R * u, 0, Math.PI * 2);
        ctx.fillStyle = pal.goldSoft; ctx.fill();
        ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.4; ctx.stroke();

        // Point M0 and tangent hyperplane perp to IM0
        const rad = (angDeg * Math.PI) / 180;
        const m0x = 2 + R * Math.cos(rad), m0y = R * Math.sin(rad);
        const pM = toS(m0x, m0y);

        // Radius vector IM0
        H.drawArrow(ctx, pI.x, pI.y, pM.x, pM.y, pal.cyan, 2.2);

        // Tangent line perpendicular to (cos rad, sin rad)
        const tx = -Math.sin(rad), ty = -Math.cos(rad); // screen coords tangent dir: dx = -sin, dy = -cos
        const tLen = 115;
        drawLineSeg(ctx, pM.x - tx * tLen, pM.y - ty * tLen, pM.x + tx * tLen, pM.y + ty * tLen, pal.emerald, 2.5);
        H.drawRightAngle(ctx, pM.x, pM.y, pI.x - pM.x, pI.y - pM.y, tx, ty, 10, pal.emerald);

        H.drawDot(ctx, pM.x, pM.y, 5.5, pal.emerald, 'M₀', pal, 9, -8);
        ctx.fillStyle = pal.emerald;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('Siêu tiếp diện ⊥ IM₀', pM.x + tx * 45 + 6, pM.y + ty * 45);

        out.innerHTML =
          '<span class="tag tag-emerald">R² = 4 − (' + a0.toFixed(1) + ') = ' + R2.toFixed(1) + ' > 0 → SIÊU CẦU THỰC (r = ' + R.toFixed(2) + ')</span>' +
          '<span>Tâm I(2, 0) · Tiếp diện vuông góc bán kính IM₀</span>';
      } else if (Math.abs(R2) <= 0.01) {
        // Point sphere
        ctx.save();
        ctx.strokeStyle = pal.emerald; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(pI.x, pI.y, 18, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        H.drawDot(ctx, pI.x, pI.y, 7, pal.emerald, 'I(2, 0) · Siêu cầu ĐIỂM!', pal, 14, -10);
        out.innerHTML =
          '<span class="tag tag-amber">R² = 4 − 4 = 0 → SIÊU CẦU ĐIỂM</span>' +
          '<span>(x − 2)² + y² = 0 chỉ có duy nhất 1 nghiệm là tâm I(2, 0)!</span>';
      } else {
        // Imaginary sphere
        const rGhost = Math.sqrt(-R2);
        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = pal.rose; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(pI.x, pI.y, rGhost * u, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = pal.rose;
        ctx.font = '700 12.5px "JetBrains Mono", monospace';
        ctx.fillText('∅ SIÊU CẦU ẢO (Vô nghiệm thực!)', pI.x - 108, pI.y - rGhost * u - 12);
        out.innerHTML =
          '<span class="tag tag-rose">R² = 4 − ' + a0.toFixed(1) + ' = ' + R2.toFixed(1) + ' < 0 → SIÊU CẦU ẢO (∅)</span>' +
          '<span>(x − 2)² + y² = ' + R2.toFixed(1) + ' không có điểm thực nào trong Eⁿ!</span>';
      }

      H.drawDot(ctx, pI.x, pI.y, 4.5, pal.gold, 'I(2,0)', pal, -18, 17);
      H.drawDot(ctx, cx, cy, 3.2, pal.muted, 'O', pal, -14, 14);
    }

    rngA.addEventListener('input', function (e) { a0 = Number(e.target.value); lblA.textContent = a0.toFixed(1); draw(); });
    rngG.addEventListener('input', function (e) { angDeg = Number(e.target.value); lblG.textContent = angDeg + '°'; draw(); });
    el.querySelector('#v210u1-r').addEventListener('click', function () { a0 = 0; rngA.value = 0; lblA.textContent = '0.0'; draw(); });
    el.querySelector('#v210u1-p').addEventListener('click', function () { a0 = 4; rngA.value = 4; lblA.textContent = '4.0'; draw(); });
    el.querySelector('#v210u1-i').addEventListener('click', function () { a0 = 5.5; rngA.value = 5.5; lblA.textContent = '5.5'; draw(); });

    draw();
    return { redraw: draw, destroy: function () {} };
  };

  /* =========================================================
     22. vis-2.10-u3 (2D Drag): Siêu phẳng đẳng phương perp I1I2 & PT1=PT2
     ========================================================= */
  V['vis-2.10-u3'] = function (el, H) {
    let R2 = 0.95;
    let yP = 1.65;
    const I1x = -1.8, I2x = 1.8, R1 = 1.25;

    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.10: Siêu phẳng đẳng phương ⊥ I₁I₂ &amp; Tiếp tuyến PT₁ = PT₂</strong><span class="ss-vis-hint">Kéo trực tiếp điểm P dọc trục đẳng phương hoặc đổi R₂ để thấy hai đoạn tiếp tuyến luôn bằng nhau!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <label>Bán kính R₂ = <strong id="v210u3-r2">0.95</strong><input type="range" id="v210u3-sr2" min="0.6" max="1.8" step="0.05" value="0.95" /></label>' +
      '  <label>Tung độ y(P) = <strong id="v210u3-yp">1.65</strong><input type="range" id="v210u3-syp" min="-2.0" max="2.0" step="0.05" value="1.65" /></label>' +
      '  <button class="btn btn-sm btn-ghost" id="v210u3-eq">R₂ = R₁ (Trung trực)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v210u3-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v210u3-out');
    const lblR2 = el.querySelector('#v210u3-r2'), rngR2 = el.querySelector('#v210u3-sr2');
    const lblYP = el.querySelector('#v210u3-yp'), rngYP = el.querySelector('#v210u3-syp');

    let view = { cx: 260, cy: 115, u: 44 };
    function toS(x, y) { return { x: view.cx + x * view.u, y: view.cy - y * view.u }; }
    function getXRad() { return (R1 * R1 - R2 * R2) / (2 * (I2x - I1x)); }

    function tangentPoint(Ix, R, Px, Py, pickUpper) {
      const dx = Px - Ix, dy = Py;
      const D = Math.hypot(dx, dy);
      if (D <= R + 0.01) return null;
      const base = Math.atan2(dy, dx);
      const off = Math.acos(R / D);
      const a1 = base + off, a2 = base - off;
      const t1 = [Ix + R * Math.cos(a1), R * Math.sin(a1)];
      const t2 = [Ix + R * Math.cos(a2), R * Math.sin(a2)];
      return (pickUpper ? (t1[1] >= t2[1] ? t1 : t2) : (t1[1] <= t2[1] ? t1 : t2));
    }

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;

      view.u = Math.min(44, (w - 80) / 8.8);
      view.cx = w * 0.50;
      view.cy = h * 0.54;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const xRad = getXRad();
      const pI1 = toS(I1x, 0), pI2 = toS(I2x, 0), pH = toS(xRad, 0), pP = toS(xRad, yP);

      // Center line I1I2
      drawLineSeg(ctx, 20, view.cy, w - 20, view.cy, pal.axis, 1.3);

      // Circles (S1) and (S2)
      ctx.beginPath(); ctx.arc(pI1.x, pI1.y, R1 * view.u, 0, Math.PI * 2);
      ctx.fillStyle = pal.goldSoft; ctx.fill(); ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.2; ctx.stroke();

      ctx.beginPath(); ctx.arc(pI2.x, pI2.y, R2 * view.u, 0, Math.PI * 2);
      ctx.fillStyle = pal.cyanSoft; ctx.fill(); ctx.strokeStyle = pal.cyan; ctx.lineWidth = 2.2; ctx.stroke();

      // Radical axis x = xRad perpendicular to I1I2
      drawLineSeg(ctx, pH.x, 12, pH.x, h - 12, pal.emerald, 2.2, [6, 4]);
      H.drawRightAngle(ctx, pH.x, pH.y, 1, 0, 0, -1, 10, pal.emerald);
      ctx.fillStyle = pal.emerald;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillText('Đẳng phương ⊥ I₁I₂', pH.x + 8, 22);

      // Power of P wrt S1 and S2 (identical!)
      const pwr1 = (xRad - I1x) * (xRad - I1x) + yP * yP - R1 * R1;
      const pwr2 = (xRad - I2x) * (xRad - I2x) + yP * yP - R2 * R2;

      if (pwr1 > 0.02) {
        const ptLen = Math.sqrt(pwr1);
        const pickUp = yP >= 0;
        const T1 = tangentPoint(I1x, R1, xRad, yP, pickUp);
        const T2 = tangentPoint(I2x, R2, xRad, yP, pickUp);
        if (T1 && T2) {
          const pT1 = toS(T1[0], T1[1]), pT2 = toS(T2[0], T2[1]);
          // Dashed radii to tangent points
          drawLineSeg(ctx, pI1.x, pI1.y, pT1.x, pT1.y, pal.gold, 1.3, [3, 3]);
          drawLineSeg(ctx, pI2.x, pI2.y, pT2.x, pT2.y, pal.cyan, 1.3, [3, 3]);
          // Tangent segments PT1 and PT2
          drawLineSeg(ctx, pP.x, pP.y, pT1.x, pT1.y, pal.emerald, 2.5);
          drawLineSeg(ctx, pP.x, pP.y, pT2.x, pT2.y, pal.emerald, 2.5);
          H.drawRightAngle(ctx, pT1.x, pT1.y, pI1.x - pT1.x, pI1.y - pT1.y, pP.x - pT1.x, pP.y - pT1.y, 8, pal.gold);
          H.drawRightAngle(ctx, pT2.x, pT2.y, pI2.x - pT2.x, pI2.y - pT2.y, pP.x - pT2.x, pP.y - pT2.y, 8, pal.cyan);
          H.drawDot(ctx, pT1.x, pT1.y, 4.2, pal.gold, 'T₁', pal, -18, -4);
          H.drawDot(ctx, pT2.x, pT2.y, 4.2, pal.cyan, 'T₂', pal, 8, -4);
        }
        out.innerHTML =
          '<span class="tag tag-emerald">PT₁ = PT₂ = ' + ptLen.toFixed(2) + ' (P₁ = P₂ = ' + pwr1.toFixed(2) + ')</span>' +
          '<span>Trục đẳng phương x = ' + xRad.toFixed(2) + ' ⊥ I₁I₂</span>';
      } else {
        out.innerHTML =
          '<span class="tag tag-emerald">P(P)/(S₁) = ' + pwr1.toFixed(2) + ' = P(P)/(S₂) = ' + pwr2.toFixed(2) + '</span>' +
          '<span>P nằm trong miền giao 2 đường tròn — phương tích vẫn bằng nhau tuyệt đối!</span>';
      }

      H.drawDot(ctx, pI1.x, pI1.y, 4, pal.gold, 'I₁', pal, -14, 15);
      H.drawDot(ctx, pI2.x, pI2.y, 4, pal.cyan, 'I₂', pal, 7, 15);
      drawDragRing(ctx, pP.x, pP.y, pal.emerald);
      H.drawDot(ctx, pP.x, pP.y, 6, pal.emerald, 'P', pal, 10, -6);
    }

    const unbind = H.bindDrag2D(cvs, function () {
      const pP = toS(getXRad(), yP);
      return [{ id: 'P', x: pP.x, y: pP.y }];
    }, function (id, sx, sy) {
      yP = clamp((view.cy - sy) / view.u, -2.0, 2.0);
      rngYP.value = yP.toFixed(2);
      lblYP.textContent = yP.toFixed(2);
      draw();
    });

    rngR2.addEventListener('input', function (e) { R2 = Number(e.target.value); lblR2.textContent = R2.toFixed(2); draw(); });
    rngYP.addEventListener('input', function (e) { yP = Number(e.target.value); lblYP.textContent = yP.toFixed(2); draw(); });
    el.querySelector('#v210u3-eq').addEventListener('click', function () {
      R2 = R1; rngR2.value = R1; lblR2.textContent = R1.toFixed(2); draw();
    });

    draw();
    return { redraw: draw, destroy: unbind };
  };

  /* =========================================================
     23. vis-2.10-u4 (2D): Bẫy Chuẩn hóa hệ số c trước khi tính Phương tích
     ========================================================= */
  V['vis-2.10-u4'] = function (el, H) {
    let c = 2;
    el.innerHTML =
      '<div class="ss-vis-head"><strong>Minh họa trực quan §2.10: Bẫy Chuẩn hóa hệ số c trước khi tính Phương tích!</strong><span class="ss-vis-hint">Đổi hệ số c của c(x²+y²) − 4cx = 0 — hình tròn không hề đổi, nhưng thế trực tiếp sẽ sai gấp c lần!</span></div>' +
      '<canvas class="ss-vis-canvas" id="ss-vc"></canvas>' +
      '<div class="ss-vis-ctrl-row">' +
      '  <button class="seg-btn" data-c="1">c = 1 (Đã chuẩn hóa)</button>' +
      '  <button class="seg-btn active" data-c="2">c = 2 (Bẫy ×2!)</button>' +
      '  <button class="seg-btn" data-c="3">c = 3 (Bẫy ×3!)</button>' +
      '</div>' +
      '<div class="ss-vis-readout" id="v210u4-out"></div>';

    const cvs = el.querySelector('#ss-vc');
    const out = el.querySelector('#v210u4-out');

    function draw() {
      const pal = H.getThemePalette();
      const s = H.setupHiDPICanvas(cvs, 225);
      const ctx = s.ctx, w = s.w, h = s.h;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      const midX = w * 0.52;
      drawLineSeg(ctx, midX, 14, midX, h - 14, pal.grid, 1.2, [4, 4]);

      // LEFT: Geometric circle I(2,0), R=2 & point M0(5,0) -> d=3, true power = 9 - 4 = 5
      const u = Math.min(34, (midX - 40) / 6.2);
      const ox = 24, cy = h * 0.56;
      const toS = function (x, y) { return { x: ox + x * u, y: cy - y * u }; };

      const pO = toS(0, 0), pI = toS(2, 0), pM = toS(5, 0);
      drawLineSeg(ctx, 12, cy, midX - 12, cy, pal.axis, 1.2);
      drawLineSeg(ctx, pO.x, 22, pO.x, h - 22, pal.axis, 1.2);

      // Fixed circle (never changes with c!)
      ctx.beginPath(); ctx.arc(pI.x, pI.y, 2 * u, 0, Math.PI * 2);
      ctx.fillStyle = pal.goldSoft; ctx.fill();
      ctx.strokeStyle = pal.gold; ctx.lineWidth = 2.4; ctx.stroke();

      // Tangent from M0(5,0) to (S): cos(phi)=2/3 -> T = (2 + 4/3, 2*sqrt(5)/3)
      const tx = 2 + 4 / 3, ty = (2 * Math.sqrt(5)) / 3;
      const pT = toS(tx, ty);
      drawLineSeg(ctx, pI.x, pI.y, pT.x, pT.y, pal.gold, 1.4, [3, 3]);
      drawLineSeg(ctx, pM.x, pM.y, pT.x, pT.y, pal.emerald, 2.4);
      H.drawRightAngle(ctx, pT.x, pT.y, pI.x - pT.x, pI.y - pT.y, pM.x - pT.x, pM.y - pT.y, 8, pal.emerald);

      H.drawDot(ctx, pI.x, pI.y, 4.5, pal.gold, 'I(2,0)', pal, -18, 17);
      H.drawDot(ctx, pM.x, pM.y, 5.5, pal.cyan, 'M₀(5,0)', pal, -26, 17);
      H.drawDot(ctx, pT.x, pT.y, 4, pal.emerald, 'T', pal, 4, -8);

      ctx.fillStyle = pal.text;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('Hình tròn KHÔNG ĐỔI (R=2, d=3)', 16, 22);
      ctx.fillStyle = pal.emerald;
      ctx.fillText('M₀T² = d² − R² = 5', pT.x + 12, pT.y - 6);

      // RIGHT: Bar comparison — Direct substitution (WRONG if c>1) vs Normalized (RIGHT)
      const rx = midX + 16;
      const rw = w - rx - 14;
      const eqStr = c === 1 ? 'x² + y² − 4x = 0' : (c + '(x² + y²) − ' + (4 * c) + 'x = 0');
      ctx.fillStyle = pal.text;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.fillText('PT đề: ' + eqStr, rx, 26);

      const maxVal = 16;
      const barBaseY = h - 42;
      const maxH = 112;
      const barW = Math.min(64, rw * 0.30);
      const b1x = rx + rw * 0.14;
      const b2x = rx + rw * 0.58;

      const rightVal = 5;
      const directVal = 5 * c;
      const h1 = (rightVal / maxVal) * maxH;
      const h2 = (directVal / maxVal) * maxH;

      // Baseline
      drawLineSeg(ctx, rx, barBaseY, rx + rw, barBaseY, pal.axis, 1.3);

      // Bar 1: Normalized (always 5, emerald)
      ctx.fillStyle = pal.emeraldSoft;
      ctx.strokeStyle = pal.emerald; ctx.lineWidth = 2;
      ctx.fillRect(b1x, barBaseY - h1, barW, h1);
      ctx.strokeRect(b1x, barBaseY - h1, barW, h1);
      ctx.fillStyle = pal.emerald;
      ctx.font = '700 12.5px "JetBrains Mono", monospace';
      ctx.fillText('5', b1x + barW / 2 - 5, barBaseY - h1 - 7);
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText('Chia ' + c + ' trước', b1x - 4, barBaseY + 15);
      ctx.fillText('(ĐÚNG: P=5)', b1x - 4, barBaseY + 29);

      // Bar 2: Direct substitution (5*c, emerald if c==1 else rose!)
      const col2 = c === 1 ? pal.emerald : pal.rose;
      ctx.fillStyle = c === 1 ? pal.emeraldSoft : pal.roseSoft;
      ctx.strokeStyle = col2; ctx.lineWidth = 2;
      ctx.fillRect(b2x, barBaseY - h2, barW, h2);
      ctx.strokeRect(b2x, barBaseY - h2, barW, h2);
      ctx.fillStyle = col2;
      ctx.font = '700 12.5px "JetBrains Mono", monospace';
      ctx.fillText(String(directVal), b2x + barW / 2 - (directVal >= 10 ? 9 : 5), barBaseY - h2 - 7);
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText('Thế trực tiếp', b2x - 6, barBaseY + 15);
      ctx.fillText(c === 1 ? '(Khớp P=5)' : '(SAI! ×' + c + ' lần)', b2x - 6, barBaseY + 29);

      out.innerHTML = c === 1
        ? '<span class="tag tag-emerald">c = 1 (Đã chuẩn hóa): f(M₀) = P(M₀)/(S) = 5</span><span>Hệ số bậc hai bằng 1 → Thế M₀(5,0) ra đúng d² − R² = 5!</span>'
        : '<span class="tag tag-rose">Thế trực tiếp (SAI): f(M₀) = 5 × ' + c + ' = ' + directVal + '</span><span class="tag tag-emerald">Chia cho ' + c + ' trước (ĐÚNG): P = 5</span>';
    }

    el.querySelectorAll('[data-c]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        c = Number(btn.dataset.c);
        el.querySelectorAll('[data-c]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        draw();
      });
    });

    draw();
    return { redraw: draw, destroy: function () {} };
  };
})();
