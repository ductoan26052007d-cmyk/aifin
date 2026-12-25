/* =========================================================
   Smart Study Suite:
   1. Global Command Palette (Ctrl+K) with Vietnamese accent-insensitive search
   2. Auto-Captured Mistake Notebook + Notes + Active Retry Runner
   3. 18-Lesson Mastery Analytics + 6-Pillar SVG Radar + Heatmap
   Contract: window.AfinApp.SmartStudy
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const SMART_STORAGE_KEY = 'afin_smart_study_v1';
  const REVIEW_STORAGE_KEY = 'afin_lesson_review_v1';

  const LESSON_ORDER = [
    '1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8',
    '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9', '2.10'
  ];

  const RADAR_PILLARS = [
    { id: 'p1', label: 'Mục tiêu & Phẳng', lessons: ['1.1', '1.2', '1.3'] },
    { id: 'p2', label: 'Tâm tỉ cự & Đơn hình', lessons: ['1.4', '1.5'] },
    { id: 'p3', label: 'Biến đổi & Bất biến', lessons: ['1.6', '1.7'] },
    { id: 'p4', label: 'Vectơ & Khoảng cách Eⁿ', lessons: ['2.1', '2.2', '2.3', '2.4', '2.5'] },
    { id: 'p5', label: 'Dời hình & Đồng dạng', lessons: ['2.6', '2.7', '2.8'] },
    { id: 'p6', label: 'Bậc hai & Siêu cầu', lessons: ['1.8', '2.9', '2.10'] }
  ];

  function defaultSmartState() {
    return {
      mistakes: {},      // { [key]: { key, kind, itemId, lessonId, chapter, title, wrongCount, status, bookmarked, note, updatedAt } }
      sectionStats: {}   // { [lessonId]: { attempts: number, correct: number } }
    };
  }

  function loadSmartState() {
    try {
      const raw = localStorage.getItem(SMART_STORAGE_KEY);
      if (!raw) return defaultSmartState();
      const parsed = JSON.parse(raw);
      return {
        mistakes: parsed.mistakes && typeof parsed.mistakes === 'object' ? parsed.mistakes : {},
        sectionStats: parsed.sectionStats && typeof parsed.sectionStats === 'object' ? parsed.sectionStats : {}
      };
    } catch (e) {
      return defaultSmartState();
    }
  }

  let smartState = loadSmartState();
  function saveSmartState() {
    try {
      localStorage.setItem(SMART_STORAGE_KEY, JSON.stringify(smartState));
    } catch (e) { /* ignore storage quota */ }
  }

  function loadReviewSnapshot() {
    try {
      const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
      if (!raw) return { checklists: {}, quizBest: {} };
      const parsed = JSON.parse(raw);
      return {
        checklists: parsed.checklists || {},
        quizBest: parsed.quizBest || {}
      };
    } catch (e) {
      return { checklists: {}, quizBest: {} };
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&amp;/g, '&')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function icon(name, size) {
    if (App && typeof App.icon === 'function') return App.icon(name, size);
    return '';
  }

  function normalizeVi(str) {
    return String(str == null ? '' : str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s.]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stripHtml(str) {
    return String(str == null ? '' : str)
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function chapterFromLesson(lessonId) {
    return String(lessonId || '').indexOf('2.') === 0 ? 2 : 1;
  }

  /* =========================================================
     1. GLOBAL SEARCH / COMMAND PALETTE (Ctrl+K)
     ========================================================= */
  let cmdkIndex = null;
  let cmdkOpen = false;
  let cmdkCategory = 'all';
  let cmdkQuery = '';
  let cmdkSelectedIdx = 0;
  let cmdkInitialized = false;

  function buildSearchIndex() {
    const items = [];
    const ch1 = (App.CHAPTER1 && App.CHAPTER1.sections) || [];
    const ch2 = (App.CHAPTER2 && App.CHAPTER2.sections) || [];

    ch1.concat(ch2).forEach(function (sec) {
      const chNum = chapterFromLesson(sec.id);
      const secText = sec.code + ' ' + sec.title + ' ' + stripHtml(sec.summary || '') + ' ' + (sec.keyTakeaways || []).join(' ');
      items.push({
        id: 'sec-' + sec.id,
        cat: 'theory',
        catLabel: 'Giáo trình',
        title: sec.code + ' — ' + sec.title,
        subtitle: 'Chương ' + (chNum === 1 ? 'I' : 'II') + ' · Lý thuyết & Mô hình 3D',
        searchKey: normalizeVi(secText + ' ' + sec.id),
        action: function () {
          App.navigate('theory', { chapter: chNum, sectionId: sec.id, tab: 'content' });
        }
      });

      (sec.blocks || []).forEach(function (blk, bIdx) {
        const isFormula = blk.type === 'formula' || blk.type === 'theorem';
        items.push({
          id: 'blk-' + sec.id + '-' + bIdx,
          cat: isFormula ? 'formula' : 'theory',
          catLabel: isFormula ? 'Công thức / Định lí' : 'Mục bài học',
          title: blk.title,
          subtitle: sec.code + ' · ' + sec.title,
          searchKey: normalizeVi(blk.title + ' ' + stripHtml(blk.content || '') + ' ' + sec.code + ' ' + sec.title),
          action: function () {
            App.navigate('theory', { chapter: chNum, sectionId: sec.id, tab: 'content' });
          }
        });
      });
    });

    const reviews = App.LESSON_REVIEWS || {};
    LESSON_ORDER.forEach(function (id) {
      const rv = reviews[id];
      if (!rv) return;
      (rv.coreFormulas || []).forEach(function (cf, cIdx) {
        items.push({
          id: 'cf-' + id + '-' + cIdx,
          cat: 'formula',
          catLabel: 'Công thức Vàng',
          title: cf.name,
          subtitle: rv.code + ' · ' + rv.title,
          searchKey: normalizeVi(cf.name + ' ' + stripHtml(cf.note || '') + ' ' + rv.code + ' ' + rv.title + ' ' + (rv.focusPoints || []).join(' ')),
          action: function () {
            App.navigate('review', { lessonId: id, tab: 'summary' });
          }
        });
      });
    });

    const m3dList = (App.Models3D && App.Models3D.LIST) || [];
    m3dList.forEach(function (m) {
      items.push({
        id: 'm3d-' + m.id,
        cat: 'model3d',
        catLabel: 'Mô hình 3D',
        title: m.title,
        subtitle: m.chapter + ' · ' + m.lessons,
        searchKey: normalizeVi(m.title + ' ' + m.shortTitle + ' ' + m.desc + ' ' + m.lessons + ' 3d mo hinh'),
        action: function () {
          App.navigate('models3d', { modelId: m.id });
        }
      });
    });

    const exMap = App.LESSON_EXERCISES || {};
    LESSON_ORDER.forEach(function (secId) {
      const chNum = chapterFromLesson(secId);
      const arr = exMap[secId] || [];
      arr.forEach(function (ex, idx) {
        items.push({
          id: 'ex-' + ex.id,
          cat: 'exercise',
          catLabel: 'Bài tập §' + secId,
          title: 'Bài ' + (idx + 1) + ' (§' + secId + '): ' + ex.title,
          subtitle: (ex.source || 'Củng cố') + ' · ' + (ex.level === 'basic' ? 'Cơ bản' : (ex.level === 'intermediate' ? 'Vận dụng' : 'Nâng cao')),
          searchKey: normalizeVi(ex.title + ' ' + stripHtml(ex.statement || '') + ' ' + secId + ' ' + (ex.source || '')),
          action: function () {
            App.navigate('theory', { chapter: chNum, sectionId: secId, tab: 'exercises', exerciseId: ex.id });
          }
        });
      });
    });

    const labs = [
      { id: 'affine', title: 'Lab 1: Biến đổi Afin A²', desc: 'Kéo tam giác biến đổi afin, shear, định thức det(B)' },
      { id: 'barycenter', title: 'Lab 2: Tâm tỉ cự & Đơn hình', desc: 'Trọng số lambda, tâm tỉ cự G, đoạn thẳng lồi' },
      { id: 'quadrics', title: 'Lab 3: Đường bậc hai & Mặt kẻ 3D', desc: 'Elip, Hyperbol, Parabol, Hyperboloit 1 tầng' },
      { id: 'euclid', title: 'Lab 4: Phép dời hình & Phương tích', desc: 'Tịnh tiến, quay, đối xứng trục, trục đẳng phương' }
    ];
    labs.forEach(function (lb) {
      items.push({
        id: 'lab-' + lb.id,
        cat: 'other',
        catLabel: 'Phòng Lab',
        title: lb.title,
        subtitle: lb.desc,
        searchKey: normalizeVi(lb.title + ' ' + lb.desc + ' phong lab'),
        action: function () { App.navigate('labs', { labId: lb.id }); }
      });
    });

    const games = [
      { id: 'invariants', title: 'Thợ Săn Bất Biến 60s', desc: 'Phân loại bất biến Afin, Đồng dạng, Ơclit' },
      { id: 'proofs', title: 'Lắp Ráp Chứng Minh', desc: 'Sắp xếp các bước chứng minh định lí' },
      { id: 'speedrun', title: 'Bác Sĩ Tọa Độ Speedrun', desc: 'Tính nhanh định thức, khoảng cách, phương tích' },
      { id: 'flashcards', title: 'Flashcards 3D SRS', desc: 'Ôn tập 36 thẻ nhớ công thức' }
    ];
    games.forEach(function (gm) {
      items.push({
        id: 'gm-' + gm.id,
        cat: 'other',
        catLabel: 'Mini-Game',
        title: gm.title,
        subtitle: gm.desc,
        searchKey: normalizeVi(gm.title + ' ' + gm.desc + ' game'),
        action: function () { App.navigate('games', { gameId: gm.id }); }
      });
    });

    // Index all 10 Lecture Slide PPT/PDF Decks (493 slides)
    (App.SLIDE_DECKS || []).forEach(function (dk) {
      const firstLesson = (Array.isArray(dk.lessons) && dk.lessons[0]) || (dk.chapter === 2 ? '2.1' : '1.1');
      items.push({
        id: 'sld-' + dk.id,
        cat: 'theory',
        catLabel: 'Slide PPT (' + dk.count + ' tr)',
        title: '[Slide Ch.' + (dk.chapter === 2 ? 'II' : 'I') + '] ' + dk.title,
        subtitle: (dk.sourceGroup || 'Bài giảng lớp') + ' · ' + dk.count + ' trang trình chiếu',
        searchKey: normalizeVi('slide ppt trinh chieu bai giang ' + dk.title + ' ' + (dk.lessons || []).join(' ')),
        action: function () {
          App.navigate('theory', { chapter: dk.chapter || 1, sectionId: firstLesson, tab: 'slides', deckId: dk.id });
        }
      });
    });

    // Index all 51 Azota Teacher & Mock Problems
    const azProbs = App.AZOTA_PROBLEMS || [];
    azProbs.forEach(function (p) {
      items.push({
        id: 'az-' + p.id,
        cat: 'exam',
        catLabel: 'Azota · §' + p.lessonId,
        title: p.code + ' — ' + p.title,
        subtitle: (p.source || 'Bài tập Azota') + (p.points ? ' · ' + p.points : ''),
        searchKey: normalizeVi('azota ' + p.code + ' ' + p.title + ' ' + stripHtml(p.statement || '') + ' ' + p.lessonId + ' ' + (p.source || '')),
        action: function () {
          App.navigate('azota', { setId: p.setId });
          setTimeout(function () {
            const setList = azProbs.filter(function (x) { return x.setId === p.setId; });
            const pIdx = setList.findIndex(function (x) { return x.id === p.id; });
            if (pIdx !== -1 && App.ExerciseStudio && typeof App.ExerciseStudio.open === 'function') {
              App.ExerciseStudio.open({ lessonId: 'azota', list: setList, index: pIdx });
            }
          }, 60);
        }
      });
    });

    (App.EXAMS || []).forEach(function (ex) {
      const isMh = ex.examTrack === 'azota-mh' || String(ex.id || '').indexOf('exam-azota-') === 0;
      items.push({
        id: 'exam-' + ex.id,
        cat: 'exam',
        catLabel: isMh ? 'Theo ảnh Đề MH' : 'Đề cấu trúc 2025',
        title: ex.title,
        subtitle: (ex.badge ? ex.badge + ' · ' : '') + (ex.source || 'Đề thi tự luận 90 phút · 10đ'),
        searchKey: normalizeVi(ex.title + ' ' + (ex.badge || '') + ' ' + (ex.description || '') + ' ' + (ex.source || '') + ' de thi 90 phut minh hoa 2025 azota'),
        action: function () { App.navigate('exams', { examId: ex.id, track: isMh ? 'azota-mh' : '2025' }); }
      });
    });

    items.push({
      id: 'exam-cbt-30',
      cat: 'exam',
      catLabel: 'Thi CBT · OMR',
      title: 'Đề Thi Thử Trắc Nghiệm Tổng Hợp Chương I & II (30 câu)',
      subtitle: 'Phòng thi CBT 45 phút với phiếu tô OMR & chấm điểm tức thì',
      searchKey: normalizeVi('de thi trac nghiem cbt omr 30 cau phong thi thu'),
      action: function () { App.navigate('exams', { examId: 'exam-mcq-30', track: 'cbt' }); }
    });

    items.push(
      {
        id: 'act-mistakes',
        cat: 'other',
        catLabel: 'Công cụ',
        title: 'Mở Sổ Lỗi Sai & Luyện lại ngay',
        subtitle: 'Xem lại câu làm sai tự động lưu và khắc phục',
        searchKey: normalizeVi('so loi sai mistake notebook on lai khac phuc'),
        action: function () { activeSmartTab = 'mistakes'; App.navigate('smart'); }
      },
      {
        id: 'act-analytics',
        cat: 'other',
        catLabel: 'Công cụ',
        title: 'Biểu đồ Điểm mạnh / Yếu 18 Chuyên đề',
        subtitle: 'Radar 6 trụ cột & Heatmap mức độ thành thạo',
        searchKey: normalizeVi('bieu do diem manh yeu radar heatmap phan tich 18 bai'),
        action: function () { activeSmartTab = 'analytics'; App.navigate('smart'); }
      },
      {
        id: 'act-cheatsheet',
        cat: 'other',
        catLabel: 'Công cụ',
        title: 'Mở Sổ tay Công thức Vàng nhanh',
        subtitle: 'Tra cứu tức thì công thức Ch.I, Ch.II & Bất biến',
        searchKey: normalizeVi('so tay cong thuc vang cheat sheet tra cuu'),
        action: function () {
          const btn = document.getElementById('open-cheatsheet-btn');
          if (btn) btn.click();
        }
      },
      {
        id: 'act-theme-noel',
        cat: 'other',
        catLabel: 'Giáng Sinh',
        title: 'Chế độ: Đêm Giáng Sinh (Rừng Thông & Ánh Sao)',
        subtitle: 'Không gian xanh thông sâu, vàng ánh sao & đỏ quả châu ấm áp',
        searchKey: normalizeVi('chu de giang sinh noel dem rung thong theme christmas'),
        action: function () {
          if (App.setTheme) App.setTheme('noel');
        }
      },
      {
        id: 'act-theme-snow',
        cat: 'other',
        catLabel: 'Giáng Sinh',
        title: 'Chế độ: Tuyết Trắng Giáng Sinh (Sáng Dịu Mắt)',
        subtitle: 'Không gian tuyết trắng tinh khôi, chữ xanh thông sắc nét ban ngày',
        searchKey: normalizeVi('chu de tuyet trang sang giang sinh snow day theme'),
        action: function () {
          if (App.setTheme) App.setTheme('snow');
        }
      },
      {
        id: 'act-toggle-snow',
        cat: 'other',
        catLabel: 'Giáng Sinh',
        title: 'Bật / Tắt hiệu ứng Tuyết rơi',
        subtitle: 'Điều chỉnh bông tuyết rơi nhẹ trên nền học viện Giáng Sinh',
        searchKey: normalizeVi('bat tat hieu ung tuyet roi snowfall giang sinh'),
        action: function () {
          if (App.FunStudio && App.FunStudio.toggleSnowfall) App.FunStudio.toggleSnowfall();
        }
      },
      {
        id: 'act-toggle-perf',
        cat: 'other',
        catLabel: 'Tối ưu (Phím N)',
        title: 'Bật / Tắt chế độ Giảm lag (Phím N)',
        subtitle: 'Tạm tắt hiệu ứng nền để viết tay & học siêu mượt trên mọi máy',
        searchKey: normalizeVi('giam lag muot toi uu hieu nang phim n perf mode'),
        action: function () {
          if (App.FunStudio && App.FunStudio.togglePerfMode) App.FunStudio.togglePerfMode();
        }
      },
      {
        id: 'act-open-nb',
        cat: 'other',
        catLabel: 'Vở ghi (Phím V / M)',
        title: 'Mở Vở ghi chép viết tay toàn màn hình (Phím M)',
        subtitle: 'Ghi bài như trên lớp · Phím V chia đôi, M toàn màn, H ẩn thanh',
        searchKey: normalizeVi('vo ghi chep viet tay toan man hinh phim v phim m notebook'),
        action: function () {
          if (App.StudyNotebook && App.StudyNotebook.toggleFullMode) App.StudyNotebook.toggleFullMode(true);
        }
      },
      {
        id: 'act-open-shortcuts',
        cat: 'other',
        catLabel: 'Tiện ích (Phím ?)',
        title: 'Bảng Phím tắt & Sao lưu / Khôi phục Dữ liệu Học tập',
        subtitle: 'Xem toàn bộ phím tắt nhanh & tải file .json sao lưu vở viết tay, tiến độ',
        searchKey: normalizeVi('phim tat sao luu khoi phuc du lieu backup export import json'),
        action: function () {
          if (typeof App.openShortcutsBackupModal === 'function') App.openShortcutsBackupModal();
        }
      }
    );

    cmdkIndex = items;
    return items;
  }

  function getCmdkMatches() {
    const idx = cmdkIndex || buildSearchIndex();
    const qNorm = normalizeVi(cmdkQuery);
    const tokens = qNorm ? qNorm.split(' ').filter(Boolean) : [];

    const filtered = idx.filter(function (item) {
      if (cmdkCategory !== 'all' && item.cat !== cmdkCategory) return false;
      if (!tokens.length) return true;
      return tokens.every(function (tok) { return item.searchKey.indexOf(tok) !== -1; });
    });

    if (tokens.length) {
      filtered.sort(function (a, b) {
        const aTitle = normalizeVi(a.title);
        const bTitle = normalizeVi(b.title);
        const aHit = aTitle.indexOf(qNorm) !== -1 ? 0 : 1;
        const bHit = bTitle.indexOf(qNorm) !== -1 ? 0 : 1;
        return aHit - bHit;
      });
    }
    return filtered.slice(0, 28);
  }

  function renderCmdkResults() {
    const resEl = document.getElementById('cmdk-results');
    if (!resEl) return;
    const matches = getCmdkMatches();
    if (cmdkSelectedIdx >= matches.length) cmdkSelectedIdx = Math.max(0, matches.length - 1);

    if (!matches.length) {
      resEl.innerHTML = '<div class="cmdk-empty">Không tìm thấy kết quả phù hợp. Thử gõ từ khóa ngắn hơn (ví dụ: <code>tỉ cự</code>, <code>bù vuông góc</code>, <code>2.4</code>, <code>đề 2026</code>).</div>';
      return;
    }

    const catIconMap = {
      theory: 'book',
      formula: 'sparkles',
      exam: 'fileText',
      model3d: 'cube',
      exercise: 'target',
      other: 'compass'
    };

    let html = '';
    matches.forEach(function (item, i) {
      html += '<button class="cmdk-item ' + (i === cmdkSelectedIdx ? 'active' : '') + '" data-cmdk-idx="' + i + '" type="button">';
      html += '  <span class="cmdk-item-icon">' + icon(catIconMap[item.cat] || 'compass', 15) + '</span>';
      html += '  <div class="cmdk-item-text">';
      html += '    <div class="cmdk-item-title">' + item.title + '</div>';
      html += '    <div class="cmdk-item-sub">' + escapeHtml(item.subtitle) + '</div>';
      html += '  </div>';
      html += '  <span class="cmdk-item-cat">' + escapeHtml(item.catLabel) + '</span>';
      html += '</button>';
    });
    resEl.innerHTML = html;
    if (App.renderMath) App.renderMath(resEl);

    resEl.querySelectorAll('[data-cmdk-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const chosen = matches[Number(btn.dataset.cmdkIdx)];
        if (chosen) {
          closeCommandPalette();
          chosen.action();
        }
      });
      btn.addEventListener('mouseenter', function () {
        cmdkSelectedIdx = Number(btn.dataset.cmdkIdx);
        resEl.querySelectorAll('.cmdk-item').forEach(function (el, idx) {
          el.classList.toggle('active', idx === cmdkSelectedIdx);
        });
      });
    });
  }

  function openCommandPalette(initialCat) {
    if (App.ExamRoom && typeof App.ExamRoom.isExamLocked === 'function' && App.ExamRoom.isExamLocked()) {
      if (App.showToast) App.showToast('Chế độ thi nghiêm túc đang khóa Tìm kiếm nhanh (Ctrl+K)!', 'warn');
      return;
    }
    const overlay = document.getElementById('cmdk-overlay');
    const inp = document.getElementById('cmdk-input');
    if (!overlay) return;
    if (!cmdkIndex) buildSearchIndex();
    if (initialCat) cmdkCategory = initialCat;
    cmdkQuery = '';
    cmdkSelectedIdx = 0;
    cmdkOpen = true;
    if (inp) inp.value = '';
    document.querySelectorAll('[data-cmdk-cat]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.cmdkCat === cmdkCategory);
    });
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    renderCmdkResults();
    setTimeout(function () { if (inp) inp.focus(); }, 30);
  }

  function closeCommandPalette() {
    const overlay = document.getElementById('cmdk-overlay');
    if (!overlay) return;
    cmdkOpen = false;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function initCommandPalette() {
    if (cmdkInitialized) return;
    cmdkInitialized = true;

    const openBtn = document.getElementById('open-cmdk-btn');
    const closeBtn = document.getElementById('close-cmdk-btn');
    const overlay = document.getElementById('cmdk-overlay');
    const inp = document.getElementById('cmdk-input');

    if (openBtn) openBtn.addEventListener('click', function () { openCommandPalette('all'); });
    if (closeBtn) closeBtn.addEventListener('click', closeCommandPalette);
    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeCommandPalette();
      });
    }

    document.querySelectorAll('[data-cmdk-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cmdkCategory = btn.dataset.cmdkCat || 'all';
        cmdkSelectedIdx = 0;
        document.querySelectorAll('[data-cmdk-cat]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderCmdkResults();
        if (inp) inp.focus();
      });
    });

    if (inp) {
      inp.addEventListener('input', function () {
        cmdkQuery = inp.value;
        cmdkSelectedIdx = 0;
        renderCmdkResults();
      });
      inp.addEventListener('keydown', function (e) {
        const matches = getCmdkMatches();
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (matches.length) {
            cmdkSelectedIdx = (cmdkSelectedIdx + 1) % matches.length;
            renderCmdkResults();
            const act = document.querySelector('#cmdk-results .cmdk-item.active');
            if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (matches.length) {
            cmdkSelectedIdx = (cmdkSelectedIdx - 1 + matches.length) % matches.length;
            renderCmdkResults();
            const act = document.querySelector('#cmdk-results .cmdk-item.active');
            if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
          }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const chosen = matches[cmdkSelectedIdx];
          if (chosen) {
            closeCommandPalette();
            chosen.action();
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeCommandPalette();
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      const isCtrlK = (e.ctrlKey || e.metaKey) && String(e.key || '').toLowerCase() === 'k';
      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      const inEditable = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
      if (isCtrlK) {
        e.preventDefault();
        if (cmdkOpen) closeCommandPalette();
        else openCommandPalette('all');
      } else if (e.key === '/' && !inEditable && !cmdkOpen) {
        e.preventDefault();
        openCommandPalette('all');
      } else if (e.key === 'Escape' && cmdkOpen) {
        closeCommandPalette();
      }
    });
  }

  /* =========================================================
     2. MISTAKE NOTEBOOK & PERFORMANCE RECORDING
     ========================================================= */
  function bumpSectionStat(lessonId, isCorrect) {
    if (!lessonId) return;
    if (!smartState.sectionStats[lessonId]) {
      smartState.sectionStats[lessonId] = { attempts: 0, correct: 0 };
    }
    smartState.sectionStats[lessonId].attempts++;
    if (isCorrect) smartState.sectionStats[lessonId].correct++;
  }

  function getActiveMistakeCount() {
    return Object.keys(smartState.mistakes).filter(function (k) {
      return smartState.mistakes[k] && smartState.mistakes[k].status === 'active';
    }).length;
  }

  function updateNavCounter() {
    const el = document.getElementById('nav-smart-count');
    if (!el) return;
    const activeCnt = getActiveMistakeCount();
    el.textContent = String(activeCnt);
    el.classList.toggle('has-alert', activeCnt > 0);
    el.classList.toggle('nav-count-zero', activeCnt === 0);
  }

  function recordQuizAttempt(qObj, isCorrect) {
    if (!qObj || !qObj.id) return;
    smartState = loadSmartState();
    const secId = qObj.section || '1.1';
    bumpSectionStat(secId, isCorrect);
    const key = 'quiz:' + qObj.id;
    const prev = smartState.mistakes[key];

    if (!isCorrect) {
      smartState.mistakes[key] = {
        key: key,
        kind: 'quiz',
        itemId: qObj.id,
        lessonId: secId,
        chapter: qObj.chapter || chapterFromLesson(secId),
        title: stripHtml(qObj.question || '').slice(0, 110),
        wrongCount: (prev ? prev.wrongCount : 0) + 1,
        status: 'active',
        bookmarked: prev ? Boolean(prev.bookmarked) : false,
        note: prev ? (prev.note || '') : '',
        updatedAt: Date.now()
      };
    } else if (prev && prev.status === 'active') {
      prev.status = 'resolved';
      prev.updatedAt = Date.now();
    }
    saveSmartState();
    updateNavCounter();
  }

  function recordExerciseAttempt(lessonId, exObj, isCorrect) {
    if (!exObj || !exObj.id) return;
    smartState = loadSmartState();
    const secId = lessonId || '1.1';
    bumpSectionStat(secId, isCorrect);
    const key = 'ex:' + exObj.id;
    const prev = smartState.mistakes[key];

    if (!isCorrect) {
      smartState.mistakes[key] = {
        key: key,
        kind: 'exercise',
        itemId: exObj.id,
        lessonId: secId,
        chapter: chapterFromLesson(secId),
        title: exObj.title || ('Bài tập ' + secId),
        wrongCount: (prev ? prev.wrongCount : 0) + 1,
        status: 'active',
        bookmarked: prev ? Boolean(prev.bookmarked) : false,
        note: prev ? (prev.note || '') : '',
        updatedAt: Date.now()
      };
    } else if (prev && prev.status === 'active') {
      prev.status = 'resolved';
      prev.updatedAt = Date.now();
    }
    saveSmartState();
    updateNavCounter();
  }

  function isBookmarked(exId) {
    const rec = smartState.mistakes['ex:' + exId];
    return Boolean(rec && rec.bookmarked && rec.status === 'active');
  }

  function toggleExerciseBookmark(lessonId, exObj) {
    if (!exObj || !exObj.id) return false;
    smartState = loadSmartState();
    const key = 'ex:' + exObj.id;
    const prev = smartState.mistakes[key];
    if (prev && prev.bookmarked && prev.status === 'active') {
      if (prev.wrongCount === 0) {
        delete smartState.mistakes[key];
      } else {
        prev.bookmarked = false;
        prev.status = 'resolved';
      }
      saveSmartState();
      updateNavCounter();
      return false;
    } else {
      smartState.mistakes[key] = {
        key: key,
        kind: 'exercise',
        itemId: exObj.id,
        lessonId: lessonId,
        chapter: chapterFromLesson(lessonId),
        title: exObj.title || ('Bài tập ' + lessonId),
        wrongCount: prev ? prev.wrongCount : 0,
        status: 'active',
        bookmarked: true,
        note: prev ? (prev.note || '') : '',
        updatedAt: Date.now()
      };
      saveSmartState();
      updateNavCounter();
      return true;
    }
  }

  function resolveLiveSource(rec) {
    if (!rec) return null;
    if (rec.kind === 'quiz') {
      return (App.QUIZ_BANK || []).find(function (q) { return q.id === rec.itemId; }) || null;
    }
    const list = ((App.LESSON_EXERCISES || {})[rec.lessonId]) || [];
    return list.find(function (ex) { return ex.id === rec.itemId; }) || null;
  }

  /* =========================================================
     3. 18-LESSON MASTERY ANALYTICS & RADAR ENGINE
     ========================================================= */
  function computeLessonMastery(lessonId) {
    const appState = (App.getState && App.getState()) || { completedSections: [], completedExercises: [] };
    const revSnap = loadReviewSnapshot();
    const reviews = App.LESSON_REVIEWS || {};
    const rv = reviews[lessonId] || {};

    // 1) Theory (25 pts)
    const secDone = (appState.completedSections || []).indexOf(lessonId) !== -1;
    const theoryPts = secDone ? 25 : 0;

    // 2) Exercises (30 pts)
    const exList = ((App.LESSON_EXERCISES || {})[lessonId]) || [];
    const exDoneCount = exList.filter(function (ex) {
      return (appState.completedExercises || []).indexOf(ex.id) !== -1;
    }).length;
    const exPts = exList.length ? Math.round((exDoneCount / exList.length) * 30) : 0;

    // 3) Review Checklist (20 pts)
    const totalChk = (rv.selfChecklist || []).length;
    const checkedArr = (revSnap.checklists && revSnap.checklists[lessonId]) || [];
    const chkPts = totalChk ? Math.round((Math.min(checkedArr.length, totalChk) / totalChk) * 20) : 0;

    // 4) Accuracy from Quiz & Practice attempts (25 pts)
    const st = smartState.sectionStats[lessonId];
    const qBest = revSnap.quizBest ? revSnap.quizBest[lessonId] : null;
    let accRatio = null;
    if (st && st.attempts > 0) {
      accRatio = st.correct / st.attempts;
    } else if (qBest != null) {
      accRatio = qBest / 100;
    }
    const accPts = accRatio != null ? Math.round(accRatio * 25) : 0;

    const activeMistakes = Object.keys(smartState.mistakes).filter(function (k) {
      const m = smartState.mistakes[k];
      return m && m.lessonId === lessonId && m.status === 'active';
    }).length;

    const score = Math.min(100, theoryPts + exPts + chkPts + accPts);
    return {
      lessonId: lessonId,
      code: rv.code || ('§' + lessonId),
      title: rv.title || ('Mục ' + lessonId),
      chapter: chapterFromLesson(lessonId),
      examStars: rv.examStars || 2,
      score: score,
      secDone: secDone,
      exDoneCount: exDoneCount,
      exTotal: exList.length,
      chkDone: checkedArr.length,
      chkTotal: totalChk,
      accPct: accRatio != null ? Math.round(accRatio * 100) : null,
      activeMistakes: activeMistakes
    };
  }

  function computeAllAnalytics() {
    const perLesson = LESSON_ORDER.map(computeLessonMastery);
    const overallPct = perLesson.length
      ? Math.round(perLesson.reduce(function (sum, l) { return sum + l.score; }, 0) / perLesson.length)
      : 0;

    const pillars = RADAR_PILLARS.map(function (pl) {
      const items = perLesson.filter(function (l) { return pl.lessons.indexOf(l.lessonId) !== -1; });
      const avg = items.length
        ? Math.round(items.reduce(function (sum, l) { return sum + l.score; }, 0) / items.length)
        : 0;
      return { id: pl.id, label: pl.label, score: avg, lessons: pl.lessons };
    });

    const priorities = perLesson.slice().sort(function (a, b) {
      const weightA = (100 - a.score) * (0.7 + a.examStars * 0.25) + a.activeMistakes * 22;
      const weightB = (100 - b.score) * (0.7 + b.examStars * 0.25) + b.activeMistakes * 22;
      return weightB - weightA;
    }).slice(0, 3);

    return {
      perLesson: perLesson,
      overallPct: overallPct,
      pillars: pillars,
      priorities: priorities,
      activeMistakeCount: getActiveMistakeCount()
    };
  }

  function getSummarySnapshot() {
    smartState = loadSmartState();
    const data = computeAllAnalytics();
    return {
      overallPct: data.overallPct,
      activeMistakeCount: data.activeMistakeCount,
      topPriority: data.priorities[0] || null
    };
  }

  /* =========================================================
     4. VIEW MOUNT: ANALYTICS & MISTAKE NOTEBOOK
     ========================================================= */
  let rootEl = null;
  let activeSmartTab = 'analytics'; // 'analytics' | 'mistakes'
  let mistakeFilterStatus = 'active'; // 'active' | 'resolved' | 'all'
  let mistakeFilterChapter = 'all'; // 'all' | '1' | '2'
  let selectedHeatmapId = null;

  // Active Retry Runner state
  let retryQueue = null; // null or { keys: string[], index: number, feedback: null|{ok:bool, msg:string} }

  function mount(containerEl, opts) {
    rootEl = containerEl;
    opts = opts || {};
    smartState = loadSmartState();
    if (opts.tab) activeSmartTab = opts.tab;
    retryQueue = null;
    render();
  }

  function unmount() {
    rootEl = null;
  }

  function render() {
    if (!rootEl) return;
    smartState = loadSmartState();
    updateNavCounter();

    const analytics = computeAllAnalytics();
    const allMistakes = Object.keys(smartState.mistakes).map(function (k) { return smartState.mistakes[k]; });
    const activeCount = allMistakes.filter(function (m) { return m.status === 'active'; }).length;
    const resolvedCount = allMistakes.filter(function (m) { return m.status === 'resolved'; }).length;

    let html = '';
    html += '<div class="compact-view-bar">';
    html += '  <div class="segmented-control">';
    html += '    <button class="seg-btn ' + (activeSmartTab === 'analytics' ? 'active' : '') + '" data-smart-tab="analytics">' + icon('activity', 14) + '<span>Biểu đồ 18 bài</span></button>';
    html += '    <button class="seg-btn ' + (activeSmartTab === 'mistakes' ? 'active' : '') + '" data-smart-tab="mistakes">' + icon('bookmark', 14) + '<span>Sổ lỗi sai (' + activeCount + ')</span></button>';
    html += '  </div>';
    html += '  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">';
    html += '    <span class="tag" style="font-family:var(--font-mono)">Sẵn sàng: <strong style="color:var(--gold)">' + analytics.overallPct + '%</strong></span>';
    if (activeCount > 0) {
      html += '    <button class="btn btn-sm btn-primary" id="smart-start-retry-btn">' + icon('zap', 13) + '<span>Luyện ngay (' + activeCount + ')</span></button>';
    }
    html += '  </div>';
    html += '</div>';

    if (activeSmartTab === 'analytics') {
      html += renderAnalyticsTab(analytics, resolvedCount);
    } else {
      html += renderMistakesTab(allMistakes, activeCount, resolvedCount);
    }

    rootEl.innerHTML = html;
    if (App.renderMath) App.renderMath(rootEl);

    bindSmartEvents();
  }

  function renderRadarSvg(pillars) {
    const size = 320;
    const cx = 160;
    const cy = 156;
    const maxR = 96;
    const count = pillars.length;

    function pt(angle, radius) {
      return {
        x: (cx + Math.cos(angle) * radius).toFixed(1),
        y: (cy + Math.sin(angle) * radius).toFixed(1)
      };
    }

    let svg = '<svg class="radar-svg" viewBox="0 0 ' + size + ' ' + size + '" aria-label="Biểu đồ Radar 6 trụ cột kiến thức">';
    // Grid rings
    [0.25, 0.5, 0.75, 1.0].forEach(function (lvl) {
      const ringPts = [];
      for (let i = 0; i < count; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / count;
        const p = pt(ang, maxR * lvl);
        ringPts.push(p.x + ',' + p.y);
      }
      svg += '<polygon points="' + ringPts.join(' ') + '" fill="none" stroke="var(--border-subtle)" stroke-width="1" />';
    });

    // Spokes + labels
    const polyPts = [];
    const dots = [];
    pillars.forEach(function (pl, i) {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / count;
      const outer = pt(ang, maxR);
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + outer.x + '" y2="' + outer.y + '" stroke="var(--border-subtle)" stroke-width="1" />';

      const valR = Math.max(8, (pl.score / 100) * maxR);
      const vp = pt(ang, valR);
      polyPts.push(vp.x + ',' + vp.y);
      dots.push({ x: vp.x, y: vp.y, score: pl.score });

      const lp = pt(ang, maxR + 24);
      const anchor = Math.abs(Math.cos(ang)) < 0.2 ? 'middle' : (Math.cos(ang) > 0 ? 'start' : 'end');
      const dy = Math.sin(ang) > 0.6 ? 10 : (Math.sin(ang) < -0.6 ? -4 : 3);
      svg += '<text x="' + lp.x + '" y="' + (Number(lp.y) + dy) + '" text-anchor="' + anchor + '" fill="var(--text-secondary)" font-size="10.5" font-weight="600">' + escapeHtml(pl.label) + '</text>';
      svg += '<text x="' + lp.x + '" y="' + (Number(lp.y) + dy + 13) + '" text-anchor="' + anchor + '" fill="var(--gold)" font-size="10" font-family="var(--font-mono)" font-weight="700">' + pl.score + '%</text>';
    });

    svg += '<polygon points="' + polyPts.join(' ') + '" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="2" stroke-linejoin="round" />';
    dots.forEach(function (d) {
      svg += '<circle cx="' + d.x + '" cy="' + d.y + '" r="4" fill="var(--gold)" stroke="var(--bg-card)" stroke-width="1.5" />';
    });
    svg += '</svg>';
    return svg;
  }

  function masteryTierClass(score) {
    if (score >= 80) return 'tier-strong';
    if (score >= 50) return 'tier-mid';
    if (score > 0) return 'tier-weak';
    return 'tier-new';
  }

  function renderAnalyticsTab(analytics, resolvedCount) {
    let html = '<div class="tab-panel-enter">';
    html += '<div class="analytics-top-grid">';

    // Left: SVG Radar Card
    html += '  <section class="glass-card radar-card">';
    html += '    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px">';
    html += '      <h3 style="margin:0;font-size:1rem">Radar 6 Trụ cột</h3>';
    html += '      <span class="tag tag-emerald">' + resolvedCount + ' lỗi đã sửa</span>';
    html += '    </div>';
    html += '    <div class="radar-wrap">' + renderRadarSvg(analytics.pillars) + '</div>';
    html += '  </section>';

    // Right: Top 3 Priority Recommendations
    html += '  <section class="glass-card recommendations-card">';
    html += '    <h3 style="margin:0 0 14px;font-size:1rem">Ưu tiên ôn ngay</h3>';
    html += '    <div class="rec-list">';
    analytics.priorities.forEach(function (pr, idx) {
      const stars = '★'.repeat(pr.examStars);
      html += '      <div class="rec-item">';
      html += '        <div class="rec-rank">0' + (idx + 1) + '</div>';
      html += '        <div class="rec-body">';
      html += '          <div class="rec-head"><span class="rlc-code">' + escapeHtml(pr.code) + '</span><span class="stars-badge">' + stars + '</span><span class="tag" style="font-family:var(--font-mono)">' + pr.score + '%</span></div>';
      html += '          <div class="rec-title">' + escapeHtml(pr.title) + '</div>';
      html += '          <div class="rec-sub">' + (pr.activeMistakes ? pr.activeMistakes + ' lỗi chưa sửa · ' : '') + 'Bài tập ' + pr.exDoneCount + '/' + pr.exTotal + ' · Checklist ' + pr.chkDone + '/' + pr.chkTotal + '</div>';
      html += '        </div>';
      html += '        <button class="btn btn-sm btn-primary" data-smart-jump-lesson="' + escapeHtml(pr.lessonId) + '" data-smart-ch="' + pr.chapter + '">Ôn bài</button>';
      html += '      </div>';
    });
    html += '    </div>';
    html += '  </section>';
    html += '</div>';

    // 18-Lesson Mastery Heatmap
    html += '<section class="glass-card" style="margin-top:18px">';
    html += '  <div class="heatmap-header">';
    html += '    <h3 style="margin:0;font-size:1rem">Bản đồ 18 Chuyên đề</h3>';
    html += '    <div class="heatmap-legend">';
    html += '      <span class="legend-dot tier-new">Chưa học</span>';
    html += '      <span class="legend-dot tier-weak">&lt;50%</span>';
    html += '      <span class="legend-dot tier-mid">50–79%</span>';
    html += '      <span class="legend-dot tier-strong">≥80%</span>';
    html += '    </div>';
    html += '  </div>';

    [1, 2].forEach(function (ch) {
      const secs = analytics.perLesson.filter(function (l) { return l.chapter === ch; });
      html += '  <div class="heatmap-ch-label">Chương ' + (ch === 1 ? 'I · Không gian Afin (8 bài)' : 'II · Không gian Ơclit (10 bài)') + '</div>';
      html += '  <div class="heatmap-grid">';
      secs.forEach(function (l) {
        const tier = masteryTierClass(l.score);
        const isSelected = selectedHeatmapId === l.lessonId;
        html += '    <button class="heatmap-tile ' + tier + (isSelected ? ' selected' : '') + '" data-heat-id="' + escapeHtml(l.lessonId) + '" title="' + escapeHtml(l.code + ' ' + l.title) + '">';
        html += '      <div class="hm-top"><span class="hm-code">' + escapeHtml(l.code) + '</span><span class="hm-pct">' + l.score + '%</span></div>';
        html += '      <div class="hm-title">' + escapeHtml(l.title) + '</div>';
        html += '      <div class="hm-foot"><span>' + '★'.repeat(l.examStars) + '</span>' + (l.activeMistakes ? '<span class="hm-err">' + l.activeMistakes + ' lỗi</span>' : '<span>' + l.exDoneCount + '/' + l.exTotal + ' BT</span>') + '</div>';
        html += '    </button>';
      });
      html += '  </div>';
    });

    if (selectedHeatmapId) {
      const sel = analytics.perLesson.find(function (x) { return x.lessonId === selectedHeatmapId; });
      if (sel) {
        html += '  <div class="heatmap-detail-bar tab-panel-enter">';
        html += '    <div>';
        html += '      <strong>' + escapeHtml(sel.code + ' — ' + sel.title) + '</strong>';
        html += '      <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:3px">Lý thuyết: ' + (sel.secDone ? 'Đã xong' : 'Chưa xong') + ' · Bài tập: ' + sel.exDoneCount + '/' + sel.exTotal + ' · Checklist: ' + sel.chkDone + '/' + sel.chkTotal + (sel.accPct != null ? ' · Chính xác: ' + sel.accPct + '%' : '') + '</div>';
        html += '    </div>';
        html += '    <div style="display:flex;gap:8px;flex-wrap:wrap">';
        html += '      <button class="btn btn-sm btn-primary" data-smart-jump-lesson="' + escapeHtml(sel.lessonId) + '" data-smart-ch="' + sel.chapter + '">Mở Giáo trình</button>';
        html += '      <button class="btn btn-sm" data-smart-jump-review="' + escapeHtml(sel.lessonId) + '">Ôn trọng tâm</button>';
        html += '      <button class="btn btn-sm" data-smart-jump-ex="' + escapeHtml(sel.lessonId) + '" data-smart-ch="' + sel.chapter + '">Làm bài tập</button>';
        html += '    </div>';
        html += '  </div>';
      }
    }

    html += '</section>';
    html += '</div>';
    return html;
  }

  function renderMistakesTab(allMistakes, activeCount, resolvedCount) {
    if (retryQueue && retryQueue.keys.length) {
      return renderActiveRetryRunner();
    }

    const filtered = allMistakes.filter(function (m) {
      if (mistakeFilterStatus !== 'all' && m.status !== mistakeFilterStatus) return false;
      if (mistakeFilterChapter !== 'all' && String(m.chapter) !== mistakeFilterChapter) return false;
      return true;
    }).sort(function (a, b) {
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });

    let html = '<div class="tab-panel-enter">';
    html += '<div class="mistake-toolbar">';
    html += '  <div class="segmented-control">';
    html += '    <button class="seg-btn ' + (mistakeFilterStatus === 'active' ? 'active' : '') + '" data-mf-status="active">Cần ôn lại (' + activeCount + ')</button>';
    html += '    <button class="seg-btn ' + (mistakeFilterStatus === 'resolved' ? 'active' : '') + '" data-mf-status="resolved">Đã khắc phục (' + resolvedCount + ')</button>';
    html += '    <button class="seg-btn ' + (mistakeFilterStatus === 'all' ? 'active' : '') + '" data-mf-status="all">Tất cả (' + allMistakes.length + ')</button>';
    html += '  </div>';
    html += '  <div class="segmented-control">';
    html += '    <button class="seg-btn ' + (mistakeFilterChapter === 'all' ? 'active' : '') + '" data-mf-ch="all">Cả 2 chương</button>';
    html += '    <button class="seg-btn ' + (mistakeFilterChapter === '1' ? 'active' : '') + '" data-mf-ch="1">Chương I</button>';
    html += '    <button class="seg-btn ' + (mistakeFilterChapter === '2' ? 'active' : '') + '" data-mf-ch="2">Chương II</button>';
    html += '  </div>';
    html += '</div>';

    if (!filtered.length) {
      html += '<div class="glass-card" style="text-align:center;padding:38px 24px">';
      html += '  <div style="color:var(--gold);margin-bottom:8px">' + icon('shield', 28) + '</div>';
      html += '  <h3 style="margin:0 0 6px">' + (mistakeFilterStatus === 'active' ? 'Chưa có lỗi sai nào cần ôn' : 'Danh sách trống') + '</h3>';
      html += '  <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.9rem">Mỗi khi bạn trả lời sai ở Trắc nghiệm hoặc Bài tập nhanh, câu đó sẽ tự động lưu tại đây. Bạn cũng có thể bấm "Lưu ôn lại" ở bất kỳ bài tập nào.</p>';
      html += '  <button class="btn btn-sm btn-primary" id="smart-go-quiz-btn">Làm thử Trắc nghiệm</button>';
      html += '</div>';
    } else {
      html += '<div class="mistakes-list">';
      filtered.forEach(function (rec) {
        const src = resolveLiveSource(rec);
        const titleHtml = src && src.question ? src.question : (src && src.title ? src.title : escapeHtml(rec.title));
        html += '<article class="mistake-card ' + (rec.status === 'resolved' ? 'resolved' : '') + '">';
        html += '  <div class="mistake-card-head">';
        html += '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">';
        html += '      <span class="rlc-code">§' + escapeHtml(rec.lessonId) + '</span>';
        html += '      <span class="tag">' + (rec.kind === 'quiz' ? 'Trắc nghiệm' : 'Bài tập') + '</span>';
        if (rec.wrongCount > 0) html += '      <span class="tag tag-rose">Sai ' + rec.wrongCount + ' lần</span>';
        if (rec.bookmarked) html += '      <span class="tag tag-amber">Đã đánh dấu</span>';
        html += '      <span class="tag ' + (rec.status === 'resolved' ? 'tag-emerald' : '') + '">' + (rec.status === 'resolved' ? 'Đã khắc phục' : 'Cần ôn') + '</span>';
        html += '    </div>';
        html += '    <div style="display:flex;gap:6px;flex-wrap:wrap">';
        html += '      <button class="btn btn-sm btn-primary" data-retry-one="' + escapeHtml(rec.key) + '">Luyện lại</button>';
        html += '      <button class="btn btn-sm" data-goto-source="' + escapeHtml(rec.key) + '">Xem bài §' + escapeHtml(rec.lessonId) + '</button>';
        if (rec.status === 'active') {
          html += '      <button class="btn btn-sm btn-emerald" data-mark-resolved="' + escapeHtml(rec.key) + '">Đã hiểu</button>';
        }
        html += '      <button class="btn btn-sm btn-ghost" data-del-mistake="' + escapeHtml(rec.key) + '" title="Xóa khỏi sổ">Xóa</button>';
        html += '    </div>';
        html += '  </div>';
        html += '  <div class="mistake-title">' + titleHtml + '</div>';
        html += '  <div class="mistake-note-wrap">';
        html += '    <label style="font-size:0.74rem;color:var(--text-muted);font-weight:600">Ghi chú rút kinh nghiệm:</label>';
        html += '    <input type="text" class="mistake-note-input" data-note-key="' + escapeHtml(rec.key) + '" placeholder="Ghi lại bẫy hoặc công thức dễ nhầm ở câu này..." value="' + escapeHtml(rec.note || '') + '" />';
        html += '  </div>';
        html += '</article>';
      });
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  function renderActiveRetryRunner() {
    const key = retryQueue.keys[retryQueue.index];
    const rec = smartState.mistakes[key];
    const src = resolveLiveSource(rec);
    const total = retryQueue.keys.length;

    let html = '<div class="glass-card retry-stage tab-panel-enter">';
    html += '  <div class="game-hud">';
    html += '    <div class="hud-stat"><span>Chế độ Luyện Lỗi Sai</span><strong>Câu ' + (retryQueue.index + 1) + ' / ' + total + '</strong></div>';
    html += '    <div class="hud-stat"><span>Chuyên đề</span><strong>§' + escapeHtml((rec && rec.lessonId) || '1.1') + '</strong></div>';
    html += '    <button class="btn btn-sm btn-ghost" id="retry-exit-btn">Quay lại Sổ lỗi sai</button>';
    html += '  </div>';

    if (!rec || !src) {
      html += '<p>Không tìm thấy dữ liệu câu hỏi gốc.</p>';
      html += '<button class="btn btn-sm btn-primary" id="retry-next-btn">Câu tiếp</button>';
      html += '</div>';
      return html;
    }

    const fb = retryQueue.feedback;

    if (rec.kind === 'quiz') {
      const letters = ['A', 'B', 'C', 'D'];
      html += '  <div style="font-size:1.02rem;font-weight:600;margin-bottom:16px;line-height:1.68">' + src.question + '</div>';
      src.options.forEach(function (opt, i) {
        let cls = 'option-btn';
        if (fb) {
          if (i === src.answerIndex) cls += ' correct';
          else if (i === fb.chosen) cls += ' wrong';
        }
        html += '  <button class="' + cls + '" data-retry-quiz-opt="' + i + '" ' + (fb ? 'disabled' : '') + '>';
        html += '    <span class="option-letter">' + letters[i] + '</span>';
        html += '    <span>' + opt + '</span>';
        html += '  </button>';
      });
      if (fb) {
        html += '  <div class="readout-box" style="margin-top:12px;border-color:' + (fb.ok ? 'var(--emerald-border)' : 'var(--rose-border)') + '">';
        html += '    <strong style="color:' + (fb.ok ? 'var(--emerald)' : 'var(--rose)') + '">' + (fb.ok ? 'Tuyệt vời — Lỗi sai đã được khắc phục (+15 XP)' : 'Vẫn chưa khớp — Đáp án đúng là ' + letters[src.answerIndex]) + '</strong>';
        html += '    <p style="margin:6px 0 0;color:var(--text-secondary)">' + src.explanation + '</p>';
        html += '  </div>';
      }
    } else {
      const fmt = src.format || (src.quickCheck ? 'calc' : 'proof');
      html += '  <div class="ex-meta-line">BÀI TẬP §' + escapeHtml(rec.lessonId) + '</div>';
      html += '  <h4 style="margin:2px 0 12px;font-size:1.02rem">' + escapeHtml(src.title) + '</h4>';
      html += '  <div class="ex-statement">' + src.statement + '</div>';

      if (fmt === 'truefalse') {
        html += '  <div class="tf-btn-row">';
        [true, false].forEach(function (val) {
          let cls = 'tf-btn';
          if (fb) {
            if (val === src.isTrue) cls += ' correct';
            else if (val === fb.chosen) cls += ' wrong';
          }
          html += '    <button class="' + cls + '" data-retry-tf="' + val + '" ' + (fb ? 'disabled' : '') + '>' + (val ? 'Mệnh đề ĐÚNG' : 'Mệnh đề SAI') + '</button>';
        });
        html += '  </div>';
      } else if (fmt === 'mcq_mini' && Array.isArray(src.options)) {
        const letters = ['A', 'B', 'C', 'D'];
        html += '  <div class="mcq-mini-list">';
        src.options.forEach(function (opt, oIdx) {
          let cls = 'mcq-mini-btn';
          if (fb) {
            if (oIdx === src.answerIndex) cls += ' correct';
            else if (oIdx === fb.chosen) cls += ' wrong';
          }
          html += '    <button class="' + cls + '" data-retry-mcq="' + oIdx + '" ' + (fb ? 'disabled' : '') + '>';
          html += '      <span class="option-letter">' + letters[oIdx] + '</span>';
          html += '      <span>' + opt + '</span>';
          html += '    </button>';
        });
        html += '  </div>';
      } else if (src.quickCheck && Array.isArray(src.quickCheck.accept)) {
        html += '  <div class="quick-check-row">';
        html += '    <span style="font-size:0.8rem;font-weight:600;color:var(--gold)">Đáp số:</span>';
        html += '    <input type="text" class="quick-check-input" id="retry-qc-input" placeholder="' + escapeHtml(src.quickCheck.placeholder || 'Nhập đáp án...') + '" value="' + escapeHtml(fb ? (fb.input || '') : '') + '" />';
        html += '    <button class="btn btn-sm btn-primary" id="retry-qc-btn">Kiểm tra</button>';
        html += '  </div>';
      } else {
        html += '  <details class="collapsible-box" open><summary>Lời giải tham khảo</summary><div class="collapsible-content">' + src.solution + '</div></details>';
        if (!fb) {
          html += '  <div style="margin-top:12px"><button class="btn btn-sm btn-emerald" id="retry-self-ok-btn">Tôi đã tự giải được bài này</button></div>';
        }
      }

      if (fb) {
        html += '  <div class="readout-box" style="margin-top:12px;border-color:' + (fb.ok ? 'var(--emerald-border)' : 'var(--rose-border)') + '">';
        html += '    <strong style="color:' + (fb.ok ? 'var(--emerald)' : 'var(--rose)') + '">' + (fb.ok ? 'Chính xác — Đã chuyển sang Đã khắc phục (+15 XP)' : 'Chưa chính xác — Hãy xem lại lời giải bên dưới') + '</strong>';
        html += '    <div style="margin-top:8px;color:var(--text-secondary)">' + src.solution + '</div>';
        html += '  </div>';
      }
    }

    html += '  <div class="ex-stepper-footer">';
    html += '    <button class="btn btn-sm" id="retry-prev-btn" ' + (retryQueue.index === 0 ? 'disabled' : '') + '>' + icon('chevronLeft', 14) + '<span>Câu trước</span></button>';
    html += '    <span style="font-family:var(--font-mono);font-size:0.8rem;color:var(--text-muted)">' + (retryQueue.index + 1) + ' / ' + total + '</span>';
    if (retryQueue.index < total - 1) {
      html += '    <button class="btn btn-sm btn-primary" id="retry-next-btn"><span>Câu tiếp</span>' + icon('chevronRight', 14) + '</button>';
    } else {
      html += '    <button class="btn btn-sm btn-emerald" id="retry-finish-btn">Hoàn tất lượt ôn</button>';
    }
    html += '  </div>';
    html += '</div>';
    return html;
  }

  function handleRetryOutcome(rec, src, ok, extra) {
    extra = extra || {};
    retryQueue.feedback = Object.assign({ ok: ok }, extra);
    if (rec.kind === 'quiz') recordQuizAttempt(src, ok);
    else recordExerciseAttempt(rec.lessonId, src, ok);

    if (ok) {
      if (App.addXP) App.addXP(15, 'Khắc phục lỗi sai §' + rec.lessonId);
      if (App.unlockBadge) App.unlockBadge('mistake_slayer');
    } else if (App.SoundFX) {
      App.SoundFX.play('wrong');
    }
    render();
  }

  function bindSmartEvents() {
    if (!rootEl) return;

    rootEl.querySelectorAll('[data-smart-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeSmartTab = btn.dataset.smartTab;
        retryQueue = null;
        render();
      });
    });

    const cmdBtn = document.getElementById('smart-open-cmdk-btn');
    if (cmdBtn) cmdBtn.addEventListener('click', function () { openCommandPalette('all'); });

    const startRetryBtn = document.getElementById('smart-start-retry-btn');
    if (startRetryBtn) {
      startRetryBtn.addEventListener('click', function () {
        const keys = Object.keys(smartState.mistakes).filter(function (k) {
          return smartState.mistakes[k] && smartState.mistakes[k].status === 'active';
        });
        if (keys.length) {
          activeSmartTab = 'mistakes';
          retryQueue = { keys: keys, index: 0, feedback: null };
          render();
        }
      });
    }

    rootEl.querySelectorAll('[data-heat-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedHeatmapId = selectedHeatmapId === btn.dataset.heatId ? null : btn.dataset.heatId;
        render();
      });
    });

    rootEl.querySelectorAll('[data-smart-jump-lesson]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.navigate('theory', { chapter: Number(btn.dataset.smartCh) || 1, sectionId: btn.dataset.smartJumpLesson, tab: 'content' });
      });
    });
    rootEl.querySelectorAll('[data-smart-jump-ex]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.navigate('theory', { chapter: Number(btn.dataset.smartCh) || 1, sectionId: btn.dataset.smartJumpEx, tab: 'exercises' });
      });
    });
    rootEl.querySelectorAll('[data-smart-jump-review]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        App.navigate('review', { lessonId: btn.dataset.smartJumpReview });
      });
    });

    // Mistake tab filters & card actions
    rootEl.querySelectorAll('[data-mf-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mistakeFilterStatus = btn.dataset.mfStatus;
        render();
      });
    });
    rootEl.querySelectorAll('[data-mf-ch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mistakeFilterChapter = btn.dataset.mfCh;
        render();
      });
    });

    const goQuiz = document.getElementById('smart-go-quiz-btn');
    if (goQuiz) goQuiz.addEventListener('click', function () { App.navigate('quiz'); });

    rootEl.querySelectorAll('[data-retry-one]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const k = btn.dataset.retryOne;
        if (smartState.mistakes[k]) {
          retryQueue = { keys: [k], index: 0, feedback: null };
          render();
        }
      });
    });

    rootEl.querySelectorAll('[data-goto-source]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const rec = smartState.mistakes[btn.dataset.gotoSource];
        if (!rec) return;
        if (rec.kind === 'quiz') {
          App.navigate('review', { lessonId: rec.lessonId, tab: 'drill' });
        } else {
          App.navigate('theory', { chapter: rec.chapter || chapterFromLesson(rec.lessonId), sectionId: rec.lessonId, tab: 'exercises', exerciseId: rec.itemId });
        }
      });
    });

    rootEl.querySelectorAll('[data-mark-resolved]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const rec = smartState.mistakes[btn.dataset.markResolved];
        if (rec) {
          rec.status = 'resolved';
          rec.updatedAt = Date.now();
          saveSmartState();
          render();
        }
      });
    });

    rootEl.querySelectorAll('[data-del-mistake]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        delete smartState.mistakes[btn.dataset.delMistake];
        saveSmartState();
        render();
      });
    });

    rootEl.querySelectorAll('[data-note-key]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        const rec = smartState.mistakes[inp.dataset.noteKey];
        if (rec) {
          rec.note = inp.value;
          saveSmartState();
        }
      });
    });

    // Active Retry Runner bindings
    if (retryQueue) {
      const key = retryQueue.keys[retryQueue.index];
      const rec = smartState.mistakes[key];
      const src = resolveLiveSource(rec);

      const exitBtn = document.getElementById('retry-exit-btn');
      if (exitBtn) exitBtn.addEventListener('click', function () { retryQueue = null; render(); });

      const prevBtn = document.getElementById('retry-prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', function () {
        if (retryQueue.index > 0) { retryQueue.index--; retryQueue.feedback = null; render(); }
      });

      const nextBtn = document.getElementById('retry-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', function () {
        if (retryQueue.index < retryQueue.keys.length - 1) { retryQueue.index++; retryQueue.feedback = null; render(); }
      });

      const finBtn = document.getElementById('retry-finish-btn');
      if (finBtn) finBtn.addEventListener('click', function () { retryQueue = null; render(); });

      rootEl.querySelectorAll('[data-retry-quiz-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (!src || retryQueue.feedback) return;
          const chosen = Number(btn.dataset.retryQuizOpt);
          handleRetryOutcome(rec, src, chosen === src.answerIndex, { chosen: chosen });
        });
      });

      rootEl.querySelectorAll('[data-retry-tf]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (!src || retryQueue.feedback) return;
          const chosen = btn.dataset.retryTf === 'true';
          handleRetryOutcome(rec, src, chosen === Boolean(src.isTrue), { chosen: chosen });
        });
      });

      rootEl.querySelectorAll('[data-retry-mcq]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (!src || retryQueue.feedback) return;
          const chosen = Number(btn.dataset.retryMcq);
          handleRetryOutcome(rec, src, chosen === src.answerIndex, { chosen: chosen });
        });
      });

      const qcBtn = document.getElementById('retry-qc-btn');
      if (qcBtn && src && src.quickCheck) {
        qcBtn.addEventListener('click', function () {
          const inp = document.getElementById('retry-qc-input');
          if (!inp) return;
          const norm = function (s) { return String(s || '').toLowerCase().replace(/\s+/g, '').replace(/−/g, '-'); };
          const ok = src.quickCheck.accept.some(function (a) { return norm(a) === norm(inp.value); });
          handleRetryOutcome(rec, src, ok, { input: inp.value });
        });
      }

      const selfOkBtn = document.getElementById('retry-self-ok-btn');
      if (selfOkBtn && src) {
        selfOkBtn.addEventListener('click', function () {
          handleRetryOutcome(rec, src, true, {});
        });
      }
    }
  }

  function init() {
    smartState = loadSmartState();
    initCommandPalette();
    updateNavCounter();
  }

  App.SmartStudy = {
    init: init,
    mount: mount,
    unmount: unmount,
    openCommandPalette: openCommandPalette,
    closeCommandPalette: closeCommandPalette,
    recordQuizAttempt: recordQuizAttempt,
    recordExerciseAttempt: recordExerciseAttempt,
    toggleExerciseBookmark: toggleExerciseBookmark,
    isBookmarked: isBookmarked,
    updateNavCounter: updateNavCounter,
    getSummarySnapshot: getSummarySnapshot
  };
})();
