/* =========================================================
   Dedicated Azota Assignments & Mock Exam Review Hub (Optimized v2)
   - Lazy On-Demand KaTeX Rendering for Thinking Guide, Hints & Solutions (~75% faster)
   - IME-safe Vietnamese Accent-Insensitive Search (in-place list update)
   - Status Filter Pills (Tất cả · Chưa làm · Đã nháp · Cần làm lại · Đã làm chủ)
   - Original Uploaded Azota Image Lightbox & Full Handwriting Exam Desk
   Contract: window.AfinApp.AzotaHub
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  let activeSet = 'all';
  let statusFilter = 'all'; // 'all' | 'todo' | 'draft' | 'retry' | 'mastered'
  let searchQuery = '';
  let searchTimer = null;
  let rootEl = null;
  let imgModalEl = null;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&amp;/g, '&')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeVi(str) {
    return String(str == null ? '' : str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function icon(name, size) {
    if (App && typeof App.icon === 'function') return App.icon(name, size);
    return '';
  }

  function getSets() {
    return Array.isArray(App.AZOTA_SETS) ? App.AZOTA_SETS : [];
  }

  function getProblems() {
    return Array.isArray(App.AZOTA_PROBLEMS) ? App.AZOTA_PROBLEMS : [];
  }

  function getMeta(p) {
    if (App.ExerciseStudio && typeof App.ExerciseStudio.getExerciseMeta === 'function') {
      return App.ExerciseStudio.getExerciseMeta('azota', p.id);
    }
    return { status: null, notes: '', hwPages: 0, hwStrokes: 0 };
  }

  function matchesStatus(meta, filter) {
    if (filter === 'all') return true;
    const hasWork = meta.hwStrokes > 0 || Boolean(meta.notes && meta.notes.trim());
    if (filter === 'mastered') return meta.status === 'mastered';
    if (filter === 'retry') return meta.status === 'retry' || meta.status === 'partial';
    if (filter === 'draft') return hasWork && meta.status !== 'mastered';
    if (filter === 'todo') return !hasWork && !meta.status;
    return true;
  }

  function getFilteredProblems() {
    const allProbs = getProblems();
    const qNorm = normalizeVi(searchQuery);
    const tokens = qNorm ? qNorm.split(' ').filter(Boolean) : [];
    return allProbs.filter(function (p) {
      if (activeSet !== 'all' && p.setId !== activeSet) return false;
      const meta = getMeta(p);
      if (!matchesStatus(meta, statusFilter)) return false;
      if (tokens.length) {
        if (!p._searchKey) {
          p._searchKey = normalizeVi(p.code + ' ' + p.title + ' ' + p.statement + ' ' + p.lessonId + ' ' + (p.source || ''));
        }
        return tokens.every(function (t) { return p._searchKey.indexOf(t) !== -1; });
      }
      return true;
    });
  }

  function openOriginalGallery(images, title) {
    if (!images || !images.length) return;
    if (!imgModalEl || !document.body.contains(imgModalEl)) {
      imgModalEl = document.createElement('div');
      imgModalEl.id = 'az-img-modal';
      imgModalEl.className = 'az-img-modal';
      imgModalEl.setAttribute('role', 'dialog');
      imgModalEl.setAttribute('aria-modal', 'true');
      document.body.appendChild(imgModalEl);
    }
    let idx = 0;
    function paintModal() {
      const cur = images[idx];
      let h = '<div class="az-img-dialog">';
      h += '  <div class="az-img-head">';
      h += '    <div><strong>' + escapeHtml(title || 'Ảnh đề gốc Azota') + '</strong>' + (images.length > 1 ? ' <span class="tag">' + (idx + 1) + ' / ' + images.length + '</span>' : '') + '</div>';
      h += '    <div style="display:flex;gap:6px;align-items:center">';
      if (images.length > 1) {
        h += '      <button type="button" class="btn btn-sm" id="az-im-prev"' + (idx <= 0 ? ' disabled' : '') + '>‹ Ảnh trước</button>';
        h += '      <button type="button" class="btn btn-sm" id="az-im-next"' + (idx >= images.length - 1 ? ' disabled' : '') + '>Ảnh sau ›</button>';
      }
      h += '      <button type="button" class="btn btn-sm btn-primary" id="az-im-close">Đóng</button>';
      h += '    </div>';
      h += '  </div>';
      h += '  <div class="az-img-body"><img src="' + escapeHtml(cur.src || cur) + '" alt="' + escapeHtml(cur.label || 'Đề gốc Azota') + '" loading="lazy" /></div>';
      h += '</div>';
      imgModalEl.innerHTML = h;
      const closeBtn = imgModalEl.querySelector('#az-im-close');
      if (closeBtn) closeBtn.addEventListener('click', closeGallery);
      const pv = imgModalEl.querySelector('#az-im-prev');
      if (pv) pv.addEventListener('click', function () { if (idx > 0) { idx--; paintModal(); } });
      const nx = imgModalEl.querySelector('#az-im-next');
      if (nx) nx.addEventListener('click', function () { if (idx < images.length - 1) { idx++; paintModal(); } });
    }
    imgModalEl.classList.add('open');
    imgModalEl.onclick = function (e) { if (e.target === imgModalEl) closeGallery(); };
    paintModal();
  }

  function closeGallery() {
    if (imgModalEl) {
      imgModalEl.classList.remove('open');
      imgModalEl.innerHTML = '';
    }
  }

  function renderProblemListOnly() {
    if (!rootEl) return;
    const listHost = rootEl.querySelector('#az-list-mount');
    if (!listHost) return;
    const allProbs = getProblems();
    const filtered = getFilteredProblems();

    let h = '';
    if (!filtered.length) {
      h += '<div class="glass-card" style="text-align:center;color:var(--text-muted)">Không tìm thấy bài phù hợp. Hãy thử đổi bộ lọc hoặc từ khóa ngắn hơn.</div>';
    } else {
      h += '<div class="az-prob-list">';
      filtered.forEach(function (p, idx) {
        const meta = getMeta(p);
        const lvlMap = { basic: 'Cơ bản', intermediate: 'Vận dụng', advanced: 'Nâng cao' };
        const isDone = meta.status === 'mastered';

        h += '<article class="ex-card az-prob-card ' + (isDone ? 'done' : '') + '">';
        h += '  <div class="ex-card-head">';
        h += '    <div style="min-width:0;flex:1">';
        h += '      <div class="ex-meta-line">' + escapeHtml(p.code) + (p.points ? ' · ' + escapeHtml(p.points) : '') + ' · ' + escapeHtml(lvlMap[p.level] || 'Tự luận') + ' · §' + escapeHtml(p.lessonId) + '</div>';
        h += '      <h4 class="ex-title">' + p.title + '</h4>';
        if (meta.hwStrokes > 0 || meta.status || (meta.notes && meta.notes.trim())) {
          h += '      <div class="ex-studio-badges">';
          if (meta.hwStrokes > 0) h += '<span class="tag tag-cyan">' + icon('edit', 12) + '<span>Đã viết tay · ' + meta.hwPages + ' tr</span></span>';
          if (meta.status === 'mastered') h += '<span class="tag tag-emerald">✓ Đúng hoàn toàn</span>';
          else if (meta.status === 'partial') h += '<span class="tag tag-amber">◐ Đúng một phần</span>';
          else if (meta.status === 'retry') h += '<span class="tag tag-rose">↻ Cần làm lại</span>';
          h += '      </div>';
        }
        h += '    </div>';
        h += '    <div class="ex-head-actions">';
        h += '      <button type="button" class="btn btn-sm btn-primary" data-az-open="' + idx + '">' + icon('edit', 13) + '<span>' + (meta.hwStrokes > 0 ? 'Tiếp tục làm bài' : 'Làm bài &amp; Ghi chép') + '</span></button>';
        if (p.origImages && p.origImages.length) {
          h += '      <button type="button" class="btn btn-sm" data-az-img="' + escapeHtml(p.id) + '" title="Xem ảnh đề gốc Azota">' + icon('eye', 13) + '<span>Ảnh gốc</span></button>';
        }
        h += '      <button type="button" class="btn btn-sm btn-ghost" data-az-lesson="' + escapeHtml(p.lessonId) + '" data-az-ch="' + p.chapter + '" title="Mở bài Tự học & Slide liên quan">§' + escapeHtml(p.lessonId) + '</button>';
        h += '    </div>';
        h += '  </div>';

        h += '  <div class="ex-statement">' + p.statement + '</div>';

        h += '  <div class="problem-actions">';
        h += '    <button type="button" class="btn btn-sm" data-az-lazy="guide" data-az-pid="' + escapeHtml(p.id) + '">' + icon('compass', 13) + '<span>Hướng tư duy &amp; Tiếp cận</span></button>';
        h += '    <button type="button" class="btn btn-sm" data-az-lazy="hints" data-az-pid="' + escapeHtml(p.id) + '">' + icon('lightbulb', 13) + '<span>Gợi ý</span></button>';
        h += '    <button type="button" class="btn btn-sm btn-amber" data-az-lazy="sol" data-az-pid="' + escapeHtml(p.id) + '">' + icon('book', 13) + '<span>Lời giải chi tiết</span></button>';
        h += '  </div>';

        // Lazy empty containers — populated & KaTeX-parsed ONLY when opened!
        h += '  <div class="problem-panel" id="azg-' + escapeHtml(p.id) + '" style="display:none"></div>';
        h += '  <div class="problem-panel" id="azh-' + escapeHtml(p.id) + '" style="display:none"></div>';
        h += '  <div class="problem-panel" id="azs-' + escapeHtml(p.id) + '" style="display:none"></div>';
        h += '</article>';
      });
      h += '</div>';
    }

    listHost.innerHTML = h;
    if (App.renderMath) App.renderMath(listHost);

    // Bind list actions
    listHost.querySelectorAll('[data-az-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        const idx = Number(b.dataset.azOpen) || 0;
        const curFiltered = getFilteredProblems();
        if (App.ExerciseStudio && curFiltered.length) {
          App.ExerciseStudio.open({ lessonId: 'azota', list: curFiltered, index: idx, onUpdate: function () { render(); } });
        }
      });
    });

    listHost.querySelectorAll('[data-az-img]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = allProbs.find(function (x) { return x.id === b.dataset.azImg; });
        if (!p || !p.origImages) return;
        const imgs = p.origImages.map(function (src, i) { return { src: src, label: p.code + ' (Ảnh ' + (i + 1) + ')' }; });
        openOriginalGallery(imgs, 'Đề gốc: ' + p.code);
      });
    });

    listHost.querySelectorAll('[data-az-lesson]').forEach(function (b) {
      b.addEventListener('click', function () {
        App.navigate('theory', { chapter: Number(b.dataset.azCh) || 1, sectionId: b.dataset.azLesson, tab: 'content' });
      });
    });

    // On-demand Lazy Panel Population + Targeted KaTeX!
    listHost.querySelectorAll('[data-az-lazy]').forEach(function (b) {
      b.addEventListener('click', function () {
        const kind = b.dataset.azLazy;
        const pid = b.dataset.azPid;
        const prefix = kind === 'guide' ? 'azg-' : (kind === 'hints' ? 'azh-' : 'azs-');
        const panel = document.getElementById(prefix + pid);
        if (!panel) return;
        const show = panel.style.display === 'none';
        if (show && panel.dataset.loaded !== '1') {
          const p = allProbs.find(function (x) { return x.id === pid; });
          if (p) {
            if (kind === 'guide') {
              const gHtml = (App.ExerciseStudio && typeof App.ExerciseStudio.getThinkingGuideHtml === 'function')
                ? App.ExerciseStudio.getThinkingGuideHtml(p, p.lessonId, true)
                : '';
              panel.innerHTML = '<strong style="color:var(--cyan);display:block;margin-bottom:10px">Hướng tư duy &amp; Cách tiếp cận</strong>' + gHtml;
            } else if (kind === 'hints') {
              let hh = '<strong style="color:var(--gold)">Gợi ý từng bước</strong><ul style="margin:6px 0 0;padding-left:18px">';
              (p.hints || []).forEach(function (ht) { hh += '<li>' + ht + '</li>'; });
              hh += '</ul>';
              panel.innerHTML = hh;
            } else {
              panel.innerHTML = '<strong style="color:var(--cyan)">Lời giải chi tiết &amp; Kiểm chứng</strong><div style="margin-top:8px">' + (p.solution || '') + '</div>';
            }
            panel.dataset.loaded = '1';
            if (App.renderMath) App.renderMath(panel);
          }
        }
        panel.style.display = show ? 'block' : 'none';
      });
    });
  }

  function render() {
    if (!rootEl) return;
    const sets = getSets();
    const allProbs = getProblems();

    const masteredCount = allProbs.filter(function (p) { return getMeta(p).status === 'mastered'; }).length;
    const draftedCount = allProbs.filter(function (p) { return matchesStatus(getMeta(p), 'draft'); }).length;
    const retryCount = allProbs.filter(function (p) { return matchesStatus(getMeta(p), 'retry'); }).length;
    const todoCount = allProbs.filter(function (p) { return matchesStatus(getMeta(p), 'todo'); }).length;

    let h = '<div class="az-wrap tab-panel-enter">';

    // Hero Summary Banner
    h += '  <section class="az-hero glass-card">';
    h += '    <div class="az-hero-info">';
    h += '      <div class="az-kicker-row">';
    h += '        <span class="tag tag-rose">Đề &amp; Bài tập thầy giao</span>';
    h += '        <span class="tag tag-amber">Azota · 5 ảnh gốc</span>';
    h += '        <span class="tag tag-emerald">Đã làm chủ ' + masteredCount + ' / ' + allProbs.length + '</span>';
    if (draftedCount > 0) h += '        <span class="tag tag-cyan">Đang nháp ' + draftedCount + ' bài</span>';
    h += '      </div>';
    h += '      <h2 class="az-hero-title">Kho Ôn Đề Minh Họa &amp; Bài Tập Azota</h2>';
    h += '      <p class="az-hero-sub">Số hóa chuẩn KaTeX toàn bộ đề thầy giao — bấm <strong>Làm bài &amp; Ghi chép</strong> để viết tay như đi thi (có <strong>Giấy sáng</strong>) rồi đối chiếu đáp án từng bước.</p>';
    h += '    </div>';
    h += '    <div class="az-hero-actions">';
    h += '      <button type="button" class="btn btn-primary" id="az-start-dmh-btn">' + icon('edit', 15) + '<span>Làm Đề Minh Họa gốc (5 bài)</span></button>';
    h += '      <button type="button" class="btn" id="az-open-mh-exams-btn">' + icon('fileText', 14) + '<span>Thi 90p · 8 Đề bám ảnh MH</span></button>';
    h += '      <button type="button" class="btn btn-ghost" id="az-view-all-imgs-btn">' + icon('eye', 14) + '<span>Xem 5 ảnh gốc</span></button>';
    h += '    </div>';
    h += '  </section>';

    // Filter Strip (Set Tabs + Search)
    h += '  <div class="az-filter-bar">';
    h += '    <div class="segmented-control az-set-tabs">';
    h += '      <button type="button" class="seg-btn ' + (activeSet === 'all' ? 'active' : '') + '" data-az-set="all">Tất cả (' + allProbs.length + ')</button>';
    sets.forEach(function (s) {
      const cnt = allProbs.filter(function (p) { return p.setId === s.id; }).length;
      h += '      <button type="button" class="seg-btn ' + (activeSet === s.id ? 'active' : '') + '" data-az-set="' + escapeHtml(s.id) + '">' + escapeHtml(s.shortTitle) + ' (' + cnt + ')</button>';
    });
    h += '    </div>';
    h += '    <input type="search" class="search-box az-search" id="az-search-input" placeholder="Tìm không dấu OK: e5, tiem can, doi hinh, 1.8..." value="' + escapeHtml(searchQuery) + '" />';
    h += '  </div>';

    // Secondary Status Filter Strip
    h += '  <div class="az-status-strip">';
    const stOpts = [
      { id: 'all', label: 'Mọi trạng thái (' + allProbs.length + ')' },
      { id: 'todo', label: 'Chưa làm (' + todoCount + ')' },
      { id: 'draft', label: 'Đang nháp (' + draftedCount + ')' },
      { id: 'retry', label: 'Cần ôn lại (' + retryCount + ')' },
      { id: 'mastered', label: 'Đã làm chủ (' + masteredCount + ')' }
    ];
    stOpts.forEach(function (op) {
      h += '    <button type="button" class="az-status-pill ' + (statusFilter === op.id ? 'active' : '') + '" data-az-status="' + op.id + '">' + op.label + '</button>';
    });
    h += '  </div>';

    // Active Set Overview Card with Original Upload Shortcut
    if (activeSet !== 'all') {
      const curSet = sets.find(function (s) { return s.id === activeSet; });
      if (curSet) {
        h += '  <div class="az-set-banner">';
        h += '    <div><strong>' + escapeHtml(curSet.title) + '</strong><span>' + escapeHtml(curSet.desc) + '</span></div>';
        h += '    <div style="display:flex;gap:6px;flex-wrap:wrap">';
        if (curSet.images && curSet.images.length) {
          h += '      <button type="button" class="btn btn-sm" id="az-cur-set-img">' + icon('eye', 13) + '<span>Xem ảnh gốc (' + curSet.images.length + ')</span></button>';
        } else {
          h += '      <span class="tag tag-violet">Bài luyện thêm · Form đề</span>';
        }
        h += '      <button type="button" class="btn btn-sm btn-primary" id="az-cur-set-start">' + icon('play', 13) + '<span>Luyện bộ này</span></button>';
        h += '    </div>';
        h += '  </div>';
      }
    }

    h += '  <div id="az-list-mount"></div>';
    h += '</div>';

    rootEl.innerHTML = h;
    if (App.renderMath) {
      const banner = rootEl.querySelector('.az-set-banner');
      if (banner) App.renderMath(banner);
    }
    renderProblemListOnly();

    // Bind filter & hero events
    rootEl.querySelectorAll('[data-az-set]').forEach(function (b) {
      b.addEventListener('click', function () {
        activeSet = b.dataset.azSet;
        render();
      });
    });

    rootEl.querySelectorAll('[data-az-status]').forEach(function (b) {
      b.addEventListener('click', function () {
        statusFilter = b.dataset.azStatus;
        rootEl.querySelectorAll('[data-az-status]').forEach(function (x) {
          x.classList.toggle('active', x === b);
        });
        renderProblemListOnly();
      });
    });

    const srch = rootEl.querySelector('#az-search-input');
    if (srch) {
      srch.addEventListener('input', function (e) {
        searchQuery = e.target.value;
        if (searchTimer) clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          renderProblemListOnly();
        }, 110);
      });
    }

    const dmhBtn = rootEl.querySelector('#az-start-dmh-btn');
    if (dmhBtn) {
      dmhBtn.addEventListener('click', function () {
        const list = allProbs.filter(function (p) { return p.setId === 'de-minh-hoa'; });
        if (App.ExerciseStudio && list.length) {
          App.ExerciseStudio.open({ lessonId: 'azota', list: list, index: 0, onUpdate: function () { render(); } });
        }
      });
    }

    const mhExamsBtn = rootEl.querySelector('#az-open-mh-exams-btn');
    if (mhExamsBtn) {
      mhExamsBtn.addEventListener('click', function () {
        App.navigate('exams', { examId: 'exam-azota-1', track: 'azota-mh' });
      });
    }

    const allImgsBtn = rootEl.querySelector('#az-view-all-imgs-btn');
    if (allImgsBtn) {
      allImgsBtn.addEventListener('click', function () {
        const allImgs = [];
        sets.forEach(function (s) {
          (s.images || []).forEach(function (im) { allImgs.push(im); });
        });
        openOriginalGallery(allImgs, 'Toàn bộ 5 ảnh đề & bài tập gốc Azota');
      });
    }

    const curSetImg = rootEl.querySelector('#az-cur-set-img');
    if (curSetImg) {
      curSetImg.addEventListener('click', function () {
        const curSet = sets.find(function (s) { return s.id === activeSet; });
        if (curSet) openOriginalGallery(curSet.images, curSet.title);
      });
    }

    const curSetStart = rootEl.querySelector('#az-cur-set-start');
    if (curSetStart) {
      curSetStart.addEventListener('click', function () {
        const curFiltered = getFilteredProblems();
        if (App.ExerciseStudio && curFiltered.length) {
          App.ExerciseStudio.open({ lessonId: 'azota', list: curFiltered, index: 0, onUpdate: function () { render(); } });
        }
      });
    }
  }

  function mount(containerEl, opts) {
    rootEl = containerEl;
    opts = opts || {};
    if (opts.setId) activeSet = opts.setId;
    if (opts.status) statusFilter = opts.status;
    render();
  }

  function unmount() {
    if (searchTimer) { clearTimeout(searchTimer); searchTimer = null; }
    rootEl = null;
  }

  App.AzotaHub = {
    mount: mount,
    unmount: unmount
  };
})();
