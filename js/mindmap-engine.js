/* =========================================================
   Interactive Mind Map Engine (Sơ đồ Tư duy Kiến thức)
   - Hybrid SVG Curved Bézier Connectors + KaTeX-enabled Nodes
   - Auto-generates structured Mind Map for ALL 18 Lessons
   - Interactive: Expand/Collapse branches, Click to Jump to Unit,
     Active/Mastered visual states & Fullscreen Modal Zoom
   Contract: window.AfinApp.MindMap = { render, openFullscreen }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtmlKeepMath(html) {
    return String(html || '')
      .replace(/<br\s*\/?>/gi, ' · ')
      .replace(/<\/li>/gi, ' · ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function extractShortSnippet(text, maxLen) {
    const clean = stripHtmlKeepMath(text);
    if (clean.length <= maxLen) return clean;
    // Avoid slicing in the middle of either $...$ or $$...$$ KaTeX expressions
    let cut = maxLen;
    let inDisp = false;
    let inInl = false;
    for (let i = 0; i < Math.min(clean.length, cut); i++) {
      if (clean[i] === '$' && (i === 0 || clean[i - 1] !== '\\')) {
        if (clean[i + 1] === '$' && !inInl) {
          inDisp = !inDisp;
          i++;
        } else if (!inDisp) {
          inInl = !inInl;
        }
      }
    }
    if (inDisp || inInl) {
      const closeTok = inDisp ? '$$' : '$';
      const nextEnd = clean.indexOf(closeTok, cut);
      if (nextEnd !== -1 && nextEnd - cut < 70) {
        cut = nextEnd + closeTok.length;
      } else {
        const prevStart = clean.lastIndexOf(closeTok, cut - 1);
        if (prevStart > 16) cut = prevStart;
      }
    }
    return clean.slice(0, cut).trim() + '…';
  }

  function extractUnitFormulas(sectionObj, unit) {
    const blocks = (sectionObj && sectionObj.blocks) || [];
    const found = [];
    (unit.blockIndices || []).forEach(function (bi) {
      const blk = blocks[bi];
      if (!blk) return;
      if (blk.content) {
        const matches = blk.content.match(/\$\$[\s\S]*?\$\$/g);
        if (matches) {
          matches.forEach(function (m) {
            const inner = m.slice(2, -2).trim();
            if (inner.length > 0 && inner.length <= 140 && found.length < 2) {
              found.push('$' + inner + '$');
            }
          });
        }
      }
    });
    return found;
  }

  function buildMindMapModel(sectionObj, passedUnits) {
    const ss = (App.SELF_STUDY || {})[sectionObj.id];
    const rev = (App.LESSON_REVIEWS || {})[sectionObj.id];
    const units = (ss && Array.isArray(ss.units)) ? ss.units : [];
    const blocks = (sectionObj && sectionObj.blocks) || [];
    const passedSet = Array.isArray(passedUnits) ? passedUnits : [];

    const branches = units.map(function (u, idx) {
      const leaves = [];
      // 1. Short sub-concept titles from textbook blocks
      (u.blockIndices || []).forEach(function (bi) {
        const b = blocks[bi];
        if (b && b.type !== 'example' && b.type !== 'tip' && b.title) {
          leaves.push({ kind: 'concept', text: b.title });
        }
      });
      // 2. Extracted display formula chip if available
      const fms = extractUnitFormulas(sectionObj, u);
      if (fms.length) {
        leaves.push({ kind: 'formula', text: fms[0] });
      }
      if (!leaves.length && u.coachGuide) {
        leaves.push({ kind: 'concept', text: extractShortSnippet(u.coachGuide, 90) });
      }
      return {
        type: 'unit',
        stepIdx: idx,
        id: u.id,
        code: 'Chặng ' + (idx + 1),
        title: u.title,
        done: passedSet.indexOf(u.id) !== -1,
        leaves: leaves.slice(0, 3)
      };
    });

    // Core Formula & Exam Trap Branch from LESSON_REVIEWS
    const traps = (rev && Array.isArray(rev.commonTraps)) ? rev.commonTraps : [];
    if (traps.length) {
      branches.push({
        type: 'trap',
        stepIdx: units.length,
        id: sectionObj.id + '-traps',
        code: 'Bẫy thi',
        title: 'Điểm dễ mất điểm Trắc nghiệm',
        done: false,
        leaves: traps.slice(0, 2).map(function (t) {
          return { kind: 'trap', text: extractShortSnippet(t, 95) };
        })
      });
    }

    return {
      code: sectionObj.code,
      title: sectionObj.title,
      branches: branches
    };
  }

  function drawConnectors(wrapper) {
    if (!wrapper) return;
    const svg = wrapper.querySelector('.mm-svg-layer');
    const rootNode = wrapper.querySelector('.mm-root-node');
    const branchNodes = wrapper.querySelectorAll('.mm-branch-node');
    if (!svg || !rootNode || !branchNodes.length) return;

    const wRect = wrapper.getBoundingClientRect();
    if (wRect.width < 40 || wRect.height < 40) return;

    svg.setAttribute('width', String(Math.ceil(wRect.width)));
    svg.setAttribute('height', String(Math.ceil(wRect.height)));
    svg.setAttribute('viewBox', '0 0 ' + Math.ceil(wRect.width) + ' ' + Math.ceil(wRect.height));

    const rRect = rootNode.getBoundingClientRect();
    const x1 = rRect.right - wRect.left;
    const y1 = rRect.top + rRect.height / 2 - wRect.top;

    let paths = '';
    branchNodes.forEach(function (bn) {
      const bRect = bn.getBoundingClientRect();
      const x2 = bRect.left - wRect.left;
      const y2 = bRect.top + bRect.height / 2 - wRect.top;
      const dx = Math.max(24, (x2 - x1) * 0.52);
      const isTrap = bn.classList.contains('mm-branch-trap');
      const isActive = bn.classList.contains('is-active');
      const isDone = bn.classList.contains('is-done');
      const cls = 'mm-edge' + (isTrap ? ' edge-trap' : (isActive ? ' edge-active' : (isDone ? ' edge-done' : '')));
      paths += '<path class="' + cls + '" d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C ' + (x1 + dx).toFixed(1) + ' ' + y1.toFixed(1) + ', ' + (x2 - dx).toFixed(1) + ' ' + y2.toFixed(1) + ', ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" />';
      paths += '<circle class="mm-edge-dot ' + (isTrap ? 'edge-trap' : (isActive ? 'edge-active' : (isDone ? 'edge-done' : ''))) + '" cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="3.2" />';
    });
    svg.innerHTML = paths;
  }

  function render(container, sectionObj, opts) {
    if (!container || !sectionObj) return function () {};
    opts = opts || {};
    const activeIdx = typeof opts.activeStepIdx === 'number' ? opts.activeStepIdx : -1;
    const passedUnits = opts.passedUnits || [];
    const compact = Boolean(opts.compact);
    const model = buildMindMapModel(sectionObj, passedUnits);

    let h = '<div class="mm-container ' + (compact ? 'mm-compact' : 'mm-expanded') + '">';
    if (!opts.hideHeader) {
      h += '  <div class="mm-toolbar">';
      h += '    <div class="mm-tb-left"><strong>Sơ đồ tư duy ' + escapeHtml(model.code) + '</strong><span>Bấm vào bất kỳ nhánh nào để chuyển thẳng đến chặng đó</span></div>';
      if (!opts.isFullscreen) {
        h += '    <button class="btn btn-sm btn-ghost" data-mm-zoom="1">' + App.icon('expand', 13) + '<span>Phóng to</span></button>';
      }
      h += '  </div>';
    }

    h += '  <div class="mm-canvas-stage">';
    h += '    <svg class="mm-svg-layer" aria-hidden="true"></svg>';
    h += '    <div class="mm-tree-grid">';
    h += '      <div class="mm-root-col">';
    h += '        <div class="mm-root-node">';
    h += '          <span class="mm-root-code">' + escapeHtml(model.code) + '</span>';
    h += '          <div class="mm-root-title">' + escapeHtml(model.title) + '</div>';
    h += '        </div>';
    h += '      </div>';

    h += '      <div class="mm-branches-col">';
    model.branches.forEach(function (br) {
      const isAct = br.type === 'unit' && br.stepIdx === activeIdx;
      const cls = 'mm-branch-node' + (br.type === 'trap' ? ' mm-branch-trap' : '') + (isAct ? ' is-active' : '') + (br.done ? ' is-done' : '');
      h += '        <button type="button" class="' + cls + '" data-mm-step="' + br.stepIdx + '">';
      h += '          <div class="mm-branch-head">';
      h += '            <span class="mm-branch-badge">' + (br.done ? App.icon('check', 11) + ' ' : '') + escapeHtml(br.code) + '</span>';
      h += '            <span class="mm-branch-title">' + escapeHtml(br.title) + '</span>';
      h += '          </div>';
      if (br.leaves && br.leaves.length) {
        h += '          <div class="mm-leaves">';
        br.leaves.forEach(function (lf) {
          h += '            <div class="mm-leaf mm-leaf-' + lf.kind + '">' + lf.text + '</div>';
        });
        h += '          </div>';
      }
      h += '        </button>';
    });
    h += '      </div>';
    h += '    </div>';
    h += '  </div>';
    h += '</div>';

    container.innerHTML = h;
    App.renderMath(container);

    const stage = container.querySelector('.mm-canvas-stage');
    const redraw = function () { drawConnectors(stage); };

    // Redraw after layout & KaTeX rendering settle
    requestAnimationFrame(redraw);
    const t1 = setTimeout(redraw, 140);
    const t2 = setTimeout(redraw, 420);
    window.addEventListener('resize', redraw);

    container.querySelectorAll('[data-mm-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (typeof opts.onSelectStep === 'function') {
          opts.onSelectStep(Number(btn.dataset.mmStep));
        }
      });
    });

    const zoomBtn = container.querySelector('[data-mm-zoom]');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', function () {
        openFullscreen(sectionObj, opts);
      });
    }

    return {
      redraw: redraw,
      destroy: function () {
        clearTimeout(t1);
        clearTimeout(t2);
        window.removeEventListener('resize', redraw);
      }
    };
  }

  let fsModal = null;
  let fsHandle = null;

  function closeFullscreen() {
    if (fsHandle && typeof fsHandle.destroy === 'function') {
      fsHandle.destroy();
      fsHandle = null;
    }
    if (fsModal) {
      fsModal.classList.remove('open');
      fsModal.setAttribute('aria-hidden', 'true');
    }
  }

  function openFullscreen(sectionObj, opts) {
    if (!fsModal) {
      fsModal = document.createElement('div');
      fsModal.className = 'modal-overlay';
      fsModal.id = 'mindmap-fs-modal';
      fsModal.setAttribute('aria-hidden', 'true');
      fsModal.innerHTML =
        '<div class="modal-card modal-mindmap" role="dialog" aria-label="Sơ đồ tư duy hệ thống hóa kiến thức">' +
        '  <div class="modal-header">' +
        '    <div><span class="drawer-kicker">Hệ thống hóa trực quan</span><h2 id="mm-modal-heading">Sơ đồ tư duy</h2></div>' +
        '    <button class="icon-btn" id="close-mm-modal-btn" aria-label="Đóng">' +
        '      <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
        '    </button>' +
        '  </div>' +
        '  <div class="modal-body" id="mm-modal-body"></div>' +
        '</div>';
      document.body.appendChild(fsModal);
      fsModal.addEventListener('click', function (e) { if (e.target === fsModal) closeFullscreen(); });
      fsModal.querySelector('#close-mm-modal-btn').addEventListener('click', closeFullscreen);
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && fsModal && fsModal.classList.contains('open')) closeFullscreen();
      });
    }

    const head = fsModal.querySelector('#mm-modal-heading');
    if (head) head.textContent = 'Sơ đồ tư duy ' + sectionObj.code + ' — ' + sectionObj.title;
    fsModal.classList.add('open');
    fsModal.setAttribute('aria-hidden', 'false');

    const body = fsModal.querySelector('#mm-modal-body');
    if (fsHandle && typeof fsHandle.destroy === 'function') fsHandle.destroy();
    fsHandle = render(body, sectionObj, Object.assign({}, opts, {
      compact: false,
      isFullscreen: true,
      hideHeader: true,
      onSelectStep: function (idx) {
        closeFullscreen();
        if (opts && typeof opts.onSelectStep === 'function') opts.onSelectStep(idx);
      }
    }));
  }

  App.MindMap = {
    render: render,
    openFullscreen: openFullscreen,
    closeFullscreen: closeFullscreen
  };
})();
