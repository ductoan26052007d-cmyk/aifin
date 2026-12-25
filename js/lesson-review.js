/* =========================================================
   Trạm Tổng Hợp Lý Thuyết & Ôn Luyện Từng Bài (18 Bài)
   window.AfinApp.LessonReview = { mount(containerEl, opts), unmount() }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const REVIEW_STORAGE_KEY = 'afin_lesson_review_v1';

  const LESSON_ORDER = [
    '1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8',
    '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9', '2.10'
  ];

  function loadReviewState() {
    try {
      const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
      if (!raw) return { checklists: {}, essaysDone: [], quizBest: {}, rewardedLessons: [] };
      const parsed = JSON.parse(raw);
      return {
        checklists: parsed.checklists || {},
        essaysDone: parsed.essaysDone || [],
        quizBest: parsed.quizBest || {},
        rewardedLessons: parsed.rewardedLessons || []
      };
    } catch (e) {
      return { checklists: {}, essaysDone: [], quizBest: {}, rewardedLessons: [] };
    }
  }

  let rState = loadReviewState();
  function saveReviewState() {
    try {
      localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(rState));
    } catch (e) { /* ignore */ }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function icon(name, size) {
    if (App && typeof App.icon === 'function') return App.icon(name, size);
    return '';
  }

  function renderMath(el) {
    if (App.renderMath) App.renderMath(el);
  }

  function getReviewsMap() {
    return App.LESSON_REVIEWS || {};
  }

  function getOrderedLessons() {
    const map = getReviewsMap();
    return LESSON_ORDER.map(function (id) { return map[id]; }).filter(Boolean);
  }

  function getFlashcardsForLesson(lessonId) {
    const all = App.FLASHCARDS || [];
    const rx = new RegExp('§' + lessonId.replace('.', '\\.') + '(?:\\s|$)');
    return all.filter(function (fc) {
      return rx.test(fc.tag || '');
    });
  }

  function getQuizzesForLesson(lessonId) {
    const bank = App.QUIZ_BANK || [];
    return bank.filter(function (q) { return q.section === lessonId; });
  }

  let rootEl = null;
  let activeLessonId = null;
  let activeTab = 'summary';
  let filterChapter = 'all'; // 'all' | '1' | '2' | 'stars3'
  let searchQuery = '';
  let cramMode = false;

  let drillState = {};
  let fcIndexMap = {};
  let fcFlipped = false;
  let summarySubTab = 'formulas'; // 'formulas' | 'focus' | 'methods'

  function mount(containerEl, opts) {
    rootEl = containerEl;
    opts = opts || {};
    rState = loadReviewState();
    if (opts.lessonId) {
      activeLessonId = opts.lessonId;
      activeTab = opts.tab || 'summary';
      cramMode = false;
    } else if (opts.resetOverview) {
      activeLessonId = null;
    }
    if (opts.chapter) filterChapter = String(opts.chapter);
    render();
  }

  function unmount() {
    rootEl = null;
  }

  function render() {
    if (!rootEl) return;
    if (activeLessonId && getReviewsMap()[activeLessonId]) {
      renderLessonWorkspace();
    } else {
      activeLessonId = null;
      renderOverview();
    }
    renderMath(rootEl);
  }

  /* =========================================================
     MODE A: Overview Matrix & Cram Sheet
     ========================================================= */
  function renderOverview() {
    const lessons = getOrderedLessons();
    const q = searchQuery.trim().toLowerCase();
    const filtered = lessons.filter(function (ls) {
      if (filterChapter === '1' && ls.chapter !== 1) return false;
      if (filterChapter === '2' && ls.chapter !== 2) return false;
      if (filterChapter === 'stars3' && ls.examStars < 3) return false;
      if (q) {
        const hay = (ls.code + ' ' + ls.title + ' ' + ls.oneLineSummary + ' ' + (ls.focusPoints || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    const totalCompletedChecklists = lessons.filter(function (ls) {
      const checked = rState.checklists[ls.id] || [];
      return (ls.selfChecklist || []).length > 0 && checked.length >= ls.selfChecklist.length;
    }).length;

    let html = '';
    html += '<div class="compact-view-bar">';
    html += '  <div class="segmented-control">';
    html += '    <button class="seg-btn ' + (filterChapter === 'all' ? 'active' : '') + '" data-r-filter="all">Tất cả (' + lessons.length + ')</button>';
    html += '    <button class="seg-btn ' + (filterChapter === '1' ? 'active' : '') + '" data-r-filter="1">Ch.I</button>';
    html += '    <button class="seg-btn ' + (filterChapter === '2' ? 'active' : '') + '" data-r-filter="2">Ch.II</button>';
    html += '    <button class="seg-btn ' + (filterChapter === 'stars3' ? 'active' : '') + '" data-r-filter="stars3">★★★ Thi</button>';
    html += '  </div>';
    html += '  <div class="review-search-actions">';
    html += '    <input type="search" class="search-box" id="review-search-input" placeholder="Lọc nhanh bài học..." value="' + escapeHtml(searchQuery) + '" />';
    html += '    <span class="tag" style="font-family:var(--font-mono)">' + totalCompletedChecklists + '/' + lessons.length + '</span>';
    html += '    <button class="btn btn-sm ' + (cramMode ? 'btn-primary' : '') + '" id="toggle-cram-btn">' + icon(cramMode ? 'layers' : 'zap', 13) + '<span>' + (cramMode ? 'Dạng thẻ' : 'Đề cương') + '</span></button>';
    html += '  </div>';
    html += '</div>';

    if (!filtered.length) {
      html += '<div class="glass-card" style="text-align:center;color:var(--text-muted)">Không tìm thấy bài học phù hợp với từ khóa "' + escapeHtml(searchQuery) + '".</div>';
    } else if (cramMode) {
      html += renderCramSheet(filtered);
    } else {
      html += '<div class="review-grid tab-panel-enter">';
      filtered.forEach(function (ls) {
        const stars = '★'.repeat(ls.examStars || 2);
        const checked = rState.checklists[ls.id] || [];
        const totalChk = (ls.selfChecklist || []).length;
        const isFullyChecked = totalChk > 0 && checked.length >= totalChk;
        const quizList = getQuizzesForLesson(ls.id);
        const bestQuiz = rState.quizBest[ls.id];

        html += '<button class="review-lesson-card ' + (isFullyChecked ? 'mastered' : '') + '" data-open-lesson="' + escapeHtml(ls.id) + '">';
        html += '  <div class="rlc-head">';
        html += '    <span class="rlc-code">' + escapeHtml(ls.code) + '</span>';
        html += '    <span class="stars-badge" title="' + escapeHtml(ls.examWeight || '') + '">' + stars + '</span>';
        html += '  </div>';
        html += '  <h3 class="rlc-title">' + escapeHtml(ls.title) + '</h3>';
        html += '  <div class="rlc-meta-row">';
        html += '    <span>' + checked.length + '/' + totalChk + ' checklist · ' + (bestQuiz != null ? bestQuiz + '%' : quizList.length + ' câu') + '</span>';
        html += '    <span style="color:var(--gold);display:inline-flex">' + icon('chevronRight', 14) + '</span>';
        html += '  </div>';
        html += '</button>';
      });
      html += '</div>';
    }

    rootEl.innerHTML = html;

    rootEl.querySelectorAll('[data-r-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterChapter = btn.dataset.rFilter;
        render();
      });
    });

    const cramBtn = document.getElementById('toggle-cram-btn');
    if (cramBtn) {
      cramBtn.addEventListener('click', function () {
        cramMode = !cramMode;
        render();
      });
    }

    const searchInp = document.getElementById('review-search-input');
    if (searchInp) {
      searchInp.addEventListener('input', function (e) {
        searchQuery = e.target.value;
        render();
        const inp = document.getElementById('review-search-input');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
    }

    rootEl.querySelectorAll('[data-open-lesson]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeLessonId = btn.dataset.openLesson;
        activeTab = 'summary';
        fcFlipped = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderCramSheet(lessons) {
    let html = '<div class="cram-sheet-wrap tab-panel-enter">';
    lessons.forEach(function (ls) {
      const stars = '★'.repeat(ls.examStars || 2);
      html += '<article class="cram-card">';
      html += '  <div class="cram-card-head">';
      html += '    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">';
      html += '      <span class="rlc-code">' + escapeHtml(ls.code) + '</span>';
      html += '      <h3 style="margin:0;font-size:1.02rem">' + escapeHtml(ls.title) + '</h3>';
      html += '      <span class="stars-badge">' + stars + '</span>';
      html += '    </div>';
      html += '    <button class="btn btn-sm" data-open-lesson="' + escapeHtml(ls.id) + '"><span>Vào trạm ôn</span>' + icon('chevronRight', 13) + '</button>';
      html += '  </div>';
      html += '  <p style="margin:6px 0 10px;color:var(--text-secondary);font-size:0.88rem"><strong>Cốt lõi:</strong> ' + ls.oneLineSummary + '</p>';
      html += '  <div class="cram-cols">';
      html += '    <div><strong style="font-size:0.78rem;color:var(--cyan);text-transform:uppercase;letter-spacing:0.05em">Điểm trọng tâm</strong><ul class="cram-list">';
      (ls.focusPoints || []).forEach(function (fp) { html += '<li>' + fp + '</li>'; });
      html += '    </ul></div>';
      html += '    <div><strong style="font-size:0.78rem;color:var(--gold);text-transform:uppercase;letter-spacing:0.05em">Công thức Vàng</strong><div class="cram-formulas">';
      (ls.coreFormulas || []).forEach(function (cf) {
        html += '<div class="cram-formula-item"><strong>' + escapeHtml(cf.name) + ':</strong> <span>' + cf.latex + '</span></div>';
      });
      html += '    </div></div>';
      html += '  </div>';
      html += '</article>';
    });
    html += '</div>';
    return html;
  }

  /* =========================================================
     MODE B: Individual Lesson Review Station
     ========================================================= */
  function renderLessonWorkspace() {
    const map = getReviewsMap();
    const ls = map[activeLessonId];
    const idx = LESSON_ORDER.indexOf(activeLessonId);
    const prevId = idx > 0 ? LESSON_ORDER[idx - 1] : null;
    const nextId = idx >= 0 && idx < LESSON_ORDER.length - 1 ? LESSON_ORDER[idx + 1] : null;
    const stars = '★'.repeat(ls.examStars || 2) + '☆'.repeat(Math.max(0, 3 - (ls.examStars || 2)));

    const checked = rState.checklists[ls.id] || [];
    const totalChk = (ls.selfChecklist || []).length;
    const quizzes = getQuizzesForLesson(ls.id);
    const essays = ls.guidedExercises || [];
    const practiceList = ((App.LESSON_EXERCISES || {})[ls.id]) || [];
    const cards = getFlashcardsForLesson(ls.id);

    let html = '';
    html += '<div class="glass-card lesson-header-card">';
    html += '  <div class="lesson-top-bar">';
    html += '    <button class="btn btn-sm" id="review-back-all-btn">' + icon('chevronLeft', 14) + '<span>Tổng hợp 18 bài</span></button>';
    html += '    <div style="display:flex;gap:8px;flex-wrap:wrap">';
    if (prevId && map[prevId]) {
      html += '      <button class="btn btn-sm" data-jump-lesson="' + prevId + '">' + icon('chevronLeft', 13) + '<span>' + escapeHtml(map[prevId].code) + '</span></button>';
    }
    if (nextId && map[nextId]) {
      html += '      <button class="btn btn-sm" data-jump-lesson="' + nextId + '"><span>' + escapeHtml(map[nextId].code) + '</span>' + icon('chevronRight', 13) + '</button>';
    }
    html += '    </div>';
    html += '  </div>';

    html += '  <div class="lesson-hero-info">';
    html += '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">';
    html += '      <span class="article-kicker">Chương ' + (ls.chapter === 1 ? 'I' : 'II') + ' · ' + escapeHtml(ls.code) + '</span>';
    html += '      <span class="tag tag-amber">' + stars + ' ' + escapeHtml(ls.examWeight || '') + '</span>';
    if (ls.examTag) html += '      <span class="tag tag-rose">' + escapeHtml(ls.examTag) + '</span>';
    html += '      <span class="tag tag-emerald">Checklist ' + checked.length + '/' + totalChk + '</span>';
    html += '    </div>';
    html += '    <h2 style="margin:0 0 8px;font-family:var(--font-display);font-size:1.5rem">' + escapeHtml(ls.title) + '</h2>';
    html += '    <p style="margin:0;color:var(--text-secondary);font-size:0.92rem">' + ls.oneLineSummary + '</p>';
    html += '  </div>';

    html += '  <div class="segmented-control" style="margin-top:18px;flex-wrap:wrap">';
    html += '    <button class="seg-btn ' + (activeTab === 'summary' ? 'active' : '') + '" data-rtab="summary">Trọng tâm &amp; Dạng bài</button>';
    html += '    <button class="seg-btn ' + (activeTab === 'drill' ? 'active' : '') + '" data-rtab="drill">Trắc nghiệm (' + quizzes.length + ')</button>';
    html += '    <button class="seg-btn ' + (activeTab === 'essay' ? 'active' : '') + '" data-rtab="essay">Bài tập &amp; Tự luận (' + (essays.length + practiceList.length) + ')</button>';
    html += '    <button class="seg-btn ' + (activeTab === 'cards' ? 'active' : '') + '" data-rtab="cards">Thẻ nhớ (' + cards.length + ')</button>';
    html += '  </div>';
    html += '</div>';

    html += '<div id="lesson-tab-content" class="tab-panel-enter" style="margin-top:18px">';
    if (activeTab === 'summary') html += renderTabSummary(ls);
    else if (activeTab === 'drill') html += renderTabDrill(ls, quizzes);
    else if (activeTab === 'essay') html += renderTabEssay(ls, essays);
    else if (activeTab === 'cards') html += renderTabCards(ls, cards);
    html += '</div>';

    rootEl.innerHTML = html;

    const backBtn = document.getElementById('review-back-all-btn');
    if (backBtn) backBtn.addEventListener('click', function () { activeLessonId = null; render(); });

    rootEl.querySelectorAll('[data-jump-lesson]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeLessonId = btn.dataset.jumpLesson;
        fcFlipped = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    rootEl.querySelectorAll('[data-rtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTab = btn.dataset.rtab;
        render();
      });
    });

    bindActiveTabEvents(ls, quizzes, essays, cards);
  }

  /* ----- Tab 1: Bite-Sized Focus Sub-Tabs (No 6-box text dump!) ----- */
  function renderTabSummary(ls) {
    const checked = rState.checklists[ls.id] || [];
    let html = '<div class="review-clean-wrap">';

    html += '<div class="review-sub-bar">';
    html += '  <div class="segmented-control">';
    html += '    <button type="button" class="seg-btn ' + (summarySubTab === 'formulas' ? 'active' : '') + '" data-rsub="formulas">Công thức Vàng (' + (ls.coreFormulas || []).length + ')</button>';
    html += '    <button type="button" class="seg-btn ' + (summarySubTab === 'focus' ? 'active' : '') + '" data-rsub="focus">Ý cốt lõi &amp; Bẫy thi</button>';
    html += '    <button type="button" class="seg-btn ' + (summarySubTab === 'methods' ? 'active' : '') + '" data-rsub="methods">Dạng bài &amp; Tự kiểm (' + checked.length + '/' + (ls.selfChecklist || []).length + ')</button>';
    html += '  </div>';
    html += '  <div style="display:flex;gap:8px;flex-wrap:wrap">';
    html += '    <button class="btn btn-sm btn-primary" id="jump-full-theory-btn">' + icon('book', 14) + '<span>Tự học ' + escapeHtml(ls.code) + '</span></button>';
    html += '    <button class="btn btn-sm" id="jump-3d-model-btn">' + icon('cube', 14) + '<span>Mô hình 3D</span></button>';
    html += '  </div>';
    html += '</div>';

    if (summarySubTab === 'formulas') {
      html += '<div class="golden-formula-grid review-formula-airy tab-panel-enter">';
      (ls.coreFormulas || []).forEach(function (cf) {
        html += '  <div class="golden-formula-card">';
        html += '    <div class="gf-name">' + escapeHtml(cf.name) + '</div>';
        html += '    <div class="gf-latex">' + cf.latex + '</div>';
        if (cf.note) html += '    <div class="gf-note">' + cf.note + '</div>';
        html += '  </div>';
      });
      html += '</div>';
    } else if (summarySubTab === 'focus') {
      html += '<div class="review-2col-airy tab-panel-enter">';
      html += '  <section class="t-block t-block-definition">';
      html += '    <div class="t-block-head"><span class="t-block-type-label">Cốt lõi</span><h3 class="t-block-title">Điểm cần nhớ</h3></div>';
      html += '    <ul class="focus-points-list">';
      (ls.focusPoints || []).forEach(function (pt, i) {
        html += '      <li><span class="fp-num">' + (i + 1) + '</span><div>' + pt + '</div></li>';
      });
      html += '    </ul>';
      html += '  </section>';

      html += '  <section class="t-block t-block-tip">';
      html += '    <div class="t-block-head"><span class="t-block-type-label">Bẫy thi</span><h3 class="t-block-title">Lỗi hay mất điểm</h3></div>';
      html += '    <ul style="margin:0;padding-left:18px;display:grid;gap:10px;font-size:0.9rem">';
      (ls.commonTraps || []).forEach(function (tr) { html += '<li>' + tr + '</li>'; });
      html += '    </ul>';
      html += '  </section>';
      html += '</div>';
    } else {
      html += '<div class="review-2col-airy tab-panel-enter">';
      html += '  <section class="glass-card" style="padding:20px;display:grid;gap:10px;align-content:start">';
      html += '    <strong style="font-size:0.95rem">Phương pháp giải từng dạng (Bấm để mở)</strong>';
      (ls.problemTypes || []).forEach(function (pt, pIdx) {
        html += '    <details class="review-method-acc"' + (pIdx === 0 ? ' open' : '') + '>';
        html += '      <summary><span>' + pt.title + '</span>' + (pt.examRef ? '<span class="tag tag-amber">' + escapeHtml(pt.examRef) + '</span>' : '') + '</summary>';
        html += '      <div class="review-method-body">';
        if (pt.recognition) html += '        <div style="font-size:0.84rem;color:var(--cyan);margin-bottom:8px"><strong>Nhận biết:</strong> ' + pt.recognition + '</div>';
        html += '        <ol style="margin:0;padding-left:20px;display:grid;gap:6px;font-size:0.87rem">';
        (pt.methodSteps || []).forEach(function (st) { html += '<li>' + st + '</li>'; });
        html += '        </ol>';
        html += '      </div>';
        html += '    </details>';
      });
      html += '  </section>';

      html += '  <section class="glass-card" style="padding:20px;align-content:start">';
      html += '    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">';
      html += '      <strong style="font-size:0.95rem">Checklist Tự kiểm (+25 XP)</strong>';
      html += '      <span class="tag tag-emerald">' + checked.length + '/' + (ls.selfChecklist || []).length + '</span>';
      html += '    </div>';
      html += '    <div class="checklist-stack">';
      (ls.selfChecklist || []).forEach(function (item, idx) {
        const isChecked = checked.indexOf(idx) !== -1;
        html += '      <label class="checklist-item ' + (isChecked ? 'checked' : '') + '">';
        html += '        <input type="checkbox" class="lesson-chk-input" data-chk-idx="' + idx + '" ' + (isChecked ? 'checked' : '') + ' />';
        html += '        <span>' + item + '</span>';
        html += '      </label>';
      });
      html += '    </div>';
      html += '  </section>';
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  /* ----- Tab 2: Lesson-specific Multiple Choice Drill ----- */
  function renderTabDrill(ls, quizzes) {
    if (!quizzes.length) {
      return '<div class="glass-card">Chưa có câu trắc nghiệm riêng cho bài này.</div>';
    }
    if (!drillState[ls.id]) {
      drillState[ls.id] = { answers: {}, xpEarned: {} };
    }
    const ds = drillState[ls.id];
    const letters = ['A', 'B', 'C', 'D'];
    let answeredCount = 0;
    let correctCount = 0;
    quizzes.forEach(function (q) {
      if (ds.answers[q.id] != null) {
        answeredCount++;
        if (ds.answers[q.id] === q.answerIndex) correctCount++;
      }
    });

    let html = '<div class="glass-card">';
    html += '  <div class="game-hud">';
    html += '    <div class="hud-stat"><span>Tiến độ ' + escapeHtml(ls.code) + '</span><strong>' + answeredCount + ' / ' + quizzes.length + ' câu</strong></div>';
    html += '    <div class="hud-stat"><span>Số câu đúng</span><strong style="color:var(--emerald)">' + correctCount + ' / ' + quizzes.length + '</strong></div>';
    html += '    <button class="btn btn-sm" id="drill-reset-btn">' + icon('refresh', 13) + '<span>Làm lại</span></button>';
    html += '  </div>';

    quizzes.forEach(function (q, qIdx) {
      const chosen = ds.answers[q.id];
      const revealed = chosen != null;
      const diffLabel = q.difficulty === 'easy' ? 'Nhận biết' : (q.difficulty === 'medium' ? 'Thông hiểu' : 'Vận dụng');

      html += '<div class="t-block ' + (revealed ? (chosen === q.answerIndex ? 't-block-example' : 't-block-tip') : 't-block-definition') + '" style="margin-bottom:14px">';
      html += '  <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap">';
      html += '    <strong>Câu ' + (qIdx + 1) + '</strong>';
      html += '    <span class="tag">' + diffLabel + '</span>';
      html += '  </div>';
      html += '  <div style="font-weight:600;margin-bottom:12px">' + q.question + '</div>';
      q.options.forEach(function (opt, oIdx) {
        let cls = 'option-btn';
        if (revealed) {
          if (oIdx === q.answerIndex) cls += ' correct';
          else if (oIdx === chosen) cls += ' wrong';
        }
        html += '  <button class="' + cls + '" data-drill-q="' + escapeHtml(q.id) + '" data-drill-opt="' + oIdx + '" ' + (revealed ? 'disabled' : '') + '>';
        html += '    <span class="option-letter">' + letters[oIdx] + '</span>';
        html += '    <span>' + opt + '</span>';
        html += '  </button>';
      });
      if (revealed) {
        const isOk = chosen === q.answerIndex;
        html += '  <div class="readout-box" style="margin-top:8px">';
        html += '    <strong style="color:' + (isOk ? 'var(--emerald)' : 'var(--rose)') + '">' + (isOk ? 'Chính xác' : 'Đáp án đúng là ' + letters[q.answerIndex]) + '</strong>';
        html += '    <div style="margin-top:4px;color:var(--text-secondary)">' + q.explanation + '</div>';
        html += '  </div>';
      }
      html += '</div>';
    });

    html += '</div>';
    return html;
  }

  /* ----- Tab 3: Guided Essay Exercises & Focused Exercise Studio ----- */
  function renderTabEssay(ls, essays) {
    let html = '';
    if (essays.length) {
      html += '<div style="display:grid;gap:16px">';
      essays.forEach(function (ex, idx) {
        const isDone = rState.essaysDone.indexOf(ex.id) !== -1;
        const exMeta = (App.ExerciseStudio && typeof App.ExerciseStudio.getExerciseMeta === 'function')
          ? App.ExerciseStudio.getExerciseMeta(ls.id, ex.id)
          : { status: null, hwPages: 0, hwStrokes: 0 };
        html += '<section class="problem-card ' + (isDone || exMeta.status === 'mastered' ? 'done' : '') + '" style="margin-bottom:0">';
        html += '  <div class="problem-head">';
        html += '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">';
        html += '      <span class="tag tag-amber">Bài tự luận ' + (idx + 1) + '</span>';
        html += '      <span class="tag">' + escapeHtml(ex.difficulty || 'Thi cử') + '</span>';
        if (exMeta.hwStrokes > 0) html += '      <span class="tag tag-cyan">' + icon('edit', 12) + '<span>Đã viết ' + exMeta.hwPages + ' tr</span></span>';
        if (exMeta.status === 'partial') html += '      <span class="tag tag-amber">Đúng một phần</span>';
        else if (exMeta.status === 'retry') html += '      <span class="tag tag-rose">Cần làm lại</span>';
        html += '      <strong class="ex-title">' + escapeHtml(ex.title) + '</strong>';
        html += '    </div>';
        html += '    <div style="display:flex;gap:8px;flex-wrap:wrap">';
        html += '      <button class="btn btn-sm btn-primary" data-guided-open="' + idx + '">' + icon('edit', 13) + '<span>' + (exMeta.hwStrokes > 0 ? 'Tiếp tục viết bài' : 'Làm bài &amp; Ghi chép') + '</span></button>';
        html += '      <button class="btn btn-sm ' + (isDone || exMeta.status === 'mastered' ? 'btn-emerald' : '') + '" data-essay-done="' + escapeHtml(ex.id) + '">' + icon('check', 13) + '<span>' + (isDone || exMeta.status === 'mastered' ? 'Đã tự giải' : 'Đánh dấu xong') + '</span></button>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="problem-statement">' + ex.statement + '</div>';
        html += '  <div class="problem-actions">';
        html += '    <button class="btn btn-sm" data-toggle-rpanel="rguide-' + escapeHtml(ex.id) + '">' + icon('compass', 13) + '<span>Hướng tư duy &amp; Tiếp cận</span></button>';
        html += '    <button class="btn btn-sm" data-toggle-rpanel="rhint-' + escapeHtml(ex.id) + '">' + icon('lightbulb', 13) + '<span>Gợi ý</span></button>';
        html += '    <button class="btn btn-sm btn-amber" data-toggle-rpanel="rsol-' + escapeHtml(ex.id) + '">' + icon('book', 13) + '<span>Lời giải chi tiết</span></button>';
        html += '  </div>';
        if (App.ExerciseStudio && typeof App.ExerciseStudio.getThinkingGuideHtml === 'function') {
          html += '  <div class="problem-panel" id="rguide-' + escapeHtml(ex.id) + '" style="display:none">';
          html += '    <strong style="color:var(--cyan);display:block;margin-bottom:10px">Hướng tư duy &amp; Cách tiếp cận</strong>';
          html +=      App.ExerciseStudio.getThinkingGuideHtml(ex, ls.id, true);
          html += '  </div>';
        }
        html += '  <div class="problem-panel" id="rhint-' + escapeHtml(ex.id) + '" style="display:none">';
        html += '    <strong style="color:var(--gold)">Gợi ý hướng đi</strong>';
        html += '    <ul style="margin:6px 0 0;padding-left:18px">';
        (ex.hints || []).forEach(function (ht) { html += '<li>' + ht + '</li>'; });
        html += '    </ul>';
        html += '  </div>';
        html += '  <div class="problem-panel" id="rsol-' + escapeHtml(ex.id) + '" style="display:none">';
        html += '    <strong style="color:var(--cyan)">Lời giải từng bước</strong>';
        html += '    <div style="margin-top:8px">' + ex.solution + '</div>';
        html += '  </div>';
        html += '</section>';
      });
      html += '</div>';
    }
    html += '<div class="glass-card" id="review-exercise-bank-root" style="margin-top:' + (essays.length ? '20px' : '0') + '"></div>';
    return html;
  }

  /* ----- Tab 4: Lesson Flashcards & Quick Jump ----- */
  function renderTabCards(ls, cards) {
    let html = '<div class="glass-card">';
    if (!cards.length) {
      html += '<p>Mục này chưa có Flashcard riêng. Bạn có thể mở toàn bộ bộ 36 thẻ ở Đấu trường Mini-Games.</p>';
    } else {
      const idx = Math.min(fcIndexMap[ls.id] || 0, cards.length - 1);
      const card = cards[idx];
      html += '<div class="game-hud">';
      html += '  <div class="hud-stat"><span>Thẻ bài ' + escapeHtml(ls.code) + '</span><strong>' + (idx + 1) + ' / ' + cards.length + '</strong></div>';
      html += '  <div class="hud-stat"><span>Chủ đề</span><strong>' + escapeHtml(card.tag || ls.code) + '</strong></div>';
      html += '  <button class="btn btn-sm btn-primary" id="rfc-flip-btn">' + icon('refresh', 13) + '<span>Lật thẻ</span></button>';
      html += '</div>';

      html += '<div class="flashcard-scene">';
      html += '  <div class="flashcard-3d ' + (fcFlipped ? 'flipped' : '') + '" id="rfc-card-3d">';
      html += '    <div class="flashcard-face">';
      html += '      <span class="tag tag-amber" style="margin-bottom:12px">Mặt trước · Nhấp để lật</span>';
      html += '      <div style="font-size:1.1rem;font-weight:600;max-width:46ch">' + card.front + '</div>';
      html += '    </div>';
      html += '    <div class="flashcard-face flashcard-back">';
      html += '      <span class="tag tag-emerald" style="margin-bottom:10px">Đáp án &amp; Ghi nhớ</span>';
      html += '      <div style="font-size:0.96rem;max-width:50ch">' + card.back + '</div>';
      if (card.formula) {
        html += '      <div style="margin-top:12px;padding:8px 14px;border-radius:8px;background:var(--bg-input)">' + card.formula + '</div>';
      }
      html += '    </div>';
      html += '  </div>';
      html += '</div>';

      html += '<div style="display:flex;justify-content:center;gap:12px;margin-top:14px">';
      html += '  <button class="btn btn-sm" id="rfc-prev-btn">' + icon('chevronLeft', 13) + '<span>Thẻ trước</span></button>';
      html += '  <button class="btn btn-sm" id="rfc-next-btn"><span>Thẻ tiếp</span>' + icon('chevronRight', 13) + '</button>';
      html += '</div>';
    }

    html += '<div style="margin-top:24px;padding-top:18px;border-top:1px solid var(--border-subtle);display:flex;flex-wrap:wrap;gap:10px;justify-content:center">';
    html += '  <button class="btn btn-sm" id="jump-full-theory-btn2">' + icon('book', 13) + '<span>Giáo trình ' + escapeHtml(ls.code) + '</span></button>';
    html += '  <button class="btn btn-sm btn-primary" id="jump-3d-model-btn2">' + icon('cube', 13) + '<span>Mô hình 3D</span></button>';
    if (ls.relatedLab) {
      html += '  <button class="btn btn-sm" id="jump-related-lab-btn2">' + icon('layers', 13) + '<span>' + escapeHtml(ls.relatedLab.label) + '</span></button>';
    }
    if (ls.relatedGame) {
      html += '  <button class="btn btn-sm" id="jump-related-game-btn2">' + icon('gamepad', 13) + '<span>' + escapeHtml(ls.relatedGame.label) + '</span></button>';
    }
    html += '</div>';
    html += '</div>';
    return html;
  }

  function bindActiveTabEvents(ls, quizzes, essays, cards) {
    rootEl.querySelectorAll('[data-rsub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        summarySubTab = btn.dataset.rsub;
        render();
      });
    });

    rootEl.querySelectorAll('.lesson-chk-input').forEach(function (chk) {
      chk.addEventListener('change', function () {
        const idx = Number(chk.dataset.chkIdx);
        const list = rState.checklists[ls.id] ? rState.checklists[ls.id].slice() : [];
        const pos = list.indexOf(idx);
        if (chk.checked && pos === -1) list.push(idx);
        else if (!chk.checked && pos !== -1) list.splice(pos, 1);
        rState.checklists[ls.id] = list;

        const totalChk = (ls.selfChecklist || []).length;
        if (totalChk > 0 && list.length >= totalChk && rState.rewardedLessons.indexOf(ls.id) === -1) {
          rState.rewardedLessons.push(ls.id);
          if (App.addXP) App.addXP(25, 'Hoàn tất tự kiểm tra ' + ls.code);
          if (App.unlockBadge) App.unlockBadge('lesson_reviewer');
        }
        saveReviewState();
        render();
      });
    });

    function bindJump(id, fn) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    }
    bindJump('jump-full-theory-btn', function () { App.navigate('theory', { chapter: ls.chapter, sectionId: ls.id }); });
    bindJump('jump-full-theory-btn2', function () { App.navigate('theory', { chapter: ls.chapter, sectionId: ls.id }); });
    const m3dId = ((App.Models3D && App.Models3D.LESSON_MODEL_MAP) || {})[ls.id];
    bindJump('jump-3d-model-btn', function () { App.navigate('models3d', { modelId: m3dId }); });
    bindJump('jump-3d-model-btn2', function () { App.navigate('models3d', { modelId: m3dId }); });
    if (ls.relatedLab) {
      bindJump('jump-related-lab-btn', function () { App.navigate('labs', { labId: ls.relatedLab.id }); });
      bindJump('jump-related-lab-btn2', function () { App.navigate('labs', { labId: ls.relatedLab.id }); });
    }
    if (ls.relatedGame) {
      bindJump('jump-related-game-btn', function () { App.navigate('games', { gameId: ls.relatedGame.id }); });
      bindJump('jump-related-game-btn2', function () { App.navigate('games', { gameId: ls.relatedGame.id }); });
    }

    rootEl.querySelectorAll('[data-drill-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const qId = btn.dataset.drillQ;
        const optIdx = Number(btn.dataset.drillOpt);
        const ds = drillState[ls.id];
        if (!ds || ds.answers[qId] != null) return;
        ds.answers[qId] = optIdx;
        const qObj = quizzes.find(function (x) { return x.id === qId; });
        if (qObj) {
          if (optIdx === qObj.answerIndex && !ds.xpEarned[qId]) {
            ds.xpEarned[qId] = true;
            if (App.addXP) App.addXP(5, 'Đúng câu ôn ' + ls.code);
          }
          if (App.SmartStudy && typeof App.SmartStudy.recordQuizAttempt === 'function') {
            App.SmartStudy.recordQuizAttempt(qObj, optIdx === qObj.answerIndex);
          }
        }
        let done = 0;
        let ok = 0;
        quizzes.forEach(function (x) {
          if (ds.answers[x.id] != null) {
            done++;
            if (ds.answers[x.id] === x.answerIndex) ok++;
          }
        });
        if (done === quizzes.length && quizzes.length > 0) {
          const pct = Math.round((ok / quizzes.length) * 100);
          if (rState.quizBest[ls.id] == null || pct > rState.quizBest[ls.id]) {
            rState.quizBest[ls.id] = pct;
            saveReviewState();
          }
        }
        render();
      });
    });

    const resetDrill = document.getElementById('drill-reset-btn');
    if (resetDrill) {
      resetDrill.addEventListener('click', function () {
        drillState[ls.id] = { answers: {}, xpEarned: {} };
        render();
      });
    }

    const revExRoot = document.getElementById('review-exercise-bank-root');
    if (revExRoot && typeof App.renderExerciseBank === 'function') {
      App.renderExerciseBank(revExRoot, ls.id);
    }

    rootEl.querySelectorAll('[data-guided-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const gIdx = Number(btn.dataset.guidedOpen) || 0;
        if (App.ExerciseStudio && typeof App.ExerciseStudio.open === 'function') {
          App.ExerciseStudio.open({
            lessonId: ls.id,
            list: essays,
            index: gIdx,
            onUpdate: function (exId, grade) {
              if (grade === 'mastered' && exId && rState.essaysDone.indexOf(exId) === -1) {
                rState.essaysDone.push(exId);
                saveReviewState();
              }
              if (rootEl) render();
            }
          });
        }
      });
    });

    rootEl.querySelectorAll('[data-toggle-rpanel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const panel = document.getElementById(btn.dataset.toggleRpanel);
        if (!panel) return;
        const show = panel.style.display === 'none';
        panel.style.display = show ? 'block' : 'none';
        if (show) renderMath(panel);
      });
    });

    rootEl.querySelectorAll('[data-essay-done]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const exId = btn.dataset.essayDone;
        if (rState.essaysDone.indexOf(exId) === -1) {
          rState.essaysDone.push(exId);
          saveReviewState();
          if (App.addXP) App.addXP(15, 'Hoàn thành bài tự luận ' + ls.code);
          render();
        }
      });
    });

    const flipEl = document.getElementById('rfc-card-3d');
    const flipBtn = document.getElementById('rfc-flip-btn');
    function doFlip() {
      fcFlipped = !fcFlipped;
      if (flipEl) flipEl.classList.toggle('flipped', fcFlipped);
    }
    if (flipEl) flipEl.addEventListener('click', doFlip);
    if (flipBtn) flipBtn.addEventListener('click', doFlip);

    const prevFc = document.getElementById('rfc-prev-btn');
    const nextFc = document.getElementById('rfc-next-btn');
    if (prevFc && cards.length) {
      prevFc.addEventListener('click', function () {
        const cur = fcIndexMap[ls.id] || 0;
        fcIndexMap[ls.id] = (cur - 1 + cards.length) % cards.length;
        fcFlipped = false;
        render();
      });
    }
    if (nextFc && cards.length) {
      nextFc.addEventListener('click', function () {
        const cur = fcIndexMap[ls.id] || 0;
        fcIndexMap[ls.id] = (cur + 1) % cards.length;
        fcFlipped = false;
        render();
      });
    }
  }

  App.LessonReview = {
    mount: mount,
    unmount: unmount
  };
})();
