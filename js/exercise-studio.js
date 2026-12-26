/* =========================================================
   Focused Essay Exercise Studio (Làm bài & Ghi chép như bài thi)
   - Full-viewport exam desk with high-DPI handwriting canvas (reuses ExamHandwriting)
   - Rich "Hướng tư duy & Cách tiếp cận" pedagogy engine (all 252+ exercises)
   - Text Notes / Draft mode + Interactive quick check / TF / MCQ
   - Side-by-side Solution Comparison & Self-Grading ('Đúng', 'Một phần', 'Cần làm lại')
   - Persistent font scale (A- / A+), paper tone, stopwatch, handwritten stats
   Contract: window.AfinApp.ExerciseStudio
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const META_KEY = 'afin_exercise_studio_meta_v1';
  const PREFS_KEY = 'afin_exercise_studio_prefs_v1';
  const FONT_STEPS = [0.96, 1.04, 1.12, 1.22, 1.32, 1.42];
  const DEFAULT_FONT_IDX = 2; // 1.12x comfortable crisp reading size

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return (parsed && typeof parsed === 'object') ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) { /* ignore quota errors */ }
  }

  let metaStore = loadJson(META_KEY, {});
  const loadedPrefs = loadJson(PREFS_KEY, {});
  let prefs = Object.assign({
    fontIdx: DEFAULT_FONT_IDX,
    dimPaper: false,
    paperTone: loadedPrefs.dimPaper ? 'dim' : 'cream', // 'bright' | 'cream' | 'dim'
    stmtCollapsed: false,
    showInlineGuide: false
  }, loadedPrefs);
  if (prefs.paperTone !== 'bright' && prefs.paperTone !== 'cream' && prefs.paperTone !== 'dim') {
    prefs.paperTone = prefs.dimPaper ? 'dim' : 'cream';
  }
  prefs.dimPaper = prefs.paperTone === 'dim';

  function getExKey(lessonId, exId) {
    return String(lessonId || 'gen') + '::' + String(exId || '0');
  }

  function getHwExamId(lessonId) {
    return 'exhw__' + String(lessonId || 'gen');
  }

  function getExerciseMeta(lessonId, exId) {
    const rec = metaStore[getExKey(lessonId, exId)] || {};
    let hwStats = { pages: 0, nonEmptyPages: 0, strokes: 0, updatedAt: null };
    if (App.ExamHandwriting && typeof App.ExamHandwriting.getProblemStats === 'function') {
      hwStats = App.ExamHandwriting.getProblemStats(getHwExamId(lessonId), String(exId));
    }
    return {
      status: rec.status || null, // 'mastered' | 'partial' | 'retry' | null
      notes: rec.notes || '',
      updatedAt: rec.updatedAt || null,
      hwPages: hwStats.nonEmptyPages || 0,
      hwStrokes: hwStats.strokes || 0,
      hwUpdatedAt: hwStats.updatedAt || null
    };
  }

  function updateExerciseMeta(lessonId, exId, patch) {
    const k = getExKey(lessonId, exId);
    metaStore[k] = Object.assign({}, metaStore[k] || {}, patch, { updatedAt: Date.now() });
    saveJson(META_KEY, metaStore);
  }

  function savePrefs() {
    saveJson(PREFS_KEY, prefs);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&amp;/g, '&')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtml(html) {
    return String(html || '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/p>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeCheckAnswer(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/−/g, '-')
      .replace(/;/g, ',')
      .replace(/^m=|^k=|^t=|^d=|^s=|^v=|^x=|^y=|^z=/i, '');
  }

  function getExFormat(ex) {
    if (!ex) return 'proof';
    if (ex.format) return ex.format;
    return ex.quickCheck ? 'calc' : 'proof';
  }

  function icon(name, size) {
    if (App && typeof App.icon === 'function') return App.icon(name, size);
    return '';
  }

  /* =========================================================
     SMART THINKING & APPROACH ENGINE (Hướng tư duy & Cách tiếp cận)
     Works richly for ALL 252+ exercises and guidedExercises
     ========================================================= */
  const FORMAT_PLAYBOOK = {
    proof: {
      goal: 'Chứng minh chặt chẽ chiều thuận/đảo hoặc suy luận từ tiên đề, định nghĩa chuẩn.',
      approach: 'Bắt đầu từ giả thiết cần dùng, chuyển ngôn ngữ hình học sang ngôn ngữ vectơ / tọa độ hoặc mục tiêu thuận tiện rồi biến đổi tương đương.',
      pitfall: 'Đừng quên kiểm tra cả hai chiều (nếu là "khi và chỉ khi"), điều kiện khác $0$ và tổng hệ số bằng $0$ / khác $0$.'
    },
    calc: {
      goal: 'Tính chính xác đại lượng/tham số hoặc xác định đối tượng hình học (điểm, phương trình, khoảng cách, góc).',
      approach: 'Tóm tắt dữ kiện cùng một hệ mục tiêu, viết rõ công thức gốc trước khi thay số rồi kiểm tra lại kết quả bằng phép thế ngược.',
      pitfall: 'Coi chừng nhầm dấu khi tính hiệu tọa độ ($\\overrightarrow{AB} = B - A$), nhầm hàng/cột định thức hoặc quên chia cho $\\sum \\lambda_i$, độ dài vectơ pháp tuyến.'
    },
    truefalse: {
      goal: 'Đánh giá nhanh tính đúng/sai của mệnh đề lý thuyết.',
      approach: 'Nếu nghi SAI: chủ động tìm phản ví dụ đơn giản nhất ($n=1,2$ hoặc điểm đặc biệt $(0,0),(1,0)$). Nếu nghi ĐÚNG: đối chiếu từng giả thiết trong định lí gốc.',
      pitfall: 'Bẫy hay gặp nhất là đảo chiều định lí ($\Rightarrow$ vs $\Leftrightarrow$), bỏ sót điều kiện "độc lập", "không suy biến" hoặc trường hợp đặc biệt bằng $0$.'
    },
    fillblank: {
      goal: 'Điền đúng kết quả/công thức cô đọng vào chỗ trống.',
      approach: 'Nhận diện cấu trúc công thức chuẩn của bài học rồi tính gọn trực tiếp trên giấy nháp, giữ dạng tối giản.',
      pitfall: 'Chú ý định dạng tọa độ `(x,y,z)`, dấu âm, phân số tối giản và thứ tự đỉnh/vectơ.'
    },
    mcq_mini: {
      goal: 'Chọn chính xác phương án đúng nhanh và chắc chắn.',
      approach: 'Loại trừ trước các đáp án sai về bậc/dấu/kích thước hoặc vi phạm bất biến cơ bản, sau đó kiểm chứng 1–2 phương án còn lại.',
      pitfall: 'Đọc kỹ câu hỏi phủ định ("KHÔNG đúng", "SAI") và đối chiếu từng vế đẳng thức trước khi chốt.'
    }
  };

  function scoreOverlap(text, candidate) {
    const words = stripHtml(candidate).toLowerCase().split(/[^a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ0-9]+/);
    let score = 0;
    const seen = {};
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (w.length < 3 || seen[w]) continue;
      seen[w] = true;
      if (text.indexOf(w) !== -1) score += (w.length >= 6 ? 2 : 1);
    }
    return score;
  }

  function extractStepOutline(solHtml) {
    if (!solHtml) return [];
    const steps = [];
    const rx = /<strong>\s*((?:Bước\s*\d+|Chiều\s*(?:thuận|đảo)|Cách\s*\d+|Phần\s*\d+|Trường hợp\s*\d+)[^<]{0,60}?)\s*:?\s*<\/strong>/gi;
    let m;
    while ((m = rx.exec(solHtml)) !== null) {
      const label = m[1].trim().replace(/:$/, '');
      if (label && steps.indexOf(label) === -1) steps.push(label);
      if (steps.length >= 5) break;
    }
    return steps;
  }

  function buildThinkingGuide(ex, lessonId) {
    const rev = (App.LESSON_REVIEWS || {})[lessonId] || null;
    const fmt = getExFormat(ex);
    const base = FORMAT_PLAYBOOK[fmt] || FORMAT_PLAYBOOK.proof;
    const hay = stripHtml((ex.title || '') + ' ' + (ex.statement || '')).toLowerCase();

    // Match best problemType from lesson review
    let bestPt = null;
    let bestScore = 0;
    if (rev && Array.isArray(rev.problemTypes)) {
      rev.problemTypes.forEach(function (pt) {
        const s = scoreOverlap(hay, (pt.title || '') + ' ' + (pt.recognition || ''));
        if (s > bestScore) {
          bestScore = s;
          bestPt = pt;
        }
      });
    }

    // Match top relevant trap(s)
    const matchedTraps = [];
    if (rev && Array.isArray(rev.commonTraps) && rev.commonTraps.length) {
      const scoredTraps = rev.commonTraps.map(function (tr) {
        return { tr: tr, s: scoreOverlap(hay, tr) };
      }).sort(function (a, b) { return b.s - a.s; });
      if (scoredTraps[0] && scoredTraps[0].s > 0) matchedTraps.push(scoredTraps[0].tr);
      else matchedTraps.push(rev.commonTraps[0]);
      if (scoredTraps[1] && scoredTraps[1].s >= 2) matchedTraps.push(scoredTraps[1].tr);
    }

    // Recognition & goal
    const recognition = ex.thinking ||
      (bestPt && bestPt.recognition ? bestPt.recognition : '') ||
      base.goal;

    // Core approach
    let approach = ex.approach || '';
    if (!approach) {
      if (Array.isArray(ex.hints) && ex.hints.length) {
        approach = ex.hints[0];
      } else if (bestPt && Array.isArray(bestPt.methodSteps) && bestPt.methodSteps.length) {
        approach = bestPt.methodSteps[0];
      } else {
        approach = base.approach;
      }
    }

    // Step roadmap (spoiler-free!)
    let steps = [];
    if (Array.isArray(ex.steps) && ex.steps.length) {
      steps = ex.steps.slice(0, 6);
    } else if (bestPt && Array.isArray(bestPt.methodSteps) && bestPt.methodSteps.length) {
      steps = bestPt.methodSteps.slice(0, 5);
    } else {
      const extracted = extractStepOutline(ex.solution);
      if (extracted.length >= 2) {
        steps = extracted.map(function (s) { return 'Triển khai <strong>' + escapeHtml(s) + '</strong> gọn gàng trên giấy nháp.'; });
      } else if (Array.isArray(ex.hints) && ex.hints.length > 1) {
        steps = ex.hints.slice();
      } else {
        steps = [
          'Tóm tắt giả thiết & yêu cầu của đề bài (xác định không gian $\\mathbf{A}^n$ hay $\\mathbf{E}^n$).',
          'Áp dụng định nghĩa / công thức trọng tâm tương ứng để lập phương trình hoặc biến đổi.',
          'Kết luận rõ ràng và kiểm chứng lại bằng phép thế ngược / trường hợp đặc biệt.'
        ];
      }
    }

    // Pitfalls
    const pitfalls = [];
    if (ex.pitfalls) {
      if (Array.isArray(ex.pitfalls)) pitfalls.push.apply(pitfalls, ex.pitfalls);
      else pitfalls.push(ex.pitfalls);
    } else {
      if (matchedTraps.length) pitfalls.push.apply(pitfalls, matchedTraps);
      else pitfalls.push(base.pitfall);
    }

    // Extra formula cue (at most 1 concise formula card from lesson review matching overlap)
    let keyFormula = null;
    if (rev && Array.isArray(rev.coreFormulas) && rev.coreFormulas.length) {
      const scoredF = rev.coreFormulas.map(function (cf) {
        return { cf: cf, s: scoreOverlap(hay, (cf.name || '') + ' ' + (cf.note || '')) };
      }).sort(function (a, b) { return b.s - a.s; });
      if (scoredF[0] && scoredF[0].s >= 2) keyFormula = scoredF[0].cf;
    }

    return {
      problemTypeTitle: (!ex.thinking && bestPt && bestScore >= 2) ? stripHtml(bestPt.title) : '',
      recognition: recognition,
      approach: approach,
      steps: steps,
      pitfalls: pitfalls,
      keyFormula: keyFormula,
      hints: Array.isArray(ex.hints) ? ex.hints : []
    };
  }

  function renderThinkingGuideGrid(guide, opts) {
    opts = opts || {};
    const compact = Boolean(opts.compact);
    let h = '<div class="exs-guide-grid' + (compact ? ' compact' : '') + '">';

    h += '  <div class="exs-guide-card g-cyan">';
    h += '    <div class="exs-gc-kicker">' + icon('compass', 13) + '<span>1. Nhận diện &amp; Mục tiêu</span></div>';
    if (guide.problemTypeTitle) {
      h += '    <div class="exs-gc-tag">' + escapeHtml(guide.problemTypeTitle) + '</div>';
    }
    h += '    <div class="exs-gc-body">' + guide.recognition + '</div>';
    h += '  </div>';

    h += '  <div class="exs-guide-card g-gold">';
    h += '    <div class="exs-gc-kicker">' + icon('lightbulb', 13) + '<span>2. Cách tiếp cận (Ý tưởng mấu chốt)</span></div>';
    h += '    <div class="exs-gc-body">' + guide.approach + '</div>';
    if (guide.keyFormula) {
      h += '    <div class="exs-gc-formula"><span>' + escapeHtml(guide.keyFormula.name) + ':</span> ' + guide.keyFormula.latex + '</div>';
    }
    h += '  </div>';

    h += '  <div class="exs-guide-card g-emerald">';
    h += '    <div class="exs-gc-kicker">' + icon('list', 13) + '<span>3. Khung các bước triển khai</span></div>';
    h += '    <ol class="exs-gc-steps">';
    guide.steps.forEach(function (st) { h += '<li>' + st + '</li>'; });
    h += '    </ol>';
    h += '  </div>';

    h += '  <div class="exs-guide-card g-rose">';
    h += '    <div class="exs-gc-kicker">' + icon('shield', 13) + '<span>4. Bẫy dễ sai &amp; Mẹo kiểm chứng</span></div>';
    h += '    <ul class="exs-gc-list">';
    guide.pitfalls.forEach(function (pf) { h += '<li>' + pf + '</li>'; });
    h += '    </ul>';
    h += '  </div>';

    h += '</div>';
    return h;
  }

  function getThinkingGuideHtml(ex, lessonId, compact) {
    const g = buildThinkingGuide(ex, lessonId);
    return renderThinkingGuideGrid(g, { compact: compact });
  }

  /* =========================================================
     OVERLAY STUDIO CONTROLLER
     ========================================================= */
  let overlayEl = null;
  let state = {
    open: false,
    lessonId: '',
    list: [],
    index: 0,
    mode: 'write',        // 'write' | 'guide' | 'compare'
    inputMode: 'hand',    // 'hand' | 'text'
    hintsShown: 0,
    onUpdate: null,
    checkResult: {},      // { [exId]: { ok, input } }
    tfResult: {},         // { [exId]: { chosen, ok } }
    mcqResult: {},        // { [exId]: { chosen, ok } }
    timerSec: 0,
    timerRunning: true,
    timerId: null
  };
  let hwCtrl = null;
  let keyBound = false;

  function currentEx() {
    return state.list[state.index] || null;
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function startTimer() {
    stopTimer();
    state.timerRunning = true;
    state.timerId = setInterval(function () {
      if (!state.open || !state.timerRunning) return;
      state.timerSec++;
      const el = document.getElementById('exs-timer-val');
      if (el) el.textContent = fmtTime(state.timerSec);
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function unmountHw() {
    if (App.ExamHandwriting && typeof App.ExamHandwriting.unmount === 'function') {
      App.ExamHandwriting.unmount();
    }
    hwCtrl = null;
  }

  function ensureOverlay() {
    if (overlayEl && document.body.contains(overlayEl)) return overlayEl;
    overlayEl = document.createElement('div');
    overlayEl.id = 'exs-overlay';
    overlayEl.className = 'exs-overlay';
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');
    overlayEl.setAttribute('aria-label', 'Không gian làm bài tập tự luận');
    document.body.appendChild(overlayEl);
    return overlayEl;
  }

  function applyFontScale() {
    if (!overlayEl) return;
    const scale = FONT_STEPS[prefs.fontIdx] || 1.12;
    overlayEl.style.setProperty('--exs-scale', String(scale));
    const label = document.getElementById('exs-font-val');
    if (label) label.textContent = Math.round(scale * 100) + '%';
  }

  function renderInteractiveCheck(ex) {
    const fmt = getExFormat(ex);
    let h = '';
    if (fmt === 'truefalse') {
      const tfs = state.tfResult[ex.id];
      h += '<div class="exs-check-strip">';
      h += '  <span class="exs-check-lbl">Chốt nhanh:</span>';
      [true, false].forEach(function (val) {
        let cls = 'tf-btn exs-tf-btn';
        if (tfs) {
          if (val === ex.isTrue) cls += ' correct';
          else if (val === tfs.chosen) cls += ' wrong';
        }
        h += '  <button type="button" class="' + cls + '" data-exs-tf="' + val + '" ' + (tfs ? 'disabled' : '') + '>' + (val ? 'Mệnh đề ĐÚNG' : 'Mệnh đề SAI') + '</button>';
      });
      if (tfs) {
        h += '  <span class="quick-check-feedback ' + (tfs.ok ? 'ok' : 'err') + '">' + (tfs.ok ? 'Chính xác!' : 'Chưa đúng — Đáp án: ' + (ex.isTrue ? 'ĐÚNG' : 'SAI')) + '</span>';
      }
      h += '</div>';
    } else if (fmt === 'mcq_mini' && Array.isArray(ex.options)) {
      const mcs = state.mcqResult[ex.id];
      const letters = ['A', 'B', 'C', 'D'];
      h += '<div class="exs-mcq-strip">';
      ex.options.forEach(function (opt, oIdx) {
        let cls = 'mcq-mini-btn';
        if (mcs) {
          if (oIdx === ex.answerIndex) cls += ' correct';
          else if (oIdx === mcs.chosen) cls += ' wrong';
        }
        h += '  <button type="button" class="' + cls + '" data-exs-mcq="' + oIdx + '" ' + (mcs ? 'disabled' : '') + '>';
        h += '    <span class="option-letter">' + letters[oIdx] + '</span><span>' + opt + '</span>';
        h += '  </button>';
      });
      h += '</div>';
    } else if (ex.quickCheck && Array.isArray(ex.quickCheck.accept) && ex.quickCheck.accept.length) {
      const cs = state.checkResult[ex.id];
      h += '<div class="exs-check-strip">';
      h += '  <span class="exs-check-lbl">' + (fmt === 'fillblank' ? 'Điền đáp án:' : 'Kiểm tra đáp số nhanh:') + '</span>';
      h += '  <input type="text" class="quick-check-input exs-qc-input" id="exs-qc-inp" placeholder="' + escapeHtml(ex.quickCheck.placeholder || 'Nhập kết quả...') + '" value="' + escapeHtml(cs ? cs.input : '') + '" />';
      h += '  <button type="button" class="btn btn-sm btn-primary" id="exs-qc-btn">Kiểm tra</button>';
      if (cs) {
        h += '  <span class="quick-check-feedback ' + (cs.ok ? 'ok' : 'err') + '">' + (cs.ok ? 'Khớp đáp án: ' + ex.quickCheck.displayAnswer : 'Chưa khớp — thử lại hoặc xem đối chiếu') + '</span>';
      }
      h += '</div>';
    }
    return h;
  }

  function renderStudio() {
    const ov = ensureOverlay();
    const ex = currentEx();
    if (!ex) {
      close();
      return;
    }

    unmountHw();

    const meta = getExerciseMeta(state.lessonId, ex.id);
    const guide = buildThinkingGuide(ex, state.lessonId);
    const fmt = getExFormat(ex);
    const fmtMap = { truefalse: 'Đúng / Sai', fillblank: 'Điền khuyết', mcq_mini: 'Trắc nghiệm', calc: 'Tính toán', proof: 'Chứng minh' };
    const lvlMap = { basic: 'Cơ bản', intermediate: 'Vận dụng', advanced: 'Nâng cao' };
    const isCompare = state.mode === 'compare';

    let statusBadge = '';
    if (meta.status === 'mastered') statusBadge = '<span class="exs-status-pill ok">✓ Đúng hoàn toàn</span>';
    else if (meta.status === 'partial') statusBadge = '<span class="exs-status-pill warn">◐ Đúng một phần</span>';
    else if (meta.status === 'retry') statusBadge = '<span class="exs-status-pill err">↻ Cần làm lại</span>';

    let h = '';
    // Topbar
    h += '<header class="exs-topbar">';
    h += '  <div class="exs-tb-left">';
    h += '    <button type="button" class="btn btn-sm exs-back-btn" id="exs-close-btn">' + icon('chevronLeft', 15) + '<span>Quay lại</span></button>';
    h += '    <span class="exs-lesson-chip">' + (state.lessonId === 'azota' ? 'Azota' : ('§' + escapeHtml(state.lessonId))) + '</span>';
    h += '    <div class="exs-nav-pair">';
    h += '      <button type="button" class="icon-btn exs-nav-btn" id="exs-prev-btn" ' + (state.index <= 0 ? 'disabled' : '') + ' title="Bài trước">' + icon('chevronLeft', 14) + '</button>';
    h += '      <span class="exs-counter">Bài <strong>' + (state.index + 1) + '</strong> / ' + state.list.length + '</span>';
    h += '      <button type="button" class="icon-btn exs-nav-btn" id="exs-next-btn" ' + (state.index >= state.list.length - 1 ? 'disabled' : '') + ' title="Bài tiếp theo">' + icon('chevronRight', 14) + '</button>';
    h += '    </div>';
    if (statusBadge) h += statusBadge;
    h += '  </div>';

    h += '  <div class="exs-tb-right">';
    h += '    <div class="exs-timer-pill" title="Bấm để tạm dừng / tiếp tục đồng hồ">';
    h += '      <button type="button" class="exs-timer-btn" id="exs-timer-toggle">' + icon(state.timerRunning ? 'clock' : 'play', 13) + '<span id="exs-timer-val">' + fmtTime(state.timerSec) + '</span></button>';
    h += '      <button type="button" class="exs-timer-rst" id="exs-timer-reset" title="Đặt lại đồng hồ">↺</button>';
    h += '    </div>';
    h += '    <div class="exs-font-ctrl" title="Chỉnh cỡ chữ">';
    h += '      <button type="button" id="exs-font-dec" aria-label="Giảm cỡ chữ">A−</button>';
    h += '      <span id="exs-font-val">' + Math.round((FONT_STEPS[prefs.fontIdx] || 1.12) * 100) + '%</span>';
    h += '      <button type="button" id="exs-font-inc" aria-label="Tăng cỡ chữ">A+</button>';
    h += '    </div>';
    h += '    <div class="exs-paper-switch" role="group" aria-label="Chọn màu giấy bài tập">';
    h += '      <button type="button" class="exs-paper-opt ' + (prefs.paperTone === 'bright' ? 'active' : '') + '" data-exs-tone="bright" title="Giấy trắng sáng rõ nét như giấy thi in mới">Giấy sáng</button>';
    h += '      <button type="button" class="exs-paper-opt ' + (prefs.paperTone === 'cream' ? 'active' : '') + '" data-exs-tone="cream" title="Giấy kem dịu mắt">Giấy kem</button>';
    h += '      <button type="button" class="exs-paper-opt ' + (prefs.paperTone === 'dim' ? 'active' : '') + '" data-exs-tone="dim" title="Giấy tối ban đêm">Giấy tối</button>';
    h += '    </div>';
    h += '    <button type="button" class="btn btn-sm ' + (isCompare ? 'btn-emerald' : 'btn-primary') + ' exs-compare-cta" id="exs-compare-btn">';
    h +=        icon(isCompare ? 'edit' : 'eye', 14) + '<span>' + (isCompare ? 'Quay lại viết bài' : 'Hiện đáp án đối chiếu') + '</span>';
    h += '    </button>';
    h += '  </div>';
    h += '</header>';

    // Body
    h += '<div class="exs-body">';

    // Statement Card (always crisp, collapsible so writing canvas gets maximal height)
    h += '  <section class="exs-stmt-card ' + (prefs.stmtCollapsed ? 'collapsed' : '') + '">';
    h += '    <div class="exs-stmt-head">';
    h += '      <div class="exs-stmt-title-row">';
    h += '        <span class="tag tag-amber">' + escapeHtml(lvlMap[ex.level] || ex.difficulty || 'Tự luận') + '</span>';
    h += '        <span class="tag">' + escapeHtml(fmtMap[fmt] || 'Tự luận') + '</span>';
    if (meta.hwStrokes > 0) {
      h += '        <span class="tag tag-cyan">' + icon('edit', 12) + '<span>Đã viết ' + meta.hwPages + ' tr</span></span>';
    }
    h += '        <h2 class="exs-stmt-title">' + escapeHtml(ex.title || 'Bài tập') + '</h2>';
    h += '      </div>';
    h += '      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">';
    h += '        <button type="button" class="btn btn-sm ' + (state.mode === 'guide' ? 'btn-amber' : '') + '" id="exs-quick-guide-btn">' + icon('compass', 13) + '<span>Hướng tư duy</span></button>';
    h += '        <button type="button" class="btn btn-sm btn-ghost" id="exs-stmt-toggle">' + (prefs.stmtCollapsed ? 'Hiện đề bài' : 'Thu gọn đề') + '</button>';
    h += '      </div>';
    h += '    </div>';
    if (!prefs.stmtCollapsed) {
      h += '    <div class="exs-stmt-content">' + (ex.statement || '') + '</div>';
      h += renderInteractiveCheck(ex);
    }
    h += '  </section>';

    // Mode Switcher Bar
    h += '  <div class="exs-mode-bar">';
    h += '    <div class="segmented-control exs-mode-tabs">';
    h += '      <button type="button" class="seg-btn ' + (state.mode === 'write' ? 'active' : '') + '" data-exs-mode="write">' + icon('edit', 14) + '<span>Làm bài &amp; Ghi chép</span></button>';
    h += '      <button type="button" class="seg-btn ' + (state.mode === 'guide' ? 'active' : '') + '" data-exs-mode="guide">' + icon('compass', 14) + '<span>Hướng tư duy &amp; Cách tiếp cận</span></button>';
    h += '      <button type="button" class="seg-btn ' + (state.mode === 'compare' ? 'active' : '') + '" data-exs-mode="compare">' + icon('check', 14) + '<span>Đối chiếu đáp án</span></button>';
    h += '    </div>';

    if (state.mode === 'write') {
      h += '    <div class="exs-input-switch">';
      h += '      <button type="button" class="exs-sub-pill ' + (state.inputMode === 'hand' ? 'active' : '') + '" data-exs-input="hand">' + icon('edit', 13) + '<span>Viết tay (giấy thi)</span></button>';
      h += '      <button type="button" class="exs-sub-pill ' + (state.inputMode === 'text' ? 'active' : '') + '" data-exs-input="text">' + icon('fileText', 13) + '<span>Ghi chú chữ</span></button>';
      h += '      <button type="button" class="exs-sub-pill ' + (prefs.showInlineGuide ? 'active' : '') + '" id="exs-inline-guide-tog">' + icon('lightbulb', 13) + '<span>Gợi ý tư duy nhanh</span></button>';
      h += '    </div>';
    }
    h += '  </div>';

    // Main Pane Content
    if (state.mode === 'write') {
      if (prefs.showInlineGuide) {
        h += '<div class="exs-inline-guide-wrap">' + renderThinkingGuideGrid(guide, { compact: true }) + '</div>';
      }
      if (state.inputMode === 'hand') {
        h += '<section class="exs-desk-shell er-single-desk">';
        h += '  <div id="exs-hw-mount" class="exs-hw-mount"></div>';
        h += '</section>';
      } else {
        h += '<section class="exs-notes-shell">';
        h += '  <div class="exs-notes-head">';
        h += '    <div><strong>Nháp &amp; Trình bày lời giải bằng chữ</strong><span>Tự động lưu riêng cho từng bài khi bạn gõ.</span></div>';
        h += '    <span class="tag tag-emerald" id="exs-notes-saved">' + (meta.notes ? 'Đã lưu' : 'Sẵn sàng') + '</span>';
        h += '  </div>';
        h += '  <textarea class="exs-notes-textarea" id="exs-notes-textarea" placeholder="Ghi lại ý tưởng, phác thảo hướng giải, công thức biến đổi hoặc đáp số của bạn tại đây...">' + escapeHtml(meta.notes) + '</textarea>';
        h += '</section>';
      }
    } else if (state.mode === 'guide') {
      h += '<section class="exs-guide-pane">';
      h += '  <div class="exs-guide-banner">';
      h += '    <div>';
      h += '      <h3>Hướng tư duy &amp; Cách tiếp cận bài toán</h3>';
      h += '      <p>Định hướng cách nghĩ từ giả thiết đến lời giải — không làm lộ đáp số để bạn vẫn tự làm trọn vẹn.</p>';
      h += '    </div>';
      h += '    <button type="button" class="btn btn-primary" data-exs-mode="write">' + icon('edit', 14) + '<span>Bắt tay làm ngay</span></button>';
      h += '  </div>';
      h += renderThinkingGuideGrid(guide, { compact: false });

      if (guide.hints.length) {
        h += '  <div class="exs-hints-box">';
        h += '    <div class="exs-hints-head">';
        h += '      <strong>' + icon('lightbulb', 15) + '<span>Gợi ý mở từng bước (' + Math.min(state.hintsShown, guide.hints.length) + ' / ' + guide.hints.length + ')</span></strong>';
        if (state.hintsShown < guide.hints.length) {
          h += '      <button type="button" class="btn btn-sm btn-amber" id="exs-show-hint-btn">Mở gợi ý tiếp theo</button>';
        }
        h += '    </div>';
        if (state.hintsShown === 0) {
          h += '    <p class="exs-hints-empty">Nếu bị kẹt hướng đi, bấm “Mở gợi ý tiếp theo” để xem từng nấc thang nhỏ.</p>';
        } else {
          h += '    <ol class="exs-hints-list">';
          for (let i = 0; i < Math.min(state.hintsShown, guide.hints.length); i++) {
            h += '<li>' + guide.hints[i] + '</li>';
          }
          h += '    </ol>';
        }
        h += '  </div>';
      }
      h += '</section>';
    } else {
      // Side-by-side comparison mode!
      const snaps = (App.ExamHandwriting && typeof App.ExamHandwriting.getProblemPageSnapshots === 'function')
        ? App.ExamHandwriting.getProblemPageSnapshots(getHwExamId(state.lessonId), String(ex.id), prefs.paperTone)
        : [];
      const hasNotes = Boolean(meta.notes && meta.notes.trim());

      h += '<section class="exs-compare-grid">';
      // Left: User work
      h += '  <div class="exs-cmp-col exs-cmp-mine">';
      h += '    <div class="exs-cmp-head">';
      h += '      <div><span class="exs-cmp-kicker">Bài làm của bạn</span><h3>Bản nháp &amp; Ghi chép</h3></div>';
      h += '      <button type="button" class="btn btn-sm" data-exs-mode="write">' + icon('edit', 13) + '<span>Quay lại sửa bài</span></button>';
      h += '    </div>';

      if (snaps.length) {
        h += '    <div class="exs-snap-list">';
        snaps.forEach(function (sn) {
          h += '      <figure class="exs-snap-item">';
          h += '        <figcaption>Trang ' + sn.pageNum + ' · ' + sn.strokes + ' nét</figcaption>';
          h += '        <img src="' + sn.dataUrl + '" alt="Bài viết tay trang ' + sn.pageNum + '" />';
          h += '      </figure>';
        });
        h += '    </div>';
      } else {
        h += '    <div class="exs-empty-work">';
        h += '      <p>Bạn chưa viết tay bài này trên giấy nháp.</p>';
        h += '      <button type="button" class="btn btn-sm btn-primary" data-exs-mode="write">' + icon('edit', 13) + '<span>Mở giấy viết tay</span></button>';
        h += '    </div>';
      }

      if (hasNotes) {
        h += '    <div class="exs-cmp-notes">';
        h += '      <strong>Ghi chú chữ của bạn</strong>';
        h += '      <pre>' + escapeHtml(meta.notes) + '</pre>';
        h += '    </div>';
      }
      h += '  </div>';

      // Right: Official Solution & Self-assessment
      h += '  <div class="exs-cmp-col exs-cmp-sol">';
      h += '    <div class="exs-cmp-head">';
      h += '      <div><span class="exs-cmp-kicker sol">Đáp án chuẩn để đối chiếu</span><h3>Lời giải chi tiết từng bước</h3></div>';
      h += '      <button type="button" class="btn btn-sm btn-ghost" id="exs-toggle-cmp-guide">Xem hướng tư duy</button>';
      h += '    </div>';
      h += '    <div class="exs-cmp-guide-drop" id="exs-cmp-guide-drop" style="display:none">' + renderThinkingGuideGrid(guide, { compact: true }) + '</div>';
      h += '    <div class="exs-sol-body">' + (ex.solution || '<p>Chưa có lời giải chi tiết.</p>') + '</div>';

      h += '    <div class="exs-grade-bar">';
      h += '      <span class="exs-grade-lbl">Tự đối chiếu kết quả của bạn:</span>';
      h += '      <div class="exs-grade-btns">';
      h += '        <button type="button" class="btn btn-sm ' + (meta.status === 'mastered' ? 'btn-emerald active' : 'btn-emerald') + '" data-exs-grade="mastered">' + icon('check', 14) + '<span>Đúng hoàn toàn (+10 XP)</span></button>';
      h += '        <button type="button" class="btn btn-sm ' + (meta.status === 'partial' ? 'btn-amber active' : '') + '" data-exs-grade="partial">◐ Đúng một phần</button>';
      h += '        <button type="button" class="btn btn-sm ' + (meta.status === 'retry' ? 'btn-danger active' : '') + '" data-exs-grade="retry">↻ Cần làm lại</button>';
      h += '      </div>';
      h += '    </div>';
      h += '  </div>';
      h += '</section>';
    }

    h += '</div>'; // .exs-body

    // Sticky compact bottom footer for instant navigation
    h += '<footer class="exs-footer">';
    h += '  <button type="button" class="btn btn-sm" id="exs-foot-prev" ' + (state.index <= 0 ? 'disabled' : '') + '>' + icon('chevronLeft', 14) + '<span>Bài trước</span></button>';
    h += '  <div class="exs-foot-dots">';
    state.list.forEach(function (item, idx) {
      const im = getExerciseMeta(state.lessonId, item.id);
      let cls = 'exs-fdot';
      if (idx === state.index) cls += ' active';
      else if (im.status === 'mastered') cls += ' ok';
      else if (im.status === 'partial') cls += ' warn';
      else if (im.status === 'retry') cls += ' err';
      else if (im.hwStrokes > 0) cls += ' drafted';
      h += '<button type="button" class="' + cls + '" data-exs-jump="' + idx + '" title="Bài ' + (idx + 1) + ': ' + escapeHtml(App.plainMathText ? App.plainMathText(item.title) : stripHtml(item.title)) + '">' + (idx + 1) + '</button>';
    });
    h += '  </div>';
    h += '  <button type="button" class="btn btn-sm btn-primary" id="exs-foot-next" ' + (state.index >= state.list.length - 1 ? 'disabled' : '') + '><span>Bài tiếp</span>' + icon('chevronRight', 14) + '</button>';
    h += '</footer>';

    ov.classList.toggle('exs-paper-bright', prefs.paperTone === 'bright');
    ov.innerHTML = h;
    applyFontScale();
    if (App.renderMath) App.renderMath(ov);

    // Mount handwriting canvas when in hand mode
    if (state.mode === 'write' && state.inputMode === 'hand') {
      const mountHost = document.getElementById('exs-hw-mount');
      if (mountHost && App.ExamHandwriting && typeof App.ExamHandwriting.mount === 'function') {
        hwCtrl = App.ExamHandwriting.mount(mountHost, {
          examId: getHwExamId(state.lessonId),
          probNum: String(ex.id),
          isDimPaper: function () { return prefs.paperTone === 'dim'; },
          getPaperTone: function () { return prefs.paperTone; },
          onChange: function () {
            if (typeof state.onUpdate === 'function') {
              // Lightweight defer so canvas baking stays buttery smooth
            }
          }
        });
      }
    }

    bindStudioEvents(ex);
  }

  function bindStudioEvents(ex) {
    const closeBtn = document.getElementById('exs-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', close);

    function goIdx(nextIdx) {
      if (nextIdx < 0 || nextIdx >= state.list.length || nextIdx === state.index) return;
      state.index = nextIdx;
      state.hintsShown = 0;
      state.mode = 'write';
      state.timerSec = 0;
      renderStudio();
    }

    ['exs-prev-btn', 'exs-foot-prev'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', function () { goIdx(state.index - 1); });
    });
    ['exs-next-btn', 'exs-foot-next'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', function () { goIdx(state.index + 1); });
    });

    overlayEl.querySelectorAll('[data-exs-jump]').forEach(function (b) {
      b.addEventListener('click', function () { goIdx(Number(b.dataset.exsJump)); });
    });

    const tTog = document.getElementById('exs-timer-toggle');
    if (tTog) {
      tTog.addEventListener('click', function () {
        state.timerRunning = !state.timerRunning;
        const val = fmtTime(state.timerSec);
        tTog.innerHTML = icon(state.timerRunning ? 'clock' : 'play', 13) + '<span id="exs-timer-val">' + val + '</span>';
      });
    }
    const tRst = document.getElementById('exs-timer-reset');
    if (tRst) {
      tRst.addEventListener('click', function () {
        state.timerSec = 0;
        const el = document.getElementById('exs-timer-val');
        if (el) el.textContent = '00:00';
      });
    }

    const fDec = document.getElementById('exs-font-dec');
    const fInc = document.getElementById('exs-font-inc');
    if (fDec) {
      fDec.addEventListener('click', function () {
        prefs.fontIdx = Math.max(0, prefs.fontIdx - 1);
        savePrefs();
        applyFontScale();
      });
    }
    if (fInc) {
      fInc.addEventListener('click', function () {
        prefs.fontIdx = Math.min(FONT_STEPS.length - 1, prefs.fontIdx + 1);
        savePrefs();
        applyFontScale();
      });
    }

    overlayEl.querySelectorAll('[data-exs-tone]').forEach(function (b) {
      b.addEventListener('click', function () {
        prefs.paperTone = b.dataset.exsTone;
        prefs.dimPaper = prefs.paperTone === 'dim';
        savePrefs();
        overlayEl.classList.toggle('exs-paper-bright', prefs.paperTone === 'bright');
        overlayEl.querySelectorAll('[data-exs-tone]').forEach(function (x) {
          x.classList.toggle('active', x === b);
        });
        if (hwCtrl && typeof hwCtrl.refreshPaperTone === 'function') {
          hwCtrl.refreshPaperTone();
        } else if (state.mode === 'compare') {
          renderStudio();
        }
      });
    });

    const cmpBtn = document.getElementById('exs-compare-btn');
    if (cmpBtn) {
      cmpBtn.addEventListener('click', function () {
        state.mode = (state.mode === 'compare') ? 'write' : 'compare';
        renderStudio();
      });
    }

    const qGuide = document.getElementById('exs-quick-guide-btn');
    if (qGuide) {
      qGuide.addEventListener('click', function () {
        state.mode = (state.mode === 'guide') ? 'write' : 'guide';
        renderStudio();
      });
    }

    const stTog = document.getElementById('exs-stmt-toggle');
    if (stTog) {
      stTog.addEventListener('click', function () {
        prefs.stmtCollapsed = !prefs.stmtCollapsed;
        savePrefs();
        renderStudio();
      });
    }

    overlayEl.querySelectorAll('[data-exs-mode]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.mode = b.dataset.exsMode;
        renderStudio();
      });
    });

    overlayEl.querySelectorAll('[data-exs-input]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.inputMode = b.dataset.exsInput;
        renderStudio();
      });
    });

    const inlineGTog = document.getElementById('exs-inline-guide-tog');
    if (inlineGTog) {
      inlineGTog.addEventListener('click', function () {
        prefs.showInlineGuide = !prefs.showInlineGuide;
        savePrefs();
        renderStudio();
      });
    }

    const showHintBtn = document.getElementById('exs-show-hint-btn');
    if (showHintBtn) {
      showHintBtn.addEventListener('click', function () {
        state.hintsShown++;
        renderStudio();
      });
    }

    const cmpGuideTog = document.getElementById('exs-toggle-cmp-guide');
    const cmpGuideDrop = document.getElementById('exs-cmp-guide-drop');
    if (cmpGuideTog && cmpGuideDrop) {
      cmpGuideTog.addEventListener('click', function () {
        const show = cmpGuideDrop.style.display === 'none';
        cmpGuideDrop.style.display = show ? 'block' : 'none';
        cmpGuideTog.textContent = show ? 'Ẩn hướng tư duy' : 'Xem hướng tư duy';
        if (show && App.renderMath) App.renderMath(cmpGuideDrop);
      });
    }

    const notesTa = document.getElementById('exs-notes-textarea');
    const notesSaved = document.getElementById('exs-notes-saved');
    if (notesTa) {
      let saveT = null;
      notesTa.addEventListener('input', function () {
        if (notesSaved) notesSaved.textContent = 'Đang lưu...';
        clearTimeout(saveT);
        saveT = setTimeout(function () {
          updateExerciseMeta(state.lessonId, ex.id, { notes: notesTa.value });
          if (notesSaved) notesSaved.textContent = 'Đã lưu';
        }, 250);
      });
    }

    // Interactive checks inside studio
    overlayEl.querySelectorAll('[data-exs-tf]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (state.tfResult[ex.id]) return;
        const chosen = b.dataset.exsTf === 'true';
        const ok = chosen === Boolean(ex.isTrue);
        state.tfResult[ex.id] = { chosen: chosen, ok: ok };
        if (App.SoundFX) App.SoundFX.play(ok ? 'correct' : 'wrong');
        if (App.SmartStudy && typeof App.SmartStudy.recordExerciseAttempt === 'function') {
          App.SmartStudy.recordExerciseAttempt(state.lessonId, ex, ok);
        }
        renderStudio();
      });
    });

    overlayEl.querySelectorAll('[data-exs-mcq]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (state.mcqResult[ex.id]) return;
        const chosen = Number(b.dataset.exsMcq);
        const ok = chosen === ex.answerIndex;
        state.mcqResult[ex.id] = { chosen: chosen, ok: ok };
        if (App.SoundFX) App.SoundFX.play(ok ? 'correct' : 'wrong');
        if (App.SmartStudy && typeof App.SmartStudy.recordExerciseAttempt === 'function') {
          App.SmartStudy.recordExerciseAttempt(state.lessonId, ex, ok);
        }
        renderStudio();
      });
    });

    const qcBtn = document.getElementById('exs-qc-btn');
    const qcInp = document.getElementById('exs-qc-inp');
    if (qcBtn && qcInp && ex.quickCheck) {
      function runCheck() {
        const val = qcInp.value;
        const norm = normalizeCheckAnswer(val);
        const ok = ex.quickCheck.accept.some(function (acc) {
          return normalizeCheckAnswer(acc) === norm;
        });
        state.checkResult[ex.id] = { ok: ok, input: val };
        if (App.SoundFX) App.SoundFX.play(ok ? 'correct' : 'wrong');
        if (App.SmartStudy && typeof App.SmartStudy.recordExerciseAttempt === 'function') {
          App.SmartStudy.recordExerciseAttempt(state.lessonId, ex, ok);
        }
        renderStudio();
      }
      qcBtn.addEventListener('click', runCheck);
      qcInp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') runCheck();
      });
    }

    // Self-assessment buttons in compare mode
    overlayEl.querySelectorAll('[data-exs-grade]').forEach(function (b) {
      b.addEventListener('click', function () {
        const grade = b.dataset.exsGrade;
        const prev = getExerciseMeta(state.lessonId, ex.id).status;
        updateExerciseMeta(state.lessonId, ex.id, { status: grade });
        if (grade === 'mastered') {
          if (typeof App.markExerciseDone === 'function') {
            App.markExerciseDone(ex.id);
          } else if (prev !== 'mastered' && App.addXP) {
            App.addXP(20, 'Hoàn thành tự luận §' + state.lessonId);
          }
          if (App.showToast) App.showToast('Tuyệt vời! Đã đánh dấu Đúng hoàn toàn.');
        } else if (grade === 'partial') {
          if (App.showToast) App.showToast('Đã ghi nhận Đúng một phần — xem kỹ bước thiếu nhé.');
        } else if (grade === 'retry') {
          if (App.SmartStudy && typeof App.SmartStudy.toggleExerciseBookmark === 'function') {
            if (!App.SmartStudy.isBookmarked(ex.id)) {
              App.SmartStudy.toggleExerciseBookmark(state.lessonId, ex);
            }
          }
          if (App.showToast) App.showToast('Đã đánh dấu Cần làm lại và lưu vào Sổ Lỗi Sai.');
        }
        if (typeof state.onUpdate === 'function') state.onUpdate(ex.id, grade);
        renderStudio();
      });
    });
  }

  function onGlobalKeyDown(e) {
    if (!state.open) return;
    const nb = document.getElementById('study-nb-overlay');
    if (nb && nb.classList.contains('open')) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    const inEditable = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (e.key === 'Escape') {
      if (document.body.classList.contains('er-hw-is-expanded')) return;
      close();
    } else if (!inEditable && e.altKey && e.key === 'ArrowLeft' && state.index > 0) {
      e.preventDefault();
      state.index--;
      state.hintsShown = 0;
      state.mode = 'write';
      state.timerSec = 0;
      renderStudio();
    } else if (!inEditable && e.altKey && e.key === 'ArrowRight' && state.index < state.list.length - 1) {
      e.preventDefault();
      state.index++;
      state.hintsShown = 0;
      state.mode = 'write';
      state.timerSec = 0;
      renderStudio();
    }
  }

  function open(opts) {
    opts = opts || {};
    const list = Array.isArray(opts.list) ? opts.list : [];
    if (!list.length) return;

    state.open = true;
    state.lessonId = opts.lessonId || '1.1';
    state.list = list;
    state.index = Math.max(0, Math.min(list.length - 1, Number(opts.index) || 0));
    state.mode = opts.initialMode || 'write';
    state.inputMode = opts.inputMode || 'hand';
    state.hintsShown = 0;
    state.onUpdate = typeof opts.onUpdate === 'function' ? opts.onUpdate : null;
    state.timerSec = 0;

    document.body.classList.add('exs-studio-open');
    const ov = ensureOverlay();
    ov.classList.add('open');

    if (!keyBound) {
      document.addEventListener('keydown', onGlobalKeyDown);
      keyBound = true;
    }

    startTimer();
    renderStudio();
  }

  function close() {
    if (!state.open) return;
    state.open = false;
    stopTimer();
    unmountHw();
    document.body.classList.remove('exs-studio-open');
    if (overlayEl) {
      overlayEl.classList.remove('open');
      overlayEl.innerHTML = '';
    }
    if (typeof state.onUpdate === 'function') {
      state.onUpdate();
    }
  }

  function isOpen() {
    return Boolean(state.open);
  }

  App.ExerciseStudio = {
    open: open,
    close: close,
    isOpen: isOpen,
    getExerciseMeta: getExerciseMeta,
    buildThinkingGuide: buildThinkingGuide,
    getThinkingGuideHtml: getThinkingGuideHtml
  };
})();
