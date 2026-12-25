/* =========================================================
   Lecture Presentation Slide Viewer (Trình chiếu Slide PPT/PDF)
   Displays exported high-DPI images from all 10 lecture decks
   (works offline on file:// AND localhost with zero dependencies).
   Contract: window.AfinApp.SlideViewer
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  const PREF_KEY = 'afin_slide_viewer_state_v1';
  let savedPos = {};
  try {
    savedPos = JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {};
  } catch (e) {
    savedPos = {};
  }

  function savePos(deckId, idx) {
    savedPos[deckId] = idx;
    try { localStorage.setItem(PREF_KEY, JSON.stringify(savedPos)); } catch (e) {}
  }

  function pad3(n) {
    const s = String(n);
    if (s.length >= 3) return s;
    if (s.length === 2) return '0' + s;
    return '00' + s;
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

  function getDecks() {
    return Array.isArray(App.SLIDE_DECKS) ? App.SLIDE_DECKS : [];
  }

  function getDecksForLesson(lessonId) {
    const decks = getDecks();
    const matched = decks.filter(function (d) {
      return Array.isArray(d.lessons) && d.lessons.indexOf(lessonId) !== -1;
    });
    return matched.length ? matched : decks;
  }

  function slideUrl(deck, oneBasedIdx) {
    return deck.basePath + '/slide-' + pad3(oneBasedIdx) + '.jpg';
  }

  let activeCleanup = null;
  let activeInstance = null;
  let modalEl = null;

  function mount(containerEl, opts) {
    unmount();
    if (!containerEl) return;
    opts = opts || {};

    const decks = getDecks();
    if (!decks.length) {
      containerEl.innerHTML = '<div class="readout-box">Chưa tìm thấy dữ liệu slide bài giảng.</div>';
      return;
    }

    const lessonId = opts.lessonId || null;
    const isModal = Boolean(opts.isModal);
    let chapterFilter = 'all'; // 'all' | '1' | '2'

    // Pick initial deck matching lesson or explicit deckId
    let activeDeck = null;
    if (opts.deckId) {
      activeDeck = decks.find(function (d) { return d.id === opts.deckId; }) || null;
    }
    if (!activeDeck && lessonId) {
      activeDeck = decks.find(function (d) {
        return Array.isArray(d.lessons) && d.lessons.indexOf(lessonId) !== -1;
      }) || null;
    }
    if (!activeDeck) activeDeck = decks[0];

    let curIdx = Math.max(1, Math.min(activeDeck.count, Number(savedPos[activeDeck.id]) || 1));
    let showGrid = false;
    let zoomPct = 100; // 100 = fit
    let isPresenting = false;
    let enteredNativeFs = false;

    // Keep outer shell DOM node alive permanently so fullscreen & transitions never drop!
    const shellEl = document.createElement('div');
    shellEl.id = 'slv-shell';
    shellEl.className = 'slv-shell' + (isModal ? ' slv-is-modal' : '');
    containerEl.innerHTML = '';
    containerEl.appendChild(shellEl);

    function isShellVisible() {
      if (isModal) return false;
      if (isPresenting) return containerEl.isConnected;
      return Boolean(containerEl.isConnected && shellEl.getClientRects && shellEl.getClientRects().length > 0);
    }

    function isSplitWithNotebook() {
      if (isModal) return false;
      const nbOpen = Boolean(App.StudyNotebook && typeof App.StudyNotebook.isOpen === 'function' && App.StudyNotebook.isOpen());
      const nbIsFull = document.body.classList.contains('nb-mode-full');
      return nbOpen && !nbIsFull && isShellVisible();
    }

    function syncPresentUI() {
      const dualActive = isSplitWithNotebook();
      shellEl.classList.toggle('slv-present-mode', isPresenting);
      shellEl.classList.toggle('slv-dual-mode', dualActive);
      document.body.classList.toggle('slv-presenting', isPresenting && !isModal);
      document.body.classList.toggle('slv-nb-split', dualActive);
      const fsBtn = shellEl.querySelector('#slv-fs-btn');
      if (fsBtn) {
        fsBtn.classList.toggle('btn-primary', isPresenting);
        fsBtn.title = isPresenting ? 'Thoát trình chiếu toàn màn hình (Esc)' : 'Trình chiếu toàn màn hình (F)';
        fsBtn.innerHTML = icon('expand', 13) + '<span class="hide-sm">' + (isPresenting ? 'Thu nhỏ' : 'Toàn màn hình') + '</span>';
      }
      if (dualActive) updateSlideInPlace();
    }

    function setPresenting(next) {
      isPresenting = Boolean(next);
      syncPresentUI();
      if (isPresenting) {
        const docEl = document.documentElement;
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
          const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
          if (req) {
            enteredNativeFs = true;
            const res = req.call(docEl);
            if (res && typeof res.catch === 'function') res.catch(function () {});
          }
        }
      } else if (enteredNativeFs && (document.fullscreenElement || document.webkitFullscreenElement)) {
        enteredNativeFs = false;
        const ex = document.exitFullscreen || document.webkitExitFullscreen;
        if (ex) {
          const res = ex.call(document);
          if (res && typeof res.catch === 'function') res.catch(function () {});
        }
      }
    }

    function preloadNeighbors() {
      const step = isSplitWithNotebook() ? 2 : 1;
      for (let off = 1; off <= step + 1; off++) {
        if (curIdx + off <= activeDeck.count) { const imF = new Image(); imF.src = slideUrl(activeDeck, curIdx + off); }
      }
      if (curIdx > 1) { const imB = new Image(); imB.src = slideUrl(activeDeck, Math.max(1, curIdx - step)); }
    }

    function updateSlideInPlace() {
      const img = shellEl.querySelector('#slv-slide-img');
      if (!img) { render(); return; }
      const dualActive = isSplitWithNotebook();
      const url = slideUrl(activeDeck, curIdx);
      img.src = url;
      img.alt = 'Slide ' + curIdx + ' / ' + activeDeck.count;

      const b1 = shellEl.querySelector('#slv-badge-1');
      if (b1) b1.textContent = 'Trang ' + curIdx;

      const img2 = shellEl.querySelector('#slv-slide-img-2');
      const b2 = shellEl.querySelector('#slv-badge-2');
      const empty2 = shellEl.querySelector('#slv-slot-empty');
      const hasSecond = curIdx + 1 <= activeDeck.count;
      if (img2) {
        if (hasSecond) {
          img2.src = slideUrl(activeDeck, curIdx + 1);
          img2.alt = 'Slide ' + (curIdx + 1) + ' / ' + activeDeck.count;
          img2.style.display = '';
        } else {
          img2.style.display = 'none';
        }
      }
      if (b2) {
        b2.textContent = hasSecond ? ('Trang ' + (curIdx + 1)) : '';
        b2.style.display = hasSecond ? '' : 'none';
      }
      if (empty2) empty2.style.display = hasSecond ? 'none' : 'flex';

      const rangePill = shellEl.querySelector('#slv-dual-range');
      if (rangePill) {
        rangePill.textContent = (hasSecond && dualActive)
          ? (curIdx + '–' + (curIdx + 1) + ' / ' + activeDeck.count)
          : (curIdx + ' / ' + activeDeck.count);
      }

      const jmp = shellEl.querySelector('#slv-jump-input');
      if (jmp) jmp.value = String(curIdx);

      const atFirst = curIdx <= 1;
      const atLast = dualActive ? (curIdx + 1 >= activeDeck.count) : (curIdx >= activeDeck.count);
      ['#slv-first-btn', '#slv-prev-btn', '#slv-edge-prev'].forEach(function (s) {
        const el = shellEl.querySelector(s);
        if (el) el.disabled = atFirst;
      });
      ['#slv-next-btn', '#slv-edge-next', '#slv-last-btn'].forEach(function (s) {
        const el = shellEl.querySelector(s);
        if (el) el.disabled = atLast;
      });

      const scrollEl = shellEl.querySelector('#slv-img-scroll');
      if (scrollEl && zoomPct === 100) {
        scrollEl.scrollTop = 0;
        scrollEl.scrollLeft = 0;
      }
      preloadNeighbors();
    }

    function render() {
      const filteredDecks = decks.filter(function (d) {
        if (chapterFilter === '1') return d.chapter === 1;
        if (chapterFilter === '2') return d.chapter === 2;
        return true;
      });
      const recommended = lessonId ? getDecksForLesson(lessonId) : [];
      const curUrl = slideUrl(activeDeck, curIdx);
      const lessonBadges = (activeDeck.lessons || []).map(function (l) {
        return '§' + l;
      }).join(', ');

      let h = '';

      // Top bar: Deck picker + Chapter filter + Controls
      h += '  <div class="slv-topbar">';
      h += '    <div class="slv-tb-left">';
      if (isModal) {
        h += '      <button type="button" class="btn btn-sm" id="slv-close-modal">' + icon('chevronLeft', 14) + '<span>Đóng</span></button>';
      }
      h += '      <div class="segmented-control slv-ch-tabs">';
      h += '        <button type="button" class="seg-btn ' + (chapterFilter === 'all' ? 'active' : '') + '" data-slv-ch="all">Tất cả (' + decks.length + ')</button>';
      h += '        <button type="button" class="seg-btn ' + (chapterFilter === '1' ? 'active' : '') + '" data-slv-ch="1">Ch.I</button>';
      h += '        <button type="button" class="seg-btn ' + (chapterFilter === '2' ? 'active' : '') + '" data-slv-ch="2">Ch.II</button>';
      h += '      </div>';
      h += '      <select class="slv-deck-select" id="slv-deck-select" aria-label="Chọn bài giảng trình chiếu">';
      filteredDecks.forEach(function (d) {
        const isRec = lessonId && Array.isArray(d.lessons) && d.lessons.indexOf(lessonId) !== -1;
        h += '        <option value="' + escapeHtml(d.id) + '" ' + (d.id === activeDeck.id ? 'selected' : '') + '>' +
          (isRec ? '★ ' : '') + '[Ch.' + (d.chapter === 1 ? 'I' : 'II') + '] ' + escapeHtml(d.title) + ' (' + d.count + ' slide)</option>';
      });
      h += '      </select>';
      h += '    </div>';

      h += '    <div class="slv-tb-right">';
      h += '      <button type="button" class="btn btn-sm ' + (showGrid ? 'btn-primary' : '') + '" id="slv-grid-btn" title="Xem lưới toàn bộ slide để nhảy nhanh">' + icon('layers', 13) + '<span>' + (showGrid ? 'Xem từng slide' : 'Lưới (' + activeDeck.count + ')') + '</span></button>';
      h += '      <div class="slv-zoom-grp" role="group" aria-label="Thu phóng slide">';
      h += '        <button type="button" id="slv-zoom-out" title="Thu nhỏ">−</button>';
      h += '        <span id="slv-zoom-val">' + (zoomPct === 100 ? 'Vừa' : (zoomPct + '%')) + '</span>';
      h += '        <button type="button" id="slv-zoom-in" title="Phóng to">+</button>';
      h += '      </div>';
      h += '      <span class="slv-dual-range" id="slv-dual-range">' + (curIdx + 1 <= activeDeck.count ? (curIdx + '–' + (curIdx + 1)) : curIdx) + ' / ' + activeDeck.count + '</span>';
      h += '      <button type="button" class="btn btn-sm nb-trigger-btn" data-nb-trigger="1" title="Mở / Đóng Vở ghi chia đôi (V hoặc Alt+N)">' + icon('notebook', 13) + '<span class="hide-sm">Vở ghi (V)</span></button>';
      h += '      <button type="button" class="btn btn-sm ' + (isPresenting ? 'btn-primary' : '') + '" id="slv-fs-btn" title="' + (isPresenting ? 'Thoát trình chiếu toàn màn hình (Esc)' : 'Trình chiếu toàn màn hình (F)') + '">' + icon('expand', 13) + '<span class="hide-sm">' + (isPresenting ? 'Thu nhỏ' : 'Toàn màn hình') + '</span></button>';
      h += '    </div>';
      h += '  </div>';

      // Compact single info + recommended decks bar (maximizes slide canvas height!)
      h += '  <div class="slv-meta-bar slv-meta-compact">';
      h += '    <div class="slv-meta-left">';
      h += '      <span class="slv-meta-title">' + escapeHtml(activeDeck.title) + '</span>';
      h += '      <span class="tag tag-amber">' + escapeHtml(activeDeck.sourceGroup || 'Bài giảng lớp') + '</span>';
      if (lessonBadges) h += '      <span class="tag tag-cyan">' + escapeHtml(lessonBadges) + '</span>';
      h += '      <span class="tag">' + (activeDeck.fileType === 'pdf' ? 'PDF gốc' : 'PPT gốc') + ' · ' + activeDeck.count + ' trang</span>';
      h += '    </div>';
      if (recommended.length && recommended.length < decks.length) {
        h += '    <div class="slv-rec-inline">';
        h += '      <span class="slv-rec-lbl">Gợi ý §' + escapeHtml(lessonId) + ':</span>';
        recommended.forEach(function (d) {
          h += '      <button type="button" class="slv-rec-chip ' + (d.id === activeDeck.id ? 'active' : '') + '" data-slv-pick="' + escapeHtml(d.id) + '">' + escapeHtml(d.title) + ' (' + d.count + ')</button>';
        });
        h += '    </div>';
      }
      h += '  </div>';

      // Main viewport: Single Slide OR Thumbnail Grid
      if (showGrid) {
        h += '  <div class="slv-grid-wrap" id="slv-grid-wrap">';
        for (let i = 1; i <= activeDeck.count; i++) {
          h += '    <button type="button" class="slv-grid-item ' + (i === curIdx ? 'active' : '') + '" data-slv-jump="' + i + '">';
          h += '      <img src="' + slideUrl(activeDeck, i) + '" alt="Slide ' + i + '" loading="lazy" />';
          h += '      <span>Trang ' + i + '</span>';
          h += '    </button>';
        }
        h += '  </div>';
      } else {
        const hasSecond = curIdx + 1 <= activeDeck.count;
        h += '  <div class="slv-stage-wrap" id="slv-stage-wrap">';
        h += '    <button type="button" class="slv-edge-nav prev" id="slv-edge-prev" ' + (curIdx <= 1 ? 'disabled' : '') + ' aria-label="Slide trước">‹</button>';
        h += '    <div class="slv-img-scroll" id="slv-img-scroll">';
        h += '      <div class="slv-slide-slot slv-slot-primary">';
        h += '        <span class="slv-slot-badge" id="slv-badge-1">Trang ' + curIdx + '</span>';
        h += '        <img class="slv-slide-img" id="slv-slide-img" src="' + curUrl + '" alt="Slide ' + curIdx + ' / ' + activeDeck.count + '" style="width:' + (zoomPct === 100 ? '100%' : (zoomPct + '%')) + ';max-width:' + (zoomPct === 100 ? '100%' : 'none') + ';" />';
        h += '      </div>';
        h += '      <div class="slv-slide-slot slv-slot-secondary" id="slv-slot-2">';
        h += '        <span class="slv-slot-badge" id="slv-badge-2" style="display:' + (hasSecond ? '' : 'none') + ';">' + (hasSecond ? ('Trang ' + (curIdx + 1)) : '') + '</span>';
        h += '        <img class="slv-slide-img" id="slv-slide-img-2" src="' + (hasSecond ? slideUrl(activeDeck, curIdx + 1) : '') + '" alt="' + (hasSecond ? ('Slide ' + (curIdx + 1) + ' / ' + activeDeck.count) : '') + '" style="display:' + (hasSecond ? '' : 'none') + ';width:100%;max-width:100%;" />';
        h += '        <div class="slv-slot-empty" id="slv-slot-empty" style="display:' + (hasSecond ? 'none' : 'flex') + ';">Đã hết slide · Trang cuối ' + activeDeck.count + '</div>';
        h += '      </div>';
        h += '    </div>';
        h += '    <button type="button" class="slv-edge-nav next" id="slv-edge-next" ' + (curIdx >= activeDeck.count ? 'disabled' : '') + ' aria-label="Slide tiếp">›</button>';
        h += '  </div>';

        // Compact Navigation & Jump Footer
        h += '  <div class="slv-footer">';
        h += '    <div class="slv-nav-group">';
        h += '      <button type="button" class="btn btn-sm" id="slv-first-btn" ' + (curIdx <= 1 ? 'disabled' : '') + ' title="Trang đầu">«</button>';
        h += '      <button type="button" class="btn btn-sm" id="slv-prev-btn" ' + (curIdx <= 1 ? 'disabled' : '') + '>' + icon('chevronLeft', 14) + '<span>Trước</span></button>';
        h += '      <div class="slv-jump-box">';
        h += '        <span>Trang</span>';
        h += '        <input type="number" min="1" max="' + activeDeck.count + '" value="' + curIdx + '" id="slv-jump-input" aria-label="Số trang slide" />';
        h += '        <span>/ ' + activeDeck.count + '</span>';
        h += '      </div>';
        h += '      <button type="button" class="btn btn-sm btn-primary" id="slv-next-btn" ' + (curIdx >= activeDeck.count ? 'disabled' : '') + '><span>Tiếp</span>' + icon('chevronRight', 14) + '</button>';
        h += '      <button type="button" class="btn btn-sm" id="slv-last-btn" ' + (curIdx >= activeDeck.count ? 'disabled' : '') + ' title="Trang cuối">»</button>';
        h += '    </div>';
        h += '    <span class="slv-hint-txt">Mẹo: dùng phím <strong>←</strong> / <strong>→</strong> để lật slide · bấm <strong>Lưới</strong> để xem nhanh · <strong>Esc</strong> để thoát toàn màn hình</span>';
        h += '  </div>';
      }

      shellEl.innerHTML = h;
      syncPresentUI();

      if (!showGrid) {
        preloadNeighbors();
      }

      bindEvents();
    }

    function goSlide(n) {
      const clamped = Math.max(1, Math.min(activeDeck.count, Number(n) || 1));
      if (clamped === curIdx && !showGrid) return;
      const wasGrid = showGrid;
      curIdx = clamped;
      showGrid = false;
      savePos(activeDeck.id, curIdx);
      if (wasGrid) {
        render();
      } else {
        updateSlideInPlace();
      }
    }

    function switchDeck(id) {
      const next = decks.find(function (d) { return d.id === id; });
      if (!next) return;
      activeDeck = next;
      curIdx = Math.max(1, Math.min(activeDeck.count, Number(savedPos[activeDeck.id]) || 1));
      showGrid = false;
      zoomPct = 100;
      render();
    }

    function bindEvents() {
      const closeBtn = shellEl.querySelector('#slv-close-modal');
      if (closeBtn) closeBtn.addEventListener('click', closeModal);

      shellEl.querySelectorAll('[data-slv-ch]').forEach(function (b) {
        b.addEventListener('click', function () {
          chapterFilter = b.dataset.slvCh;
          const pool = decks.filter(function (d) {
            return chapterFilter === 'all' ? true : String(d.chapter) === chapterFilter;
          });
          if (pool.length && !pool.some(function (d) { return d.id === activeDeck.id; })) {
            activeDeck = pool[0];
            curIdx = Math.max(1, Math.min(activeDeck.count, Number(savedPos[activeDeck.id]) || 1));
          }
          render();
        });
      });

      const sel = shellEl.querySelector('#slv-deck-select');
      if (sel) sel.addEventListener('change', function () { switchDeck(sel.value); });

      shellEl.querySelectorAll('[data-slv-pick]').forEach(function (b) {
        b.addEventListener('click', function () { switchDeck(b.dataset.slvPick); });
      });

      const gridBtn = shellEl.querySelector('#slv-grid-btn');
      if (gridBtn) gridBtn.addEventListener('click', function () {
        showGrid = !showGrid;
        render();
      });

      shellEl.querySelectorAll('[data-slv-jump]').forEach(function (b) {
        b.addEventListener('click', function () { goSlide(Number(b.dataset.slvJump)); });
      });

      const zOut = shellEl.querySelector('#slv-zoom-out');
      const zIn = shellEl.querySelector('#slv-zoom-in');
      if (zOut) zOut.addEventListener('click', function () {
        zoomPct = Math.max(100, zoomPct - 25);
        render();
      });
      if (zIn) zIn.addEventListener('click', function () {
        zoomPct = Math.min(200, zoomPct + 25);
        render();
      });

      const fsBtn = shellEl.querySelector('#slv-fs-btn');
      if (fsBtn) fsBtn.addEventListener('click', function () {
        setPresenting(!isPresenting);
      });

      const firstBtn = shellEl.querySelector('#slv-first-btn');
      const prevBtn = shellEl.querySelector('#slv-prev-btn');
      const edgePrev = shellEl.querySelector('#slv-edge-prev');
      const nextBtn = shellEl.querySelector('#slv-next-btn');
      const edgeNext = shellEl.querySelector('#slv-edge-next');
      const lastBtn = shellEl.querySelector('#slv-last-btn');

      function stepDir(dir) {
        const step = isSplitWithNotebook() ? 2 : 1;
        goSlide(curIdx + dir * step);
      }

      if (firstBtn) firstBtn.addEventListener('click', function () { goSlide(1); });
      if (prevBtn) prevBtn.addEventListener('click', function () { stepDir(-1); });
      if (edgePrev) edgePrev.addEventListener('click', function () { stepDir(-1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { stepDir(1); });
      if (edgeNext) edgeNext.addEventListener('click', function () { stepDir(1); });
      if (lastBtn) lastBtn.addEventListener('click', function () {
        goSlide(isSplitWithNotebook() && activeDeck.count > 1 ? Math.max(1, activeDeck.count - 1) : activeDeck.count);
      });

      const jmp = shellEl.querySelector('#slv-jump-input');
      if (jmp) {
        jmp.addEventListener('change', function () { goSlide(Number(jmp.value)); });
        jmp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') goSlide(Number(jmp.value));
        });
      }

      // Wire Vở ghi trigger inside dynamically rendered viewer
      shellEl.querySelectorAll('[data-nb-trigger]').forEach(function (nbBtn) {
        nbBtn.addEventListener('click', function () {
          if (App.StudyNotebook && typeof App.StudyNotebook.toggle === 'function') {
            App.StudyNotebook.toggle(lessonId || 'general');
          }
        });
      });
      if (App.StudyNotebook && typeof App.StudyNotebook.syncTriggerBadges === 'function') {
        App.StudyNotebook.syncTriggerBadges(lessonId || 'general');
      }
    }

    function onFsChange() {
      const inNative = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (!inNative && enteredNativeFs && isPresenting) {
        enteredNativeFs = false;
        isPresenting = false;
        syncPresentUI();
      }
    }

    function onKey(e) {
      if (!document.body.contains(containerEl)) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape') {
        const nb = document.getElementById('study-nb-overlay');
        if (nb && nb.classList.contains('open')) return;
        if (isPresenting) {
          setPresenting(false);
          return;
        }
        if (isModal) {
          closeModal();
          return;
        }
      }
      if (showGrid) return;
      const step = isSplitWithNotebook() ? 2 : 1;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goSlide(curIdx + step);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goSlide(curIdx - step);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goSlide(1);
      } else if (e.key === 'End') {
        e.preventDefault();
        goSlide(isSplitWithNotebook() && activeDeck.count > 1 ? Math.max(1, activeDeck.count - 1) : activeDeck.count);
      } else if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.altKey && !e.metaKey) {
        e.preventDefault();
        setPresenting(!isPresenting);
      }
    }

    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    window.addEventListener('keydown', onKey);
    activeInstance = {
      isVisible: isShellVisible,
      isPresenting: function () { return isPresenting; },
      getLessonId: function () { return lessonId || (activeDeck && activeDeck.lessons && activeDeck.lessons[0]) || 'general'; },
      syncSplit: function () {
        if (showGrid && isSplitWithNotebook()) {
          showGrid = false;
          render();
        } else {
          syncPresentUI();
        }
      }
    };
    activeCleanup = function () {
      activeInstance = null;
      document.body.classList.remove('slv-presenting');
      document.body.classList.remove('slv-nb-split');
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKey);
    };

    render();
  }

  function unmount() {
    if (typeof activeCleanup === 'function') {
      try { activeCleanup(); } catch (e) {}
      activeCleanup = null;
    }
    activeInstance = null;
  }

  function openModal(opts) {
    if (!modalEl || !document.body.contains(modalEl)) {
      modalEl = document.createElement('div');
      modalEl.id = 'slv-modal-overlay';
      modalEl.className = 'slv-modal-overlay';
      modalEl.setAttribute('role', 'dialog');
      modalEl.setAttribute('aria-modal', 'true');
      document.body.appendChild(modalEl);
    }
    modalEl.classList.add('open');
    document.body.classList.add('slv-modal-open');
    mount(modalEl, Object.assign({}, opts || {}, { isModal: true }));
  }

  function closeModal() {
    unmount();
    document.body.classList.remove('slv-modal-open');
    if (modalEl) {
      modalEl.classList.remove('open');
      modalEl.innerHTML = '';
    }
  }

  App.SlideViewer = {
    mount: mount,
    unmount: unmount,
    openModal: openModal,
    closeModal: closeModal,
    getDecksForLesson: getDecksForLesson,
    syncNotebookSplit: function () {
      if (activeInstance && typeof activeInstance.syncSplit === 'function') activeInstance.syncSplit();
    },
    isVisible: function () {
      return Boolean(activeInstance && activeInstance.isVisible());
    },
    getActiveLessonId: function () {
      return activeInstance ? activeInstance.getLessonId() : null;
    }
  };
})();
