/* =========================================================
   Authentic University Examination Hall (Phòng Thi Thử Thực Tế)
   Simulates real ĐHSP TP.HCM 90-min Essay & 45-min CBT MCQ Exams
   Contract: window.AfinApp.ExamRoom = { mount, unmount, isExamLocked }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const PROFILE_KEY = 'afin_exam_candidate_v1';
  const HISTORY_KEY = 'afin_exam_history_v1';
  const DRAFTS_KEY = 'afin_exam_drafts_v1';

  const MCQ_EXAM_ID = 'exam-mcq-30';
  const MCQ_COUNT = 30;
  const MCQ_DURATION_MIN = 45;

  const EXAM_CODES = {
    'exam-2026': '2025-CHINH-THUC',
    'exam-mock-1': '2025-M01',
    'exam-mock-2': '2025-M02',
    'exam-2025-3': '2025-M03',
    'exam-2025-4': '2025-M04',
    'exam-2025-5': '2025-M05',
    'exam-2025-6': '2025-M06',
    'exam-2025-7': '2025-M07',
    'exam-azota-1': 'MH-01',
    'exam-azota-2': 'MH-02',
    'exam-azota-3': 'MH-03',
    'exam-azota-4': 'MH-04',
    'exam-azota-5': 'MH-05',
    'exam-azota-6': 'MH-06',
    'exam-azota-7': 'MH-07',
    'exam-azota-8': 'MH-08',
    'exam-mcq-30': 'TN-AFIN-2026'
  };

  const MATH_SNIPPETS = [
    { label: 'Vec', insert: '$\\overrightarrow{AB}$', title: 'Vectơ AB' },
    { label: 'Aⁿ', insert: '$\\mathbb{A}^n$', title: 'Không gian afin A^n' },
    { label: 'Eⁿ', insert: '$\\mathbb{E}^n$', title: 'Không gian Ơclit E^n' },
    { label: 'det', insert: '$\\det B \\neq 0$', title: 'Định thức khác 0' },
    { label: '⇔', insert: '$\\iff$', title: 'Tương đương' },
    { label: '⇒', insert: '$\\implies$', title: 'Suy ra' },
    { label: '⊥', insert: '$\\perp$', title: 'Vuông góc' },
    { label: '∥', insert: '$\\parallel$', title: 'Song song' },
    { label: '∩', insert: '$\\cap$', title: 'Giao hai phẳng' },
    { label: '∑', insert: '$\\sum_{i=1}^n$', title: 'Tổng sigma' },
    { label: '⟨u,v⟩', insert: '$\\langle \\vec{u}, \\vec{v} \\rangle$', title: 'Tích vô hướng' },
    { label: 'a/b', insert: '$\\frac{a}{b}$', title: 'Phân số' },
    { label: 'Hệ PT', insert: '$$\\begin{cases} x_1 + x_2 = 0 \\\\ x_2 - x_3 = 1 \\end{cases}$$', title: 'Hệ phương trình' }
  ];

  let rootEl = null;
  let phase = 'lobby'; // 'lobby' | 'active' | 'grading' | 'result'
  let selectedExamId = 'exam-2026';
  let lobbyTrackFilter = 'all'; // 'all' | '2025' | 'azota-mh' | 'cbt'
  let strictMode = true;
  let essayDeskLayout = 'single'; // 'single' (Toàn màn hình từng câu) | 'split' (Đề trái · Viết phải)
  let preferredEssayEditor = 'draw'; // 'draw' (Viết tay) | 'write' (Soạn chữ) | 'split' | 'preview'
  let softPaperMode = false; // warm ivory real paper by default; user can toggle dim paper
  let activeSession = null;
  let hwController = null;
  let timerInterval = null;
  let visibilityHandler = null;
  let keydownHandler = null;
  let beforeUnloadHandler = null;
  let fsChangeHandler = null;
  let modalOpen = null; // null | 'submit' | 'exit'
  let resultFilter = 'all';
  let resultShowSolutions = false;

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function formatDurationLabel(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    if (m === 0) return r + ' giây';
    return m + ' phút ' + (r < 10 ? '0' : '') + r + ' giây';
  }

  function formatTimeShort(ts) {
    try {
      const d = new Date(ts);
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      return hh + ':' + mm;
    } catch (e) { return ''; }
  }

  function formatDateFull(ts) {
    try {
      const d = new Date(ts);
      const dd = String(d.getDate()).padStart(2, '0');
      const mo = String(d.getMonth() + 1).padStart(2, '0');
      const yyyy = d.getFullYear();
      const hh = String(d.getHours()).padStart(2, '0');
      const mm = String(d.getMinutes()).padStart(2, '0');
      return dd + '/' + mo + '/' + yyyy + ' · ' + hh + ':' + mm;
    } catch (e) { return ''; }
  }

  function countWords(txt) {
    const clean = String(txt || '').trim();
    if (!clean) return 0;
    return clean.split(/\s+/).length;
  }

  function formatEssayAnswerHtml(txt) {
    const safe = escapeHtml(String(txt || '').trim());
    if (!safe) return '';
    return safe.replace(/\r?\n/g, '<br>');
  }

  function getGradeInfo(score10) {
    const sc = Math.max(0, Math.min(10, Number(score10) || 0));
    if (sc >= 8.5) return { letter: 'A', gpa: '4.0', rank: 'Xuất sắc', stamp: 'XUẤT SẮC', cls: 'grade-a', pass: true };
    if (sc >= 7.8) return { letter: 'B+', gpa: '3.5', rank: 'Giỏi', stamp: 'ĐẠT — GIỎI', cls: 'grade-b', pass: true };
    if (sc >= 7.0) return { letter: 'B', gpa: '3.0', rank: 'Khá', stamp: 'ĐẠT — KHÁ', cls: 'grade-b', pass: true };
    if (sc >= 6.3) return { letter: 'C+', gpa: '2.5', rank: 'Trung bình khá', stamp: 'ĐẠT YÊU CẦU', cls: 'grade-c', pass: true };
    if (sc >= 5.5) return { letter: 'C', gpa: '2.0', rank: 'Trung bình', stamp: 'ĐẠT YÊU CẦU', cls: 'grade-c', pass: true };
    if (sc >= 4.0) return { letter: 'D', gpa: '1.0', rank: 'Trung bình yếu', stamp: 'ĐẠT TỐI THIỂU', cls: 'grade-d', pass: true };
    return { letter: 'F', gpa: '0.0', rank: 'Chưa đạt', stamp: 'CẦN ÔN LẠI', cls: 'grade-f', pass: false };
  }

  function generateSBD() {
    const num = String(Math.floor(100 + Math.random() * 899));
    return '49.01.101.' + num;
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            name: parsed.name || 'Thí sinh Dự thi',
            sbd: parsed.sbd || generateSBD(),
            room: parsed.room || 'P.B304 · ĐHSP'
          };
        }
      }
    } catch (e) {}
    const def = { name: 'Thí sinh Dự thi', sbd: generateSBD(), room: 'P.B304 · ĐHSP' };
    saveProfile(def);
    return def;
  }

  function saveProfile(prof) {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(prof)); } catch (e) {}
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveHistory(list) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 25))); } catch (e) {}
  }

  function loadDrafts() {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) { return {}; }
  }

  function saveDrafts(obj) {
    try { localStorage.setItem(DRAFTS_KEY, JSON.stringify(obj)); } catch (e) {}
  }

  function getExamCatalog() {
    const essayExams = (App.EXAMS || []).map(function (ex, idx) {
      const track = ex.examTrack || (String(ex.id || '').indexOf('exam-azota-') === 0 ? 'azota-mh' : '2025');
      return {
        id: ex.id,
        kind: 'essay',
        track: track,
        featured: idx === 0,
        code: EXAM_CODES[ex.id] || ((track === 'azota-mh' ? 'MH-' : '2025-') + String(idx + 1).padStart(2, '0')),
        badge: ex.badge || (track === 'azota-mh' ? 'Bám Đề MH' : 'Cấu trúc 2025'),
        title: ex.title,
        source: ex.source || 'Học phần Hình học Affine và Euclid — ĐHSP TP.HCM',
        description: ex.description || 'Gồm 5 bài tự luận chuẩn cấu trúc, mỗi bài 2,0 điểm.',
        durationMinutes: ex.durationMinutes || 90,
        totalQuestions: (ex.problems || []).length || 5,
        raw: ex
      };
    });

    const bankLen = (App.QUIZ_BANK || []).length;
    const mcqCount = Math.min(MCQ_COUNT, bankLen || MCQ_COUNT);
    essayExams.push({
      id: MCQ_EXAM_ID,
      kind: 'mcq',
      track: 'cbt',
      featured: false,
      code: EXAM_CODES[MCQ_EXAM_ID],
      badge: 'Thi Trắc nghiệm CBT · Phiếu OMR',
      title: 'Đề Thi Thử Trắc Nghiệm Tổng Hợp Chương I & II (' + mcqCount + ' câu)',
      source: 'Ngân hàng câu hỏi chuẩn ĐHSP TP.HCM · Trộn đề tự động',
      description: 'Mô phỏng phòng thi trắc nghiệm trên máy tính với phiếu tô đáp án OMR 30 câu, đánh dấu câu phân vân và chấm điểm tức thì.',
      durationMinutes: MCQ_DURATION_MIN,
      totalQuestions: mcqCount,
      raw: null
    });

    return essayExams;
  }

  function pickBalancedMcqQuestions(count) {
    const bank = (App.QUIZ_BANK || []).slice();
    const ch1 = bank.filter(function (q) { return q.chapter === 1; }).sort(function () { return Math.random() - 0.5; });
    const ch2 = bank.filter(function (q) { return q.chapter === 2; }).sort(function () { return Math.random() - 0.5; });
    const half = Math.floor(count / 2);
    const chosen = ch1.slice(0, half).concat(ch2.slice(0, count - half));
    if (chosen.length < count) {
      const ids = {};
      chosen.forEach(function (q) { ids[q.id] = true; });
      const rest = bank.filter(function (q) { return !ids[q.id]; }).sort(function () { return Math.random() - 0.5; });
      while (chosen.length < count && rest.length) chosen.push(rest.shift());
    }
    return chosen.sort(function () { return Math.random() - 0.5; });
  }

  function isNativeFs() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function enterNativeFs() {
    try {
      const el = document.documentElement;
      const fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (fn && !isNativeFs()) {
        const p = fn.call(el);
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    } catch (e) {}
  }

  function exitNativeFs() {
    try {
      if (isNativeFs()) {
        const fn = document.exitFullscreen || document.webkitExitFullscreen;
        if (fn) {
          const p = fn.call(document);
          if (p && typeof p.catch === 'function') p.catch(function () {});
        }
      }
    } catch (e) {}
  }

  function toast(msg, type) {
    if (App.showToast) {
      App.showToast(msg, type);
      return;
    }
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(function () { el.remove(); }, 3400);
  }

  function playSfx(kind) {
    if (App.SoundFX && typeof App.SoundFX.play === 'function') {
      App.SoundFX.play(kind);
    }
  }

  function isExamLocked() {
    return phase === 'active' && Boolean(activeSession) && Boolean(activeSession.strictMode);
  }

  /* ---------- Timer & Proctor Watchers ---------- */
  function hasProblemHw(examId, probNum) {
    if (!App.ExamHandwriting || typeof App.ExamHandwriting.getProblemStats !== 'function') return false;
    return App.ExamHandwriting.getProblemStats(examId, probNum).strokes > 0;
  }

  function getProblemHwStats(examId, probNum) {
    if (!App.ExamHandwriting || typeof App.ExamHandwriting.getProblemStats !== 'function') {
      return { pages: 0, nonEmptyPages: 0, strokes: 0, updatedAt: null };
    }
    return App.ExamHandwriting.getProblemStats(examId, probNum);
  }

  function isProblemAnswered(s, probNum) {
    return countWords(s.answers[probNum]) > 0 || hasProblemHw(s.examId, probNum);
  }

  function formatProblemStatusLabel(s, probNum) {
    const wc = countWords(s.answers[probNum]);
    const hw = getProblemHwStats(s.examId, probNum);
    const parts = [];
    if (wc > 0) parts.push('gõ ' + wc + ' từ');
    if (hw.strokes > 0) parts.push('viết tay ' + hw.nonEmptyPages + ' trang (' + hw.strokes + ' nét)');
    return parts.length ? 'Đã trình bày: ' + parts.join(' + ') : 'Chưa viết nội dung';
  }

  function clearActiveHooks() {
    if (App.ExamHandwriting && typeof App.ExamHandwriting.unmount === 'function') {
      App.ExamHandwriting.unmount();
    }
    hwController = null;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (visibilityHandler) {
      document.removeEventListener('visibilitychange', visibilityHandler);
      visibilityHandler = null;
    }
    if (keydownHandler) {
      document.removeEventListener('keydown', keydownHandler);
      keydownHandler = null;
    }
    if (beforeUnloadHandler) {
      window.removeEventListener('beforeunload', beforeUnloadHandler);
      beforeUnloadHandler = null;
    }
    if (fsChangeHandler) {
      document.removeEventListener('fullscreenchange', fsChangeHandler);
      document.removeEventListener('webkitfullscreenchange', fsChangeHandler);
      fsChangeHandler = null;
    }
  }

  function updateClockDOM() {
    if (!activeSession) return;
    const clk = document.getElementById('er-clock-val');
    const wrap = document.getElementById('er-clock-box');
    const prog = document.getElementById('er-clock-progress');
    if (clk) clk.textContent = formatClock(activeSession.secondsLeft);
    if (wrap) {
      wrap.classList.toggle('warn-15', activeSession.secondsLeft <= 900 && activeSession.secondsLeft > 300);
      wrap.classList.toggle('warn-5', activeSession.secondsLeft <= 300);
    }
    if (prog && activeSession.totalSeconds > 0) {
      const pct = Math.max(0, Math.min(100, (activeSession.secondsLeft / activeSession.totalSeconds) * 100));
      prog.style.width = pct.toFixed(2) + '%';
    }
  }

  function updateProctorDOM() {
    if (!activeSession) return;
    const badge = document.getElementById('er-proctor-pill');
    if (!badge) return;
    const n = activeSession.tabSwitches || 0;
    badge.classList.toggle('alert', n > 0);
    badge.innerHTML = (App.icon ? App.icon(n > 0 ? 'alertCircle' : 'shield', 13) : '') +
      '<span>Giám thị: ' + (n === 0 ? 'Ổn định (0 rời tab)' : n + ' lần rời tab') + '</span>';
  }

  function attachActiveHooks() {
    clearActiveHooks();

    timerInterval = setInterval(function () {
      if (!activeSession || phase !== 'active') return;
      if (activeSession.secondsLeft > 0) {
        activeSession.secondsLeft--;
        updateClockDOM();
        if (activeSession.secondsLeft === 900 && !activeSession.warned15) {
          activeSession.warned15 = true;
          playSfx('bell');
          toast('Thông báo Giám thị: Còn 15 phút làm bài!');
        } else if (activeSession.secondsLeft === 300 && !activeSession.warned5) {
          activeSession.warned5 = true;
          playSfx('bell');
          toast('Thông báo Giám thị: Chỉ còn 5 phút cuối! Hãy kiểm tra lại bài làm.');
        }
      } else {
        playSfx('bell');
        toast('HẾT GIỜ LÀM BÀI! Hệ thống đang tự động thu bài thi.');
        finalizeSubmission(true);
      }
    }, 1000);

    visibilityHandler = function () {
      if (document.hidden && phase === 'active' && activeSession) {
        activeSession.tabSwitches = (activeSession.tabSwitches || 0) + 1;
      } else if (!document.hidden && phase === 'active' && activeSession && activeSession.tabSwitches > 0) {
        updateProctorDOM();
        playSfx('warn');
        toast('Cảnh báo giám thị: Phát hiện rời cửa sổ phòng thi (lần ' + activeSession.tabSwitches + ').');
      }
    };
    document.addEventListener('visibilitychange', visibilityHandler);

    keydownHandler = function (e) {
      if (phase !== 'active' || !activeSession) return;
      if (modalOpen) {
        if (e.key === 'Escape') {
          modalOpen = null;
          renderModalOverlay();
        }
        return;
      }
      if (activeSession.kind === 'mcq') {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        const k = String(e.key || '').toLowerCase();
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
        if (Object.prototype.hasOwnProperty.call(keyMap, k)) {
          e.preventDefault();
          selectMcqOption(keyMap[k]);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (activeSession.mcqIndex < activeSession.mcqQuestions.length - 1) {
            activeSession.mcqIndex++;
            render();
          }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (activeSession.mcqIndex > 0) {
            activeSession.mcqIndex--;
            render();
          }
        }
      }
    };
    document.addEventListener('keydown', keydownHandler);

    beforeUnloadHandler = function (e) {
      if (phase === 'active') {
        e.preventDefault();
        e.returnValue = 'Bạn đang trong giờ làm bài thi. Rời trang có thể làm gián đoạn phiên thi.';
        return e.returnValue;
      }
    };
    window.addEventListener('beforeunload', beforeUnloadHandler);

    fsChangeHandler = function () {
      const btn = document.getElementById('er-fs-btn');
      if (!btn) return;
      const on = isNativeFs();
      btn.classList.toggle('active', on);
      const sp = btn.querySelector('span');
      if (sp) sp.textContent = on ? 'Thu nhỏ' : 'Toàn màn hình';
    };
    document.addEventListener('fullscreenchange', fsChangeHandler);
    document.addEventListener('webkitfullscreenchange', fsChangeHandler);
  }

  /* ---------- Start / Submit / Complete Exam Lifecycle ---------- */
  function startExamSession(examId, useStrict) {
    const catalog = getExamCatalog();
    const item = catalog.find(function (c) { return c.id === examId; }) || catalog[0];
    if (!item) return;

    const profile = loadProfile();
    const totalSeconds = item.durationMinutes * 60;
    const now = Date.now();

    if (item.kind === 'essay') {
      const drafts = loadDrafts();
      const savedDraft = drafts[item.id] || {};
      const problems = (item.raw && item.raw.problems) || [];
      const answers = {};
      const flags = {};
      const rubricChecked = {};
      problems.forEach(function (p) {
        answers[p.number] = typeof savedDraft[p.number] === 'string' ? savedDraft[p.number] : '';
        flags[p.number] = false;
      });
      activeSession = {
        examId: item.id,
        kind: 'essay',
        code: item.code,
        title: item.title,
        source: item.source,
        durationMinutes: item.durationMinutes,
        totalSeconds: totalSeconds,
        secondsLeft: totalSeconds,
        startedAt: now,
        submittedAt: null,
        strictMode: Boolean(useStrict),
        candidate: profile,
        problems: problems,
        activeProbNum: problems.length ? problems[0].number : 1,
        deskLayout: essayDeskLayout || 'single', // 'single' | 'split'
        promptCollapsed: false,
        editorMode: preferredEssayEditor || 'draw', // 'draw' | 'write' | 'split' | 'preview'
        hwPageByProb: {},
        answers: answers,
        flags: flags,
        rubricChecked: rubricChecked,
        lastSavedAt: savedDraft._updatedAt || null,
        tabSwitches: 0,
        warned15: false,
        warned5: false,
        openHints: {}
      };
    } else {
      const qs = pickBalancedMcqQuestions(item.totalQuestions);
      const randomCode = 'TN-' + String(Math.floor(101 + Math.random() * 299));
      activeSession = {
        examId: item.id,
        kind: 'mcq',
        code: randomCode,
        title: item.title,
        source: item.source,
        durationMinutes: item.durationMinutes,
        totalSeconds: totalSeconds,
        secondsLeft: totalSeconds,
        startedAt: now,
        submittedAt: null,
        strictMode: Boolean(useStrict),
        candidate: profile,
        mcqQuestions: qs,
        mcqAnswers: new Array(qs.length).fill(null),
        mcqFlags: new Array(qs.length).fill(false),
        mcqIndex: 0,
        tabSwitches: 0,
        warned15: false,
        warned5: false
      };
    }

    phase = 'active';
    modalOpen = null;
    resultFilter = 'all';
    resultShowSolutions = false;
    document.body.classList.add('exam-room-fullscreen');
    if (activeSession.strictMode) {
      enterNativeFs();
    }
    playSfx('bell');
    attachActiveHooks();
    render();
    window.scrollTo(0, 0);
    toast('Trống báo giờ làm bài! Chúc thí sinh ' + profile.name + ' làm bài tốt.');
  }

  function persistEssayDraft(probNum, text) {
    if (!activeSession || activeSession.kind !== 'essay') return;
    activeSession.answers[probNum] = text;
    activeSession.lastSavedAt = Date.now();
    const drafts = loadDrafts();
    if (!drafts[activeSession.examId]) drafts[activeSession.examId] = {};
    drafts[activeSession.examId][probNum] = text;
    drafts[activeSession.examId]._updatedAt = activeSession.lastSavedAt;
    saveDrafts(drafts);
  }

  function finalizeSubmission(isAutoTimeout) {
    if (!activeSession) return;
    clearActiveHooks();
    modalOpen = null;
    activeSession.submittedAt = Date.now();
    activeSession.elapsedSeconds = Math.max(1, activeSession.totalSeconds - activeSession.secondsLeft);
    activeSession.autoTimeout = Boolean(isAutoTimeout);

    if (activeSession.kind === 'essay') {
      phase = 'grading';
      playSfx('bell');
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast('Đã thu bài thi tự luận! Hãy đối chiếu Đáp án chuẩn và tick Biểu điểm để xuất Phiếu điểm.');
    } else {
      // Auto-grade MCQ immediately
      let correct = 0;
      let answered = 0;
      activeSession.mcqQuestions.forEach(function (q, i) {
        const chosen = activeSession.mcqAnswers[i];
        if (chosen !== null) {
          answered++;
          const ok = chosen === q.answerIndex;
          if (ok) correct++;
          if (App.SmartStudy && typeof App.SmartStudy.recordAnswer === 'function') {
            App.SmartStudy.recordAnswer(q, chosen, ok, 'exam-mcq');
          }
        }
      });
      const total = activeSession.mcqQuestions.length || 1;
      const score10 = Number(((correct / total) * 10).toFixed(2));
      activeSession.finalScore = score10;
      activeSession.correctCount = correct;
      activeSession.answeredCount = answered;

      recordCompletedAttempt({
        id: 'att-' + Date.now(),
        examId: activeSession.examId,
        kind: 'mcq',
        code: activeSession.code,
        title: activeSession.title,
        candidate: activeSession.candidate,
        score: score10,
        maxScore: 10,
        correctCount: correct,
        totalQuestions: total,
        elapsedSeconds: activeSession.elapsedSeconds,
        durationMinutes: activeSession.durationMinutes,
        strictMode: activeSession.strictMode,
        tabSwitches: activeSession.tabSwitches || 0,
        submittedAt: activeSession.submittedAt
      });

      const xpGain = Math.max(25, Math.round(score10 * 7));
      if (App.addXP) App.addXP(xpGain, 'Hoàn thành phòng thi Trắc nghiệm (' + score10.toFixed(2) + '/10đ)');
      if (score10 >= 8.0 && App.unlockBadge) App.unlockBadge('quiz_ace');
      if (App.unlockBadge) App.unlockBadge('exam_warrior');

      phase = 'result';
      playSfx(score10 >= 7 ? 'levelup' : 'bell');
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function computeEssayScores() {
    if (!activeSession || activeSession.kind !== 'essay') return { total: 0, perProb: {} };
    let total = 0;
    const perProb = {};
    (activeSession.problems || []).forEach(function (prob) {
      let sub = 0;
      (prob.rubric || []).forEach(function (rb, idx) {
        const key = prob.number + '-' + idx;
        if (activeSession.rubricChecked[key]) {
          sub += parseFloat(rb.pts || 0);
        }
      });
      sub = Math.min(prob.points || 2, Math.round(sub * 100) / 100);
      perProb[prob.number] = sub;
      total += sub;
    });
    total = Math.min(10, Math.round(total * 100) / 100);
    return { total: total, perProb: perProb };
  }

  function confirmEssayGrading() {
    if (!activeSession || activeSession.kind !== 'essay') return;
    const sc = computeEssayScores();
    activeSession.finalScore = sc.total;
    activeSession.perProbScores = sc.perProb;

    recordCompletedAttempt({
      id: 'att-' + Date.now(),
      examId: activeSession.examId,
      kind: 'essay',
      code: activeSession.code,
      title: activeSession.title,
      candidate: activeSession.candidate,
      score: sc.total,
      maxScore: 10,
      perProbScores: sc.perProb,
      elapsedSeconds: activeSession.elapsedSeconds,
      durationMinutes: activeSession.durationMinutes,
      strictMode: activeSession.strictMode,
      tabSwitches: activeSession.tabSwitches || 0,
      submittedAt: activeSession.submittedAt || Date.now()
    });

    if (App.markExamCompleted) {
      App.markExamCompleted(activeSession.examId, activeSession.title, sc.total);
    } else {
      if (App.addXP) App.addXP(60, 'Hoàn thành phòng thi ' + activeSession.title);
      if (App.unlockBadge) App.unlockBadge('exam_warrior');
    }

    phase = 'result';
    playSfx(sc.total >= 7 ? 'levelup' : 'correct');
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function recordCompletedAttempt(entry) {
    const hist = loadHistory();
    hist.unshift(entry);
    saveHistory(hist);
  }

  function exitToLobby() {
    clearActiveHooks();
    modalOpen = null;
    phase = 'lobby';
    activeSession = null;
    document.body.classList.remove('exam-room-fullscreen');
    exitNativeFs();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Render Dispatcher ---------- */
  function render() {
    if (!rootEl) return;
    if (phase === 'lobby') {
      document.body.classList.remove('exam-room-fullscreen');
      renderLobby();
    } else if (phase === 'active') {
      document.body.classList.add('exam-room-fullscreen');
      renderActiveExam();
    } else if (phase === 'grading') {
      document.body.classList.add('exam-room-fullscreen');
      renderGradingRoom();
    } else if (phase === 'result') {
      document.body.classList.add('exam-room-fullscreen');
      renderResultTranscript();
    }
    if (App.renderMath) App.renderMath(rootEl);
  }

  /* =========================================================
     PHASE 1: LOBBY (SẢNH PHÒNG THI & THỦ TỤC VÀO THI)
     ========================================================= */
  function renderLobby() {
    const catalog = getExamCatalog();
    const count2025 = catalog.filter(function (c) { return c.track === '2025'; }).length;
    const countMh = catalog.filter(function (c) { return c.track === 'azota-mh'; }).length;
    const countCbt = catalog.filter(function (c) { return c.track === 'cbt'; }).length;
    const visibleCatalog = lobbyTrackFilter === 'all'
      ? catalog
      : catalog.filter(function (c) { return c.track === lobbyTrackFilter; });
    const selected = visibleCatalog.find(function (c) { return c.id === selectedExamId; }) || catalog.find(function (c) { return c.id === selectedExamId; }) || visibleCatalog[0] || catalog[0];
    selectedExamId = selected.id;
    const profile = loadProfile();
    const history = loadHistory();
    const drafts = loadDrafts();

    // Best score map by examId
    const bestByExam = {};
    history.forEach(function (h) {
      if (bestByExam[h.examId] === undefined || h.score > bestByExam[h.examId]) {
        bestByExam[h.examId] = h.score;
      }
    });

    let html = '<div class="er-lobby">';

    // Top Official Hall Banner
    html += '<div class="er-lobby-hero">';
    html += '  <div class="er-lobby-hero-left">';
    html += '    <div class="er-lobby-kicker">' + App.icon('shield', 14) + '<span>PHÒNG THI KẾT THÚC HỌC PHẦN · MÔ PHỎNG ĐHSP TP.HCM</span></div>';
    html += '    <h2 class="er-lobby-title">Phòng Thi Thử Chuẩn Thực Tế</h2>';
    html += '    <p class="er-lobby-desc">Chọn đề thi, kiểm tra Số báo danh và nhấn <strong>Phát đề</strong> để vào phòng thi toàn màn hình với tờ đề in chuẩn đại học, giấy làm bài có dòng kẻ, đồng hồ đếm ngược, chuông báo giờ và giám thị chống rời tab.</p>';
    html += '  </div>';
    html += '  <div class="er-lobby-stats">';
    html += '    <div class="er-stat-box"><span>Lượt đã thi</span><strong>' + history.length + '</strong></div>';
    html += '    <div class="er-stat-box"><span>Điểm cao nhất</span><strong>' + (history.length ? Math.max.apply(null, history.map(function (h) { return h.score; })).toFixed(1) : '—') + '</strong></div>';
    html += '    <div class="er-stat-box"><span>Bộ đề sẵn sàng</span><strong>' + catalog.length + ' đề</strong></div>';
    html += '  </div>';
    html += '</div>';

    // Two-column Lobby Body: Exam Picker (Left) + Admission Slip (Right)
    html += '<div class="er-lobby-grid">';

    // Left: Exam Cards with 2-Track Classification Tabs
    html += '<div class="er-exam-list">';
    html += '  <div class="er-section-label">1. Chọn Đề Thi Theo Cấu Trúc</div>';
    html += '  <div class="er-track-tabs" role="tablist" aria-label="Phân loại kho đề">';
    html += '    <button type="button" class="er-track-tab ' + (lobbyTrackFilter === 'all' ? 'active' : '') + '" data-er-track="all">Tất cả (' + catalog.length + ')</button>';
    html += '    <button type="button" class="er-track-tab track-2025 ' + (lobbyTrackFilter === '2025' ? 'active' : '') + '" data-er-track="2025">Cấu trúc 2025 (' + count2025 + ')</button>';
    html += '    <button type="button" class="er-track-tab track-mh ' + (lobbyTrackFilter === 'azota-mh' ? 'active' : '') + '" data-er-track="azota-mh">Theo ảnh Đề MH (' + countMh + ')</button>';
    html += '    <button type="button" class="er-track-tab track-cbt ' + (lobbyTrackFilter === 'cbt' ? 'active' : '') + '" data-er-track="cbt">Trắc nghiệm CBT (' + countCbt + ')</button>';
    html += '  </div>';
    visibleCatalog.forEach(function (ex) {
      const isSel = ex.id === selected.id;
      const best = bestByExam[ex.id];
      const hasHwDraft = ex.kind === 'essay' && App.ExamHandwriting && App.ExamHandwriting.hasAnyInExam(ex.id);
      const hasDraft = (ex.kind === 'essay' && drafts[ex.id] && Object.keys(drafts[ex.id]).some(function (k) { return k !== '_updatedAt' && String(drafts[ex.id][k] || '').trim().length > 0; })) || hasHwDraft;
      const tagCls = ex.track === 'cbt' ? 'tag-emerald' : (ex.track === 'azota-mh' ? 'tag-amber' : 'tag-cyan');
      const trackLbl = ex.track === 'cbt' ? 'CBT OMR' : (ex.track === 'azota-mh' ? 'Form Ảnh Đề MH' : 'Form Đề 2025');

      html += '<div class="er-exam-card ' + (isSel ? 'selected' : '') + (ex.featured ? ' featured' : '') + '" data-er-pick="' + escapeHtml(ex.id) + '" role="button" tabindex="0">';
      html += '  <div class="er-exam-card-top">';
      html += '    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">';
      html += '      <span class="tag ' + tagCls + '">' + escapeHtml(ex.badge) + '</span>';
      html += '      <span class="er-track-chip ' + (ex.track === 'azota-mh' ? 'mh' : (ex.track === 'cbt' ? 'cbt' : 'y25')) + '">' + trackLbl + '</span>';
      html += '    </div>';
      html += '    <span class="er-exam-code">' + escapeHtml(ex.code) + '</span>';
      html += '  </div>';
      html += '  <h3 class="er-exam-card-title">' + escapeHtml(ex.title) + '</h3>';
      html += '  <p class="er-exam-card-desc">' + escapeHtml(ex.description) + '</p>';
      html += '  <div class="er-exam-card-meta">';
      html += '    <span>' + App.icon('clock', 13) + ' ' + ex.durationMinutes + ' phút</span>';
      html += '    <span>' + App.icon('fileText', 13) + ' ' + (ex.kind === 'essay' ? ex.totalQuestions + ' bài tự luận (10đ)' : ex.totalQuestions + ' câu trắc nghiệm OMR') + '</span>';
      if (best !== undefined) {
        html += '    <span class="er-meta-best">' + App.icon('award', 13) + ' Cao nhất: ' + best.toFixed(2) + 'đ</span>';
      }
      if (hasDraft) {
        html += '    <span class="er-meta-draft">Có bản nháp lưu</span>';
      }
      html += '  </div>';
      html += '</div>';
    });
    html += '</div>';

    // Right: Candidate Admission Card (Phiếu Dự Thi)
    html += '<aside class="er-admission-card">';
    html += '  <div class="er-section-label">2. Thủ Tục Vào Phòng Thi</div>';
    html += '  <div class="er-slip-header">';
    html += '    <div class="er-slip-school">TRƯỜNG ĐẠI HỌC SƯ PHẠM TP.HCM</div>';
    html += '    <div class="er-slip-title">PHIẾU XÁC NHẬN DỰ THI</div>';
    html += '    <div class="er-slip-meta">Đề đã chọn: <strong>' + escapeHtml(selected.code) + '</strong> · ' + selected.durationMinutes + ' phút</div>';
    html += '  </div>';

    html += '  <div class="er-form-group">';
    html += '    <label class="er-label" for="er-cand-name">Họ và tên thí sinh</label>';
    html += '    <input class="er-input" id="er-cand-name" type="text" maxlength="60" value="' + escapeHtml(profile.name) + '" placeholder="Nhập họ tên của bạn..." />';
    html += '  </div>';

    html += '  <div class="er-form-row">';
    html += '    <div class="er-form-group">';
    html += '      <label class="er-label" for="er-cand-sbd">Số báo danh / MSSV</label>';
    html += '      <input class="er-input mono" id="er-cand-sbd" type="text" maxlength="24" value="' + escapeHtml(profile.sbd) + '" />';
    html += '    </div>';
    html += '    <div class="er-form-group">';
    html += '      <label class="er-label" for="er-cand-room">Phòng thi</label>';
    html += '      <input class="er-input" id="er-cand-room" type="text" maxlength="32" value="' + escapeHtml(profile.room) + '" />';
    html += '    </div>';
    html += '  </div>';

    html += '  <div class="er-form-group">';
    html += '    <span class="er-label">Chế độ kỷ luật phòng thi</span>';
    html += '    <div class="er-mode-cards">';
    html += '      <button type="button" class="er-mode-btn ' + (strictMode ? 'active' : '') + '" data-er-mode="strict">';
    html += '        <strong>' + App.icon('shield', 14) + ' Thi nghiêm túc (Như thi thật)</strong>';
    html += '        <span>Khóa Công thức, Ctrl+K, Gợi ý &amp; Đáp án. Toàn màn hình + Giám thị rời tab.</span>';
    html += '      </button>';
    html += '      <button type="button" class="er-mode-btn ' + (!strictMode ? 'active' : '') + '" data-er-mode="practice">';
    html += '        <strong>' + App.icon('book', 14) + ' Luyện đề có giờ</strong>';
    html += '        <span>Vẫn tính giờ &amp; viết bài trên giấy thi, nhưng được mở Gợi ý nếu bí.</span>';
    html += '      </button>';
    html += '    </div>';
    html += '  </div>';

    if (selected.kind === 'essay') {
      html += '  <div class="er-form-group">';
      html += '    <span class="er-label">Bố cục làm bài tự luận</span>';
      html += '    <div class="er-layout-choice">';
      html += '      <button type="button" class="er-layout-opt ' + (essayDeskLayout === 'single' ? 'active' : '') + '" data-er-lobby-layout="single">';
      html += '        <strong>' + App.icon('expand', 13) + ' Toàn màn hình từng câu</strong>';
      html += '        <span>Đề ghim phía trên, giấy viết tay rộng tối đa</span>';
      html += '      </button>';
      html += '      <button type="button" class="er-layout-opt ' + (essayDeskLayout === 'split' ? 'active' : '') + '" data-er-lobby-layout="split">';
      html += '        <strong>' + App.icon('fileText', 13) + ' Hai cột (Đề · Giấy)</strong>';
      html += '        <span>Tờ đề 5 câu bên trái, giấy làm bài bên phải</span>';
      html += '      </button>';
      html += '    </div>';
      html += '  </div>';
    }

    html += '  <ul class="er-rules-list">';
    html += '    <li>Chuông báo vang khi <strong>bắt đầu</strong>, còn <strong>15 phút</strong>, còn <strong>5 phút</strong> và khi <strong>hết giờ</strong>.</li>';
    html += '    <li>Được cấp <strong>Giấy nháp vẽ hình</strong> trực tiếp ngay trên thanh công cụ phòng thi.</li>';
    html += '    <li>Bài làm tự luận được tự động lưu nháp liên tục và đối chiếu <strong>Biểu điểm chuẩn</strong> sau khi nộp.</li>';
    html += '  </ul>';

    html += '  <button class="btn btn-primary er-start-btn" id="er-start-exam-btn" type="button">';
    html += '    ' + App.icon('play', 16) + '<span>Nhận đề &amp; Bắt đầu làm bài (' + selected.durationMinutes + ' phút)</span>';
    html += '  </button>';

    if (selected.kind === 'essay') {
      const hasTextDraft = drafts[selected.id] && Object.keys(drafts[selected.id]).some(function (k) { return k !== '_updatedAt' && String(drafts[selected.id][k] || '').trim().length > 0; });
      const hasHw = App.ExamHandwriting && App.ExamHandwriting.hasAnyInExam(selected.id);
      if (hasTextDraft || hasHw) {
        html += '  <div class="er-draft-notice">';
        html += '    <span>Đã tìm thấy bài nháp' + (hasHw ? ' (gồm bản viết tay)' : '') + ' lưu trước đó cho đề này.</span>';
        html += '    <button type="button" class="btn btn-sm btn-ghost" id="er-clear-draft-btn">Xóa nháp cũ</button>';
        html += '  </div>';
      }
    }
    html += '</aside>';
    html += '</div>';

    // History Section
    if (history.length) {
      html += '<div class="er-history-panel">';
      html += '  <div class="er-history-head">';
      html += '    <div class="er-section-label" style="margin:0">Hồ Sơ Bảng Điểm Đã Thi (' + history.length + ' lượt)</div>';
      html += '    <button type="button" class="btn btn-sm btn-ghost" id="er-clear-history-btn">Xóa lịch sử</button>';
      html += '  </div>';
      html += '  <div class="er-history-table-wrap"><table class="er-history-table"><thead><tr>';
      html += '    <th>Ngày thi</th><th>Đề thi</th><th>Hình thức</th><th>Thời gian</th><th>Điểm số</th><th>Xếp loại</th><th>Giám thị</th>';
      html += '  </tr></thead><tbody>';
      history.slice(0, 10).forEach(function (h) {
        const g = getGradeInfo(h.score);
        html += '<tr>';
        html += '  <td class="mono">' + escapeHtml(formatDateFull(h.submittedAt)) + '</td>';
        html += '  <td><strong>' + escapeHtml(h.title) + '</strong> <span class="er-hist-code">' + escapeHtml(h.code || '') + '</span></td>';
        html += '  <td>' + (h.kind === 'mcq' ? 'Trắc nghiệm OMR' : 'Tự luận 90p') + '</td>';
        html += '  <td class="mono">' + escapeHtml(formatDurationLabel(h.elapsedSeconds)) + '</td>';
        html += '  <td class="mono"><strong>' + Number(h.score || 0).toFixed(2) + ' / 10</strong></td>';
        html += '  <td><span class="er-grade-pill ' + g.cls + '">' + g.letter + ' · ' + g.rank + '</span></td>';
        html += '  <td>' + (h.strictMode ? (h.tabSwitches === 0 ? '<span class="er-proc-ok">Trung thực 100%</span>' : '<span class="er-proc-warn">' + h.tabSwitches + ' rời tab</span>') : '<span class="er-proc-free">Luyện đề</span>') + '</td>';
        html += '</tr>';
      });
      html += '  </tbody></table></div>';
      html += '</div>';
    }

    html += '</div>';
    rootEl.innerHTML = html;
    if (App.renderMath) {
      try { App.renderMath(rootEl); } catch (e) {}
    }

    // Bind Lobby events
    rootEl.querySelectorAll('[data-er-track]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        playSfx('click');
        lobbyTrackFilter = tab.dataset.erTrack || 'all';
        renderLobby();
      });
    });

    rootEl.querySelectorAll('[data-er-pick]').forEach(function (card) {
      function pick() {
        playSfx('click');
        selectedExamId = card.dataset.erPick;
        renderLobby();
      }
      card.addEventListener('click', pick);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });

    rootEl.querySelectorAll('[data-er-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playSfx('click');
        strictMode = btn.dataset.erMode === 'strict';
        renderLobby();
      });
    });

    rootEl.querySelectorAll('[data-er-lobby-layout]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playSfx('click');
        essayDeskLayout = btn.dataset.erLobbyLayout === 'split' ? 'split' : 'single';
        renderLobby();
      });
    });

    function syncProfileInputs() {
      const nameEl = document.getElementById('er-cand-name');
      const sbdEl = document.getElementById('er-cand-sbd');
      const roomEl = document.getElementById('er-cand-room');
      saveProfile({
        name: (nameEl && nameEl.value.trim()) || 'Thí sinh Dự thi',
        sbd: (sbdEl && sbdEl.value.trim()) || generateSBD(),
        room: (roomEl && roomEl.value.trim()) || 'P.B304 · ĐHSP'
      });
    }

    ['er-cand-name', 'er-cand-sbd', 'er-cand-room'].forEach(function (id) {
      const inp = document.getElementById(id);
      if (inp) inp.addEventListener('change', syncProfileInputs);
    });

    const startBtn = document.getElementById('er-start-exam-btn');
    if (startBtn) {
      startBtn.addEventListener('click', function () {
        syncProfileInputs();
        startExamSession(selectedExamId, strictMode);
      });
    }

    const clearDraftBtn = document.getElementById('er-clear-draft-btn');
    if (clearDraftBtn) {
      clearDraftBtn.addEventListener('click', function () {
        const dr = loadDrafts();
        delete dr[selectedExamId];
        saveDrafts(dr);
        if (App.ExamHandwriting && typeof App.ExamHandwriting.clearExam === 'function') {
          App.ExamHandwriting.clearExam(selectedExamId);
        }
        toast('Đã xóa bản nháp (chữ & viết tay) cũ của đề này.');
        renderLobby();
      });
    }

    const clearHistBtn = document.getElementById('er-clear-history-btn');
    if (clearHistBtn) {
      clearHistBtn.addEventListener('click', function () {
        saveHistory([]);
        toast('Đã xóa lịch sử bảng điểm thi thử.');
        renderLobby();
      });
    }
  }

  /* =========================================================
     PHASE 2: ACTIVE EXAM HALL (PHÒNG THI CHÍNH THỨC)
     ========================================================= */
  function buildProctorHeaderHtml(stageLabel) {
    const s = activeSession;
    const isStrict = s.strictMode;
    const isActive = phase === 'active';
    const pct = s.totalSeconds > 0 ? Math.max(0, Math.min(100, (s.secondsLeft / s.totalSeconds) * 100)) : 0;
    const warnCls = s.secondsLeft <= 300 ? 'warn-5' : (s.secondsLeft <= 900 ? 'warn-15' : '');

    let h = '<header class="er-proctor-bar">';
    h += '  <div class="er-proctor-left">';
    h += '    <span class="er-live-dot ' + (isActive ? 'live' : 'done') + '"></span>';
    h += '    <div class="er-proctor-ident">';
    h += '      <div class="er-proctor-exam-name">' + escapeHtml(s.title) + '</div>';
    h += '      <div class="er-proctor-cand">Mã đề: <strong>' + escapeHtml(s.code) + '</strong> · SBD: <strong>' + escapeHtml(s.candidate.sbd) + '</strong> · ' + escapeHtml(s.candidate.name) + '</div>';
    h += '    </div>';
    h += '  </div>';

    h += '  <div class="er-proctor-center">';
    if (isActive) {
      h += '    <div class="er-clock-box ' + warnCls + '" id="er-clock-box" title="Thời gian làm bài còn lại">';
      h += '      <span class="er-clock-lbl">THỜI GIAN CÒN LẠI</span>';
      h += '      <strong class="er-clock-val" id="er-clock-val">' + formatClock(s.secondsLeft) + '</strong>';
      h += '      <div class="er-clock-track"><div class="er-clock-progress" id="er-clock-progress" style="width:' + pct.toFixed(2) + '%"></div></div>';
      h += '    </div>';
    } else {
      h += '    <div class="er-stage-badge">' + escapeHtml(stageLabel || 'ĐÃ NỘP BÀI THI') + '</div>';
    }
    h += '  </div>';

    h += '  <div class="er-proctor-right">';
    if (isActive) {
      if (isStrict) {
        const sw = s.tabSwitches || 0;
        h += '    <div class="er-proctor-pill ' + (sw > 0 ? 'alert' : '') + '" id="er-proctor-pill" title="Giám thị ghi nhận số lần bạn chuyển sang cửa sổ/tab khác">';
        h += '      ' + App.icon(sw > 0 ? 'alertCircle' : 'shield', 13) + '<span>Giám thị: ' + (sw === 0 ? 'Ổn định (0 rời tab)' : sw + ' lần rời tab') + '</span>';
        h += '    </div>';
      } else {
        h += '    <div class="er-proctor-pill practice">' + App.icon('book', 13) + '<span>Chế độ Luyện đề</span></div>';
      }
      if (s.kind === 'essay') {
        const isSingle = s.deskLayout === 'single';
        h += '    <button type="button" class="er-bar-btn er-bar-layout-toggle ' + (isSingle ? 'active' : '') + '" id="er-layout-toggle-btn" title="Chuyển đổi giữa Chế độ Toàn màn hình làm từng câu và Chế độ Hai cột (Đề bên trái · Viết bên phải)">';
        h += '      ' + App.icon(isSingle ? 'fileText' : 'expand', 14) + '<span>' + (isSingle ? 'Hai cột (Đề · Giấy)' : 'Từng câu toàn màn hình') + '</span>';
        h += '    </button>';
        h += '    <button type="button" class="er-bar-btn" id="er-paper-tone-btn" title="Đổi tông giấy đề thi (Giấy in trắng ấm / Giấy dịu mắt)">';
        h += '      <span>' + (softPaperMode ? 'Giấy trắng in' : 'Giấy dịu mắt') + '</span>';
        h += '    </button>';
      }
      h += '    <button type="button" class="er-bar-btn" id="er-scratch-btn" title="Mở giấy nháp vẽ hình (Alt+S)">';
      h += '      ' + App.icon('compass', 14) + '<span>Giấy nháp</span>';
      h += '    </button>';
      h += '    <button type="button" class="er-bar-btn ' + (isNativeFs() ? 'active' : '') + '" id="er-fs-btn" title="Phóng toàn màn hình">';
      h += '      ' + App.icon('expand', 14) + '<span class="hide-lg">' + (isNativeFs() ? 'Thu nhỏ' : 'Toàn màn hình') + '</span>';
      h += '    </button>';
      h += '    <button type="button" class="er-bar-btn er-bar-exit" id="er-exit-btn" title="Rời phòng thi">';
      h += '      <span>Rời phòng</span>';
      h += '    </button>';
      h += '    <button type="button" class="btn btn-sm er-submit-btn" id="er-open-submit-btn">';
      h += '      ' + App.icon('check', 14) + '<span>Nộp bài thi</span>';
      h += '    </button>';
    } else {
      h += '    <button type="button" class="er-bar-btn" id="er-back-lobby-btn">' + App.icon('chevronLeft', 14) + '<span>Về Sảnh Phòng Thi</span></button>';
    }
    h += '  </div>';
    h += '</header>';
    return h;
  }

  function renderActiveExam() {
    const s = activeSession;
    if (!s) return;
    if (App.ExamHandwriting && typeof App.ExamHandwriting.unmount === 'function') {
      App.ExamHandwriting.unmount();
    }
    hwController = null;

    let html = '<div class="er-hall ' + (softPaperMode ? 'er-paper-dim' : '') + '">';
    html += buildProctorHeaderHtml();

    if (s.kind === 'essay') {
      html += renderEssayDeskHtml();
    } else {
      html += renderMcqDeskHtml();
    }

    html += '<div id="er-modal-host"></div>';
    html += '</div>';

    rootEl.innerHTML = html;
    bindProctorBarEvents();

    if (s.kind === 'essay') {
      bindEssayDeskEvents();
    } else {
      bindMcqDeskEvents();
    }

    renderModalOverlay();
  }

  function buildAnswerWorkspaceBodyHtml(s, activeProb, currentText, curIdx, problems) {
    let h = '';
    if (!activeProb) return h;

    if (s.editorMode === 'write' || s.editorMode === 'split') {
      h += '    <div class="er-math-bar" aria-label="Chèn nhanh ký hiệu toán học">';
      h += '      <span class="er-math-bar-lbl">Ký hiệu:</span>';
      MATH_SNIPPETS.forEach(function (sn, idx) {
        h += '<button type="button" class="er-math-chip" data-er-snippet="' + idx + '" title="' + escapeHtml(sn.title) + '">' + escapeHtml(sn.label) + '</button>';
      });
      h += '    </div>';
    }

    h += '    <div class="er-writing-area mode-' + s.editorMode + '">';
    if (s.editorMode === 'write' || s.editorMode === 'split') {
      h += '      <div class="er-lined-paper-wrap">';
      h += '        <textarea class="er-lined-textarea" id="er-essay-textarea" spellcheck="false" placeholder="Trình bày lời giải Bài ' + activeProb.number + ' tại đây...\nMẹo: Gõ LaTeX trong $...$ hoặc chuyển sang tab Viết tay để viết trực tiếp bằng chuột/cảm ứng/bút điện tử.">' + escapeHtml(currentText) + '</textarea>';
      h += '      </div>';
    }
    if (s.editorMode === 'draw') {
      h += '      <div class="er-hw-host" id="er-hw-host"></div>';
    }
    if (s.editorMode === 'preview' || s.editorMode === 'split') {
      h += '      <div class="er-preview-paper" id="er-essay-preview">';
      h += '        <div class="er-preview-kicker">BẢN XEM TRƯỚC BÀI LÀM (HIỂN THỊ CÔNG THỨC)</div>';
      h += '        <div class="er-preview-body" id="er-essay-preview-body">';
      h += currentText.trim()
        ? formatEssayAnswerHtml(currentText)
        : '<em class="er-preview-empty">Chưa có nội dung gõ cho Bài ' + activeProb.number + '.</em>';
      h += '        </div>';
      h += '      </div>';
    }
    h += '    </div>';

    const hwCur = getProblemHwStats(s.examId, activeProb.number);
    h += '    <div class="er-ans-footer">';
    h += '      <span class="er-word-count" id="er-cur-word-count">' + (s.editorMode === 'draw'
      ? (hwCur.strokes > 0 ? ('Viết tay: ' + hwCur.nonEmptyPages + '/' + Math.max(1, hwCur.pages) + ' trang · ' + hwCur.strokes + ' nét') : 'Trang giấy viết tay sẵn sàng · Tích hợp nút Gôm bút điện tử')
      : (countWords(currentText) + ' từ · ' + (currentText ? currentText.split(/\r?\n/).length : 0) + ' dòng' + (hwCur.strokes > 0 ? (' · + ' + hwCur.nonEmptyPages + ' tr viết tay') : ''))) + '</span>';
    h += '      <div class="er-ans-nav">';
    h += '        <button type="button" class="btn btn-sm" id="er-prev-prob-btn" ' + (curIdx <= 0 ? 'disabled' : '') + '>' + App.icon('chevronLeft', 14) + '<span>Câu trước</span></button>';
    h += '        <button type="button" class="btn btn-sm btn-primary" id="er-next-prob-btn" ' + (curIdx >= problems.length - 1 ? 'disabled' : '') + '><span>Câu tiếp theo</span>' + App.icon('chevronRight', 14) + '</button>';
    h += '      </div>';
    h += '    </div>';
    return h;
  }

  function buildEditorModeSegHtml(s) {
    let h = '<div class="er-editor-mode-seg" role="tablist">';
    h += '  <button type="button" class="er-seg ' + (s.editorMode === 'draw' ? 'active' : '') + '" data-er-edmode="draw">Viết tay</button>';
    h += '  <button type="button" class="er-seg ' + (s.editorMode === 'write' ? 'active' : '') + '" data-er-edmode="write">Soạn chữ</button>';
    h += '  <button type="button" class="er-seg ' + (s.editorMode === 'split' ? 'active' : '') + '" data-er-edmode="split">Song song</button>';
    h += '  <button type="button" class="er-seg ' + (s.editorMode === 'preview' ? 'active' : '') + '" data-er-edmode="preview">Xem KaTeX</button>';
    h += '</div>';
    return h;
  }

  function renderSingleQuestionDeskHtml() {
    const s = activeSession;
    const problems = s.problems || [];
    const activeProb = problems.find(function (p) { return p.number === s.activeProbNum; }) || problems[0];
    const curIdx = activeProb ? problems.findIndex(function (p) { return p.number === activeProb.number; }) : 0;
    const currentText = activeProb ? (s.answers[activeProb.number] || '') : '';
    const writtenCount = problems.filter(function (p) { return isProblemAnswered(s, p.number); }).length;
    const isFlagged = activeProb && Boolean(s.flags[activeProb.number]);
    const collapsed = Boolean(s.promptCollapsed);

    let h = '<div class="er-single-desk">';

    h += '  <div class="er-single-header-bar">';
    h += '    <div class="er-single-qtabs" role="tablist" aria-label="Chọn câu hỏi">';
    problems.forEach(function (prob) {
      const isCur = activeProb && prob.number === activeProb.number;
      const hasAny = isProblemAnswered(s, prob.number);
      const flg = Boolean(s.flags[prob.number]);
      h += '<button type="button" class="er-ptab er-single-qtab ' + (isCur ? 'active' : '') + (hasAny ? ' filled' : '') + (flg ? ' flagged' : '') + '" data-er-select-prob="' + prob.number + '">';
      h += '  <span class="er-ptab-dot"></span>';
      h += '  <span>Bài ' + prob.number + '</span>';
      h += '  <span class="er-ptab-pts">' + prob.points + 'đ</span>';
      h += '</button>';
    });
    h += '    </div>';

    h += '    <div class="er-single-controls">';
    h += '      <span class="er-single-prog"><strong id="er-written-count">' + writtenCount + ' / ' + problems.length + ' bài đã viết</strong> · <span id="er-save-status">' + (s.lastSavedAt ? 'Lưu ' + formatTimeShort(s.lastSavedAt) : 'Tự lưu') + '</span></span>';
    h += buildEditorModeSegHtml(s);
    h += '      <button type="button" class="er-flag-btn ' + (isFlagged ? 'active' : '') + '" id="er-flag-prob-btn">';
    h += '        ' + App.icon('bookmark', 13) + '<span>' + (isFlagged ? 'Đã đánh dấu' : 'Đánh dấu') + '</span>';
    h += '      </button>';
    h += '      <button type="button" class="er-bar-btn" data-er-set-layout="split" title="Chuyển sang xem 2 cột: Tờ đề 5 câu bên trái, giấy làm bài bên phải">';
    h += '        ' + App.icon('fileText', 13) + '<span>Xem 2 cột</span>';
    h += '      </button>';
    h += '    </div>';
    h += '  </div>';

    if (activeProb) {
      h += '  <article class="er-single-prompt-card ' + (collapsed ? 'collapsed' : '') + '" aria-label="Đề bài câu hiện tại">';
      h += '    <div class="er-single-prompt-top">';
      h += '      <div class="er-single-prompt-meta">';
      h += '        <span class="er-single-prob-badge">BÀI ' + activeProb.number + ' (' + String(activeProb.points).replace('.', ',') + ' ĐIỂM)</span>';
      h += '        <span class="er-single-prob-topic">Chương ' + (activeProb.chapter === 1 ? 'I' : 'II') + ' · ' + escapeHtml(activeProb.topic || '') + '</span>';
      h += '        <span class="er-single-prob-school">ĐHSP TP.HCM · Mã đề ' + escapeHtml(s.code) + '</span>';
      h += '      </div>';
      h += '      <button type="button" class="er-prompt-collapse-btn" id="er-collapse-prompt-btn" title="Thu gọn hoặc mở rộng phần đề bài để tối đa không gian giấy viết">';
      h += '        <span>' + (collapsed ? 'Hiện đề bài ▼' : 'Thu gọn đề ▲') + '</span>';
      h += '      </button>';
      h += '    </div>';

      if (!collapsed) {
        h += '    <div class="er-single-prompt-body">' + activeProb.statement + '</div>';
        if (!s.strictMode && (activeProb.hints || []).length) {
          const hintOpen = Boolean(s.openHints[activeProb.number]);
          h += '    <div class="er-paper-practice-hint">';
          h += '      <button type="button" class="er-hint-toggle" data-er-toggle-hint="' + activeProb.number + '">' + (hintOpen ? 'Ẩn gợi ý' : 'Xem gợi ý hướng giải') + '</button>';
          if (hintOpen) {
            h += '      <ul class="er-hint-list">';
            activeProb.hints.forEach(function (ht) { h += '<li>' + ht + '</li>'; });
            h += '      </ul>';
          }
          h += '    </div>';
        }
      }
      h += '  </article>';

      h += '  <section class="er-answer-sheet er-single-answer-sheet" aria-label="Không gian làm bài toàn màn hình">';
      h += buildAnswerWorkspaceBodyHtml(s, activeProb, currentText, curIdx, problems);
      h += '  </section>';
    }

    h += '</div>';
    return h;
  }

  function renderEssayDeskHtml() {
    const s = activeSession;
    if (s.deskLayout === 'single') {
      return renderSingleQuestionDeskHtml();
    }

    const problems = s.problems || [];
    const activeProb = problems.find(function (p) { return p.number === s.activeProbNum; }) || problems[0];
    const currentText = activeProb ? (s.answers[activeProb.number] || '') : '';
    const writtenCount = problems.filter(function (p) { return isProblemAnswered(s, p.number); }).length;
    const isFlagged = activeProb && Boolean(s.flags[activeProb.number]);

    let h = '<div class="er-essay-desk">';

    // LEFT COLUMN: Authentic Printed Vietnamese University Exam Paper
    h += '<section class="er-paper-col" aria-label="Tờ đề thi chính thức">';
    h += '  <article class="er-exam-sheet">';
    h += '    <div class="er-sheet-masthead">';
    h += '      <div class="er-mh-left">';
    h += '        <div class="er-mh-ministry">BỘ GIÁO DỤC VÀ ĐÀO TẠO</div>';
    h += '        <div class="er-mh-univ">TRƯỜNG ĐẠI HỌC SƯ PHẠM TP.HCM</div>';
    h += '        <div class="er-mh-dept">KHOA TOÁN — TIN HỌC</div>';
    h += '        <div class="er-mh-rule"></div>';
    h += '      </div>';
    h += '      <div class="er-mh-right">';
    h += '        <div class="er-mh-examtitle">ĐỀ THI KẾT THÚC HỌC PHẦN</div>';
    h += '        <div class="er-mh-course">Học phần: <strong>Hình học Affine và Euclid</strong></div>';
    h += '        <div class="er-mh-time">Thời gian làm bài: <strong>' + s.durationMinutes + ' phút</strong> (không kể thời gian phát đề)</div>';
    h += '        <div class="er-mh-code-box">Mã đề: <span>' + escapeHtml(s.code) + '</span></div>';
    h += '      </div>';
    h += '    </div>';

    h += '    <div class="er-sheet-notice">';
    h += s.strictMode
      ? 'Thí sinh <strong>không được sử dụng tài liệu</strong>. Cán bộ coi thi không giải thích gì thêm.'
      : 'Chế độ <strong>Luyện đề có giờ</strong>: Thí sinh được phép tham khảo Gợi ý nếu gặp khó khăn.';
    h += '    </div>';

    h += '    <div class="er-sheet-problems">';
    problems.forEach(function (prob) {
      const isCur = activeProb && prob.number === activeProb.number;
      const wc = countWords(s.answers[prob.number]);
      const hwSt = getProblemHwStats(s.examId, prob.number);
      const flg = Boolean(s.flags[prob.number]);
      h += '<div class="er-paper-prob ' + (isCur ? 'focused' : '') + '" data-er-focus-prob="' + prob.number + '">';
      h += '  <div class="er-paper-prob-head">';
      h += '    <span class="er-paper-prob-title">Bài ' + prob.number + ' (' + String(prob.points).replace('.', ',') + ' điểm).</span>';
      h += '    <span class="er-paper-prob-badges">';
      if (flg) h += '<span class="er-pbadge flag">Xem lại</span>';
      if (wc > 0) h += '<span class="er-pbadge written">Đã gõ ' + wc + ' từ</span>';
      if (hwSt.strokes > 0) h += '<span class="er-pbadge hw">Viết tay ' + hwSt.nonEmptyPages + ' tr</span>';
      h += '      <button type="button" class="er-paper-jump-btn" data-er-select-prob="' + prob.number + '">' + (isCur ? 'Đang chọn' : 'Trình bày →') + '</button>';
      h += '      <button type="button" class="er-paper-jump-btn er-paper-fs-btn" data-er-focus-single="' + prob.number + '" title="Mở toàn màn hình để tập trung làm riêng câu này">Toàn màn hình ⤢</button>';
      h += '    </span>';
      h += '  </div>';
      h += '  <div class="er-paper-prob-body">' + prob.statement + '</div>';
      if (!s.strictMode && (prob.hints || []).length) {
        const hintOpen = Boolean(s.openHints[prob.number]);
        h += '  <div class="er-paper-practice-hint">';
        h += '    <button type="button" class="er-hint-toggle" data-er-toggle-hint="' + prob.number + '">' + (hintOpen ? 'Ẩn gợi ý' : 'Xem gợi ý hướng giải') + '</button>';
        if (hintOpen) {
          h += '    <ul class="er-hint-list">';
          prob.hints.forEach(function (ht) { h += '<li>' + ht + '</li>'; });
          h += '    </ul>';
        }
        h += '  </div>';
      }
      h += '</div>';
    });
    h += '    </div>';

    h += '    <div class="er-sheet-footer">';
    h += '      <div class="er-sheet-end">---------------- HẾT ----------------</div>';
    h += '      <div class="er-sheet-cand-row">';
    h += '        <span>Họ và tên thí sinh: <strong>' + escapeHtml(s.candidate.name) + '</strong></span>';
    h += '        <span>Số báo danh: <strong>' + escapeHtml(s.candidate.sbd) + '</strong></span>';
    h += '      </div>';
    if (s.strictMode) {
      h += '      <div class="er-sheet-lock-note">' + App.icon('shield', 13) + ' Đáp án chuẩn và Biểu điểm tự chấm được niêm phong cho tới khi bạn nhấn <strong>Nộp bài thi</strong>.</div>';
    }
    h += '    </div>';
    h += '  </article>';
    h += '</section>';

    // RIGHT COLUMN: Official Lined Answer Sheet (Giấy làm bài thi)
    h += '<section class="er-answer-col" aria-label="Giấy làm bài thi">';
    h += '  <div class="er-answer-sheet">';

    h += '    <div class="er-ans-top">';
    h += '      <div>';
    h += '        <div class="er-ans-heading">GIẤY LÀM BÀI THI TỰ LUẬN</div>';
    h += '        <div class="er-ans-sub">Tiến độ: <strong id="er-written-count">' + writtenCount + ' / ' + problems.length + ' bài đã viết</strong> · <span id="er-save-status">' + (s.lastSavedAt ? 'Đã lưu nháp ' + formatTimeShort(s.lastSavedAt) : 'Tự động lưu khi nhập') + '</span></div>';
    h += '      </div>';
    h += '      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">';
    h += buildEditorModeSegHtml(s);
    h += '        <button type="button" class="er-bar-btn" data-er-set-layout="single" title="Phóng toàn màn hình để làm riêng từng câu">' + App.icon('expand', 13) + '<span>Từng câu</span></button>';
    h += '      </div>';
    h += '    </div>';

    // Problem Tabs
    h += '    <div class="er-prob-tabs">';
    problems.forEach(function (prob) {
      const isCur = activeProb && prob.number === activeProb.number;
      const hasAny = isProblemAnswered(s, prob.number);
      const flg = Boolean(s.flags[prob.number]);
      h += '<button type="button" class="er-ptab ' + (isCur ? 'active' : '') + (hasAny ? ' filled' : '') + (flg ? ' flagged' : '') + '" data-er-select-prob="' + prob.number + '">';
      h += '  <span class="er-ptab-dot"></span>';
      h += '  <span>Bài ' + prob.number + '</span>';
      h += '  <span class="er-ptab-pts">' + prob.points + 'đ</span>';
      h += '</button>';
    });
    h += '    </div>';

    if (activeProb) {
      const curIdx = problems.findIndex(function (p) { return p.number === activeProb.number; });
      h += '    <div class="er-ans-prob-bar">';
      h += '      <div class="er-ans-prob-info">';
      h += '        <strong>Bài ' + activeProb.number + ' (' + activeProb.points + ' điểm)</strong>';
      h += '        <span>Chương ' + (activeProb.chapter === 1 ? 'I' : 'II') + ' · ' + escapeHtml(activeProb.topic || '') + '</span>';
      h += '      </div>';
      h += '      <button type="button" class="er-flag-btn ' + (isFlagged ? 'active' : '') + '" id="er-flag-prob-btn">';
      h += '        ' + App.icon('bookmark', 13) + '<span>' + (isFlagged ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại') + '</span>';
      h += '      </button>';
      h += '    </div>';

      h += buildAnswerWorkspaceBodyHtml(s, activeProb, currentText, curIdx, problems);
    }

    h += '  </div>';
    h += '</section>';

    h += '</div>';
    return h;
  }

  function renderMcqDeskHtml() {
    const s = activeSession;
    const qs = s.mcqQuestions || [];
    const idx = s.mcqIndex;
    const q = qs[idx];
    const letters = ['A', 'B', 'C', 'D'];
    const answeredCount = s.mcqAnswers.filter(function (a) { return a !== null; }).length;
    const flaggedCount = s.mcqFlags.filter(Boolean).length;

    let h = '<div class="er-mcq-desk">';

    // Left: Official CBT Question Sheet
    h += '<section class="er-mcq-main">';
    h += '  <div class="er-mcq-paper">';
    h += '    <div class="er-mcq-paper-head">';
    h += '      <div class="er-mcq-qnum">CÂU ' + String(idx + 1).padStart(2, '0') + ' / ' + qs.length + ' <span class="er-mcq-pts">(0,33 điểm)</span></div>';
    h += '      <div class="er-mcq-head-actions">';
    h += '        <span class="er-mcq-tag">Chương ' + (q.chapter === 1 ? 'I' : 'II') + '</span>';
    h += '        <button type="button" class="er-flag-btn ' + (s.mcqFlags[idx] ? 'active' : '') + '" id="er-mcq-flag-btn">';
    h += '          ' + App.icon('bookmark', 13) + '<span>' + (s.mcqFlags[idx] ? 'Đã đánh dấu phân vân' : 'Đánh dấu phân vân') + '</span>';
    h += '        </button>';
    h += '      </div>';
    h += '    </div>';

    h += '    <div class="er-mcq-stem">' + q.question + '</div>';

    h += '    <div class="er-mcq-options">';
    (q.options || []).forEach(function (opt, oIdx) {
      const isChosen = s.mcqAnswers[idx] === oIdx;
      h += '<button type="button" class="er-mcq-opt ' + (isChosen ? 'selected' : '') + '" data-er-mcq-opt="' + oIdx + '">';
      h += '  <span class="er-mcq-bubble">' + letters[oIdx] + '</span>';
      h += '  <span class="er-mcq-opt-text">' + opt + '</span>';
      h += '</button>';
    });
    h += '    </div>';

    h += '    <div class="er-mcq-nav">';
    h += '      <button type="button" class="btn btn-sm" id="er-mcq-prev" ' + (idx === 0 ? 'disabled' : '') + '>' + App.icon('chevronLeft', 14) + '<span>Câu trước</span></button>';
    h += '      <button type="button" class="btn btn-sm btn-ghost" id="er-mcq-clear" ' + (s.mcqAnswers[idx] === null ? 'disabled' : '') + '>Bỏ chọn câu này</button>';
    if (idx < qs.length - 1) {
      h += '      <button type="button" class="btn btn-sm btn-primary" id="er-mcq-next"><span>Câu tiếp theo</span>' + App.icon('chevronRight', 14) + '</button>';
    } else {
      h += '      <button type="button" class="btn btn-sm er-submit-btn" id="er-mcq-finish">' + App.icon('check', 14) + '<span>Kiểm tra &amp; Nộp bài</span></button>';
    }
    h += '    </div>';
    h += '    <div class="er-mcq-kbd-hint">Phím tắt phòng thi: nhấn <code>A B C D</code> (hoặc <code>1 2 3 4</code>) để tô nhanh · <code>←</code> <code>→</code> để chuyển câu</div>';
    h += '  </div>';
    h += '</section>';

    // Right: Authentic OMR Answer Bubble Sheet
    h += '<aside class="er-omr-col">';
    h += '  <div class="er-omr-sheet">';
    h += '    <div class="er-omr-head">';
    h += '      <div class="er-omr-title">PHIẾU TRẢ LỜI TRẮC NGHIỆM</div>';
    h += '      <div class="er-omr-meta">SBD: <strong>' + escapeHtml(s.candidate.sbd) + '</strong> · Mã đề: <strong>' + escapeHtml(s.code) + '</strong></div>';
    h += '    </div>';

    h += '    <div class="er-omr-stats">';
    h += '      <div><span>Đã tô</span><strong>' + answeredCount + '/' + qs.length + '</strong></div>';
    h += '      <div><span>Chưa tô</span><strong>' + (qs.length - answeredCount) + '</strong></div>';
    h += '      <div><span>Phân vân</span><strong>' + flaggedCount + '</strong></div>';
    h += '    </div>';

    h += '    <div class="er-omr-grid">';
    qs.forEach(function (_, qIdx) {
      const ans = s.mcqAnswers[qIdx];
      const flg = s.mcqFlags[qIdx];
      const isCur = qIdx === idx;
      let cls = 'er-omr-cell';
      if (isCur) cls += ' current';
      if (ans !== null) cls += ' filled';
      if (flg) cls += ' flagged';
      h += '<button type="button" class="' + cls + '" data-er-mcq-jump="' + qIdx + '" title="Câu ' + (qIdx + 1) + (ans !== null ? ' — Đã chọn ' + letters[ans] : ' — Chưa chọn') + '">';
      h += '  <span class="er-omr-num">' + (qIdx + 1) + '</span>';
      h += '  <span class="er-omr-val">' + (ans !== null ? letters[ans] : '·') + '</span>';
      h += '</button>';
    });
    h += '    </div>';

    h += '    <div class="er-omr-legend">';
    h += '      <span><i class="dot filled"></i>Đã tô</span>';
    h += '      <span><i class="dot empty"></i>Chưa tô</span>';
    h += '      <span><i class="dot flag"></i>Phân vân</span>';
    h += '    </div>';

    h += '    <button type="button" class="btn er-submit-btn" style="width:100%;justify-content:center" id="er-omr-submit-btn">' + App.icon('check', 15) + '<span>Nộp Phiếu Trả Lời</span></button>';
    h += '  </div>';
    h += '</aside>';

    h += '</div>';
    return h;
  }

  function selectMcqOption(oIdx) {
    if (!activeSession || activeSession.kind !== 'mcq') return;
    playSfx('click');
    activeSession.mcqAnswers[activeSession.mcqIndex] = oIdx;
    render();
  }

  function bindProctorBarEvents() {
    const layoutToggleBtn = document.getElementById('er-layout-toggle-btn');
    if (layoutToggleBtn && activeSession && activeSession.kind === 'essay') {
      layoutToggleBtn.addEventListener('click', function () {
        playSfx('click');
        activeSession.deskLayout = activeSession.deskLayout === 'single' ? 'split' : 'single';
        essayDeskLayout = activeSession.deskLayout;
        render();
      });
    }

    const toneBtn = document.getElementById('er-paper-tone-btn');
    if (toneBtn) {
      toneBtn.addEventListener('click', function () {
        playSfx('click');
        softPaperMode = !softPaperMode;
        const hall = rootEl.querySelector('.er-hall');
        if (hall) hall.classList.toggle('er-paper-dim', softPaperMode);
        const sp = toneBtn.querySelector('span');
        if (sp) sp.textContent = softPaperMode ? 'Giấy trắng in' : 'Giấy dịu mắt';
        if (hwController && typeof hwController.refreshPaperTone === 'function') {
          hwController.refreshPaperTone();
        }
      });
    }

    const scratchBtn = document.getElementById('er-scratch-btn');
    if (scratchBtn) {
      scratchBtn.addEventListener('click', function () {
        playSfx('click');
        if (App.FunStudio && typeof App.FunStudio.openScratchpad === 'function') {
          App.FunStudio.openScratchpad();
        }
      });
    }

    const fsBtn = document.getElementById('er-fs-btn');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        playSfx('click');
        if (isNativeFs()) exitNativeFs();
        else enterNativeFs();
      });
    }

    const exitBtn = document.getElementById('er-exit-btn');
    if (exitBtn) {
      exitBtn.addEventListener('click', function () {
        playSfx('click');
        modalOpen = 'exit';
        renderModalOverlay();
      });
    }

    const submitBtn = document.getElementById('er-open-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        playSfx('click');
        modalOpen = 'submit';
        renderModalOverlay();
      });
    }

    const backLobby = document.getElementById('er-back-lobby-btn');
    if (backLobby) {
      backLobby.addEventListener('click', function () {
        playSfx('click');
        exitToLobby();
      });
    }
  }

  function bindEssayDeskEvents() {
    const s = activeSession;
    const problems = s.problems || [];

    rootEl.querySelectorAll('[data-er-select-prob]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        playSfx('click');
        s.activeProbNum = Number(btn.dataset.erSelectProb);
        render();
        if (s.deskLayout === 'single') window.scrollTo(0, 0);
        const ta = document.getElementById('er-essay-textarea');
        if (ta) ta.focus();
      });
    });

    rootEl.querySelectorAll('[data-er-toggle-hint]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        playSfx('click');
        const num = Number(btn.dataset.erToggleHint);
        s.openHints[num] = !s.openHints[num];
        render();
      });
    });

    rootEl.querySelectorAll('[data-er-edmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playSfx('click');
        s.editorMode = btn.dataset.erEdmode;
        preferredEssayEditor = s.editorMode;
        render();
      });
    });

    rootEl.querySelectorAll('[data-er-set-layout]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playSfx('click');
        s.deskLayout = btn.dataset.erSetLayout === 'split' ? 'split' : 'single';
        essayDeskLayout = s.deskLayout;
        render();
      });
    });

    rootEl.querySelectorAll('[data-er-focus-single]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        playSfx('click');
        s.activeProbNum = Number(btn.dataset.erFocusSingle);
        s.deskLayout = 'single';
        s.promptCollapsed = false;
        essayDeskLayout = 'single';
        render();
        window.scrollTo(0, 0);
      });
    });

    const collapsePromptBtn = document.getElementById('er-collapse-prompt-btn');
    if (collapsePromptBtn) {
      collapsePromptBtn.addEventListener('click', function () {
        playSfx('click');
        s.promptCollapsed = !s.promptCollapsed;
        render();
      });
    }

    const flagBtn = document.getElementById('er-flag-prob-btn');
    if (flagBtn) {
      flagBtn.addEventListener('click', function () {
        playSfx('click');
        s.flags[s.activeProbNum] = !s.flags[s.activeProbNum];
        render();
      });
    }

    const ta = document.getElementById('er-essay-textarea');
    function refreshLiveEssayMeta(val) {
      const wcEl = document.getElementById('er-cur-word-count');
      if (wcEl) wcEl.textContent = countWords(val) + ' từ · ' + (val ? val.split(/\r?\n/).length : 0) + ' dòng';
      const writtenCount = problems.filter(function (p) { return isProblemAnswered(s, p.number); }).length;
      const wcTotal = document.getElementById('er-written-count');
      if (wcTotal) wcTotal.textContent = writtenCount + ' / ' + problems.length + ' bài đã viết';
      const saveSt = document.getElementById('er-save-status');
      if (saveSt && s.lastSavedAt) saveSt.textContent = 'Đã lưu nháp ' + formatTimeShort(s.lastSavedAt);

      // Update active problem tab dot live
      const activeTab = rootEl.querySelector('.er-ptab.active');
      if (activeTab) activeTab.classList.toggle('filled', isProblemAnswered(s, s.activeProbNum));

      // Update split preview live if visible
      const prevBody = document.getElementById('er-essay-preview-body');
      if (prevBody) {
        prevBody.innerHTML = val.trim()
          ? formatEssayAnswerHtml(val)
          : '<em class="er-preview-empty">Chưa có nội dung trình bày cho Bài ' + s.activeProbNum + '.</em>';
        if (App.renderMath) App.renderMath(prevBody);
      }
    }

    if (ta) {
      ta.addEventListener('input', function () {
        persistEssayDraft(s.activeProbNum, ta.value);
        refreshLiveEssayMeta(ta.value);
      });
      ta.addEventListener('keydown', function (e) {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = ta.selectionStart;
          const end = ta.selectionEnd;
          ta.value = ta.value.substring(0, start) + '  ' + ta.value.substring(end);
          ta.selectionStart = ta.selectionEnd = start + 2;
          persistEssayDraft(s.activeProbNum, ta.value);
          refreshLiveEssayMeta(ta.value);
        }
      });
    }

    rootEl.querySelectorAll('[data-er-snippet]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const sn = MATH_SNIPPETS[Number(chip.dataset.erSnippet)];
        if (!sn || !ta) return;
        playSfx('click');
        const start = ta.selectionStart || 0;
        const end = ta.selectionEnd || start;
        ta.value = ta.value.substring(0, start) + sn.insert + ta.value.substring(end);
        const pos = start + sn.insert.length;
        ta.focus();
        ta.setSelectionRange(pos, pos);
        persistEssayDraft(s.activeProbNum, ta.value);
        refreshLiveEssayMeta(ta.value);
      });
    });

    if (s.editorMode === 'draw' && App.ExamHandwriting) {
      const hwHost = document.getElementById('er-hw-host');
      if (hwHost) {
        s.hwPageByProb = s.hwPageByProb || {};
        hwController = App.ExamHandwriting.mount(hwHost, {
          examId: s.examId,
          probNum: s.activeProbNum,
          pageIdx: s.hwPageByProb[s.activeProbNum] || 0,
          isDimPaper: function () { return softPaperMode; },
          onChange: function (hwStats, savedTs, pageIdx) {
            s.hwPageByProb[s.activeProbNum] = pageIdx;
            if (savedTs) s.lastSavedAt = savedTs;
            const wcEl = document.getElementById('er-cur-word-count');
            if (wcEl) {
              wcEl.textContent = hwStats.strokes > 0
                ? ('Viết tay: ' + hwStats.nonEmptyPages + '/' + Math.max(1, hwStats.pages) + ' trang · ' + hwStats.strokes + ' nét')
                : 'Trang giấy viết tay trống';
            }
            const writtenCount = problems.filter(function (p) { return isProblemAnswered(s, p.number); }).length;
            const wcTotal = document.getElementById('er-written-count');
            if (wcTotal) wcTotal.textContent = writtenCount + ' / ' + problems.length + ' bài đã viết';
            const saveSt = document.getElementById('er-save-status');
            if (saveSt && s.lastSavedAt) saveSt.textContent = 'Đã lưu nháp ' + formatTimeShort(s.lastSavedAt);
            const activeTab = rootEl.querySelector('.er-ptab.active');
            if (activeTab) activeTab.classList.toggle('filled', isProblemAnswered(s, s.activeProbNum));
          }
        });
      }
    }

    const curIdx = problems.findIndex(function (p) { return p.number === s.activeProbNum; });
    const prevBtn = document.getElementById('er-prev-prob-btn');
    const nextBtn = document.getElementById('er-next-prob-btn');
    if (prevBtn && curIdx > 0) {
      prevBtn.addEventListener('click', function () {
        playSfx('click');
        s.activeProbNum = problems[curIdx - 1].number;
        render();
      });
    }
    if (nextBtn && curIdx < problems.length - 1) {
      nextBtn.addEventListener('click', function () {
        playSfx('click');
        s.activeProbNum = problems[curIdx + 1].number;
        render();
      });
    }
  }

  function bindMcqDeskEvents() {
    const s = activeSession;
    rootEl.querySelectorAll('[data-er-mcq-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectMcqOption(Number(btn.dataset.erMcqOpt));
      });
    });

    rootEl.querySelectorAll('[data-er-mcq-jump]').forEach(function (cell) {
      btnClickJump(cell);
    });

    function btnClickJump(cell) {
      cell.addEventListener('click', function () {
        playSfx('click');
        s.mcqIndex = Number(cell.dataset.erMcqJump);
        render();
      });
    }

    const flagBtn = document.getElementById('er-mcq-flag-btn');
    if (flagBtn) {
      flagBtn.addEventListener('click', function () {
        playSfx('click');
        s.mcqFlags[s.mcqIndex] = !s.mcqFlags[s.mcqIndex];
        render();
      });
    }

    const prev = document.getElementById('er-mcq-prev');
    if (prev) prev.addEventListener('click', function () { playSfx('click'); s.mcqIndex = Math.max(0, s.mcqIndex - 1); render(); });
    const next = document.getElementById('er-mcq-next');
    if (next) next.addEventListener('click', function () { playSfx('click'); s.mcqIndex = Math.min(s.mcqQuestions.length - 1, s.mcqIndex + 1); render(); });
    const clr = document.getElementById('er-mcq-clear');
    if (clr) clr.addEventListener('click', function () { playSfx('click'); s.mcqAnswers[s.mcqIndex] = null; render(); });

    const fin = document.getElementById('er-mcq-finish');
    const omrSub = document.getElementById('er-omr-submit-btn');
    function openSub() { playSfx('click'); modalOpen = 'submit'; renderModalOverlay(); }
    if (fin) fin.addEventListener('click', openSub);
    if (omrSub) omrSub.addEventListener('click', openSub);
  }

  /* ---------- Official Confirm Modals (Submit / Exit) ---------- */
  function renderModalOverlay() {
    const host = document.getElementById('er-modal-host');
    if (!host) return;
    if (!modalOpen || !activeSession) {
      host.innerHTML = '';
      return;
    }

    const s = activeSession;
    let h = '<div class="er-modal-backdrop" id="er-modal-backdrop">';
    h += '  <div class="er-modal-box" role="dialog" aria-modal="true">';

    if (modalOpen === 'submit') {
      h += '    <div class="er-modal-kicker">XÁC NHẬN THU BÀI THI</div>';
      h += '    <h3 class="er-modal-title">Bạn chắc chắn muốn nộp bài thi ngay bây giờ?</h3>';
      h += '    <div class="er-modal-meta-row">';
      h += '      <span>Thời gian còn lại: <strong class="mono">' + formatClock(s.secondsLeft) + '</strong></span>';
      h += '      <span>SBD: <strong class="mono">' + escapeHtml(s.candidate.sbd) + '</strong></span>';
      h += '    </div>';

      if (s.kind === 'essay') {
        h += '    <div class="er-submit-checklist">';
        (s.problems || []).forEach(function (p) {
          const answered = isProblemAnswered(s, p.number);
          const flg = Boolean(s.flags[p.number]);
          h += '<div class="er-sub-row ' + (answered ? 'ok' : 'empty') + '">';
          h += '  <span><strong>Bài ' + p.number + '</strong> (' + p.points + 'đ)</span>';
          h += '  <span>' + formatProblemStatusLabel(s, p.number) + (flg ? ' · <em>Đánh dấu xem lại</em>' : '') + '</span>';
          h += '</div>';
        });
        h += '    </div>';
        h += '    <p class="er-modal-note">Sau khi nộp bài, đồng hồ sẽ dừng và hệ thống sẽ mở khóa <strong>Đáp án chuẩn + Biểu điểm chi tiết</strong> để bạn đối chiếu chấm điểm xuất Phiếu kết quả.</p>';
      } else {
        const total = s.mcqQuestions.length;
        const done = s.mcqAnswers.filter(function (a) { return a !== null; }).length;
        const left = total - done;
        const flg = s.mcqFlags.filter(Boolean).length;
        h += '    <div class="er-submit-mcq-summary">';
        h += '      <div><span>Đã tô đáp án</span><strong>' + done + ' / ' + total + '</strong></div>';
        h += '      <div class="' + (left > 0 ? 'warn' : '') + '"><span>Chưa chọn</span><strong>' + left + '</strong></div>';
        h += '      <div><span>Đánh dấu phân vân</span><strong>' + flg + '</strong></div>';
        h += '    </div>';
        if (left > 0) {
          h += '    <p class="er-modal-warn">Lưu ý: Bạn vẫn còn <strong>' + left + ' câu chưa tô đáp án</strong>. Các câu bỏ trống sẽ tính 0 điểm.</p>';
        }
      }

      h += '    <div class="er-modal-actions">';
      h += '      <button type="button" class="btn" id="er-modal-cancel">Quay lại làm tiếp</button>';
      h += '      <button type="button" class="btn er-submit-btn" id="er-modal-confirm-submit">' + App.icon('check', 15) + '<span>Xác nhận nộp bài chính thức</span></button>';
      h += '    </div>';
    } else if (modalOpen === 'exit') {
      h += '    <div class="er-modal-kicker">CẢNH BÁO RỜI PHÒNG THI</div>';
      h += '    <h3 class="er-modal-title">Rời khỏi phòng thi khi chưa nộp bài?</h3>';
      h += '    <p class="er-modal-note">Phiên làm bài hiện tại sẽ dừng lại và chưa được tính vào Hồ sơ Bảng điểm.' + (s.kind === 'essay' ? ' Nội dung bạn đã gõ vẫn được tự động lưu nháp cho lần vào lại.' : '') + '</p>';
      h += '    <div class="er-modal-actions">';
      h += '      <button type="button" class="btn btn-primary" id="er-modal-cancel">Ở lại phòng thi</button>';
      h += '      <button type="button" class="btn" id="er-modal-confirm-exit">Rời về Sảnh Phòng Thi</button>';
      h += '    </div>';
    }

    h += '  </div>';
    h += '</div>';
    host.innerHTML = h;

    const backdrop = document.getElementById('er-modal-backdrop');
    const cancelBtn = document.getElementById('er-modal-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', function () { modalOpen = null; renderModalOverlay(); });
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) { modalOpen = null; renderModalOverlay(); }
      });
    }

    const confirmSub = document.getElementById('er-modal-confirm-submit');
    if (confirmSub) {
      confirmSub.addEventListener('click', function () {
        finalizeSubmission(false);
      });
    }
    const confirmExit = document.getElementById('er-modal-confirm-exit');
    if (confirmExit) {
      confirmExit.addEventListener('click', function () {
        exitToLobby();
      });
    }
  }

  /* =========================================================
     PHASE 3: ESSAY GRADING ROOM (HỘI ĐỒNG CHẤM ĐIỂM CHUẨN)
     ========================================================= */
  function renderGradingRoom() {
    const s = activeSession;
    if (!s || s.kind !== 'essay') return;
    const sc = computeEssayScores();
    const g = getGradeInfo(sc.total);

    let html = '<div class="er-hall er-grading-hall">';
    html += buildProctorHeaderHtml('HỘI ĐỒNG CHẤM BÀI & ĐỐI CHIẾU BIỂU ĐIỂM');

    html += '<div class="er-grading-shell">';
    // Sticky Score Bar
    html += '  <div class="er-grading-bar">';
    html += '    <div class="er-grading-bar-left">';
    html += '      <div class="er-grading-kicker">ĐỐI CHIẾU ĐÁP ÁN CHUẨN &amp; TỰ CHẤM THEO BAREM</div>';
    html += '      <div class="er-grading-sub">Tick từng ý đạt chuẩn trong Biểu điểm bên phải để tổng hợp điểm bài thi (Thời gian đã làm: <strong>' + escapeHtml(formatDurationLabel(s.elapsedSeconds)) + '</strong>).</div>';
    html += '    </div>';
    html += '    <div class="er-grading-bar-right">';
    html += '      <div class="er-live-score-box">';
    html += '        <span>TỔNG ĐIỂM</span>';
    html += '        <strong id="er-grading-total">' + sc.total.toFixed(2) + ' / 10.0</strong>';
    html += '        <em id="er-grading-letter" class="er-grade-pill ' + g.cls + '">' + g.letter + ' · ' + g.rank + '</em>';
    html += '      </div>';
    html += '      <button type="button" class="btn btn-primary er-finalize-btn" id="er-confirm-grade-btn">' + App.icon('award', 15) + '<span>Xuất Phiếu Kết Quả (+60 XP)</span></button>';
    html += '    </div>';
    html += '  </div>';

    // Side-by-side problems
    (s.problems || []).forEach(function (prob) {
      const stuAns = (s.answers[prob.number] || '').trim();
      const subScore = sc.perProb[prob.number] || 0;
      html += '<section class="er-grade-card">';
      html += '  <div class="er-grade-card-head">';
      html += '    <div>';
      html += '      <span class="tag tag-amber">Bài ' + prob.number + ' (' + prob.points + ' điểm)</span>';
      html += '      <span class="tag">Chương ' + (prob.chapter === 1 ? 'I' : 'II') + ' · ' + escapeHtml(prob.topic || '') + '</span>';
      html += '    </div>';
      html += '    <div class="er-grade-subscore">Điểm bài này: <strong id="er-sub-' + prob.number + '">' + subScore.toFixed(2) + ' / ' + prob.points.toFixed(1) + 'đ</strong></div>';
      html += '  </div>';

      html += '  <div class="er-grade-statement">' + prob.statement + '</div>';

      html += '  <div class="er-grade-split">';
      // Left: Student's answer (Typed + Handwritten Proof Pages)
      const hwSnaps = (App.ExamHandwriting && typeof App.ExamHandwriting.getProblemPageSnapshots === 'function')
        ? App.ExamHandwriting.getProblemPageSnapshots(s.examId, prob.number, softPaperMode)
        : [];
      const metaLbl = [];
      if (countWords(stuAns) > 0) metaLbl.push(countWords(stuAns) + ' từ');
      if (hwSnaps.length > 0) metaLbl.push(hwSnaps.length + ' trang viết tay');
      html += '    <div class="er-grade-student">';
      html += '      <div class="er-grade-col-lbl">BÀI LÀM CỦA THÍ SINH' + (metaLbl.length ? ' (' + metaLbl.join(' · ') + ')' : '') + '</div>';
      if (stuAns) {
        html += '      <div class="er-grade-student-body">' + formatEssayAnswerHtml(stuAns) + '</div>';
      }
      if (hwSnaps.length > 0) {
        html += '      <div class="er-grade-hw-list">';
        hwSnaps.forEach(function (sn) {
          html += '        <figure class="er-grade-hw-fig">';
          html += '          <figcaption>Bản viết tay · Trang ' + sn.pageNum + ' (' + sn.strokes + ' nét)</figcaption>';
          html += '          <img src="' + sn.dataUrl + '" alt="Bài viết tay Bài ' + prob.number + ' Trang ' + sn.pageNum + '" />';
          html += '        </figure>';
        });
        html += '      </div>';
      }
      if (!stuAns && !hwSnaps.length) {
        html += '      <div class="er-grade-student-body"><span class="er-grade-empty">Thí sinh bỏ trống bài này trên giấy làm bài.</span></div>';
      }
      html += '    </div>';

      // Right: Official Rubric + Full Solution
      html += '    <div class="er-grade-official">';
      html += '      <div class="er-grade-col-lbl official">BIỂU ĐIỂM CHẤM CHUẨN (TICK CÁC Ý ĐẠT ĐƯỢC)</div>';
      html += '      <div class="er-rubric-list">';
      (prob.rubric || []).forEach(function (rb, rIdx) {
        const key = prob.number + '-' + rIdx;
        const checked = Boolean(s.rubricChecked[key]);
        html += '<label class="er-rubric-item ' + (checked ? 'checked' : '') + '">';
        html += '  <input type="checkbox" class="er-rubric-chk" data-er-rbkey="' + key + '" data-er-prob="' + prob.number + '" ' + (checked ? 'checked' : '') + ' />';
        html += '  <span class="er-rubric-step">' + rb.step + '</span>';
        html += '  <strong class="er-rubric-pts">+' + rb.pts + 'đ</strong>';
        html += '</label>';
      });
      html += '      </div>';

      html += '      <details class="er-solution-details" open>';
      html += '        <summary>Đáp án chi tiết chuẩn (ĐHSP TP.HCM)</summary>';
      html += '        <div class="er-solution-body">' + prob.solution + '</div>';
      html += '      </details>';
      html += '    </div>';
      html += '  </div>';
      html += '</section>';
    });

    html += '  <div class="er-grading-bottom-cta">';
    html += '    <button type="button" class="btn btn-primary er-finalize-btn" id="er-confirm-grade-btn-2">' + App.icon('award', 16) + '<span>Xác nhận điểm &amp; Xuất Phiếu Kết Quả Chính Thức</span></button>';
    html += '  </div>';
    html += '</div>';
    html += '</div>';

    rootEl.innerHTML = html;
    bindProctorBarEvents();

    rootEl.querySelectorAll('.er-rubric-chk').forEach(function (chk) {
      chk.addEventListener('change', function () {
        playSfx('click');
        const key = chk.dataset.erRbkey;
        s.rubricChecked[key] = chk.checked;
        const lbl = chk.closest('.er-rubric-item');
        if (lbl) lbl.classList.toggle('checked', chk.checked);
        const upd = computeEssayScores();
        const gInfo = getGradeInfo(upd.total);
        const totEl = document.getElementById('er-grading-total');
        if (totEl) totEl.textContent = upd.total.toFixed(2) + ' / 10.0';
        const letEl = document.getElementById('er-grading-letter');
        if (letEl) {
          letEl.className = 'er-grade-pill ' + gInfo.cls;
          letEl.textContent = gInfo.letter + ' · ' + gInfo.rank;
        }
        const pNum = Number(chk.dataset.erProb);
        const probObj = (s.problems || []).find(function (p) { return p.number === pNum; });
        const subEl = document.getElementById('er-sub-' + pNum);
        if (subEl && probObj) {
          subEl.textContent = (upd.perProb[pNum] || 0).toFixed(2) + ' / ' + probObj.points.toFixed(1) + 'đ';
        }
      });
    });

    ['er-confirm-grade-btn', 'er-confirm-grade-btn-2'].forEach(function (id) {
      const b = document.getElementById(id);
      if (b) b.addEventListener('click', confirmEssayGrading);
    });
  }

  /* =========================================================
     PHASE 4: OFFICIAL SCORE TRANSCRIPT (PHIẾU KẾT QUẢ THI)
     ========================================================= */
  function renderResultTranscript() {
    const s = activeSession;
    if (!s) return;
    const score = Number(s.finalScore || 0);
    const g = getGradeInfo(score);
    const letters = ['A', 'B', 'C', 'D'];

    let html = '<div class="er-hall er-result-hall">';
    html += buildProctorHeaderHtml('PHIẾU KẾT QUẢ THI KẾT THÚC HỌC PHẦN');

    html += '<div class="er-result-shell">';

    // Official University Transcript Paper Card
    html += '  <article class="er-transcript-card">';
    html += '    <div class="er-transcript-stamp ' + g.cls + '">' + escapeHtml(g.stamp) + '</div>';
    html += '    <div class="er-transcript-head">';
    html += '      <div class="er-tr-univ">TRƯỜNG ĐẠI HỌC SƯ PHẠM TP.HCM · KHOA TOÁN — TIN HỌC</div>';
    html += '      <h2 class="er-tr-title">PHIẾU KẾT QUẢ THI THỬ HỌC PHẦN</h2>';
    html += '      <div class="er-tr-sub">' + escapeHtml(s.title) + ' · Mã đề: <strong>' + escapeHtml(s.code) + '</strong></div>';
    html += '    </div>';

    html += '    <div class="er-tr-cand-grid">';
    html += '      <div><span>Họ và tên thí sinh</span><strong>' + escapeHtml(s.candidate.name) + '</strong></div>';
    html += '      <div><span>Số báo danh</span><strong class="mono">' + escapeHtml(s.candidate.sbd) + '</strong></div>';
    html += '      <div><span>Phòng thi</span><strong>' + escapeHtml(s.candidate.room) + '</strong></div>';
    html += '      <div><span>Thời điểm nộp bài</span><strong class="mono">' + escapeHtml(formatDateFull(s.submittedAt || Date.now())) + '</strong></div>';
    html += '    </div>';

    html += '    <div class="er-tr-score-hero">';
    html += '      <div class="er-tr-big-score ' + g.cls + '">';
    html += '        <span class="er-tr-num">' + score.toFixed(2) + '</span>';
    html += '        <span class="er-tr-den">/ 10.0</span>';
    html += '      </div>';
    html += '      <div class="er-tr-metrics">';
    html += '        <div class="er-tr-m"><span>Điểm chữ &amp; Hệ 4</span><strong>' + g.letter + ' (' + g.gpa + ' · ' + g.rank + ')</strong></div>';
    html += '        <div class="er-tr-m"><span>Thời gian làm bài</span><strong class="mono">' + escapeHtml(formatDurationLabel(s.elapsedSeconds)) + ' / ' + s.durationMinutes + 'p</strong></div>';
    if (s.kind === 'mcq') {
      html += '        <div class="er-tr-m"><span>Số câu đúng</span><strong class="mono">' + s.correctCount + ' / ' + s.mcqQuestions.length + ' câu</strong></div>';
    } else {
      const written = (s.problems || []).filter(function (p) { return countWords(s.answers[p.number]) > 0; }).length;
      html += '        <div class="er-tr-m"><span>Bài đã trình bày</span><strong class="mono">' + written + ' / ' + (s.problems || []).length + ' bài</strong></div>';
    }
    html += '        <div class="er-tr-m"><span>Giám thị phòng thi</span><strong>' + (s.strictMode ? (s.tabSwitches === 0 ? 'Trung thực 100% (0 rời tab)' : s.tabSwitches + ' lần rời tab') : 'Chế độ Luyện đề') + '</strong></div>';
    html += '      </div>';
    html += '    </div>';

    // Essay Per-Problem Score Breakdown
    if (s.kind === 'essay') {
      html += '    <div class="er-tr-breakdown">';
      html += '      <h4>Bảng Điểm Chi Tiết Từng Bài</h4>';
      html += '      <div class="er-tr-bars">';
      (s.problems || []).forEach(function (p) {
        const val = (s.perProbScores && s.perProbScores[p.number]) || 0;
        const pct = p.points > 0 ? Math.round((val / p.points) * 100) : 0;
        html += '<div class="er-tr-bar-row">';
        html += '  <div class="er-tr-bar-lbl"><strong>Bài ' + p.number + '</strong> <span>' + escapeHtml(p.topic || '') + '</span></div>';
        html += '  <div class="er-tr-bar-track"><div class="er-tr-bar-fill" style="width:' + pct + '%"></div></div>';
        html += '  <div class="er-tr-bar-val mono">' + val.toFixed(2) + ' / ' + p.points.toFixed(1) + '</div>';
        html += '</div>';
      });
      html += '      </div>';
      html += '    </div>';
    }

    html += '    <div class="er-tr-actions">';
    html += '      <button type="button" class="btn btn-primary" id="er-res-lobby">' + App.icon('chevronLeft', 14) + '<span>Về Sảnh Phòng Thi</span></button>';
    html += '      <button type="button" class="btn" id="er-res-retake">' + App.icon('refresh', 14) + '<span>Thi lại đề này</span></button>';
    if (s.kind === 'essay') {
      html += '      <button type="button" class="btn" id="er-res-regrade">' + App.icon('check', 14) + '<span>Chấm lại thang điểm</span></button>';
      html += '      <button type="button" class="btn" id="er-res-toggle-sol">' + App.icon('book', 14) + '<span>' + (resultShowSolutions ? 'Ẩn lời giải chi tiết' : 'Xem toàn bộ lời giải chuẩn') + '</span></button>';
    }
    html += '      <button type="button" class="btn btn-ghost" id="er-res-dash">Về Tổng quan</button>';
    html += '    </div>';
    html += '  </article>';

    // Optional Full Solutions for Essay
    if (s.kind === 'essay' && resultShowSolutions) {
      html += '  <div class="er-res-review-panel">';
      html += '    <h3>Toàn Bộ Đáp Án Chuẩn — ' + escapeHtml(s.title) + '</h3>';
      (s.problems || []).forEach(function (p) {
        html += '<div class="er-res-sol-card">';
        html += '  <div class="er-res-sol-head"><strong>Bài ' + p.number + ' (' + p.points + 'đ)</strong> · ' + escapeHtml(p.topic || '') + '</div>';
        html += '  <div class="er-res-sol-stmt">' + p.statement + '</div>';
        html += '  <div class="er-res-sol-ans">' + p.solution + '</div>';
        html += '</div>';
      });
      html += '  </div>';
    }

    // MCQ Detailed OMR Review
    if (s.kind === 'mcq') {
      const qs = s.mcqQuestions || [];
      const wrongCount = qs.filter(function (q, i) { return s.mcqAnswers[i] !== null && s.mcqAnswers[i] !== q.answerIndex; }).length;
      const blankCount = qs.filter(function (_, i) { return s.mcqAnswers[i] === null; }).length;
      html += '  <div class="er-res-review-panel">';
      html += '    <div class="er-res-review-head">';
      html += '      <h3>Đối Chiếu Đáp Án Trắc Nghiệm (' + qs.length + ' câu)</h3>';
      html += '      <div class="er-res-filters">';
      html += '        <button type="button" class="seg-btn ' + (resultFilter === 'all' ? 'active' : '') + '" data-er-rfilt="all">Tất cả (' + qs.length + ')</button>';
      html += '        <button type="button" class="seg-btn ' + (resultFilter === 'wrong' ? 'active' : '') + '" data-er-rfilt="wrong">Làm sai (' + wrongCount + ')</button>';
      html += '        <button type="button" class="seg-btn ' + (resultFilter === 'blank' ? 'active' : '') + '" data-er-rfilt="blank">Bỏ trống (' + blankCount + ')</button>';
      html += '        <button type="button" class="seg-btn ' + (resultFilter === 'correct' ? 'active' : '') + '" data-er-rfilt="correct">Làm đúng (' + s.correctCount + ')</button>';
      html += '      </div>';
      html += '    </div>';

      let shown = 0;
      qs.forEach(function (q, i) {
        const chosen = s.mcqAnswers[i];
        const ok = chosen === q.answerIndex;
        const isBlank = chosen === null;
        if (resultFilter === 'wrong' && (ok || isBlank)) return;
        if (resultFilter === 'blank' && !isBlank) return;
        if (resultFilter === 'correct' && !ok) return;
        shown++;
        html += '<div class="er-res-mcq-item ' + (ok ? 'ok' : (isBlank ? 'blank' : 'wrong')) + '">';
        html += '  <div class="er-res-mcq-q"><strong>Câu ' + (i + 1) + ':</strong> ' + q.question + '</div>';
        html += '  <div class="er-res-mcq-ans">';
        html += '    <span>Bạn chọn: <strong>' + (isBlank ? 'Bỏ trống' : letters[chosen] + '. ' + q.options[chosen]) + '</strong></span>';
        html += '    <span class="er-res-right">Đáp án chuẩn: <strong>' + letters[q.answerIndex] + '. ' + q.options[q.answerIndex] + '</strong></span>';
        html += '  </div>';
        if (q.explanation) {
          html += '  <div class="er-res-mcq-exp">' + q.explanation + '</div>';
        }
        html += '</div>';
      });
      if (!shown) {
        html += '<div class="er-res-empty">Không có câu hỏi nào trong mục lọc này.</div>';
      }
      html += '  </div>';
    }

    html += '</div>';
    html += '</div>';

    rootEl.innerHTML = html;
    bindProctorBarEvents();

    const lobbyBtn = document.getElementById('er-res-lobby');
    if (lobbyBtn) lobbyBtn.addEventListener('click', function () { playSfx('click'); exitToLobby(); });
    const retakeBtn = document.getElementById('er-res-retake');
    if (retakeBtn) retakeBtn.addEventListener('click', function () { startExamSession(s.examId, s.strictMode); });
    const regradeBtn = document.getElementById('er-res-regrade');
    if (regradeBtn) regradeBtn.addEventListener('click', function () { playSfx('click'); phase = 'grading'; render(); });
    const solBtn = document.getElementById('er-res-toggle-sol');
    if (solBtn) solBtn.addEventListener('click', function () { playSfx('click'); resultShowSolutions = !resultShowSolutions; render(); });
    const dashBtn = document.getElementById('er-res-dash');
    if (dashBtn) {
      dashBtn.addEventListener('click', function () {
        exitToLobby();
        if (App.navigate) App.navigate('dashboard');
      });
    }

    rootEl.querySelectorAll('[data-er-rfilt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        playSfx('click');
        resultFilter = btn.dataset.erRfilt;
        render();
      });
    });
  }

  /* ---------- Public Lifecycle API ---------- */
  function mount(container, opts) {
    unmount();
    rootEl = container;
    opts = opts || {};
    if (opts.track) {
      lobbyTrackFilter = opts.track;
    } else if (opts.examId) {
      lobbyTrackFilter = 'all';
    }
    if (opts.examId) {
      selectedExamId = opts.examId;
    }
    phase = 'lobby';
    activeSession = null;
    modalOpen = null;

    if (opts.autoStart) {
      startExamSession(selectedExamId, opts.strictMode !== false);
    } else {
      render();
    }
  }

  function unmount() {
    clearActiveHooks();
    modalOpen = null;
    phase = 'lobby';
    activeSession = null;
    rootEl = null;
    document.body.classList.remove('exam-room-fullscreen');
  }

  App.ExamRoom = {
    mount: mount,
    unmount: unmount,
    isExamLocked: isExamLocked,
    MCQ_EXAM_ID: MCQ_EXAM_ID
  };
})();
