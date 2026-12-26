/* =========================================================
   Ancient Citadel of Geometry — Central Controller
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const STORAGE_KEY = 'afin_euclid_studio_v1';

  /* ---------- Minimalist Stroke SVG Icon Library (1.6px) ---------- */
  const ICON_PATHS = {
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    cube: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    gamepad: '<rect x="2" y="6" width="20" height="12" rx="4"/><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
    award: '<circle cx="12" cy="8" r="5.5"/><path d="M8.5 12.5 7 22l5-3 5 3-1.5-9.5"/>',
    shuffle: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
    chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevronRight: '<polyline points="9 18 15 12 9 6"/>',
    chevronDown: '<polyline points="6 9 12 15 18 9"/>',
    lightbulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
    focus: '<circle cx="12" cy="12" r="3"/><path d="M3 8V5a2 2 0 0 1 2-2h3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/><path d="M21 16v3a2 2 0 0 1-2 2h-3"/><path d="M8 21H5a2 2 0 0 1-2-2v-3"/>',
    flame: '<path d="M12 2c.5 3.5-2 5.5-2 8.5 0 1.5 1 2.5 2 2.5 1.5 0 2.5-1.5 2-3.5 2 1.5 4 4 4 7a6 6 0 1 1-12 0c0-3.5 2.5-7 6-14.5z"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
    expand: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    puzzle: '<path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    cards: '<rect x="5" y="4" width="12" height="16" rx="2"/><path d="M9 2h10a2 2 0 0 1 2 2v12"/>',
    sparkles: '<path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1"/>',
    search: '<circle cx="11" cy="11" r="7.5"/><line x1="20.5" y1="20.5" x2="16.4" y2="16.4"/>',
    activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    notebook: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    alertCircle: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>'
  };

  App.icon = function (name, size) {
    const s = size || 16;
    const paths = ICON_PATHS[name] || ICON_PATHS.compass;
    return '<svg class="ui-icon" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">' + paths + '</svg>';
  };

  const BADGES = [
    { id: 'first_step', icon: 'compass', title: 'Khởi hành Afin', desc: 'Hoàn thành chuyên đề lý thuyết đầu tiên' },
    { id: 'ch1_master', icon: 'layers', title: 'Bậc thầy Afin', desc: 'Nắm vững toàn bộ 8 mục Chương I' },
    { id: 'ch2_master', icon: 'target', title: 'Hiền triết Ơclit', desc: 'Nắm vững toàn bộ 10 mục Chương II' },
    { id: 'lab_explorer', icon: 'sparkles', title: 'Nhà Thí Nghiệm', desc: 'Tương tác thực nghiệm trong Phòng Lab' },
    { id: 'invariant_hunter', icon: 'target', title: 'Thợ Săn Bất Biến', desc: 'Đạt từ 150 điểm ở Thợ Săn Bất Biến' },
    { id: 'proof_master', icon: 'puzzle', title: 'Kiến Trúc Sư Chứng Minh', desc: 'Lắp ghép hoàn chỉnh bài chứng minh định lí' },
    { id: 'coord_doctor', icon: 'zap', title: 'Bác Sĩ Tọa Độ', desc: 'Chinh phục thử thách Speedrun Tọa độ 60s' },
    { id: 'flashcard_scholar', icon: 'cards', title: 'Bậc Thầy Thẻ Nhớ', desc: 'Thuộc ít nhất 10 thẻ Flashcards SRS' },
    { id: 'quiz_ace', icon: 'trophy', title: 'Xạ Thủ Trắc Nghiệm', desc: 'Đạt tối thiểu 80% trong một bài trắc nghiệm' },
    { id: 'exam_warrior', icon: 'fileText', title: 'Chiến Binh 90 Phút', desc: 'Hoàn thành tự chấm 1 đề thi thử 90 phút' },
    { id: 'lesson_reviewer', icon: 'book', title: 'Bậc Thầy Tổng Hợp', desc: 'Hoàn thành tự kiểm tra trọn vẹn 1 chuyên đề ôn luyện' },
    { id: 'model3d_master', icon: 'cube', title: 'Kỹ Sư Không Gian 3D', desc: 'Khám phá & tương tác với Mô hình 3D trực quan' },
    { id: 'exercise_champion', icon: 'check', title: 'Chinh Phục Bài Tập', desc: 'Hoàn thành ít nhất 10 bài tập củng cố sau bài học' },
    { id: 'mistake_slayer', icon: 'shield', title: 'Khắc Tinh Lỗi Sai', desc: 'Luyện tập và khắc phục thành công câu trong Sổ Lỗi Sai' },
    { id: 'daily_challenger', icon: 'flame', title: 'Chiến Binh Hằng Ngày', desc: 'Chinh phục Thử thách Câu Vàng trong ngày' },
    { id: 'transform_architect', icon: 'sparkles', title: 'Kiến Trúc Sư Biến Hình', desc: 'Hoàn thành ít nhất 3 màn ở Xưởng Biến Hình' },
    { id: 'self_study_scholar', icon: 'book', title: 'Bậc Thầy Tự Học', desc: 'Hoàn thành đủ các chặng Tự học Tương tác của 1 chuyên đề' },
    { id: 'level_5', icon: 'star', title: 'Học Giả Hình Học', desc: 'Đạt Cấp độ 5 (400+ XP)' }
  ];

  const VIEW_TITLES = {
    dashboard: 'Tổng quan',
    theory: 'Tự học Tương tác',
    review: 'Ôn tập Trọng tâm',
    smart: 'Phân tích & Lỗi sai',
    labs: 'Phòng Lab Tương tác',
    models3d: 'Bảo tàng Mô hình 3D',
    games: 'Đấu trường Mini-Games',
    quiz: 'Ngân hàng Trắc nghiệm',
    azota: 'Đề & Bài tập Azota',
    exams: 'Phòng Thi Thử Thực Tế'
  };

  function getCitadelRank(level) {
    if (level >= 6) return 'Đại Sư Giáng Sinh Afin';
    if (level === 5) return 'Học Giả Đêm Giáng Sinh';
    if (level === 4) return 'Sứ Giả Rừng Thông';
    if (level === 3) return 'Kiến Trúc Sư Pha Lê';
    if (level === 2) return 'Thợ Săn Sao Bắc Cực';
    return 'Người Tuyết Nhập Môn';
  }

  function defaultState() {
    return {
      xp: 0,
      streak: 1,
      lastVisit: new Date().toISOString().slice(0, 10),
      completedSections: [],
      completedExercises: [],
      unlockedBadges: [],
      theme: 'noel',
      quizzesTaken: 0,
      bestQuizPct: 0,
      examsCompleted: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const st = Object.assign(defaultState(), parsed);
      const today = new Date().toISOString().slice(0, 10);
      if (st.lastVisit !== today) {
        const prev = new Date(st.lastVisit);
        const now = new Date(today);
        const diffDays = Math.round((now - prev) / 86400000);
        st.streak = diffDays === 1 ? st.streak + 1 : 1;
        st.lastVisit = today;
      }
      return st;
    } catch (e) {
      return defaultState();
    }
  }

  const state = loadState();
  App.getState = function () { return state; };
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore storage quota */ }
  }

  /* ---------- Gamification & Helper APIs ---------- */
  function getLevelInfo(xp) {
    const level = Math.floor(xp / 100) + 1;
    const currentInLevel = xp % 100;
    return { level, currentInLevel, nextAt: 100 };
  }

  function showToast(msg, variant) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    if (variant === 'warn') el.style.borderColor = 'var(--rose-border)';
    el.innerHTML = '<span style="color:var(--gold);display:inline-flex">' + App.icon('sparkles', 15) + '</span><span>' + escapeHtml(msg) + '</span>';
    stack.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(function () { el.remove(); }, 260);
    }, 3200);
  }
  App.showToast = showToast;

  App.markExamCompleted = function (examId, examTitle, score10) {
    if (!examId) return;
    const isNew = state.examsCompleted.indexOf(examId) === -1;
    if (isNew) {
      state.examsCompleted.push(examId);
      App.addXP(60, 'Hoàn thành phòng thi ' + (examTitle || examId));
      App.unlockBadge('exam_warrior');
      saveState();
      updateGamificationUI();
    } else {
      App.addXP(20, 'Luyện thi lại (' + Number(score10 || 0).toFixed(2) + '/10đ)');
    }
  };

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#f04d58', '#f5c463', '#34d399', '#5eead4', '#ffffff'];
    const particles = [];
    for (let i = 0; i < 64; i++) {
      particles.push({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.25,
        vx: (Math.random() - 0.5) * 10,
        vy: -Math.random() * 8.5 - 3,
        size: 5 + Math.random() * 4.5,
        color: colors[i % colors.length],
        life: 0
      });
    }
    let rafId = null;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.life++;
        if (p.y < canvas.height + 20 && p.life < 90) {
          alive = true;
          ctx.globalAlpha = Math.max(0, 1 - p.life / 90);
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size * 0.7);
        }
      }
      if (alive) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (rafId) cancelAnimationFrame(rafId);
      }
    }
    tick();
  }

  function updateGamificationUI() {
    const info = getLevelInfo(state.xp);
    const lvEl = document.getElementById('header-level');
    const xpEl = document.getElementById('header-xp');
    const barEl = document.getElementById('header-xp-bar');
    const streakEl = document.getElementById('header-streak');
    const progTxt = document.getElementById('nav-theory-progress');
    const pctTxt = document.getElementById('sidebar-mastery-pct');
    const pctBar = document.getElementById('sidebar-mastery-bar');
    const quizCountEl = document.getElementById('nav-quiz-count');

    if (lvEl) {
      lvEl.textContent = 'Lv.' + info.level;
      lvEl.title = 'Danh hiệu: ' + getCitadelRank(info.level);
    }
    if (xpEl) xpEl.textContent = String(state.xp);
    if (barEl) barEl.style.width = info.currentInLevel + '%';
    if (streakEl) streakEl.textContent = String(state.streak);

    const totalSec = getAllSections().length || 18;
    const doneCount = state.completedSections.length;
    const pct = Math.round((doneCount / totalSec) * 100);
    if (progTxt) progTxt.textContent = doneCount + '/' + totalSec;
    if (pctTxt) pctTxt.textContent = pct + '%';
    if (pctBar) pctBar.style.width = pct + '%';

    if (quizCountEl && Array.isArray(App.QUIZ_BANK)) {
      quizCountEl.textContent = String(App.QUIZ_BANK.length);
    }
    const azCountEl = document.getElementById('nav-azota-count');
    if (azCountEl && Array.isArray(App.AZOTA_PROBLEMS)) {
      azCountEl.textContent = String(App.AZOTA_PROBLEMS.length);
    }
    if (App.SmartStudy && typeof App.SmartStudy.updateNavCounter === 'function') {
      App.SmartStudy.updateNavCounter();
    }
  }

  App.addXP = function (points, reason) {
    if (!points || points <= 0) return;
    const prevLevel = getLevelInfo(state.xp).level;
    state.xp += points;
    const nextLevel = getLevelInfo(state.xp).level;
    if (nextLevel >= 5) App.unlockBadge('level_5');
    saveState();
    updateGamificationUI();
    if (App.FunStudio && typeof App.FunStudio.spawnXPFloat === 'function') {
      App.FunStudio.spawnXPFloat(points);
    }
    showToast('+' + points + ' XP' + (reason ? ' — ' + reason : ''));
    if (nextLevel > prevLevel) {
      launchConfetti();
      if (App.SoundFX) App.SoundFX.play('levelup');
      showToast('Thăng hạng Cấp độ ' + nextLevel + ' — ' + getCitadelRank(nextLevel));
    } else if (App.SoundFX) {
      App.SoundFX.play('xp');
    }
  };

  App.unlockBadge = function (badgeId) {
    if (!badgeId || state.unlockedBadges.indexOf(badgeId) !== -1) return;
    const badge = BADGES.find(function (b) { return b.id === badgeId; });
    if (!badge) return;
    state.unlockedBadges.push(badgeId);
    saveState();
    launchConfetti();
    if (App.SoundFX) App.SoundFX.play('levelup');
    showToast('Mở khóa huy hiệu: ' + badge.title);
  };

  App.markSectionDone = function (sectionId) {
    if (state.completedSections.indexOf(sectionId) === -1) {
      state.completedSections.push(sectionId);
      App.addXP(30, 'Hoàn thành mục ' + sectionId);
      App.unlockBadge('first_step');
      const ch1Ids = ((App.CHAPTER1 && App.CHAPTER1.sections) || []).map(function (s) { return s.id; });
      const ch2Ids = ((App.CHAPTER2 && App.CHAPTER2.sections) || []).map(function (s) { return s.id; });
      if (ch1Ids.length && ch1Ids.every(function (id) { return state.completedSections.indexOf(id) !== -1; })) {
        App.unlockBadge('ch1_master');
      }
      if (ch2Ids.length && ch2Ids.every(function (id) { return state.completedSections.indexOf(id) !== -1; })) {
        App.unlockBadge('ch2_master');
      }
      saveState();
      updateGamificationUI();
    }
  };

  App.plainMathText = function (str) {
    return String(str == null ? '' : str)
      .replace(/<[^>]+>/g, '')
      .replace(/\\(?:mathbf|mathbb|mathscr|mathrm|mathcal|text|operatorname)\{([^{}]+)\}/g, '$1')
      .replace(/\\vec\{([^{}]+)\}/g, '$1')
      .replace(/\\overrightarrow\{([^{}]+)\}/g, '$1')
      .replace(/\\overline\{([^{}]+)\}/g, '$1')
      .replace(/\\iff/g, '⇔')
      .replace(/\\implies/g, '⇒')
      .replace(/\\to/g, '→')
      .replace(/\\le/g, '≤')
      .replace(/\\ge/g, '≥')
      .replace(/\\neq/g, '≠')
      .replace(/\\subsetneq/g, '⊊')
      .replace(/\\subseteq/g, '⊆')
      .replace(/\\subset/g, '⊂')
      .replace(/\\in\b/g, '∈')
      .replace(/\\notin\b/g, '∉')
      .replace(/\\perp/g, '⊥')
      .replace(/\\parallel/g, '∥')
      .replace(/\\oplus/g, '⊕')
      .replace(/\\cdot/g, '·')
      .replace(/\\wedge/g, '∧')
      .replace(/\\pm/g, '±')
      .replace(/\\alpha/g, 'α')
      .replace(/\\beta/g, 'β')
      .replace(/\\gamma/g, 'γ')
      .replace(/\\lambda/g, 'λ')
      .replace(/\\varphi/g, 'φ')
      .replace(/\\delta/g, 'δ')
      .replace(/\\dots/g, '…')
      .replace(/\\,/g, ' ')
      .replace(/\\;/g, ' ')
      .replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\^4/g, '⁴').replace(/\^5/g, '⁵')
      .replace(/\^n/g, 'ⁿ').replace(/\^m/g, 'ᵐ').replace(/\^p/g, 'ᵖ').replace(/\^q/g, 'ᑫ')
      .replace(/\^\*/g, '*').replace(/\^T/g, 'ᵀ')
      .replace(/_0/g, '₀').replace(/_1/g, '₁').replace(/_2/g, '₂').replace(/_E/g, '_E')
      .replace(/[\$\{\}\\]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  App.renderMath = function (rootEl) {
    const target = rootEl || document.getElementById('view-stage');
    if (!target) return;
    // Fast pre-check: skip full DOM walk when subtree has zero LaTeX delimiters
    const rawTxt = target.textContent || '';
    if (rawTxt.indexOf('$') === -1 && rawTxt.indexOf('\\(') === -1 && rawTxt.indexOf('\\[') === -1) {
      return;
    }
    function runKatex() {
      if (typeof window.renderMathInElement === 'function') {
        try {
          window.renderMathInElement(target, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false },
              { left: '\\[', right: '\\]', display: true },
              { left: '\\(', right: '\\)', display: false }
            ],
            throwOnError: false,
            strict: false
          });
        } catch (err) {
          /* keep raw math readable on fallback */
        }
        return true;
      }
      return false;
    }
    if (!runKatex()) {
      setTimeout(runKatex, 300);
      setTimeout(runKatex, 1000);
    }
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&amp;/g, '&')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getAllSections() {
    const s1 = (App.CHAPTER1 && App.CHAPTER1.sections) || [];
    const s2 = (App.CHAPTER2 && App.CHAPTER2.sections) || [];
    return s1.concat(s2);
  }

  /* ---------- Navigation & Router State ---------- */
  let currentView = 'dashboard';
  let previousNonTheoryView = 'dashboard';
  let dashboardRoadmapChapter = 1;
  let showAllBadges = false;

  let activeTheoryChapter = 1;
  let activeSectionId = null;
  let activeTheoryTab = 'content'; // 'content' | 'slides' | 'model3d' | 'exercises'
  let activeExerciseId = null;
  let activeSlideDeckId = null;
  let lessonPickerOpen = false;
  let theorySearchQuery = '';

  let examTimerInterval = null;
  let currentExamId = null;
  let examSecondsLeft = 90 * 60;
  let examTimerRunning = false;

  function cleanupViewHooks() {
    if (App.Labs && typeof App.Labs.unmount === 'function') {
      try { App.Labs.unmount(); } catch (e) {}
    }
    if (App.Models3D && typeof App.Models3D.unmount === 'function') {
      try { App.Models3D.unmount(); } catch (e) {}
    }
    if (App.Games && typeof App.Games.unmount === 'function') {
      try { App.Games.unmount(); } catch (e) {}
    }
    if (App.LessonReview && typeof App.LessonReview.unmount === 'function') {
      try { App.LessonReview.unmount(); } catch (e) {}
    }
    if (App.SmartStudy && typeof App.SmartStudy.unmount === 'function') {
      try { App.SmartStudy.unmount(); } catch (e) {}
    }
    if (App.FunStudio && typeof App.FunStudio.unmountHero3D === 'function') {
      try { App.FunStudio.unmountHero3D(); } catch (e) {}
    }
    if (App.SelfStudy && typeof App.SelfStudy.unmount === 'function') {
      try { App.SelfStudy.unmount(); } catch (e) {}
    }
    if (App.SlideViewer && typeof App.SlideViewer.unmount === 'function') {
      try { App.SlideViewer.unmount(); } catch (e) {}
    }
    if (App.AzotaHub && typeof App.AzotaHub.unmount === 'function') {
      try { App.AzotaHub.unmount(); } catch (e) {}
    }
    if (App.ExamRoom && typeof App.ExamRoom.unmount === 'function') {
      try { App.ExamRoom.unmount(); } catch (e) {}
    }
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
      examTimerRunning = false;
    }
  }

  function triggerViewTransition(stage) {
    if (!stage) return;
    stage.classList.remove('view-enter');
    void stage.offsetWidth;
    stage.classList.add('view-enter');
  }

  function isNativeFullscreen() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function enterNativeFullscreen() {
    try {
      const el = document.documentElement;
      const fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (fn && !isNativeFullscreen()) {
        const res = fn.call(el);
        if (res && typeof res.catch === 'function') res.catch(function () {});
      }
    } catch (e) { /* browser policy fallback */ }
  }

  function exitNativeFullscreen() {
    try {
      if (isNativeFullscreen()) {
        const fn = document.exitFullscreen || document.webkitExitFullscreen;
        if (fn) {
          const res = fn.call(document);
          if (res && typeof res.catch === 'function') res.catch(function () {});
        }
      }
    } catch (e) { /* ignore */ }
  }

  function updateFsButtonState() {
    const btn = document.getElementById('ss-native-fs-btn');
    if (!btn) return;
    const on = isNativeFullscreen();
    btn.classList.toggle('active', on);
    const lbl = btn.querySelector('span');
    if (lbl) lbl.textContent = on ? 'Thu nhỏ' : 'Toàn màn hình';
    btn.title = on ? 'Thoát chế độ toàn màn hình trình duyệt (Esc)' : 'Phóng toàn màn hình trình duyệt để tập trung tối đa';
  }

  function navigate(view, opts) {
    opts = opts || {};
    cleanupViewHooks();
    if (currentView !== 'theory' && view === 'theory') {
      previousNonTheoryView = currentView || 'dashboard';
    }
    currentView = view;
    lessonPickerOpen = false;

    const isSelfStudyFs = view === 'theory';
    document.body.classList.toggle('self-study-fullscreen', isSelfStudyFs);
    // Auto-collapse left sidebar when entering any specific study/activity view to maximize space
    document.body.classList.toggle('sidebar-collapsed', view !== 'dashboard');
    if (isSelfStudyFs && opts.requestNativeFullscreen) {
      enterNativeFullscreen();
    } else if (!isSelfStudyFs && isNativeFullscreen()) {
      exitNativeFullscreen();
    }

    document.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.view === view);
    });

    const titleEl = document.getElementById('topbar-title');
    if (titleEl) titleEl.textContent = VIEW_TITLES[view] || 'Afin Noel';

    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');

    const stage = document.getElementById('view-stage');
    if (!stage) return;

    if (view === 'dashboard') {
      renderDashboard(stage);
    } else if (view === 'theory') {
      if (opts.chapter) activeTheoryChapter = opts.chapter;
      if (opts.sectionId) {
        activeSectionId = opts.sectionId;
        activeTheoryTab = opts.tab || 'content';
      } else if (opts.tab) {
        activeTheoryTab = opts.tab;
      }
      activeExerciseId = opts.exerciseId || null;
      activeSlideDeckId = opts.deckId || null;
      renderTheory(stage);
    } else if (view === 'smart') {
      stage.innerHTML = '<div id="smart-mount-root"></div>';
      if (App.SmartStudy && typeof App.SmartStudy.mount === 'function') {
        App.SmartStudy.mount(document.getElementById('smart-mount-root'), opts);
      } else {
        stage.innerHTML = '<div class="glass-card">Đang tải mô-đun Phân tích &amp; Sổ Lỗi Sai...</div>';
      }
    } else if (view === 'review') {
      stage.innerHTML = '<div id="review-mount-root"></div>';
      if (App.LessonReview && typeof App.LessonReview.mount === 'function') {
        App.LessonReview.mount(document.getElementById('review-mount-root'), opts);
      } else {
        stage.innerHTML = '<div class="glass-card">Đang tải mô-đun Tổng hợp &amp; Ôn luyện...</div>';
      }
    } else if (view === 'labs') {
      stage.innerHTML = '<div id="labs-mount-root"></div>';
      if (App.Labs && typeof App.Labs.mount === 'function') {
        App.Labs.mount(document.getElementById('labs-mount-root'), opts.labId);
      } else {
        stage.innerHTML = '<div class="glass-card">Đang tải mô-đun Phòng Lab...</div>';
      }
    } else if (view === 'models3d') {
      stage.innerHTML = '<div id="models3d-mount-root"></div>';
      if (App.Models3D && typeof App.Models3D.mountStudio === 'function') {
        App.Models3D.mountStudio(document.getElementById('models3d-mount-root'), opts.modelId);
      } else {
        stage.innerHTML = '<div class="glass-card">Đang tải Bảo tàng Mô hình 3D...</div>';
      }
    } else if (view === 'games') {
      stage.innerHTML = '<div id="games-mount-root"></div>';
      if (App.Games && typeof App.Games.mount === 'function') {
        App.Games.mount(document.getElementById('games-mount-root'), opts.gameId);
      } else {
        stage.innerHTML = '<div class="glass-card">Đang tải mô-đun Mini-Games...</div>';
      }
    } else if (view === 'quiz') {
      renderQuizView(stage, opts);
    } else if (view === 'azota') {
      stage.innerHTML = '<div id="azota-mount-root"></div>';
      if (App.AzotaHub && typeof App.AzotaHub.mount === 'function') {
        App.AzotaHub.mount(document.getElementById('azota-mount-root'), opts);
      } else {
        stage.innerHTML = '<div class="glass-card">Đang tải Kho đề &amp; Bài tập Azota...</div>';
      }
    } else if (view === 'exams') {
      renderExamsView(stage, opts);
    }

    triggerViewTransition(stage);
    App.renderMath(stage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  App.navigate = navigate;

  /* ---------- VIEW 1: Dashboard (Editorial Calm) ---------- */
  function renderDashboard(stage) {
    const ch1 = App.CHAPTER1 || { title: 'Chương I: Không gian Afin', sections: [] };
    const ch2 = App.CHAPTER2 || { title: 'Chương II: Không gian Ơclit', sections: [] };
    const allSecs = ch1.sections.concat(ch2.sections);
    const nextSec = allSecs.find(function (s) { return state.completedSections.indexOf(s.id) === -1; }) || allSecs[0];
    const nextCh = nextSec && ch2.sections.some(function (s) { return s.id === nextSec.id; }) ? 2 : 1;

    const quizTotal = (App.QUIZ_BANK || []).length;
    const examTotal = (App.EXAMS || []).length + 1; // 16 essay + 1 CBT OMR
    const azotaTotal = (App.AZOTA_PROBLEMS || []).length;
    let slideTotal = 0;
    (App.SLIDE_DECKS || []).forEach(function (dk) { slideTotal += dk.count || 0; });
    const m3dTotal = (App.Models3D && Array.isArray(App.Models3D.LIST)) ? App.Models3D.LIST.length : 13;
    let exTotal = 0;
    const exMap = App.LESSON_EXERCISES || {};
    Object.keys(exMap).forEach(function (k) { exTotal += (exMap[k] || []).length; });
    const rankTitle = getCitadelRank(getLevelInfo(state.xp).level);
    const totalDone = state.completedSections.length;
    const masteryPct = allSecs.length ? Math.round((totalDone / allSecs.length) * 100) : 0;
    const activeErrs = (App.SmartStudy && typeof App.SmartStudy.getSummarySnapshot === 'function')
      ? App.SmartStudy.getSummarySnapshot().activeMistakeCount
      : 0;
    const dailyDone = App.FunStudio && typeof App.FunStudio.isDailyCompletedToday === 'function'
      ? App.FunStudio.isDailyCompletedToday()
      : false;

    const now = new Date();
    const m = now.getMonth() + 1;
    const d = now.getDate();
    let noelGreeting = 'Mùa Giáng Sinh';
    if (m === 12 && d === 25) noelGreeting = 'Giáng Sinh An Lành · 25/12';
    else if (m === 12 && d === 24) noelGreeting = 'Đêm Giáng Sinh · 24/12';
    else if (m === 12 && d < 24) noelGreeting = 'Đếm ngược Noel: ' + (25 - d) + ' ngày';
    else if (m === 12 && d > 25) noelGreeting = 'Mùa Lễ Hội Cuối Năm';

    let html = '';
    html += '<section class="hero-banner hero-kinetic">';
    html += '  <div class="hero-sleigh-track" aria-hidden="true">';
    html += '    <svg class="hero-sleigh-svg" viewBox="0 0 180 42" fill="none" xmlns="http://www.w3.org/2000/svg">';
    html += '      <path class="sleigh-trail" d="M2,28 Q42,22 76,30" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 4" opacity="0.55" />';
    html += '      <g fill="currentColor">';
    html += '        <path d="M74,26 L98,26 Q104,26 105,21 L107,21 L107,29 Q107,32 102,32 L72,32 Q67,32 68,28 L72,28 L72,30 L74,30 Z" />';
    html += '        <circle cx="88" cy="18" r="4.5" /><path d="M84,21 L93,21 L96,26 L80,26 Z" />';
    html += '        <circle cx="86" cy="13.5" r="1.4" fill="#fff5d6" />';
    html += '        <path d="M106,24 L132,20" stroke="currentColor" stroke-width="1.1" fill="none" opacity="0.7" />';
    html += '        <path d="M128,22 Q132,16 140,18 L145,14 L147,16 L144,21 L148,27 L145,27 L142,22 L134,23 L132,28 L129,28 Z" />';
    html += '        <circle cx="147.5" cy="15.2" r="1.5" fill="#f04d58" />';
    html += '        <path d="M153,20 Q157,14 165,16 L170,12 L172,14 L169,19 L173,25 L170,25 L167,20 L159,21 L157,26 L154,26 Z" />';
    html += '        <circle cx="172.5" cy="13.2" r="1.4" fill="#f8cf6e" />';
    html += '      </g>';
    html += '    </svg>';
    html += '  </div>';
    html += '  <div class="hero-main">';
    html += '    <div class="hero-noel-ribbon">' + App.icon('sparkles', 13) + '<span>' + escapeHtml(noelGreeting) + ' · ' + escapeHtml(rankTitle) + '</span></div>';
    html += '    <h2 class="hero-title">Hình học Afin &amp; Ơclit</h2>';
    html += '    <p class="hero-desc" style="margin-bottom:0">Giáo trình Nguyễn Mộng Hy (Chương I &amp; II) · Tự học trực quan &amp; Luyện thi ĐHSP TP.HCM</p>';

    html += '    <div class="hero-mastery-bar-wrap">';
    html += '      <div class="hero-mastery-top"><span>Tiến độ chinh phục 18 chuyên đề</span><strong>' + totalDone + '/' + allSecs.length + ' bài (' + masteryPct + '%)</strong></div>';
    html += '      <div class="progress-bar-track" style="height:6px"><div class="progress-bar-fill" style="width:' + masteryPct + '%"></div></div>';
    html += '    </div>';

    html += '    <div class="hero-actions">';
    if (nextSec) {
      html += '      <button class="btn btn-primary" id="dash-continue-btn">' + App.icon('play', 14) + '<span>Học tiếp ' + escapeHtml(nextSec.code) + '</span></button>';
    }
    html += '      <button class="btn" id="dash-azota-btn">' + App.icon('edit', 14) + '<span>Kho Azota (' + azotaTotal + ' bài)</span></button>';
    html += '      <button class="btn" id="dash-exam2026-btn">' + App.icon('fileText', 14) + '<span>Phòng thi (' + examTotal + ' đề)</span></button>';
    html += '      <button class="btn btn-daily-trigger ' + (dailyDone ? 'daily-done' : '') + '" id="dash-daily-btn">' + App.icon(dailyDone ? 'check' : 'star', 14) + '<span>' + (dailyDone ? 'Quà Noel · Xong' : 'Quà &amp; Vòng quay Noel') + '</span></button>';
    if (activeErrs > 0) {
      html += '      <button class="btn btn-sm btn-ghost" id="dash-open-smart-btn" style="color:var(--rose);border-color:var(--rose-border)">' + App.icon('alertCircle', 14) + '<span>' + activeErrs + ' lỗi cần ôn</span></button>';
    }
    html += '    </div>';
    html += '    <div class="hero-metrics-strip">';
    html += '      <div class="metric-item"><strong>' + totalDone + '/' + allSecs.length + '</strong><span>Chuyên đề</span></div>';
    if (slideTotal > 0) {
      html += '      <div class="metric-item"><strong>' + slideTotal + '</strong><span>Slide PPT</span></div>';
    }
    html += '      <div class="metric-item"><strong>' + exTotal + '</strong><span>Bài tập</span></div>';
    if (azotaTotal > 0) {
      html += '      <div class="metric-item"><strong>' + azotaTotal + '</strong><span>Bài Azota</span></div>';
    }
    html += '      <div class="metric-item"><strong>' + examTotal + '</strong><span>Đề thi</span></div>';
    html += '      <div class="metric-item"><strong>' + quizTotal + '</strong><span>Trắc nghiệm</span></div>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="hero-3d-stage" title="Kéo chuột để xoay Cây Thông Hình Học 3D">';
    html += '    <canvas id="hero-3d-canvas" class="hero-3d-canvas"></canvas>';
    html += '    <button class="hero-3d-open-btn" id="dash-open-3d-btn" title="Mở Bảo tàng 3D">3D ↗</button>';
    html += '    <span class="hero-3d-badge">Quả cầu Tuyết E³ · Kéo xoay 360°</span>';
    html += '  </div>';
    html += '</section>';

    // 4-Tile Clean Quick Studio (Visual, Ultra-Concise, Festive Accents)
    html += '<section class="quick-grid quick-grid-clean">';
    html += '  <button class="quick-card" data-jump="models3d">';
    html += '    <div class="quick-card-icon pine">' + App.icon('cube', 18) + '</div>';
    html += '    <div><h3>Bảo tàng 3D</h3><p>' + m3dTotal + ' mô hình xoay 360°</p></div>';
    html += '    <span class="quick-card-arrow">' + App.icon('chevronRight', 15) + '</span>';
    html += '  </button>';
    html += '  <button class="quick-card" data-jump="labs" data-sub="affine">';
    html += '    <div class="quick-card-icon jade">' + App.icon('layers', 18) + '</div>';
    html += '    <div><h3>Phòng Lab</h3><p>4 thí nghiệm kéo thả</p></div>';
    html += '    <span class="quick-card-arrow">' + App.icon('chevronRight', 15) + '</span>';
    html += '  </button>';
    html += '  <button class="quick-card" data-jump="games" data-sub="transform">';
    html += '    <div class="quick-card-icon crimson">' + App.icon('gamepad', 18) + '</div>';
    html += '    <div><h3>Mini-Games</h3><p>5 trò chơi tương tác</p></div>';
    html += '    <span class="quick-card-arrow">' + App.icon('chevronRight', 15) + '</span>';
    html += '  </button>';
    html += '  <button class="quick-card" data-jump="review">';
    html += '    <div class="quick-card-icon">' + App.icon('book', 18) + '</div>';
    html += '    <div><h3>Ôn trọng tâm</h3><p>18 bài &amp; bẫy thi</p></div>';
    html += '    <span class="quick-card-arrow">' + App.icon('chevronRight', 15) + '</span>';
    html += '  </button>';
    html += '</section>';

    // Tabbed Roadmap (Clean, No Verbose Subtitle)
    html += '<div class="section-header-row">';
    html += '  <h2 class="section-heading">Lộ trình học tập</h2>';
    html += '  <div class="segmented-control" role="tablist">';
    html += '    <button class="seg-btn ' + (dashboardRoadmapChapter === 1 ? 'active' : '') + '" data-dash-ch="1">Chương I (' + ch1.sections.length + ')</button>';
    html += '    <button class="seg-btn ' + (dashboardRoadmapChapter === 2 ? 'active' : '') + '" data-dash-ch="2">Chương II (' + ch2.sections.length + ')</button>';
    html += '  </div>';
    html += '</div>';
    html += renderChapterRoadmapPanel(dashboardRoadmapChapter === 2 ? ch2 : ch1, dashboardRoadmapChapter);

    // Whisper-Quiet Collapsible Achievements
    html += '<div class="section-header-row" style="margin-top:24px">';
    html += '  <span style="font-size:0.86rem;color:var(--text-muted);font-weight:600">Huy hiệu · ' + state.unlockedBadges.length + ' / ' + BADGES.length + '</span>';
    html += '  <button class="btn btn-sm btn-ghost" id="toggle-all-badges-btn">' + (showAllBadges ? 'Thu gọn' : 'Xem huy hiệu') + '</button>';
    html += '</div>';

    if (showAllBadges) {
      html += '<section class="badges-grid tab-panel-enter">';
      BADGES.forEach(function (b) {
        const unlocked = state.unlockedBadges.indexOf(b.id) !== -1;
        html += '<div class="badge-tile ' + (unlocked ? 'unlocked' : '') + '">';
        html += '  <div class="badge-medallion">' + App.icon(b.icon, 16) + '</div>';
        html += '  <div class="badge-info"><h4>' + escapeHtml(b.title) + '</h4><p>' + escapeHtml(b.desc) + '</p></div>';
        html += '</div>';
      });
      html += '</section>';
    }

    stage.innerHTML = html;

    const contBtn = document.getElementById('dash-continue-btn');
    if (contBtn && nextSec) {
      contBtn.addEventListener('click', function () {
        navigate('theory', { chapter: nextCh, sectionId: nextSec.id, requestNativeFullscreen: true });
      });
    }
    const dailyBtn = document.getElementById('dash-daily-btn');
    if (dailyBtn && App.FunStudio) {
      dailyBtn.addEventListener('click', function () {
        if (App.SoundFX) App.SoundFX.play('click');
        App.FunStudio.openDailyModal('daily');
      });
    }
    const open3dBtn = document.getElementById('dash-open-3d-btn');
    if (open3dBtn) {
      open3dBtn.addEventListener('click', function () {
        navigate('models3d');
      });
    }
    if (App.FunStudio && typeof App.FunStudio.mountHero3D === 'function') {
      App.FunStudio.mountHero3D(document.getElementById('hero-3d-canvas'));
    }
    const azBtn = document.getElementById('dash-azota-btn');
    if (azBtn) azBtn.addEventListener('click', function () { navigate('azota'); });
    const exBtn = document.getElementById('dash-exam2026-btn');
    if (exBtn) exBtn.addEventListener('click', function () { navigate('exams'); });
    const dSmartBtn = document.getElementById('dash-open-smart-btn');
    if (dSmartBtn) dSmartBtn.addEventListener('click', function () { navigate('smart', { tab: 'mistakes' }); });

    stage.querySelectorAll('.quick-card').forEach(function (card) {
      card.addEventListener('click', function () {
        const targetView = card.dataset.jump;
        const sub = card.dataset.sub;
        if (targetView === 'labs') navigate('labs', { labId: sub });
        else if (targetView === 'games') navigate('games', { gameId: sub });
        else if (targetView === 'review') navigate('review', { resetOverview: true });
        else navigate(targetView);
      });
    });

    stage.querySelectorAll('[data-dash-ch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dashboardRoadmapChapter = Number(btn.dataset.dashCh);
        renderDashboard(stage);
      });
    });

    const toggleBadgesBtn = document.getElementById('toggle-all-badges-btn');
    if (toggleBadgesBtn) {
      toggleBadgesBtn.addEventListener('click', function () {
        showAllBadges = !showAllBadges;
        renderDashboard(stage);
      });
    }

    stage.querySelectorAll('.roadmap-node').forEach(function (node) {
      node.addEventListener('click', function () {
        navigate('theory', { chapter: Number(node.dataset.ch), sectionId: node.dataset.sec, requestNativeFullscreen: true });
      });
    });
  }

  function renderChapterRoadmapPanel(ch, chNum) {
    const secs = ch.sections || [];
    const doneInCh = secs.filter(function (s) { return state.completedSections.indexOf(s.id) !== -1; }).length;
    const chPct = secs.length ? Math.round((doneInCh / secs.length) * 100) : 0;
    let h = '<div class="chapter-roadmap-panel tab-panel-enter">';
    h += '  <div class="chapter-progress-strip">';
    h += '    <span class="chapter-progress-title">' + escapeHtml(ch.title || ('Chương ' + chNum)) + '</span>';
    h += '    <div class="chapter-progress-right">';
    h += '      <div class="progress-bar-track" style="flex:1;height:5px"><div class="progress-bar-fill" style="width:' + chPct + '%"></div></div>';
    h += '      <span>' + doneInCh + '/' + secs.length + ' hoàn thành</span>';
    h += '    </div>';
    h += '  </div>';
    h += '  <div class="roadmap-grid-2col">';
    secs.forEach(function (s) {
      const isDone = state.completedSections.indexOf(s.id) !== -1;
      const ssProg = (App.SelfStudy && typeof App.SelfStudy.getLessonProgress === 'function')
        ? App.SelfStudy.getLessonProgress(s.id)
        : null;
      h += '<button class="roadmap-node ' + (isDone ? 'done' : '') + '" data-ch="' + chNum + '" data-sec="' + escapeHtml(s.id) + '">';
      h += '  <span class="node-code">' + escapeHtml(s.code) + '</span>';
      h += '  <span class="node-title">' + escapeHtml(s.title) + '</span>';
      if (ssProg && ssProg.total > 0 && ssProg.passed > 0 && !isDone) {
        h += '  <span class="node-ss-prog">' + ssProg.passed + '/' + ssProg.total + '</span>';
      }
      h += '  <span class="node-check">' + (isDone ? App.icon('check', 14) : App.icon('chevronRight', 14)) + '</span>';
      h += '</button>';
    });
    h += '  </div>';
    h += '</div>';
    return h;
  }

  /* ---------- Shared Exercise Studio Renderer (Focus Stepper + List Toggle) ---------- */
  function normalizeCheckAnswer(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/−/g, '-');
  }

  function markExerciseDone(exId) {
    if (!Array.isArray(state.completedExercises)) state.completedExercises = [];
    if (state.completedExercises.indexOf(exId) === -1) {
      state.completedExercises.push(exId);
      saveState();
      App.addXP(10, 'Hoàn thành bài tập củng cố');
      if (state.completedExercises.length >= 10) {
        App.unlockBadge('exercise_champion');
      }
      return true;
    }
    return false;
  }

  App.markExerciseDone = markExerciseDone;

  function getExFormat(ex) {
    if (ex.format) return ex.format;
    return ex.quickCheck ? 'calc' : 'proof';
  }

  App.renderExerciseBank = function (containerEl, lessonId, initialExerciseId) {
    if (!containerEl) return;
    if (!Array.isArray(state.completedExercises)) state.completedExercises = [];
    const list = ((App.LESSON_EXERCISES || {})[lessonId]) || [];
    if (!list.length) {
      containerEl.innerHTML = '<div class="readout-box">Đang cập nhật thêm bài tập củng cố cho mục này.</div>';
      return;
    }

    let levelFilter = 'all';
    let formatFilter = 'all';
    let viewMode = 'focus'; // 'focus' | 'list'
    let currentIdx = 0;
    if (initialExerciseId) {
      const foundIdx = list.findIndex(function (x) { return x.id === initialExerciseId; });
      if (foundIdx !== -1) currentIdx = foundIdx;
    }

    const checkStatus = {}; // { [exId]: { ok: bool, input: string } }
    const tfStatus = {};    // { [exId]: { chosen: bool, ok: bool } }
    const mcqStatus = {};   // { [exId]: { chosen: number, ok: bool } }

    const fmtLabels = {
      truefalse: 'Đúng / Sai',
      fillblank: 'Điền khuyết',
      mcq_mini: 'Trắc nghiệm',
      calc: 'Tính toán',
      proof: 'Chứng minh'
    };

    function formatDisplayTitle(str) {
      const s = String(str || '');
      if (s.indexOf('$') !== -1) return s;
      return s
        .replace(/\bE\^2\b/g, 'E²')
        .replace(/\bE\^3\b/g, 'E³')
        .replace(/\bE\^n\b/g, 'Eⁿ')
        .replace(/\bA\^2\b/g, 'A²')
        .replace(/\bA\^3\b/g, 'A³')
        .replace(/\bA\^n\b/g, 'Aⁿ')
        .replace(/\bR\^2\b/g, 'ℝ²')
        .replace(/\bR\^3\b/g, 'ℝ³')
        .replace(/\bR\^n\b/g, 'ℝⁿ');
    }

    function renderExerciseCard(ex, displayIndex) {
      const isDone = state.completedExercises.indexOf(ex.id) !== -1;
      const fmt = getExFormat(ex);
      const fmtText = fmtLabels[fmt] || 'Bài tập';
      const lvlLabel = ex.level === 'basic' ? 'Cơ bản' : (ex.level === 'intermediate' ? 'Vận dụng' : 'Nâng cao');
      const cs = checkStatus[ex.id];
      const tfs = tfStatus[ex.id];
      const mcs = mcqStatus[ex.id];
      const exMeta = (App.ExerciseStudio && typeof App.ExerciseStudio.getExerciseMeta === 'function')
        ? App.ExerciseStudio.getExerciseMeta(lessonId, ex.id)
        : { status: null, hwPages: 0, hwStrokes: 0 };
      const cleanSource = ex.source
        ? String(ex.source).replace(new RegExp('^' + fmtText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*·\\s*', 'i'), '').trim()
        : '';

      let c = '';
      const isSaved = App.SmartStudy && typeof App.SmartStudy.isBookmarked === 'function' && App.SmartStudy.isBookmarked(ex.id);
      c += '<article class="ex-card ' + (isDone ? 'done' : '') + '">';
      c += '  <div class="ex-card-head">';
      c += '    <div style="min-width:0;flex:1">';
      c += '      <div class="ex-meta-line">' + lvlLabel + ' · ' + fmtText + (cleanSource && cleanSource.toLowerCase() !== fmtText.toLowerCase() ? ' · ' + escapeHtml(cleanSource) : '') + '</div>';
      c += '      <h4 class="ex-title">Bài ' + (displayIndex + 1) + ': ' + escapeHtml(formatDisplayTitle(ex.title)) + '</h4>';
      if (exMeta.hwStrokes > 0 || exMeta.status) {
        c += '      <div class="ex-studio-badges">';
        if (exMeta.hwStrokes > 0) c += '<span class="tag tag-cyan">' + App.icon('edit', 12) + '<span>Đã viết tay · ' + exMeta.hwPages + ' trang</span></span>';
        if (exMeta.status === 'mastered') c += '<span class="tag tag-emerald">✓ Đúng hoàn toàn</span>';
        else if (exMeta.status === 'partial') c += '<span class="tag tag-amber">◐ Đúng một phần</span>';
        else if (exMeta.status === 'retry') c += '<span class="tag tag-rose">↻ Cần làm lại</span>';
        c += '      </div>';
      }
      c += '    </div>';
      c += '    <div class="ex-head-actions">';
      c += '      <button class="btn btn-sm btn-primary" data-ex-open="' + escapeHtml(ex.id) + '">' + App.icon('edit', 13) + '<span>' + (exMeta.hwStrokes > 0 ? 'Tiếp tục làm bài' : 'Làm bài &amp; Ghi chép') + '</span></button>';
      c += '      <button class="btn btn-sm ' + (isSaved ? 'btn-amber' : 'btn-ghost') + '" data-ex-bookmark="' + escapeHtml(ex.id) + '" title="Lưu vào Sổ lỗi sai để ôn lại">' + App.icon('bookmark', 13) + '<span>' + (isSaved ? 'Đã lưu' : 'Lưu ôn') + '</span></button>';
      c += '      <button class="btn btn-sm ' + (isDone ? 'btn-emerald' : '') + '" data-ex-done="' + escapeHtml(ex.id) + '">' + App.icon('check', 13) + '<span>' + (isDone ? 'Đã xong' : 'Xong') + '</span></button>';
      c += '    </div>';
      c += '  </div>';

      c += '  <div class="ex-statement">' + ex.statement + '</div>';

      if (fmt === 'truefalse') {
        c += '  <div class="tf-btn-row">';
        [true, false].forEach(function (val) {
          let cls = 'tf-btn';
          if (tfs) {
            if (val === ex.isTrue) cls += ' correct';
            else if (val === tfs.chosen) cls += ' wrong';
          }
          c += '    <button class="' + cls + '" data-ex-tf="' + escapeHtml(ex.id) + '" data-tf-val="' + val + '" ' + (tfs ? 'disabled' : '') + '>' + (val ? 'Mệnh đề ĐÚNG' : 'Mệnh đề SAI') + '</button>';
        });
        c += '  </div>';
        if (tfs) {
          c += '  <div class="quick-check-feedback ' + (tfs.ok ? 'ok' : 'err') + '" style="display:inline-block;margin-bottom:12px">' + (tfs.ok ? 'Chính xác — Đáp án là ' + (ex.isTrue ? 'ĐÚNG' : 'SAI') : 'Chưa đúng — Đáp án là ' + (ex.isTrue ? 'ĐÚNG' : 'SAI')) + '</div>';
        }
      } else if (fmt === 'mcq_mini' && Array.isArray(ex.options)) {
        const letters = ['A', 'B', 'C', 'D'];
        c += '  <div class="mcq-mini-list">';
        ex.options.forEach(function (opt, oIdx) {
          let cls = 'mcq-mini-btn';
          if (mcs) {
            if (oIdx === ex.answerIndex) cls += ' correct';
            else if (oIdx === mcs.chosen) cls += ' wrong';
          }
          c += '    <button class="' + cls + '" data-ex-mcq="' + escapeHtml(ex.id) + '" data-mcq-idx="' + oIdx + '" ' + (mcs ? 'disabled' : '') + '>';
          c += '      <span class="option-letter">' + letters[oIdx] + '</span>';
          c += '      <span>' + opt + '</span>';
          c += '    </button>';
        });
        c += '  </div>';
        if (mcs) {
          c += '  <div class="quick-check-feedback ' + (mcs.ok ? 'ok' : 'err') + '" style="display:inline-block;margin-bottom:12px">' + (mcs.ok ? 'Chính xác' : 'Chưa đúng — Đáp án là ' + letters[ex.answerIndex]) + '</div>';
        }
      } else if (ex.quickCheck && Array.isArray(ex.quickCheck.accept) && ex.quickCheck.accept.length) {
        c += '  <div class="quick-check-row">';
        c += '    <span style="font-size:0.8rem;font-weight:600;color:var(--gold)">' + (fmt === 'fillblank' ? 'Điền chỗ trống:' : 'Đáp số nhanh:') + '</span>';
        c += '    <input type="text" class="quick-check-input" id="qci-' + escapeHtml(ex.id) + '" placeholder="' + escapeHtml(ex.quickCheck.placeholder || 'Nhập kết quả...') + '" value="' + escapeHtml(cs ? cs.input : '') + '" />';
        c += '    <button class="btn btn-sm btn-primary" data-ex-check="' + escapeHtml(ex.id) + '">Kiểm tra</button>';
        if (cs) {
          c += '    <span class="quick-check-feedback ' + (cs.ok ? 'ok' : 'err') + '">' + (cs.ok ? 'Chính xác (' + ex.quickCheck.displayAnswer + ')' : 'Chưa khớp — gợi ý: ' + escapeHtml(ex.quickCheck.placeholder || '')) + '</span>';
        }
        c += '  </div>';
      }

      c += '  <div class="problem-actions">';
      c += '    <button class="btn btn-sm" data-ex-lazy="guide" data-ex-id="' + escapeHtml(ex.id) + '">' + App.icon('compass', 13) + '<span>Hướng tư duy &amp; Tiếp cận</span></button>';
      c += '    <button class="btn btn-sm" data-ex-lazy="hints" data-ex-id="' + escapeHtml(ex.id) + '">' + App.icon('lightbulb', 13) + '<span>Gợi ý</span></button>';
      c += '    <button class="btn btn-sm btn-amber" data-ex-lazy="sol" data-ex-id="' + escapeHtml(ex.id) + '">' + App.icon('book', 13) + '<span>Lời giải chi tiết</span></button>';
      c += '  </div>';

      // Lazy empty containers — rendered & KaTeX-parsed on demand!
      c += '  <div class="problem-panel" id="ext-' + escapeHtml(ex.id) + '" style="display:none"></div>';
      c += '  <div class="problem-panel" id="exh-' + escapeHtml(ex.id) + '" style="display:none"></div>';
      c += '  <div class="problem-panel" id="exs-' + escapeHtml(ex.id) + '" style="display:none"></div>';
      c += '</article>';
      return c;
    }

    function paint() {
      const doneCount = list.filter(function (ex) { return state.completedExercises.indexOf(ex.id) !== -1; }).length;
      const filtered = list.filter(function (ex) {
        if (levelFilter !== 'all' && ex.level !== levelFilter) return false;
        if (formatFilter !== 'all' && getExFormat(ex) !== formatFilter) return false;
        return true;
      });
      if (currentIdx >= filtered.length) currentIdx = Math.max(0, filtered.length - 1);

      let h = '';
      h += '<div class="ex-studio-toolbar">';
      h += '  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">';
      h += '    <strong style="font-size:0.96rem">Bài tập củng cố</strong>';
      h += '    <span class="tag tag-emerald">' + doneCount + ' / ' + list.length + ' đã xong</span>';
      h += '  </div>';
      h += '  <div class="ex-studio-controls">';
      h += '    <select class="ex-select" id="ex-lvl-sel-' + escapeHtml(lessonId) + '" aria-label="Lọc mức độ">';
      h += '      <option value="all" ' + (levelFilter === 'all' ? 'selected' : '') + '>Mọi mức độ (' + list.length + ')</option>';
      h += '      <option value="basic" ' + (levelFilter === 'basic' ? 'selected' : '') + '>Cơ bản</option>';
      h += '      <option value="intermediate" ' + (levelFilter === 'intermediate' ? 'selected' : '') + '>Vận dụng</option>';
      h += '      <option value="advanced" ' + (levelFilter === 'advanced' ? 'selected' : '') + '>Nâng cao</option>';
      h += '    </select>';
      h += '    <select class="ex-select" id="ex-fmt-sel-' + escapeHtml(lessonId) + '" aria-label="Lọc dạng bài">';
      h += '      <option value="all" ' + (formatFilter === 'all' ? 'selected' : '') + '>Mọi dạng bài</option>';
      h += '      <option value="truefalse" ' + (formatFilter === 'truefalse' ? 'selected' : '') + '>Đúng / Sai</option>';
      h += '      <option value="fillblank" ' + (formatFilter === 'fillblank' ? 'selected' : '') + '>Điền khuyết</option>';
      h += '      <option value="mcq_mini" ' + (formatFilter === 'mcq_mini' ? 'selected' : '') + '>Trắc nghiệm nhanh</option>';
      h += '      <option value="calc" ' + (formatFilter === 'calc' ? 'selected' : '') + '>Tính toán</option>';
      h += '      <option value="proof" ' + (formatFilter === 'proof' ? 'selected' : '') + '>Chứng minh</option>';
      h += '    </select>';
      h += '    <button class="btn btn-sm" id="ex-random-btn-' + escapeHtml(lessonId) + '" title="Chọn ngẫu nhiên 1 bài">' + App.icon('shuffle', 13) + '<span>Ngẫu nhiên</span></button>';
      h += '    <div class="segmented-control">';
      h += '      <button class="seg-btn ' + (viewMode === 'focus' ? 'active' : '') + '" data-ex-mode="focus">' + App.icon('focus', 13) + '<span>Từng câu</span></button>';
      h += '      <button class="seg-btn ' + (viewMode === 'list' ? 'active' : '') + '" data-ex-mode="list">' + App.icon('list', 13) + '<span>Danh sách</span></button>';
      h += '    </div>';
      h += '  </div>';
      h += '</div>';

      if (!filtered.length) {
        h += '<div class="readout-box">Không có bài tập khớp bộ lọc hiện tại.</div>';
      } else if (viewMode === 'focus') {
        // Compact horizontal pills for narrow screens / Vở ghi split-screen
        h += '<div class="ex-stepper-strip ex-mobile-strip" aria-label="Chọn câu">';
        filtered.forEach(function (ex, idx) {
          const isDone = state.completedExercises.indexOf(ex.id) !== -1;
          const isActive = idx === currentIdx;
          h += '<button class="ex-step-dot ' + (isDone ? 'done ' : '') + (isActive ? 'active' : '') + '" data-ex-step="' + idx + '">' + (idx + 1) + '</button>';
        });
        h += '</div>';

        const activeEx = filtered[currentIdx];
        h += '<div class="ex-focus-layout">';
        h += '  <aside class="ex-rail" aria-label="Danh sách bài tập">';
        h += '    <div class="ex-rail-head"><span>Danh sách (' + filtered.length + ' bài)</span><span>' + doneCount + '/' + list.length + ' xong</span></div>';
        h += '    <div class="ex-rail-list">';
        filtered.forEach(function (ex, idx) {
          const isDone = state.completedExercises.indexOf(ex.id) !== -1;
          const isActive = idx === currentIdx;
          const fmt = getExFormat(ex);
          const lvlLabel = ex.level === 'basic' ? 'Cơ bản' : (ex.level === 'intermediate' ? 'Vận dụng' : 'Nâng cao');
          const exMeta = (App.ExerciseStudio && typeof App.ExerciseStudio.getExerciseMeta === 'function')
            ? App.ExerciseStudio.getExerciseMeta(lessonId, ex.id)
            : { hwStrokes: 0 };
          h += '      <button type="button" class="ex-rail-item ' + (isActive ? 'active ' : '') + (isDone ? 'done' : '') + '" data-ex-step="' + idx + '">';
          h += '        <span class="ex-rail-num">' + (isDone ? '✓' : (idx + 1)) + '</span>';
          h += '        <span class="ex-rail-info">';
          h += '          <span class="ex-rail-title">' + escapeHtml(formatDisplayTitle(ex.title)) + '</span>';
          h += '          <span class="ex-rail-meta">' + lvlLabel + ' · ' + (fmtLabels[fmt] || 'Bài tập') + (exMeta.hwStrokes > 0 ? ' · ✎ Nháp' : '') + '</span>';
          h += '        </span>';
          h += '      </button>';
        });
        h += '    </div>';
        h += '  </aside>';

        h += '  <div class="ex-main-pane">';
        h += renderExerciseCard(activeEx, currentIdx);
        h += '    <div class="ex-stepper-footer">';
        h += '      <button class="btn btn-sm" id="ex-prev-btn-' + escapeHtml(lessonId) + '" ' + (currentIdx === 0 ? 'disabled' : '') + '>' + App.icon('chevronLeft', 14) + '<span>Bài trước</span></button>';
        h += '      <span style="font-family:var(--font-mono);font-size:0.84rem;color:var(--text-muted)">Câu ' + (currentIdx + 1) + ' / ' + filtered.length + '</span>';
        h += '      <button class="btn btn-sm btn-primary" id="ex-next-btn-' + escapeHtml(lessonId) + '" ' + (currentIdx >= filtered.length - 1 ? 'disabled' : '') + '><span>Bài tiếp</span>' + App.icon('chevronRight', 14) + '</button>';
        h += '    </div>';
        h += '  </div>';
        h += '</div>';
      } else {
        h += '<div class="ex-list-grid">';
        filtered.forEach(function (ex, i) {
          h += renderExerciseCard(ex, i);
        });
        h += '</div>';
      }

      containerEl.innerHTML = h;
      App.renderMath(containerEl);

      const lvlSel = document.getElementById('ex-lvl-sel-' + lessonId);
      if (lvlSel) {
        lvlSel.addEventListener('change', function () {
          levelFilter = lvlSel.value;
          currentIdx = 0;
          paint();
        });
      }
      const fmtSel = document.getElementById('ex-fmt-sel-' + lessonId);
      if (fmtSel) {
        fmtSel.addEventListener('change', function () {
          formatFilter = fmtSel.value;
          currentIdx = 0;
          paint();
        });
      }

      const rndBtn = document.getElementById('ex-random-btn-' + lessonId);
      if (rndBtn && filtered.length) {
        rndBtn.addEventListener('click', function () {
          viewMode = 'focus';
          currentIdx = Math.floor(Math.random() * filtered.length);
          paint();
        });
      }

      containerEl.querySelectorAll('[data-ex-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          viewMode = btn.dataset.exMode;
          paint();
        });
      });

      containerEl.querySelectorAll('[data-ex-step]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentIdx = Number(btn.dataset.exStep);
          paint();
          const actRail = containerEl.querySelector('.ex-rail-item.active');
          if (actRail) actRail.scrollIntoView({ block: 'nearest' });
        });
      });

      const prevBtn = document.getElementById('ex-prev-btn-' + lessonId);
      if (prevBtn) prevBtn.addEventListener('click', function () {
        if (currentIdx > 0) {
          currentIdx--;
          paint();
          const actRail = containerEl.querySelector('.ex-rail-item.active');
          if (actRail) actRail.scrollIntoView({ block: 'nearest' });
        }
      });
      const nextBtn = document.getElementById('ex-next-btn-' + lessonId);
      if (nextBtn) nextBtn.addEventListener('click', function () {
        if (currentIdx < filtered.length - 1) {
          currentIdx++;
          paint();
          const actRail = containerEl.querySelector('.ex-rail-item.active');
          if (actRail) actRail.scrollIntoView({ block: 'nearest' });
        }
      });

      containerEl.querySelectorAll('[data-ex-open]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const exId = btn.dataset.exOpen;
          const openIdx = filtered.findIndex(function (x) { return x.id === exId; });
          if (openIdx !== -1 && App.ExerciseStudio && typeof App.ExerciseStudio.open === 'function') {
            App.ExerciseStudio.open({
              lessonId: lessonId,
              list: filtered,
              index: openIdx,
              onUpdate: function () { paint(); }
            });
          }
        });
      });

      containerEl.querySelectorAll('[data-ex-lazy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const kind = btn.dataset.exLazy;
          const exId = btn.dataset.exId;
          const prefix = kind === 'guide' ? 'ext-' : (kind === 'hints' ? 'exh-' : 'exs-');
          const panel = document.getElementById(prefix + exId);
          if (!panel) return;
          const show = panel.style.display === 'none';
          if (show && panel.dataset.loaded !== '1') {
            const exObj = list.find(function (x) { return x.id === exId; });
            if (exObj) {
              if (kind === 'guide') {
                const gHtml = (App.ExerciseStudio && typeof App.ExerciseStudio.getThinkingGuideHtml === 'function')
                  ? App.ExerciseStudio.getThinkingGuideHtml(exObj, lessonId, true)
                  : '';
                panel.innerHTML = '<strong style="color:var(--cyan);display:block;margin-bottom:10px">Hướng tư duy &amp; Cách tiếp cận</strong>' + gHtml;
              } else if (kind === 'hints') {
                let hh = '<strong style="color:var(--gold)">Gợi ý tư duy</strong><ul style="margin:6px 0 0;padding-left:18px">';
                (exObj.hints || []).forEach(function (ht) { hh += '<li>' + ht + '</li>'; });
                hh += '</ul>';
                panel.innerHTML = hh;
              } else {
                panel.innerHTML = '<strong style="color:var(--cyan)">Lời giải chi tiết</strong><div style="margin-top:8px">' + (exObj.solution || '') + '</div>';
              }
              panel.dataset.loaded = '1';
              App.renderMath(panel);
            }
          }
          panel.style.display = show ? 'block' : 'none';
        });
      });

      containerEl.querySelectorAll('[data-ex-done]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (markExerciseDone(btn.dataset.exDone)) paint();
        });
      });

      containerEl.querySelectorAll('[data-ex-bookmark]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const exId = btn.dataset.exBookmark;
          const exObj = list.find(function (x) { return x.id === exId; });
          if (exObj && App.SmartStudy && typeof App.SmartStudy.toggleExerciseBookmark === 'function') {
            const added = App.SmartStudy.toggleExerciseBookmark(lessonId, exObj);
            showToast(added ? 'Đã lưu vào Sổ Lỗi Sai để ôn lại.' : 'Đã bỏ lưu khỏi Sổ Lỗi Sai.');
            paint();
          }
        });
      });

      containerEl.querySelectorAll('[data-ex-tf]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const exId = btn.dataset.exTf;
          const chosen = btn.dataset.tfVal === 'true';
          const exObj = list.find(function (x) { return x.id === exId; });
          if (!exObj || tfStatus[exId]) return;
          const ok = chosen === Boolean(exObj.isTrue);
          tfStatus[exId] = { chosen: chosen, ok: ok };
          if (ok) markExerciseDone(exId);
          else if (App.SoundFX) App.SoundFX.play('wrong');
          if (App.SmartStudy && typeof App.SmartStudy.recordExerciseAttempt === 'function') {
            App.SmartStudy.recordExerciseAttempt(lessonId, exObj, ok);
          }
          paint();
        });
      });

      containerEl.querySelectorAll('[data-ex-mcq]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const exId = btn.dataset.exMcq;
          const chosen = Number(btn.dataset.mcqIdx);
          const exObj = list.find(function (x) { return x.id === exId; });
          if (!exObj || mcqStatus[exId]) return;
          const ok = chosen === exObj.answerIndex;
          mcqStatus[exId] = { chosen: chosen, ok: ok };
          if (ok) markExerciseDone(exId);
          else if (App.SoundFX) App.SoundFX.play('wrong');
          if (App.SmartStudy && typeof App.SmartStudy.recordExerciseAttempt === 'function') {
            App.SmartStudy.recordExerciseAttempt(lessonId, exObj, ok);
          }
          paint();
        });
      });

      containerEl.querySelectorAll('[data-ex-check]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const exId = btn.dataset.exCheck;
          const exObj = list.find(function (x) { return x.id === exId; });
          const inp = document.getElementById('qci-' + exId);
          if (!exObj || !exObj.quickCheck || !inp) return;
          const userVal = inp.value;
          const norm = normalizeCheckAnswer(userVal);
          const matched = exObj.quickCheck.accept.some(function (acc) {
            return normalizeCheckAnswer(acc) === norm;
          });
          checkStatus[exId] = { ok: matched, input: userVal };
          if (matched) markExerciseDone(exId);
          else if (App.SoundFX) App.SoundFX.play('wrong');
          if (App.SmartStudy && typeof App.SmartStudy.recordExerciseAttempt === 'function') {
            App.SmartStudy.recordExerciseAttempt(lessonId, exObj, matched);
          }
          paint();
        });
      });
    }

    paint();
  };

  /* ---------- VIEW 2: Interactive Self-Study (Top Lesson Bar + Popover + 3 Clean Tabs) ---------- */
  function renderTheory(stage) {
    if (App.Models3D && typeof App.Models3D.unmount === 'function') {
      try { App.Models3D.unmount(); } catch (e) {}
    }
    if (App.SelfStudy && typeof App.SelfStudy.unmount === 'function') {
      try { App.SelfStudy.unmount(); } catch (e) {}
    }
    if (App.SlideViewer && typeof App.SlideViewer.unmount === 'function') {
      try { App.SlideViewer.unmount(); } catch (e) {}
    }
    if (App.AzotaHub && typeof App.AzotaHub.unmount === 'function') {
      try { App.AzotaHub.unmount(); } catch (e) {}
    }
    const chObj = activeTheoryChapter === 2 ? App.CHAPTER2 : App.CHAPTER1;
    const secs = (chObj && chObj.sections) || [];
    const q = theorySearchQuery.trim().toLowerCase();
    const filtered = secs.filter(function (s) {
      if (!q) return true;
      return (s.code + ' ' + s.title + ' ' + s.summary).toLowerCase().indexOf(q) !== -1;
    });

    if (!activeSectionId || !secs.some(function (s) { return s.id === activeSectionId; })) {
      activeSectionId = (filtered[0] || secs[0] || {}).id;
    }
    const currentSec = secs.find(function (s) { return s.id === activeSectionId; }) || secs[0];
    const exCount = currentSec ? (((App.LESSON_EXERCISES || {})[currentSec.id]) || []).length : 0;
    const isNativeFs = isNativeFullscreen();

    let html = '<div class="ss-fs-screen">';

    // Dedicated Fullscreen Focus Top Header (Independent Screen)
    html += '<header class="ss-fs-header" role="banner">';
    html += '  <div class="ss-fs-left">';
    html += '    <button class="ss-fs-back-btn" id="ss-exit-fullscreen-btn" title="Thoát màn hình Tự học">';
    html += '      ' + App.icon('chevronLeft', 15) + '<span>Thoát</span>';
    html += '    </button>';
    html += '    <span class="ss-fs-sep" aria-hidden="true"></span>';
    html += '    <div class="segmented-control">';
    html += '      <button class="seg-btn ' + (activeTheoryChapter === 1 ? 'active' : '') + '" data-ch="1">Ch.I</button>';
    html += '      <button class="seg-btn ' + (activeTheoryChapter === 2 ? 'active' : '') + '" data-ch="2">Ch.II</button>';
    html += '    </div>';
    html += '    <div class="lesson-picker-wrap">';
    html += '      <button class="lesson-picker-btn" id="lesson-picker-toggle" aria-expanded="' + lessonPickerOpen + '">';
    html += '        <span class="lesson-picker-btn-label">' + (currentSec ? escapeHtml(currentSec.code + ' — ' + App.plainMathText(currentSec.title)) : 'Chọn bài học') + '</span>';
    html += '        ' + App.icon('chevronDown', 15);
    html += '      </button>';
    html += '      <div class="lesson-popover ' + (lessonPickerOpen ? 'open' : '') + '" id="lesson-popover">';
    html += '        <input type="search" class="search-box" id="theory-search-input" placeholder="Tìm bài học, định lí..." value="' + escapeHtml(theorySearchQuery) + '" />';
    html += '        <div class="lesson-popover-list">';
    filtered.forEach(function (s) {
      const isDone = state.completedSections.indexOf(s.id) !== -1;
      const isActive = currentSec && s.id === currentSec.id;
      html += '          <button class="toc-btn ' + (isActive ? 'active' : '') + '" data-sec-id="' + escapeHtml(s.id) + '">';
      html += '            <span class="node-code">' + escapeHtml(s.code) + '</span>';
      html += '            <span style="flex:1">' + escapeHtml(s.title) + '</span>';
      if (isDone) html += '<span style="color:var(--emerald);display:inline-flex">' + App.icon('check', 13) + '</span>';
      html += '          </button>';
    });
    if (!filtered.length) html += '<p style="font-size:0.82rem;color:var(--text-muted);padding:8px;margin:0">Không tìm thấy mục phù hợp.</p>';
    html += '        </div>';
    html += '      </div>';
    html += '    </div>';

    if (currentSec) {
      const idx = secs.findIndex(function (s) { return s.id === currentSec.id; });
      const prevSec = idx > 0 ? secs[idx - 1] : null;
      const nextSec = idx < secs.length - 1 ? secs[idx + 1] : null;
      html += '    <div class="lesson-nav-arrows">';
      html += '      <button class="icon-btn" title="Bài trước" ' + (prevSec ? 'data-nav-sec="' + escapeHtml(prevSec.id) + '"' : 'disabled') + '>' + App.icon('chevronLeft', 15) + '</button>';
      html += '      <button class="icon-btn" title="Bài tiếp theo" ' + (nextSec ? 'data-nav-sec="' + escapeHtml(nextSec.id) + '"' : 'disabled') + '>' + App.icon('chevronRight', 15) + '</button>';
      html += '    </div>';
    }
    html += '  </div>';

    if (currentSec) {
      html += '  <div class="ss-fs-center">';
      html += '    <div class="segmented-control" role="tablist">';
      html += '      <button class="seg-btn ' + (activeTheoryTab === 'content' ? 'active' : '') + '" data-theory-tab="content">' + App.icon('book', 13) + '<span>Tự học</span></button>';
      html += '      <button class="seg-btn ' + (activeTheoryTab === 'slides' ? 'active' : '') + '" data-theory-tab="slides">' + App.icon('layers', 13) + '<span>Slide PPT</span></button>';
      html += '      <button class="seg-btn ' + (activeTheoryTab === 'model3d' ? 'active' : '') + '" data-theory-tab="model3d">' + App.icon('cube', 13) + '<span>3D</span></button>';
      html += '      <button class="seg-btn ' + (activeTheoryTab === 'exercises' ? 'active' : '') + '" data-theory-tab="exercises">' + App.icon('target', 13) + '<span>Bài tập</span></button>';
      html += '    </div>';
      html += '    <button class="ss-fs-util-btn ss-fs-quiz-pill" id="practice-sec-quiz-btn" title="Làm Trắc nghiệm riêng bài này (' + escapeHtml(currentSec.code) + ')">' + App.icon('zap', 13) + '<span>Quiz</span></button>';
      html += '  </div>';
    }

    const nextTheme = state.theme === 'snow' ? 'noel' : 'snow';
    const themeTitle = state.theme === 'snow' ? 'Chuyển sang Đêm Noel' : 'Chuyển sang Tuyết Sáng';
    const themeIcon = state.theme === 'snow'
      ? '<svg viewBox="0 0 20 20" width="14" height="14" fill="none"><polygon points="10,2 15.5,10 4.5,10" fill="#0f8a5f"/><polygon points="10,6.5 17.5,16 2.5,16" fill="#10b981"/><rect x="8.8" y="16" width="2.4" height="2.5" fill="#c27b14"/></svg>'
      : '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>';

    html += '  <div class="ss-fs-right">';
    html += '    <button class="ss-fs-util-btn nb-trigger-btn ss-fs-nb-btn" id="ss-fs-notebook-btn" data-nb-trigger="1" title="Mở Vở ghi chép viết tay cho bài này (Alt+N)">' + App.icon('notebook', 14) + '<span>Vở ghi</span><span class="nb-dot" aria-hidden="true"></span></button>';
    html += '    <button class="ss-fs-icon-btn" id="ss-fs-cheatsheet-btn" title="Sổ tay Công thức nhanh" aria-label="Công thức">' + App.icon('fileText', 15) + '</button>';
    html += '    <button class="ss-fs-icon-btn" id="ss-fs-scratch-btn" title="Bảng nháp hình học (Alt+S)" aria-label="Bảng nháp">' + App.icon('sparkles', 15) + '</button>';
    html += '    <button class="ss-fs-icon-btn ' + (isNativeFs ? 'active' : '') + '" id="ss-native-fs-btn" title="Phóng toàn màn hình trình duyệt" aria-label="Toàn màn hình">' + App.icon('expand', 15) + '</button>';
    html += '    <button class="ss-fs-icon-btn" data-set-theme="' + nextTheme + '" title="' + themeTitle + '" aria-label="' + themeTitle + '">' + themeIcon + '</button>';
    html += '  </div>';
    html += '</header>';

    html += '<div class="ss-fs-workspace ss-fs-wide">';

    // Helper for clean superscripts in plain section headings (skip when KaTeX $...$ is already present!)
    function prettySecTitle(str) {
      const s = String(str || '');
      if (s.indexOf('$') !== -1) return s;
      return s
        .replace(/\bE\^2\b/g, 'E²')
        .replace(/\bE\^3\b/g, 'E³')
        .replace(/\bE\^n\b/g, 'Eⁿ')
        .replace(/\bA\^2\b/g, 'A²')
        .replace(/\bA\^3\b/g, 'A³')
        .replace(/\bA\^n\b/g, 'Aⁿ');
    }

    // Main Content
    if (!currentSec) {
      html += '<article class="theory-article"><p>Chưa có dữ liệu chương.</p></article>';
    } else if (activeTheoryTab === 'content') {
      // Ultra-Clean Split-Screen Self-Study Canvas (Zero redundant title boxes!)
      html += '<section class="self-study-section tab-panel-enter" id="theory-selfstudy-root"></section>';
    } else if (activeTheoryTab === 'slides') {
      html += '<section class="slides-tab-section tab-panel-enter" id="theory-slides-root"></section>';
    } else {
      const isDone = state.completedSections.indexOf(currentSec.id) !== -1;
      const idx = secs.findIndex(function (s) { return s.id === currentSec.id; });
      const prevSec = idx > 0 ? secs[idx - 1] : null;
      const nextSec = idx < secs.length - 1 ? secs[idx + 1] : null;

      html += '<article class="theory-article ss-wide-article">';
      html += '  <div class="ss-compact-bar">';
      html += '    <div class="ss-compact-bar-left">';
      html += '      <span class="tag tag-amber">Ch.' + (activeTheoryChapter === 1 ? 'I' : 'II') + ' · ' + escapeHtml(currentSec.code) + '</span>';
      html += '      <h2 class="ss-compact-title">' + escapeHtml(prettySecTitle(currentSec.title)) + '</h2>';
      html += '    </div>';
      html += '    <div class="ss-compact-bar-actions">';
      html += '      <button class="btn btn-sm ' + (isDone ? 'btn-emerald' : 'btn-primary') + '" id="mark-done-btn">' + App.icon('check', 14) + '<span>' + (isDone ? 'Đã nắm vững' : 'Hoàn thành') + '</span></button>';
      html += '      <button class="btn btn-sm btn-ghost" id="practice-sec-review-btn"><span>Ôn trọng tâm</span></button>';
      html += '    </div>';
      html += '  </div>';

      if (activeTheoryTab === 'model3d') {
        html += '  <section class="embed-3d-section tab-panel-enter" id="theory-embed-3d-root"></section>';
      } else if (activeTheoryTab === 'exercises') {
        html += '  <section class="exercise-bank-section tab-panel-enter" id="theory-exercises-root"></section>';
      }

      html += '  <div class="article-footer-nav ss-compact-footer">';
      html += prevSec
        ? '<button class="btn btn-sm" data-nav-sec="' + escapeHtml(prevSec.id) + '">' + App.icon('chevronLeft', 14) + '<span>' + escapeHtml(prevSec.code + ' ' + prettySecTitle(prevSec.title)) + '</span></button>'
        : '<span></span>';
      html += nextSec
        ? '<button class="btn btn-sm btn-primary" data-nav-sec="' + escapeHtml(nextSec.id) + '"><span>' + escapeHtml(nextSec.code + ' ' + prettySecTitle(nextSec.title)) + '</span>' + App.icon('chevronRight', 14) + '</button>'
        : '<button class="btn btn-sm btn-amber" id="switch-other-ch-btn">' + (activeTheoryChapter === 1 ? 'Chuyển sang Chương II: Ơclit' : 'Quay lại Chương I: Afin') + '</button>';
      html += '  </div>';
      html += '</article>';
    }
    html += '</div></div>';

    stage.innerHTML = html;

    // Mount active sub-tab module
    if (currentSec) {
      if (activeTheoryTab === 'content') {
        const ssRoot = document.getElementById('theory-selfstudy-root');
        if (ssRoot && App.SelfStudy && typeof App.SelfStudy.mount === 'function') {
          App.SelfStudy.mount(ssRoot, currentSec, {
            onSwitchTab: function (tabName) {
              activeTheoryTab = tabName;
              renderTheory(stage);
              App.renderMath(stage);
            }
          });
        } else if (ssRoot) {
          let fallback = '<div class="theory-blocks">';
          (currentSec.blocks || []).forEach(function (blk) { fallback += renderTheoryBlock(blk); });
          ssRoot.innerHTML = fallback + '</div>';
        }
      } else if (activeTheoryTab === 'slides') {
        const slRoot = document.getElementById('theory-slides-root');
        if (slRoot && App.SlideViewer && typeof App.SlideViewer.mount === 'function') {
          App.SlideViewer.mount(slRoot, { lessonId: currentSec.id, deckId: activeSlideDeckId });
          activeSlideDeckId = null;
        }
      } else if (activeTheoryTab === 'model3d') {
        const embedRoot = document.getElementById('theory-embed-3d-root');
        if (embedRoot && App.Models3D && typeof App.Models3D.mountEmbed === 'function') {
          const mId = (App.Models3D.LESSON_MODEL_MAP || {})[currentSec.id] || 'affine3d';
          App.Models3D.mountEmbed(embedRoot, mId);
        }
      } else if (activeTheoryTab === 'exercises') {
        const exRoot = document.getElementById('theory-exercises-root');
        if (exRoot && typeof App.renderExerciseBank === 'function') {
          App.renderExerciseBank(exRoot, currentSec.id, activeExerciseId);
          activeExerciseId = null;
        }
      }
    }

    // Bindings (Fullscreen Header + Lesson Controls)
    const exitFsBtn = document.getElementById('ss-exit-fullscreen-btn');
    if (exitFsBtn) {
      exitFsBtn.addEventListener('click', function () {
        if (App.SoundFX) App.SoundFX.play('click');
        exitNativeFullscreen();
        navigate(previousNonTheoryView || 'dashboard');
      });
    }

    const fsNbBtn = document.getElementById('ss-fs-notebook-btn');
    if (fsNbBtn) {
      fsNbBtn.addEventListener('click', function () {
        if (App.StudyNotebook && typeof App.StudyNotebook.toggle === 'function') {
          App.StudyNotebook.toggle(currentSec ? currentSec.id : 'general');
        }
      });
    }
    if (App.StudyNotebook && typeof App.StudyNotebook.syncTriggerBadges === 'function') {
      App.StudyNotebook.syncTriggerBadges(currentSec ? currentSec.id : 'general');
    }

    const fsCheatBtn = document.getElementById('ss-fs-cheatsheet-btn');
    if (fsCheatBtn) {
      fsCheatBtn.addEventListener('click', function () {
        const mainCsBtn = document.getElementById('open-cheatsheet-btn');
        if (mainCsBtn) mainCsBtn.click();
      });
    }

    const fsScratchBtn = document.getElementById('ss-fs-scratch-btn');
    if (fsScratchBtn) {
      fsScratchBtn.addEventListener('click', function () {
        if (App.FunStudio && typeof App.FunStudio.openScratchpad === 'function') {
          App.FunStudio.openScratchpad();
        }
      });
    }

    const nativeFsBtn = document.getElementById('ss-native-fs-btn');
    if (nativeFsBtn) {
      nativeFsBtn.addEventListener('click', function () {
        if (App.SoundFX) App.SoundFX.play('click');
        if (isNativeFullscreen()) exitNativeFullscreen();
        else enterNativeFullscreen();
      });
    }

    stage.querySelectorAll('.ss-fs-header [data-set-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.dataset.setTheme;
        applyTheme(target, false);
        const nextTheme = state.theme === 'snow' ? 'noel' : 'snow';
        btn.dataset.setTheme = nextTheme;
        const nextTitle = state.theme === 'snow' ? 'Chuyển sang Đêm Noel' : 'Chuyển sang Tuyết Sáng';
        btn.title = nextTitle;
        btn.setAttribute('aria-label', nextTitle);
        btn.innerHTML = state.theme === 'snow'
          ? '<svg viewBox="0 0 20 20" width="14" height="14" fill="none"><polygon points="10,2 15.5,10 4.5,10" fill="#0f8a5f"/><polygon points="10,6.5 17.5,16 2.5,16" fill="#10b981"/><rect x="8.8" y="16" width="2.4" height="2.5" fill="#c27b14"/></svg>'
          : '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>';
        window.dispatchEvent(new Event('resize'));
      });
    });

    stage.querySelectorAll('[data-ch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTheoryChapter = Number(btn.dataset.ch);
        activeSectionId = null;
        theorySearchQuery = '';
        lessonPickerOpen = false;
        renderTheory(stage);
        App.renderMath(stage);
      });
    });

    const pickerToggle = document.getElementById('lesson-picker-toggle');
    const popoverEl = document.getElementById('lesson-popover');
    if (pickerToggle && popoverEl) {
      pickerToggle.addEventListener('click', function (e) {
        e.stopPropagation();
        lessonPickerOpen = !lessonPickerOpen;
        popoverEl.classList.toggle('open', lessonPickerOpen);
        pickerToggle.setAttribute('aria-expanded', String(lessonPickerOpen));
        if (lessonPickerOpen) {
          const si = document.getElementById('theory-search-input');
          if (si) si.focus();
        }
      });
      popoverEl.addEventListener('click', function (e) { e.stopPropagation(); });
    }

    const searchInp = document.getElementById('theory-search-input');
    if (searchInp) {
      searchInp.addEventListener('input', function (e) {
        theorySearchQuery = e.target.value;
        lessonPickerOpen = true;
        renderTheory(stage);
        App.renderMath(stage);
        const inp = document.getElementById('theory-search-input');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
    }

    stage.querySelectorAll('[data-sec-id], [data-nav-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeSectionId = btn.dataset.secId || btn.dataset.navSec;
        lessonPickerOpen = false;
        renderTheory(stage);
        App.renderMath(stage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    stage.querySelectorAll('[data-theory-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTheoryTab = btn.dataset.theoryTab;
        lessonPickerOpen = false;
        renderTheory(stage);
        App.renderMath(stage);
      });
    });

    const doneBtn = document.getElementById('mark-done-btn');
    if (doneBtn && currentSec) {
      doneBtn.addEventListener('click', function () {
        App.markSectionDone(currentSec.id);
        renderTheory(stage);
        App.renderMath(stage);
      });
    }

    const rvSecBtn = document.getElementById('practice-sec-review-btn');
    if (rvSecBtn && currentSec) rvSecBtn.addEventListener('click', function () { navigate('review', { lessonId: currentSec.id }); });

    const qBtn = document.getElementById('practice-sec-quiz-btn');
    if (qBtn && currentSec) {
      qBtn.addEventListener('click', function () {
        navigate('quiz', { section: currentSec.id, autoStart: true, reset: true });
      });
    }

    const swBtn = document.getElementById('switch-other-ch-btn');
    if (swBtn) {
      swBtn.addEventListener('click', function () {
        activeTheoryChapter = activeTheoryChapter === 1 ? 2 : 1;
        activeSectionId = null;
        renderTheory(stage);
        App.renderMath(stage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function renderTheoryBlock(blk) {
    const typeMap = {
      definition: 'Định nghĩa',
      theorem: 'Định lí & Hệ quả',
      formula: 'Công thức Vàng',
      example: 'Thí dụ minh họa',
      tip: 'Lưu ý & Bẫy thi',
      table: 'Bảng tổng hợp'
    };
    const label = typeMap[blk.type] || typeMap.definition;
    let bodyInner = '';
    if (blk.content) bodyInner += '<div>' + blk.content + '</div>';

    if (blk.type === 'table' && blk.headers && blk.rows) {
      bodyInner += '<table class="math-table"><thead><tr>';
      blk.headers.forEach(function (hd) { bodyInner += '<th>' + hd + '</th>'; });
      bodyInner += '</tr></thead><tbody>';
      blk.rows.forEach(function (r) {
        bodyInner += '<tr>';
        r.forEach(function (cell) { bodyInner += '<td>' + cell + '</td>'; });
        bodyInner += '</tr>';
      });
      bodyInner += '</tbody></table>';
    }

    if (blk.steps && blk.steps.length) {
      bodyInner += '<ol style="margin:10px 0 0;padding-left:20px;display:grid;gap:6px">';
      blk.steps.forEach(function (st) { bodyInner += '<li>' + st + '</li>'; });
      bodyInner += '</ol>';
    }

    if (blk.proof) {
      bodyInner += '<details class="collapsible-box"><summary>' + App.icon('chevronDown', 14) + '<span>Xem chứng minh chi tiết</span></summary><div class="collapsible-content">' + blk.proof + '</div></details>';
    }

    let h = '<div class="t-block t-block-' + escapeHtml(blk.type || 'definition') + '">';
    if (blk.type === 'example') {
      h += '  <details class="example-collapse">';
      h += '    <summary class="t-block-head" style="margin-bottom:0;cursor:pointer">';
      h += '      <span class="t-block-type-label">' + label + '</span>';
      h += '      <h3 class="t-block-title" style="flex:1">' + blk.title + '</h3>';
      h += '      <span style="color:var(--text-muted);display:inline-flex">' + App.icon('chevronDown', 15) + '</span>';
      h += '    </summary>';
      h += '    <div class="t-block-body" style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--border-subtle)">' + bodyInner + '</div>';
      h += '  </details>';
    } else {
      h += '  <div class="t-block-head">';
      h += '    <span class="t-block-type-label">' + label + '</span>';
      h += '    <h3 class="t-block-title">' + blk.title + '</h3>';
      h += '  </div>';
      h += '  <div class="t-block-body">' + bodyInner + '</div>';
    }
    h += '</div>';
    return h;
  }

  /* ---------- VIEW 5: Quiz Engine ---------- */
  let quizSession = null;

  function renderQuizView(stage, opts) {
    const bank = App.QUIZ_BANK || [];
    if (opts && opts.section && opts.autoStart) {
      const pool = bank
        .filter(function (q) { return q.section === opts.section; })
        .slice()
        .sort(function () { return Math.random() - 0.5; });
      if (pool.length) {
        quizSession = {
          questions: pool,
          answers: new Array(pool.length).fill(null),
          recorded: {},
          index: 0,
          mode: 'practice',
          finished: false
        };
        renderQuizActive(stage);
        return;
      }
    }
    if (!quizSession || (opts && opts.reset)) {
      const initCh = (opts && opts.chapter) ? String(opts.chapter) : 'all';
      const initSec = (opts && opts.section) ? String(opts.section) : 'all';
      renderQuizLobby(stage, bank, initCh, initSec);
    } else {
      renderQuizActive(stage);
    }
  }

  function renderQuizLobby(stage, bank, initCh, initSec) {
    const ch1Count = bank.filter(function (q) { return q.chapter === 1; }).length;
    const ch2Count = bank.filter(function (q) { return q.chapter === 2; }).length;
    const allSecs = getAllSections();
    let html = '<div class="glass-card" style="max-width:860px;margin:0 auto">';
    html += '  <span class="tag tag-amber">Ngân hàng ' + bank.length + ' câu chuẩn đề thi</span>';
    html += '  <h2 style="margin:10px 0 6px;font-family:var(--font-display)">Thiết lập Phiên Trắc nghiệm</h2>';
    html += '  <p style="margin:0 0 22px;color:var(--text-secondary);font-size:0.92rem">Chương I có ' + ch1Count + ' câu, Chương II có ' + ch2Count + ' câu. Lọc theo chương hoặc chọn từng bài cụ thể (§1.1–§2.10).</p>';
    html += '  <div class="quiz-setup-grid">';
    html += '    <div class="control-group"><label>Phạm vi chương</label><select id="qz-chapter" class="search-box">';
    html += '      <option value="all" ' + (initCh === 'all' ? 'selected' : '') + '>Cả Chương I &amp; Chương II (' + bank.length + ' câu)</option>';
    html += '      <option value="1" ' + (initCh === '1' ? 'selected' : '') + '>Chỉ Chương I: Afin (' + ch1Count + ' câu)</option>';
    html += '      <option value="2" ' + (initCh === '2' ? 'selected' : '') + '>Chỉ Chương II: Ơclit (' + ch2Count + ' câu)</option>';
    html += '    </select></div>';
    html += '    <div class="control-group"><label>Lọc theo từng bài</label><select id="qz-section" class="search-box">';
    html += '      <option value="all">Tất cả 18 bài</option>';
    allSecs.forEach(function (s) {
      const cnt = bank.filter(function (q) { return q.section === s.id; }).length;
      html += '      <option value="' + escapeHtml(s.id) + '" ' + (initSec === s.id ? 'selected' : '') + '>' + escapeHtml(s.code + ' ' + App.plainMathText(s.title)) + ' (' + cnt + ' câu)</option>';
    });
    html += '    </select></div>';
    html += '    <div class="control-group"><label>Độ khó</label><select id="qz-diff" class="search-box">';
    html += '      <option value="all">Tất cả mức độ</option>';
    html += '      <option value="easy">Nhận biết (Cơ bản)</option>';
    html += '      <option value="medium">Thông hiểu (Vận dụng thấp)</option>';
    html += '      <option value="hard">Vận dụng cao (Đề thi)</option>';
    html += '    </select></div>';
    html += '    <div class="control-group"><label>Số lượng câu hỏi</label><select id="qz-count" class="search-box">';
    html += '      <option value="10">10 câu nhanh</option>';
    html += '      <option value="20" selected>20 câu tiêu chuẩn</option>';
    html += '      <option value="30">30 câu ôn thi</option>';
    html += '      <option value="50">50 câu tổng lực</option>';
    html += '      <option value="999">Toàn bộ câu phù hợp</option>';
    html += '    </select></div>';
    html += '    <div class="control-group"><label>Chế độ</label><select id="qz-mode" class="search-box">';
    html += '      <option value="practice">Luyện tập (Xem giải thích ngay)</option>';
    html += '      <option value="test">Kiểm tra (Chấm điểm cuối giờ)</option>';
    html += '    </select></div>';
    html += '  </div>';
    html += '  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">';
    html += '    <button class="btn btn-primary" id="qz-start-btn">' + App.icon('play', 15) + '<span>Bắt đầu làm bài</span></button>';
    html += '    <button class="btn" id="qz-real-exam-btn">' + App.icon('shield', 15) + '<span>Vào Phòng thi Trắc nghiệm 45 phút (như thi thật)</span></button>';
    html += '  </div>';
    html += '</div>';
    stage.innerHTML = html;

    const realExamBtn = document.getElementById('qz-real-exam-btn');
    if (realExamBtn) {
      realExamBtn.addEventListener('click', function () {
        if (App.SoundFX) App.SoundFX.play('click');
        navigate('exams', { examId: (App.ExamRoom && App.ExamRoom.MCQ_EXAM_ID) || 'exam-mcq-30' });
      });
    }

    document.getElementById('qz-start-btn').addEventListener('click', function () {
      const chVal = document.getElementById('qz-chapter').value;
      const secVal = document.getElementById('qz-section').value;
      const diffVal = document.getElementById('qz-diff').value;
      const cntVal = Number(document.getElementById('qz-count').value);
      const modeVal = document.getElementById('qz-mode').value;

      let pool = bank.filter(function (q) {
        if (secVal !== 'all' && q.section !== secVal) return false;
        if (secVal === 'all' && chVal !== 'all' && String(q.chapter) !== chVal) return false;
        if (diffVal !== 'all' && q.difficulty !== diffVal) return false;
        return true;
      });
      pool = pool.slice().sort(function () { return Math.random() - 0.5; }).slice(0, cntVal);
      if (!pool.length) {
        showToast('Không có câu hỏi khớp bộ lọc, hãy chọn "Tất cả mức độ".', 'warn');
        return;
      }
      quizSession = {
        questions: pool,
        answers: new Array(pool.length).fill(null),
        recorded: {},
        index: 0,
        mode: modeVal,
        finished: false
      };
      renderQuizActive(stage);
      App.renderMath(stage);
    });
  }

  function renderQuizActive(stage) {
    if (quizSession.finished) {
      renderQuizSummary(stage);
      return;
    }
    const q = quizSession.questions[quizSession.index];
    const chosen = quizSession.answers[quizSession.index];
    const reveal = quizSession.mode === 'practice' && chosen !== null;
    const letters = ['A', 'B', 'C', 'D'];
    const diffLabel = q.difficulty === 'easy' ? 'Nhận biết' : (q.difficulty === 'medium' ? 'Thông hiểu' : 'Vận dụng');

    let html = '<div class="glass-card" style="max-width:880px;margin:0 auto">';
    html += '  <div class="game-hud">';
    html += '    <div class="hud-stat"><span>Câu hỏi</span><strong>' + (quizSession.index + 1) + ' / ' + quizSession.questions.length + '</strong></div>';
    html += '    <div class="hud-stat"><span>Phạm vi</span><strong>Ch.' + q.chapter + ' · ' + escapeHtml(q.section || '') + ' (' + diffLabel + ')</strong></div>';
    html += '    <div style="display:flex;gap:8px">';
    html += '      <button class="btn btn-sm btn-ghost" id="qz-exit-btn">Thoát</button>';
    html += '      <button class="btn btn-sm btn-emerald" id="qz-submit-all-btn">Nộp bài</button>';
    html += '    </div>';
    html += '  </div>';

    html += '  <div style="font-size:1.02rem;font-weight:600;margin-bottom:18px;line-height:1.68">' + q.question + '</div>';
    html += '  <div>';
    q.options.forEach(function (opt, i) {
      let cls = 'option-btn';
      if (reveal) {
        if (i === q.answerIndex) cls += ' correct';
        else if (i === chosen) cls += ' wrong';
      } else if (i === chosen) {
        cls += ' selected';
      }
      html += '<button class="' + cls + '" data-opt-idx="' + i + '" ' + (reveal ? 'disabled' : '') + '>';
      html += '  <span class="option-letter">' + letters[i] + '</span>';
      html += '  <span>' + opt + '</span>';
      html += '</button>';
    });
    html += '  </div>';

    if (reveal) {
      const ok = chosen === q.answerIndex;
      html += '<div class="readout-box" style="margin-top:14px;border-color:' + (ok ? 'var(--emerald-border)' : 'var(--rose-border)') + '">';
      html += '  <strong style="color:' + (ok ? 'var(--emerald)' : 'var(--rose)') + '">' + (ok ? 'Chính xác' : 'Chưa chính xác — Đáp án đúng là ' + letters[q.answerIndex]) + '</strong>';
      html += '  <p style="margin:6px 0 0;color:var(--text-secondary)">' + q.explanation + '</p>';
      html += '</div>';
    }

    html += '  <div class="article-footer-nav">';
    html += '    <button class="btn btn-sm" id="qz-prev-btn" ' + (quizSession.index === 0 ? 'disabled' : '') + '>' + App.icon('chevronLeft', 14) + '<span>Câu trước</span></button>';
    html += '    <div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center">';
    quizSession.questions.forEach(function (_, idx) {
      const ans = quizSession.answers[idx];
      let cls = 'ex-step-dot';
      if (idx === quizSession.index) cls += ' active';
      else if (ans !== null) cls += ' done';
      html += '<button class="' + cls + '" data-jump-q="' + idx + '">' + (idx + 1) + '</button>';
    });
    html += '    </div>';
    if (quizSession.index < quizSession.questions.length - 1) {
      html += '<button class="btn btn-sm btn-primary" id="qz-next-btn"><span>Câu tiếp</span>' + App.icon('chevronRight', 14) + '</button>';
    } else {
      html += '<button class="btn btn-sm btn-emerald" id="qz-finish-btn"><span>Hoàn thành</span>' + App.icon('check', 14) + '</button>';
    }
    html += '  </div>';
    html += '</div>';
    stage.innerHTML = html;

    stage.querySelectorAll('[data-opt-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.dataset.optIdx);
        quizSession.answers[quizSession.index] = idx;
        if (quizSession.mode === 'practice') {
          const isOk = idx === q.answerIndex;
          if (isOk) App.addXP(5, 'Trả lời đúng trắc nghiệm');
          else if (App.SoundFX) App.SoundFX.play('wrong');
          if (!quizSession.recorded[quizSession.index]) {
            quizSession.recorded[quizSession.index] = true;
            if (App.SmartStudy && typeof App.SmartStudy.recordQuizAttempt === 'function') {
              App.SmartStudy.recordQuizAttempt(q, isOk);
            }
          }
        }
        renderQuizActive(stage);
        App.renderMath(stage);
      });
    });

    stage.querySelectorAll('[data-jump-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quizSession.index = Number(btn.dataset.jumpQ);
        renderQuizActive(stage);
        App.renderMath(stage);
      });
    });

    const prevBtn = document.getElementById('qz-prev-btn');
    if (prevBtn) prevBtn.addEventListener('click', function () { quizSession.index--; renderQuizActive(stage); App.renderMath(stage); });
    const nextBtn = document.getElementById('qz-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', function () { quizSession.index++; renderQuizActive(stage); App.renderMath(stage); });
    const finBtn = document.getElementById('qz-finish-btn');
    if (finBtn) finBtn.addEventListener('click', finishQuiz);
    const subTop = document.getElementById('qz-submit-all-btn');
    if (subTop) subTop.addEventListener('click', finishQuiz);
    document.getElementById('qz-exit-btn').addEventListener('click', function () {
      quizSession = null;
      renderQuizView(stage);
    });

    function finishQuiz() {
      quizSession.finished = true;
      let correct = 0;
      quizSession.questions.forEach(function (item, idx) {
        const ans = quizSession.answers[idx];
        const isOk = ans === item.answerIndex;
        if (isOk) correct++;
        if (ans !== null && !quizSession.recorded[idx]) {
          quizSession.recorded[idx] = true;
          if (App.SmartStudy && typeof App.SmartStudy.recordQuizAttempt === 'function') {
            App.SmartStudy.recordQuizAttempt(item, isOk);
          }
        }
      });
      const pct = Math.round((correct / quizSession.questions.length) * 100);
      state.quizzesTaken++;
      if (pct > state.bestQuizPct) state.bestQuizPct = pct;
      saveState();
      if (pct >= 80) App.unlockBadge('quiz_ace');
      App.addXP(correct * 5 + 15, 'Hoàn thành bài trắc nghiệm (' + pct + '%)');
      renderQuizSummary(stage);
      App.renderMath(stage);
    }
  }

  function renderQuizSummary(stage) {
    const letters = ['A', 'B', 'C', 'D'];
    let correct = 0;
    quizSession.questions.forEach(function (q, i) {
      if (quizSession.answers[i] === q.answerIndex) correct++;
    });
    const pct = Math.round((correct / quizSession.questions.length) * 100);

    let html = '<div class="glass-card" style="max-width:880px;margin:0 auto">';
    html += '  <div style="text-align:center;padding:12px 0 24px;border-bottom:1px solid var(--border-subtle)">';
    html += '    <span class="tag ' + (pct >= 80 ? 'tag-emerald' : 'tag-amber') + '">Kết quả Phiên Trắc nghiệm</span>';
    html += '    <h2 style="font-family:var(--font-display);font-size:2rem;margin:10px 0 4px">' + correct + ' / ' + quizSession.questions.length + ' câu đúng (' + pct + '%)</h2>';
    html += '    <div style="display:flex;justify-content:center;gap:10px;margin-top:16px">';
    html += '      <button class="btn btn-primary" id="qz-retry-btn">' + App.icon('refresh', 14) + '<span>Làm bài mới</span></button>';
    html += '      <button class="btn" id="qz-back-dash">' + App.icon('chevronLeft', 14) + '<span>Về Tổng quan</span></button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <h3 style="margin:20px 0 12px;font-size:1rem">Chi tiết từng câu</h3>';
    quizSession.questions.forEach(function (q, i) {
      const ans = quizSession.answers[i];
      const ok = ans === q.answerIndex;
      html += '<div class="t-block ' + (ok ? 't-block-example' : 't-block-tip') + '" style="margin-bottom:12px">';
      html += '  <div style="font-weight:600;margin-bottom:6px">Câu ' + (i + 1) + ': ' + q.question + '</div>';
      html += '  <div style="font-size:0.85rem;margin-bottom:6px">Bạn chọn: <strong>' + (ans === null ? 'Bỏ trống' : letters[ans]) + '</strong> · Đáp án đúng: <strong style="color:var(--emerald)">' + letters[q.answerIndex] + '. ' + q.options[q.answerIndex] + '</strong></div>';
      html += '  <div style="font-size:0.85rem;color:var(--text-secondary)">' + q.explanation + '</div>';
      html += '</div>';
    });
    html += '</div>';
    stage.innerHTML = html;

    document.getElementById('qz-retry-btn').addEventListener('click', function () {
      quizSession = null;
      renderQuizView(stage);
    });
    document.getElementById('qz-back-dash').addEventListener('click', function () { navigate('dashboard'); });
  }

  /* ---------- VIEW 6: Exams (Authentic University Examination Hall) ---------- */
  function renderExamsView(stage, opts) {
    if (App.ExamRoom && typeof App.ExamRoom.mount === 'function') {
      stage.innerHTML = '<div id="exam-room-mount-root"></div>';
      App.ExamRoom.mount(document.getElementById('exam-room-mount-root'), opts || {});
      return;
    }
    stage.innerHTML = '<div class="glass-card">Đang tải Phòng Thi Thử Thực Tế...</div>';
  }

  function formatClock(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* ---------- Cheat Sheet Drawer ---------- */
  const CHEATSHEET_CONTENT = {
    ch1: [
      { title: '1. Tiêu chuẩn n+1 điểm độc lập', body: 'Trong $\\mathbb{A}^n$, $n+1$ điểm $B_0, B_1, \\dots, B_n$ độc lập $\\iff \\det\\begin{pmatrix} b_{01} & \\dots & b_{0n} & 1 \\\\ \\vdots & & \\vdots & \\vdots \\\\ b_{n1} & \\dots & b_{nn} & 1 \\end{pmatrix} \\neq 0$.' },
      { title: '2. Công thức Đổi mục tiêu Afin', body: '$$[x] = C^*[x\'] + [a_0] \\iff [x\'] = (C^*)^{-1}[x] - (C^*)^{-1}[a_0]$$ với $C$ là ma trận chuyển cơ sở (dòng là tọa độ $\\overrightarrow{E_0 E\'_i}$), $C^*$ là chuyển vị của $C$.' },
      { title: '3. Số chiều Tổng & Giao hai phẳng', body: 'Cắt nhau: $\\dim(\\alpha+\\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha\\cap\\beta)$.<br>Không cắt: $\\dim(\\alpha+\\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha}\\cap\\vec{\\beta}) + 1$.' },
      { title: '4. Tâm tỉ cự & Đơn hình', body: '$\\sum \\lambda_i \\overrightarrow{GP_i} = \\vec{0} \\iff \\overrightarrow{OG} = \\frac{\\sum \\lambda_i \\overrightarrow{OP_i}}{\\sum \\lambda_i}$ ($\\sum \\lambda_i \\neq 0$).<br>Đơn hình $m$-chiều: $\\sum_{i=0}^m t_i = 1,\\; t_i \\ge 0$.' },
      { title: '5. Tỉ số đơn 3 điểm thẳng hàng', body: '$k = (MPQ) \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$ ($k \\neq 1$). Trung điểm: $(MPQ) = -1$.' },
      { title: '6. Phép biến đổi Afin', body: '$$[x\'] = B[x] + [b],\\quad \\det B \\neq 0.$$ Bảo tồn thẳng hàng, song song, tỉ số đơn, trung điểm, đơn hình.' },
      { title: '7. Siêu mặt bậc hai $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$', body: 'Tâm: $A[x] + [a] = 0$ (có tâm duy nhất $\\iff \\det A \\neq 0$).<br>Phương tiệm cận: $[c]^*A[c] = 0$ ($\\vec{c} \\neq \\vec{0}$).<br>Siêu phẳng kính liên hợp phương $\\vec{c}$: $[c]^*(A[x] + [a]) = 0$.' }
    ],
    ch2: [
      { title: '1. Khoảng cách & Góc trong $\\mathbb{E}^n$', body: '$d(M,N) = \\sqrt{\\sum_{i=1}^n (y_i - x_i)^2}$.<br>Điểm đến siêu phẳng $\\alpha$: $d(I,\\alpha) = \\frac{|\\sum a_i x_i^0 + a_0|}{\\sqrt{\\sum a_i^2}}$.' },
      { title: '2. Khoảng cách điểm đến $m$-phẳng bất kì (VD: $\\mathbb{E}^4$)', body: 'Lập phẳng $\\beta$ đi qua $M$ và <strong>bù vuông góc</strong> với $\\alpha$ (nhận các vectơ pháp tuyến $\\vec{n}_1, \\dots, \\vec{n}_{n-m}$ của $\\alpha$ làm cơ sở phương). Tìm giao điểm $M_0 = \\alpha \\cap \\beta \\implies d(M,\\alpha) = |\\overrightarrow{MM_0}|$.' },
      { title: '3. Khoảng cách 2 đường chéo nhau trong $\\mathbb{E}^3$', body: '$$d(\\Delta_1, \\Delta_2) = \\frac{|(\\vec{a}_1, \\vec{a}_2, \\overrightarrow{M_1 M_2})|}{|\\vec{a}_1 \\wedge \\vec{a}_2|}$$' },
      { title: '4. Phép Đẳng cự / Dời hình ($[x\'] = A[x] + [b]$)', body: '$A$ trực giao ($A^*A = I$), $\\det A = \\pm 1$.<br>$\\det A = +1$: Loại 1 (Thuận — Tịnh tiến / Quay).<br>$\\det A = -1$: Loại 2 (Nghịch — Đối xứng trục / Trượt).' },
      { title: '5. Siêu cầu & Phương tích', body: 'Siêu cầu $\\sum x_i^2 + 2\\sum a_i x_i + a_0 = 0$ có tâm $I(-a_1,\\dots,-a_n)$, bán kính $R = \\sqrt{\\sum a_i^2 - a_0}$.<br>Phương tích: $\\mathscr{P}(M_0)/(S) = f(x_1^0,\\dots,x_n^0) = \\overline{M_0 M_1}\\cdot\\overline{M_0 M_2}$.<br>Siêu phẳng đẳng phương: $f_1(x) - f_2(x) = 0$.' }
    ],
    invariants: [
      { title: 'Hình học Afin ($\\mathcal{A}^n$)', body: 'Bảo tồn: thẳng hàng, đồng quy, song song, cắt nhau, chéo nhau, tỉ số đơn $(ABC)$, trung điểm, trọng tâm, đơn hình, hình bình hành, $m$-phẳng, tâm & tiệm cận đường bậc hai.' },
      { title: 'Hình học Đồng dạng ($\\mathcal{S}^n$)', body: 'Có mọi bất biến Afin + thêm: <strong>tỉ số độ dài hai đoạn thẳng</strong>, <strong>số đo góc</strong>, tính vuông góc, tam giác đều, hình vuông, đường tròn, đường cao, phân giác, trung trực.' },
      { title: 'Hình học Ơclit ($\\mathcal{D}^n$)', body: 'Có mọi bất biến Đồng dạng + thêm: <strong>độ dài đoạn thẳng $d(M,N)$</strong>, khoảng cách hai phẳng, chu vi, diện tích, thể tích, đường tròn bán kính $R$.<br>Quan hệ bao hàm: $\\mathcal{D}^n \\subset \\mathcal{S}^n \\subset \\mathcal{A}^n$.' }
    ]
  };

  function renderCheatSheet(tabKey) {
    const body = document.getElementById('cheatsheet-body');
    if (!body) return;
    const list = CHEATSHEET_CONTENT[tabKey] || CHEATSHEET_CONTENT.ch1;
    let html = '';
    list.forEach(function (item) {
      html += '<div class="t-block t-block-formula" style="margin-bottom:12px">';
      html += '  <h4 style="margin:0 0 6px;font-size:0.93rem">' + item.title + '</h4>';
      html += '  <div style="font-size:0.86rem;color:var(--text-secondary)">' + item.body + '</div>';
      html += '</div>';
    });
    body.innerHTML = html;
    App.renderMath(body);
  }

  /* ---------- AI Agent Team Blueprint Modal ---------- */
  function renderAITeamModal() {
    const body = document.getElementById('ai-team-body');
    if (!body) return;
    body.innerHTML =
      '<p style="margin-top:0;color:var(--text-secondary);font-size:0.9rem">Ứng dụng được thiết kế theo kiến trúc <strong>Multi-Agent System (1 Team Leader + 4 Specialized Agents)</strong> làm việc song song với hợp đồng dữ liệu chặt chẽ, kiểm định toán học và QA trực quan:</p>' +
      '<div class="t-block t-block-formula" style="margin-bottom:14px">' +
      '  <strong>Team Leader (Lead Orchestrator)</strong> — Điều phối kiến trúc không phụ thuộc thư viện nặng, thiết kế hệ thống <code>window.AfinApp</code>, tối ưu 60–240Hz cho Vở ghi &amp; Giấy thi viết tay và kiểm định phát hành.' +
      '</div>' +
      '<div class="agent-grid">' +
      '  <div class="agent-card"><span class="tag tag-cyan">ContentArchitect</span><h4 style="margin:8px 0 6px">18 Bài Tự học &amp; 493 Slide PPT</h4><p style="margin:0;font-size:0.82rem;color:var(--text-muted)">Biên soạn 18 chuyên đề sách Nguyễn Mộng Hy, 60 thẻ chứng minh định lí, sơ đồ tư duy và tích hợp 10 bộ slide bài giảng.</p></div>' +
      '  <div class="agent-card"><span class="tag tag-rose">ExamMaster</span><h4 style="margin:8px 0 6px">17 Đề thi, 51 Azota &amp; 346 Bài tập</h4><p style="margin:0;font-size:0.82rem;color:var(--text-muted)">Xây dựng 8 đề chuẩn cấu trúc 2025, 8 đề bám sát ảnh Đề minh họa, 1 đề CBT OMR, 51 bài Azota và 176 câu trắc nghiệm.</p></div>' +
      '  <div class="agent-card"><span class="tag tag-amber">VisualLabEngineer</span><h4 style="margin:8px 0 6px">13 Mô hình 3D &amp; Vở Viết Tay</h4><p style="margin:0;font-size:0.82rem;color:var(--text-muted)">Phát triển 13 mô hình 3D Blinn-Phong, 4 phòng Lab, chế độ chiếu đôi PPT 1/4·1/4·1/2 và bàn giấy sáng/kem/tối tốc độ cao.</p></div>' +
      '  <div class="agent-card"><span class="tag tag-violet">GameActivityDev</span><h4 style="margin:8px 0 6px">5 Mini-Games &amp; Giáng Sinh</h4><p style="margin:0;font-size:0.82rem;color:var(--text-muted)">Xây dựng 5 trò chơi tương tác, vòng quay Noel, hộp nhạc celesta offline, bầu trời Bắc Cực Quang &amp; chế độ Giảm lag (N).</p></div>' +
      '</div>';
  }

  /* ---------- Keyboard Shortcuts (?) & Full Study Backup/Restore Modal ---------- */
  function collectBackupPayload() {
    const data = {};
    let totalChars = 0;
    let keyCount = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf('afin_') === 0) {
          const val = localStorage.getItem(k);
          data[k] = val;
          totalChars += (k.length + (val ? val.length : 0));
          keyCount++;
        }
      }
    } catch (e) {}
    return {
      app: 'afin-mastery-web',
      version: 2,
      exportedAt: new Date().toISOString(),
      keyCount: keyCount,
      approxKB: Math.max(1, Math.round((totalChars * 2) / 1024)),
      storage: data
    };
  }

  function renderShortcutsBackupModal() {
    const body = document.getElementById('shortcuts-modal-body');
    if (!body) return;
    const snap = collectBackupPayload();
    const shortcuts = [
      ['V', 'Bật / Tắt Vở ghi (tự chia 1/4·1/4·1/2 khi đang chiếu PPT)'],
      ['M', 'Mở thẳng Vở ghi toàn màn hình (nhấn lại M để đóng / thu về)'],
      ['H', 'Ẩn / Hiện toàn bộ thanh công cụ trong Vở ghi'],
      ['N', 'Bật / Tắt chế độ Giảm lag (tắt hiệu ứng nặng để viết siêu mượt)'],
      ['F', 'Phóng / Thoát toàn màn hình khi đang xem Slide PPT'],
      ['E / B', 'Chuyển nhanh sang Gôm xóa (E) hoặc quay về Bút mực (B)'],
      ['Ctrl + Z / Y', 'Hoàn tác / Làm lại nét viết tay trên Vở ghi & Giấy thi'],
      ['Ctrl + K  hoặc  /', 'Tìm kiếm nhanh bài học, slide, công thức, bài Azota, đề thi'],
      ['← / →', 'Lật trang Slide PPT (lật 2 trang một lượt khi chia đôi vở)'],
      ['Alt + ← / →', 'Chuyển nhanh Bài trước / Bài tiếp trong Bàn làm bài tập'],
      ['Alt + S / Alt + Z', 'Mở Bảng nháp hình học nhanh / Chế độ Zen ẩn thanh bên'],
      ['?', 'Mở nhanh bảng Phím tắt & Sao lưu dữ liệu này']
    ];

    let h = '<div class="sc-grid">';
    shortcuts.forEach(function (it) {
      h += '<div class="sc-row"><kbd class="sc-kbd">' + escapeHtml(it[0]) + '</kbd><span>' + escapeHtml(it[1]) + '</span></div>';
    });
    h += '</div>';

    h += '<div class="backup-card">';
    h += '  <div class="backup-info">';
    h += '    <h4>Sao lưu &amp; Khôi phục dữ liệu học tập (.json)</h4>';
    h += '    <p>Lưu an toàn toàn bộ <strong>Vở ghi viết tay</strong>, <strong>nháp Bài tập &amp; Đề thi</strong>, <strong>XP/Huy hiệu</strong>, <strong>Sổ lỗi sai</strong> và <strong>lịch sử điểm thi</strong> đang có trên trình duyệt (' + snap.keyCount + ' mục · ~' + snap.approxKB + ' KB).</p>';
    h += '  </div>';
    h += '  <div class="backup-actions">';
    h += '    <button type="button" class="btn btn-sm btn-primary" id="btn-export-backup">' + App.icon('fileText', 14) + '<span>Tải file Sao lưu (.json)</span></button>';
    h += '    <label class="btn btn-sm" for="inp-import-backup" style="cursor:pointer;margin:0">' + App.icon('refresh', 14) + '<span>Khôi phục từ file</span></label>';
    h += '    <input type="file" id="inp-import-backup" accept=".json,application/json" style="display:none" />';
    h += '  </div>';
    h += '</div>';

    body.innerHTML = h;

    const expBtn = document.getElementById('btn-export-backup');
    if (expBtn) {
      expBtn.addEventListener('click', function () {
        const payload = collectBackupPayload();
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const d = new Date();
        const stamp = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        const a = document.createElement('a');
        a.href = url;
        a.download = 'afin-noel-backup-' + stamp + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        showToast('Đã tải bản sao lưu dữ liệu học tập (.json)!');
      });
    }

    const impInp = document.getElementById('inp-import-backup');
    if (impInp) {
      impInp.addEventListener('change', function (ev) {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            const store = (parsed && parsed.storage && typeof parsed.storage === 'object') ? parsed.storage : null;
            if (!store) {
              showToast('File không đúng định dạng sao lưu Afin Noel!', 'warn');
              return;
            }
            let restored = 0;
            Object.keys(store).forEach(function (k) {
              if (k.indexOf('afin_') === 0 && typeof store[k] === 'string') {
                localStorage.setItem(k, store[k]);
                restored++;
              }
            });
            showToast('Đã khôi phục ' + restored + ' mục dữ liệu! Đang tải lại...');
            setTimeout(function () { window.location.reload(); }, 650);
          } catch (err) {
            showToast('Không thể đọc file JSON sao lưu!', 'warn');
          }
        };
        reader.readAsText(file, 'utf-8');
      });
    }
  }

  /* ---------- Exclusive Christmas Theme & Global Listeners ---------- */
  function applyTheme(theme, silent) {
    // Automatically migrate any legacy 'dark' / 'light' / 'minecraft' to flagship 'noel'
    const valid = (theme === 'snow') ? 'snow' : 'noel';
    state.theme = valid;
    document.documentElement.setAttribute('data-theme', valid);
    saveState();

    document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      const isAct = btn.dataset.setTheme === valid;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    const bTitle = document.getElementById('brand-title-text');
    const bSub = document.getElementById('brand-sub-text');
    if (bTitle) {
      bTitle.innerHTML = 'Afin <span class="accent-gold">Noel</span>';
    }
    if (bSub) {
      bSub.textContent = valid === 'snow' ? 'Tuyết Trắng · Hình Học' : 'Giáng Sinh · Hình Học';
    }

    updateGamificationUI();
    if (!silent) {
      if (App.SoundFX) App.SoundFX.play('click');
      window.dispatchEvent(new Event('resize'));
      if (currentView === 'dashboard') {
        const stage = document.getElementById('view-stage');
        if (stage) { renderDashboard(stage); App.renderMath(stage); }
      }
    }
  }
  App.setTheme = applyTheme;

  function init() {
    applyTheme(state.theme, true);
    updateGamificationUI();

    document.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (App.SoundFX) App.SoundFX.play('click');
        const target = btn.dataset.view;
        navigate(target, target === 'theory' ? { requestNativeFullscreen: true } : {});
      });
    });

    document.addEventListener('fullscreenchange', updateFsButtonState);
    document.addEventListener('webkitfullscreenchange', updateFsButtonState);

    const mobileOpen = document.getElementById('mobile-menu-btn');
    const mobileClose = document.getElementById('mobile-close-btn');
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (mobileOpen && sidebar && backdrop) {
      mobileOpen.addEventListener('click', function () {
        const isOpen = sidebar.classList.contains('open');
        sidebar.classList.toggle('open', !isOpen);
        backdrop.classList.toggle('open', !isOpen);
      });
      const closeMenu = function () {
        sidebar.classList.remove('open');
        backdrop.classList.remove('open');
      };
      if (mobileClose) mobileClose.addEventListener('click', closeMenu);
      backdrop.addEventListener('click', closeMenu);
    }

    document.querySelectorAll('[data-set-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.dataset.setTheme, false);
      });
    });

    if (App.SoundFX && typeof App.SoundFX.init === 'function') {
      App.SoundFX.init();
    }

    // Close lesson picker popover on outside click
    document.addEventListener('click', function () {
      if (lessonPickerOpen) {
        lessonPickerOpen = false;
        const pop = document.getElementById('lesson-popover');
        const tog = document.getElementById('lesson-picker-toggle');
        if (pop) pop.classList.remove('open');
        if (tog) tog.setAttribute('aria-expanded', 'false');
      }
    });

    // Cheat Sheet Drawer
    const csOverlay = document.getElementById('cheatsheet-overlay');
    const openCs = document.getElementById('open-cheatsheet-btn');
    const closeCs = document.getElementById('close-cheatsheet-btn');
    function openCheatSheet() {
      if (App.ExamRoom && typeof App.ExamRoom.isExamLocked === 'function' && App.ExamRoom.isExamLocked()) {
        showToast('Chế độ thi nghiêm túc đang khóa Sổ tay Công thức!', 'warn');
        return;
      }
      if (!csOverlay) return;
      csOverlay.classList.add('open');
      csOverlay.setAttribute('aria-hidden', 'false');
      renderCheatSheet('ch1');
    }
    function closeCheatSheet() {
      if (!csOverlay) return;
      csOverlay.classList.remove('open');
      csOverlay.setAttribute('aria-hidden', 'true');
    }
    if (openCs && csOverlay) {
      openCs.addEventListener('click', openCheatSheet);
    }
    if (closeCs && csOverlay) {
      closeCs.addEventListener('click', closeCheatSheet);
      csOverlay.addEventListener('click', function (e) { if (e.target === csOverlay) closeCheatSheet(); });
    }
    document.querySelectorAll('.drawer-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.drawer-tab').forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderCheatSheet(tab.dataset.csTab);
      });
    });

    // AI Team Modal
    const aiModal = document.getElementById('ai-team-modal');
    const openAi = document.getElementById('open-ai-team-btn');
    const closeAi = document.getElementById('close-ai-team-btn');
    function openAiModal() {
      if (!aiModal) return;
      renderAITeamModal();
      aiModal.classList.add('open');
      aiModal.setAttribute('aria-hidden', 'false');
    }
    function closeAiModal() {
      if (!aiModal) return;
      aiModal.classList.remove('open');
      aiModal.setAttribute('aria-hidden', 'true');
    }
    if (openAi && aiModal) {
      openAi.addEventListener('click', openAiModal);
    }
    if (closeAi && aiModal) {
      closeAi.addEventListener('click', closeAiModal);
      aiModal.addEventListener('click', function (e) { if (e.target === aiModal) closeAiModal(); });
    }

    // Shortcuts & Backup Modal (?)
    const scModal = document.getElementById('shortcuts-modal');
    const openSc = document.getElementById('open-shortcuts-btn');
    const closeSc = document.getElementById('close-shortcuts-btn');
    function openShortcutsModal() {
      if (App.ExamRoom && typeof App.ExamRoom.isExamLocked === 'function' && App.ExamRoom.isExamLocked()) return;
      if (!scModal) return;
      renderShortcutsBackupModal();
      scModal.classList.add('open');
      scModal.setAttribute('aria-hidden', 'false');
    }
    function closeShortcutsModal() {
      if (!scModal) return;
      scModal.classList.remove('open');
      scModal.setAttribute('aria-hidden', 'true');
    }
    App.openShortcutsBackupModal = openShortcutsModal;
    if (openSc && scModal) openSc.addEventListener('click', openShortcutsModal);
    if (closeSc && scModal) {
      closeSc.addEventListener('click', closeShortcutsModal);
      scModal.addEventListener('click', function (e) { if (e.target === scModal) closeShortcutsModal(); });
    }

    document.addEventListener('keydown', function (e) {
      const tgt = e.target;
      const tag = (tgt && tgt.tagName) ? tgt.tagName.toUpperCase() : '';
      const inEditable = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(tgt && tgt.isContentEditable);
      if (e.key === '?' && !inEditable && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        if (scModal && scModal.classList.contains('open')) closeShortcutsModal();
        else openShortcutsModal();
        return;
      }
      if (e.key === 'Escape') {
        if (scModal && scModal.classList.contains('open')) closeShortcutsModal();
        if (lessonPickerOpen) {
          lessonPickerOpen = false;
          const pop = document.getElementById('lesson-popover');
          const tog = document.getElementById('lesson-picker-toggle');
          if (pop) pop.classList.remove('open');
          if (tog) tog.setAttribute('aria-expanded', 'false');
        }
        if (aiModal && aiModal.classList.contains('open')) closeAiModal();
        if (csOverlay && csOverlay.classList.contains('open')) closeCheatSheet();
        if (sidebar && sidebar.classList.contains('open')) {
          sidebar.classList.remove('open');
          if (backdrop) backdrop.classList.remove('open');
        }
      }
    });

    if (App.SmartStudy && typeof App.SmartStudy.init === 'function') {
      App.SmartStudy.init();
    }
    if (App.FunStudio && typeof App.FunStudio.init === 'function') {
      App.FunStudio.init();
    }
    if (App.StudyNotebook && typeof App.StudyNotebook.init === 'function') {
      App.StudyNotebook.init();
    }
    navigate('dashboard');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
