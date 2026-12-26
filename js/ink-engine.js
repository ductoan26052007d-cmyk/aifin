/* =========================================================
   Pro Calligraphic & Ultra-Low-Latency Ink Engine
   (Bộ máy viết tay siêu mượt & làm đẹp nét chữ tự động)
   - Isotropic 2D One-Euro Adaptive Filter (0ms fast tracking + silky slow curve stability)
   - Velocity + Hardware Stylus Pressure + 35° Oblique Fountain-Pen Nib Modulation
   - Corner-Preserving Stroke Beautifier (sharp vertices kept crisp, curves silky smooth)
   - Single-Pass Filled Calligraphic Ribbon Renderer (zero sausage bumps, tapered tips)
   - O(1) Immediate Live Ribbon Drawer (pixel-consistent live ink with zero rAF queue delay)
   Contract: window.AfinApp.InkEngine
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const BEAUTY_KEY = 'afin_ink_beauty_v1';
  const LEVELS = ['high', 'normal', 'off'];
  const LEVEL_META = {
    high:   { label: 'Đẹp nét: Cao',   short: 'Cao',   minCutoff: 2.9, beta: 0.044, dCutoff: 1.0, smoothPasses: 2, nibAmt: 0.28, rdpEps: 0.36 },
    normal: { label: 'Đẹp nét: Chuẩn', short: 'Chuẩn', minCutoff: 4.4, beta: 0.062, dCutoff: 1.0, smoothPasses: 1, nibAmt: 0.18, rdpEps: 0.26 },
    off:    { label: 'Đẹp nét: Tắt',   short: 'Tắt',   minCutoff: 99,  beta: 1.0,   dCutoff: 1.0, smoothPasses: 0, nibAmt: 0.12, rdpEps: 0 }
  };

  // 35° classic fountain-pen nib vector (down-right & vertical strokes subtly fuller; up-right hairlines crisp)
  const NIB_SIN = Math.sin(35 * Math.PI / 180);
  const NIB_COS = Math.cos(35 * Math.PI / 180);

  let beautyLevel = loadBeautyLevel();

  function loadBeautyLevel() {
    try {
      const v = localStorage.getItem(BEAUTY_KEY);
      if (v && LEVEL_META[v]) return v;
    } catch (e) {}
    return 'high';
  }

  function getBeautyLevel() {
    return beautyLevel;
  }

  function getBeautyMeta(lvl) {
    return LEVEL_META[lvl || beautyLevel] || LEVEL_META.high;
  }

  function setBeautyLevel(lvl) {
    if (!LEVEL_META[lvl]) return beautyLevel;
    beautyLevel = lvl;
    try { localStorage.setItem(BEAUTY_KEY, lvl); } catch (e) {}
    return beautyLevel;
  }

  function cycleBeautyLevel() {
    const idx = LEVELS.indexOf(beautyLevel);
    return setBeautyLevel(LEVELS[(idx + 1) % LEVELS.length]);
  }

  /* ---------- Isotropic 2D One-Euro Adaptive Filter ---------- */
  function smoothingFactor(dt, cutoff) {
    const r = 2 * Math.PI * cutoff * dt;
    return r / (r + 1);
  }

  function createFilter(level) {
    const cfg = getBeautyMeta(level);
    let hasInit = false;
    let prevX = 0, prevY = 0, prevT = 0;
    let filtSpeed = 0;
    let smoothSpeed = 0.32;
    let smoothPressure = 0.56;

    return {
      reset: function (x, y, tMs, initPressure) {
        hasInit = true;
        prevX = x;
        prevY = y;
        prevT = tMs || performance.now();
        filtSpeed = 0;
        smoothSpeed = 0.32;
        smoothPressure = (typeof initPressure === 'number' && initPressure > 0)
          ? Math.max(0.2, Math.min(0.95, initPressure))
          : 0.56;
        return { x: x, y: y, p: Math.round(smoothPressure * 100) / 100 };
      },

      sample: function (rawX, rawY, tMs, ev) {
        const nowT = tMs || performance.now();
        if (!hasInit) {
          const p0 = (ev && ev.pointerType === 'pen' && ev.pressure > 0) ? ev.pressure : 0.56;
          return this.reset(rawX, rawY, nowT, p0);
        }

        const dtMs = Math.max(1, Math.min(80, nowT - prevT));
        const dtSec = dtMs * 0.001;
        const dxRaw = rawX - prevX;
        const dyRaw = rawY - prevY;
        const distRaw = Math.hypot(dxRaw, dyRaw);

        let outX = rawX;
        let outY = rawY;
        if (cfg.smoothPasses > 0) {
          // Isotropic speed in logical px/sec -> preserves exact circles & diagonal loops!
          const instSpeed = distRaw / dtSec;
          const alphaD = smoothingFactor(dtSec, cfg.dCutoff);
          filtSpeed = alphaD * instSpeed + (1 - alphaD) * filtSpeed;
          const cutoff = cfg.minCutoff + cfg.beta * filtSpeed;
          const alpha = smoothingFactor(dtSec, cutoff);
          outX = prevX + alpha * dxRaw;
          outY = prevY + alpha * dyRaw;
        }

        // Dynamic expressive pressure (hardware stylus + velocity calligraphy)
        const pxPerMs = distRaw / dtMs;
        smoothSpeed = smoothSpeed * 0.72 + pxPerMs * 0.28;
        // Velocity curve: deliberate slow curves = lush 0.84, brisk connectors = delicate 0.26
        const velP = Math.max(0.26, Math.min(0.86, 0.82 - smoothSpeed * 0.29));

        const isPen = Boolean(ev && ev.pointerType === 'pen');
        const hasRealPressure = isPen && typeof ev.pressure === 'number' && ev.pressure > 0 && Math.abs(ev.pressure - 0.5) > 0.015;
        if (hasRealPressure) {
          // Blend 78% real stylus pressure + 22% gentle velocity flow for ultra-refined feel
          const targetP = Math.max(0.16, Math.min(1.0, ev.pressure * 0.78 + velP * 0.22));
          smoothPressure = smoothPressure * 0.48 + targetP * 0.52;
        } else {
          smoothPressure = smoothPressure * 0.62 + velP * 0.38;
        }

        prevX = outX;
        prevY = outY;
        prevT = nowT;

        return {
          x: Math.round(outX * 10) / 10,
          y: Math.round(outY * 10) / 10,
          p: Math.round(smoothPressure * 100) / 100
        };
      }
    };
  }

  /* ---------- Nib & Radius Math (Shared Between Live & Baked Ribbon) ---------- */
  function nibMultiplier(tx, ty, nibAmt) {
    if (!nibAmt) return 1.0;
    // Cross magnitude against 35° nib axis: 0 = thin diagonal up-right hairline, 1 = full down-right stroke
    const cross = Math.abs(tx * NIB_SIN - ty * NIB_COS);
    // Subtle, graceful range around 1.0 (e.g. 0.86 .. 1.14 at nibAmt=0.28)
    return (1 - nibAmt * 0.48) + nibAmt * cross;
  }

  function computeHalfWidth(baseW, pressure, tx, ty, isCalligraphic, nibAmt) {
    const p = Math.max(0.14, Math.min(1.0, pressure || 0.55));
    if (!isCalligraphic) {
      return Math.max(0.45, baseW * 0.46);
    }
    const pFactor = 0.46 + 0.74 * p; // range ~0.56x .. 1.20x
    const nib = nibMultiplier(tx, ty, nibAmt);
    return Math.max(0.42, Math.min(baseW * 0.88, baseW * 0.5 * pFactor * nib));
  }

  /* ---------- Corner-Preserving Stroke Beautifier (Runs in <0.3ms on Pen-Up) ---------- */
  function pointSegDistSq(px, py, ax, ay, bx, by) {
    const vx = bx - ax, vy = by - ay;
    const lenSq = vx * vx + vy * vy;
    if (lenSq < 1e-6) return (px - ax) * (px - ax) + (py - ay) * (py - ay);
    let t = ((px - ax) * vx + (py - ay) * vy) / lenSq;
    if (t < 0) t = 0; else if (t > 1) t = 1;
    const dx = px - (ax + t * vx), dy = py - (ay + t * vy);
    return dx * dx + dy * dy;
  }

  function rdpSimplify(xs, ys, ps, pinned, eps) {
    const n = xs.length;
    if (n <= 3 || eps <= 0) return { xs: xs, ys: ys, ps: ps };
    const keep = new Uint8Array(n);
    keep[0] = 1;
    keep[n - 1] = 1;
    for (let i = 1; i < n - 1; i++) {
      if (pinned[i]) keep[i] = 1;
    }

    const epsSq = eps * eps;
    const stack = [[0, n - 1]];
    while (stack.length) {
      const pair = stack.pop();
      const s = pair[0], e = pair[1];
      if (e - s <= 1) continue;

      // Respect pinned sharp corners by splitting around them first
      let pinSplit = -1;
      for (let k = s + 1; k < e; k++) {
        if (pinned[k]) { pinSplit = k; break; }
      }
      if (pinSplit !== -1) {
        stack.push([s, pinSplit], [pinSplit, e]);
        continue;
      }

      let maxD = -1, idx = -1;
      for (let i = s + 1; i < e; i++) {
        const d = pointSegDistSq(xs[i], ys[i], xs[s], ys[s], xs[e], ys[e]);
        if (d > maxD) { maxD = d; idx = i; }
      }
      if (maxD > epsSq && idx !== -1) {
        keep[idx] = 1;
        stack.push([s, idx], [idx, e]);
      }
    }

    const ox = [], oy = [], op = [];
    for (let i = 0; i < n; i++) {
      if (keep[i]) {
        ox.push(xs[i]);
        oy.push(ys[i]);
        op.push(ps[i]);
      }
    }
    return { xs: ox, ys: oy, ps: op };
  }

  function beautifyPoints(flatPts, level) {
    if (!Array.isArray(flatPts) || flatPts.length < 12) return flatPts;
    const cfg = getBeautyMeta(level);
    if (cfg.smoothPasses <= 0) return flatPts;

    const rawN = Math.floor(flatPts.length / 3);
    // Step 1: Micro-jitter deduplication (< 0.8px) keeping endpoints exact
    const xs = [flatPts[0]];
    const ys = [flatPts[1]];
    const ps = [flatPts[2] || 0.55];
    for (let i = 1; i < rawN - 1; i++) {
      const x = flatPts[i * 3], y = flatPts[i * 3 + 1], p = flatPts[i * 3 + 2] || 0.55;
      const dx = x - xs[xs.length - 1], dy = y - ys[ys.length - 1];
      if (dx * dx + dy * dy >= 0.64) {
        xs.push(x); ys.push(y); ps.push(p);
      }
    }
    xs.push(flatPts[(rawN - 1) * 3]);
    ys.push(flatPts[(rawN - 1) * 3 + 1]);
    ps.push(flatPts[(rawN - 1) * 3 + 2] || 0.55);

    const n = xs.length;
    if (n < 4) return flatPts;

    // Step 2: Sharp-corner detection (protects A, M, N, V, W, Z, 7, <, >, hooks & accents!)
    const pinned = new Uint8Array(n);
    pinned[0] = 1;
    pinned[n - 1] = 1;
    for (let i = 1; i < n - 1; i++) {
      const ax = xs[i] - xs[i - 1], ay = ys[i] - ys[i - 1];
      const bx = xs[i + 1] - xs[i], by = ys[i + 1] - ys[i];
      const la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
      if (la > 0.6 && lb > 0.6) {
        const cosA = (ax * bx + ay * by) / (la * lb);
        if (cosA < 0.42) pinned[i] = 1; // > 65° bend -> sharp vertex!
      }
    }

    // Step 3: Corner-preserving weighted Gaussian curve refinement
    let curX = xs, curY = ys, curP = ps;
    for (let pass = 0; pass < cfg.smoothPasses; pass++) {
      const nx = curX.slice();
      const ny = curY.slice();
      const np = curP.slice();
      for (let i = 1; i < n - 1; i++) {
        // Always smooth pressure gently for silky width transitions
        np[i] = curP[i - 1] * 0.24 + curP[i] * 0.52 + curP[i + 1] * 0.24;
        if (!pinned[i]) {
          nx[i] = curX[i - 1] * 0.22 + curX[i] * 0.56 + curX[i + 1] * 0.22;
          ny[i] = curY[i - 1] * 0.22 + curY[i] * 0.56 + curY[i + 1] * 0.22;
        }
      }
      curX = nx; curY = ny; curP = np;
    }

    // Step 4: Gentle corner-preserving RDP cleanup (removes micro-tremors & shrinks storage ~35%)
    const simp = rdpSimplify(curX, curY, curP, pinned, cfg.rdpEps);
    const out = new Array(simp.xs.length * 3);
    for (let i = 0; i < simp.xs.length; i++) {
      out[i * 3]     = Math.round(simp.xs[i] * 10) / 10;
      out[i * 3 + 1] = Math.round(simp.ys[i] * 10) / 10;
      out[i * 3 + 2] = Math.round(simp.ps[i] * 100) / 100;
    }
    return out;
  }

  /* ---------- Single-Pass Filled Calligraphic Ribbon Renderer ---------- */
  function sampleSplineSpine(pts, n) {
    // Evaluate midpoint quadratic Bézier spline into dense smooth spine points [x, y, p, cumDist]
    const sx = [pts[0]];
    const sy = [pts[1]];
    const sp = [pts[2] || 0.55];
    const sd = [0];
    let totalLen = 0;

    let prevX = pts[0], prevY = pts[1], prevP = pts[2] || 0.55;
    let prevMidX = prevX, prevMidY = prevY, prevMidP = prevP;

    for (let i = 1; i < n; i++) {
      const cx = pts[i * 3], cy = pts[i * 3 + 1], cp = pts[i * 3 + 2] || 0.55;
      let nextMidX, nextMidY, nextMidP;
      if (i < n - 1) {
        nextMidX = (cx + pts[(i + 1) * 3]) * 0.5;
        nextMidY = (cy + pts[(i + 1) * 3 + 1]) * 0.5;
        nextMidP = (cp + (pts[(i + 1) * 3 + 2] || 0.55)) * 0.5;
      } else {
        nextMidX = cx;
        nextMidY = cy;
        nextMidP = cp;
      }

      const chord = Math.hypot(nextMidX - prevMidX, nextMidY - prevMidY);
      const ctrlLen = Math.hypot(cx - prevMidX, cy - prevMidY) + Math.hypot(nextMidX - cx, nextMidY - cy);
      const bend = ctrlLen - chord;
      // Adaptive subdivision: denser on tight curves, lean on straight stretches
      const steps = Math.max(1, Math.min(10, Math.ceil(Math.max(ctrlLen / 2.6, bend * 1.4))));

      for (let k = 1; k <= steps; k++) {
        const t = k / steps;
        const inv = 1 - t;
        const qx = inv * inv * prevMidX + 2 * inv * t * cx + t * t * nextMidX;
        const qy = inv * inv * prevMidY + 2 * inv * t * cy + t * t * nextMidY;
        const qp = inv * inv * prevMidP + 2 * inv * t * cp + t * t * nextMidP;
        const d = Math.hypot(qx - prevX, qy - prevY);
        if (d >= 0.35 || (i === n - 1 && k === steps)) {
          totalLen += d;
          sx.push(qx); sy.push(qy); sp.push(qp); sd.push(totalLen);
          prevX = qx; prevY = qy; prevP = qp;
        }
      }
      prevMidX = nextMidX; prevMidY = nextMidY; prevMidP = nextMidP;
    }

    return { sx: sx, sy: sy, sp: sp, sd: sd, totalLen: totalLen };
  }

  function traceRoundCap(ctx, cx, cy, r, startAng, sweepAng, steps) {
    for (let i = 1; i < steps; i++) {
      const a = startAng + sweepAng * (i / steps);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
  }

  function drawCalligraphicRibbon(ctx, pts, baseW, color, opts) {
    if (!pts || pts.length < 3) return;
    const n = Math.floor(pts.length / 3);
    const cfg = getBeautyMeta(opts && opts.level);
    const nibAmt = (opts && typeof opts.nibAmt === 'number') ? opts.nibAmt : cfg.nibAmt;
    const isCalli = !(opts && opts.monoline);

    ctx.fillStyle = color;

    // 1-point dot (period, i-dot, Vietnamese nặng dot)
    if (n === 1) {
      const r = Math.max(0.85, baseW * (isCalli ? (0.44 + 0.44 * (pts[2] || 0.55)) : 0.48) * 0.52);
      ctx.beginPath();
      ctx.arc(pts[0], pts[1], r, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    // 2-point micro-stroke -> clean tapered capsule
    if (n === 2) {
      const x0 = pts[0], y0 = pts[1], x1 = pts[3], y1 = pts[4];
      const dx = x1 - x0, dy = y1 - y0;
      const len = Math.hypot(dx, dy);
      if (len < 0.4) {
        const r = Math.max(0.85, baseW * 0.5);
        ctx.beginPath();
        ctx.arc(x0, y0, r, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      const tx = dx / len, ty = dy / len;
      const nx = -ty, ny = tx;
      const r0 = computeHalfWidth(baseW, pts[2], tx, ty, isCalli, nibAmt) * 0.88;
      const r1 = computeHalfWidth(baseW, pts[5], tx, ty, isCalli, nibAmt) * (isCalli ? 0.58 : 0.88);
      const aN = Math.atan2(ny, nx);
      ctx.beginPath();
      ctx.moveTo(x0 + nx * r0, y0 + ny * r0);
      ctx.lineTo(x1 + nx * r1, y1 + ny * r1);
      traceRoundCap(ctx, x1, y1, r1, aN, -Math.PI, 5);
      ctx.lineTo(x1 - nx * r1, y1 - ny * r1);
      ctx.lineTo(x0 - nx * r0, y0 - ny * r0);
      traceRoundCap(ctx, x0, y0, r0, aN + Math.PI, -Math.PI, 5);
      ctx.closePath();
      ctx.fill();
      return;
    }

    const spine = sampleSplineSpine(pts, n);
    const sx = spine.sx, sy = spine.sy, sp = spine.sp, sd = spine.sd;
    const totalLen = spine.totalLen;
    const m = sx.length;

    if (m < 2 || totalLen < 0.6) {
      const r = Math.max(0.85, baseW * 0.5);
      ctx.beginPath();
      ctx.arc(pts[0], pts[1], r, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    // Arc-length entry & exit taper lengths (graceful gel-pen start & delicate lifted tail!)
    const taperStartLen = isCalli ? Math.min(11, totalLen * 0.20) : 0;
    const taperEndLen   = isCalli ? Math.min(22, totalLen * 0.34) : 0;

    const leftX = new Float32Array(m);
    const leftY = new Float32Array(m);
    const rightX = new Float32Array(m);
    const rightY = new Float32Array(m);
    const radii = new Float32Array(m);

    let lastTx = 1, lastTy = 0;
    let firstNx = 0, firstNy = 1;
    let endNx = 0, endNy = 1;
    let smoothR = 0;

    for (let i = 0; i < m; i++) {
      // Smoothed central tangent avoids normal kinks on tight curves
      let tx, ty;
      if (i === 0) {
        tx = sx[1] - sx[0]; ty = sy[1] - sy[0];
      } else if (i === m - 1) {
        tx = sx[m - 1] - sx[m - 2]; ty = sy[m - 1] - sy[m - 2];
      } else {
        const ax = sx[i] - sx[i - 1], ay = sy[i] - sy[i - 1];
        const bx = sx[i + 1] - sx[i], by = sy[i + 1] - sy[i];
        const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1;
        tx = ax / la + bx / lb;
        ty = ay / la + by / lb;
      }
      const tl = Math.hypot(tx, ty);
      if (tl > 1e-4) {
        tx /= tl; ty /= tl;
        lastTx = tx; lastTy = ty;
      } else {
        tx = lastTx; ty = lastTy;
      }

      const nx = -ty, ny = tx;
      if (i === 0) { firstNx = nx; firstNy = ny; }
      if (i === m - 1) { endNx = nx; endNy = ny; }

      let targetR = computeHalfWidth(baseW, sp[i], tx, ty, isCalli, nibAmt);

      // Smooth cubic ease for natural ink entry & lifted-pen exit tail
      const distFromStart = sd[i];
      const distFromEnd = totalLen - sd[i];
      if (taperStartLen > 0.5 && distFromStart < taperStartLen) {
        const u = distFromStart / taperStartLen;
        const ease = 1 - (1 - u) * (1 - u);
        targetR *= (0.64 + 0.36 * ease);
      }
      if (taperEndLen > 0.5 && distFromEnd < taperEndLen) {
        const u = distFromEnd / taperEndLen;
        const ease = u * (2 - u); // smooth lift-off curve
        targetR *= (0.30 + 0.70 * ease);
      }
      targetR = Math.max(0.38, targetR);
      smoothR = (i === 0) ? targetR : (smoothR * 0.55 + targetR * 0.45);
      radii[i] = smoothR;

      leftX[i]  = sx[i] + nx * smoothR;
      leftY[i]  = sy[i] + ny * smoothR;
      rightX[i] = sx[i] - nx * smoothR;
      rightY[i] = sy[i] - ny * smoothR;
    }

    // Build ONE continuous closed filled outline path (zero gaps, zero sausage bumps!)
    ctx.beginPath();
    ctx.moveTo(leftX[0], leftY[0]);
    for (let i = 1; i < m; i++) {
      ctx.lineTo(leftX[i], leftY[i]);
    }

    // Smooth rounded end-cap (outward sweep = -PI in forward tangent direction)
    const endAng = Math.atan2(endNy, endNx);
    traceRoundCap(ctx, sx[m - 1], sy[m - 1], radii[m - 1], endAng, -Math.PI, 6);

    for (let i = m - 1; i >= 0; i--) {
      ctx.lineTo(rightX[i], rightY[i]);
    }

    // Smooth rounded start-cap (outward sweep = -PI in backward tangent direction)
    const startAng = Math.atan2(firstNy, firstNx);
    traceRoundCap(ctx, sx[0], sy[0], radii[0], startAng + Math.PI, -Math.PI, 6);

    ctx.closePath();
    ctx.fill();
  }

  /* ---------- O(1) Immediate Live Filled-Ribbon Drawer (Zero Lag!) ---------- */
  function createLiveDrawer(ctx, baseW, color, isCalligraphic) {
    const cfg = getBeautyMeta();
    const nibAmt = isCalligraphic ? cfg.nibAmt : 0;
    let hasPrev = false;
    let lastMidX = 0, lastMidY = 0;
    let prevX = 0, prevY = 0, prevR = 1;
    let prevNx = 0, prevNy = 1;
    let curR = Math.max(0.45, baseW * 0.45);

    function fillQuadCap(x0, y0, r0, nx0, ny0, x1, y1, r1, nx1, ny1) {
      // Guard against hairpin ribbon twist
      if (nx0 * nx1 + ny0 * ny1 < 0) {
        nx0 = nx1; ny0 = ny1;
      }
      ctx.beginPath();
      ctx.moveTo(x0 + nx0 * r0, y0 + ny0 * r0);
      ctx.lineTo(x1 + nx1 * r1, y1 + ny1 * r1);
      ctx.lineTo(x1 - nx1 * r1, y1 - ny1 * r1);
      ctx.lineTo(x0 - nx0 * r0, y0 - ny0 * r0);
      ctx.closePath();
      ctx.fill();

      // Seamless joint disk prevents any hairline gap at sharp turns
      ctx.beginPath();
      ctx.arc(x1, y1, r1, 0, Math.PI * 2);
      ctx.fill();
    }

    return {
      begin: function (x, y, p, scaleX, scaleY) {
        curR = computeHalfWidth(baseW, p, 0, 1, isCalligraphic, nibAmt) * 0.84;
        lastMidX = x; lastMidY = y;
        prevX = x; prevY = y; prevR = curR;
        hasPrev = false;

        ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, curR, 0, Math.PI * 2);
        ctx.fill();
      },

      extend: function (cx, cy, cp, nx, ny, scaleX, scaleY) {
        const midX = (cx + nx) * 0.5;
        const midY = (cy + ny) * 0.5;
        const segLen = Math.hypot(midX - lastMidX, midY - lastMidY);
        if (segLen < 0.25) return;

        ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
        ctx.fillStyle = color;

        const steps = segLen > 14 ? 4 : (segLen > 6 ? 2 : 1);
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const inv = 1 - t;
          const qx = inv * inv * lastMidX + 2 * inv * t * cx + t * t * midX;
          const qy = inv * inv * lastMidY + 2 * inv * t * cy + t * t * midY;
          const dx = qx - prevX, dy = qy - prevY;
          const d = Math.hypot(dx, dy);
          if (d < 0.25) continue;
          const tx = dx / d, ty = dy / d;
          const curNx = -ty, curNy = tx;
          const targetR = computeHalfWidth(baseW, cp, tx, ty, isCalligraphic, nibAmt);
          curR = curR * 0.56 + targetR * 0.44;
          if (!hasPrev) {
            prevNx = curNx; prevNy = curNy;
            hasPrev = true;
          }
          fillQuadCap(prevX, prevY, prevR, prevNx, prevNy, qx, qy, curR, curNx, curNy);
          prevX = qx; prevY = qy; prevR = curR;
          prevNx = curNx; prevNy = curNy;
        }
        lastMidX = midX;
        lastMidY = midY;
      }
    };
  }

  App.InkEngine = {
    getBeautyLevel: getBeautyLevel,
    setBeautyLevel: setBeautyLevel,
    cycleBeautyLevel: cycleBeautyLevel,
    getBeautyMeta: getBeautyMeta,
    createFilter: createFilter,
    beautifyPoints: beautifyPoints,
    drawCalligraphicRibbon: drawCalligraphicRibbon,
    createLiveDrawer: createLiveDrawer,
    supportsRawUpdate: Boolean(typeof window !== 'undefined' && 'onpointerrawupdate' in window && window.isSecureContext)
  };
})();
