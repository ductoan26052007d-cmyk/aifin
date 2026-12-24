/* =========================================================
   Interactive Concept Schematic Engine (Sơ đồ hóa Khái niệm)
   Renders 5 clean visual diagram types for abstract geometry:
     1. 'flow'      — Step-by-step logic / proof / algorithm chain
     2. 'commute'   — 2x2 mathematical mapping / commutative square
     3. 'tree'      — Decision / classification branching tree
     4. 'hierarchy' — Nested / dual containment layers (e.g. Erlangen)
     5. 'compare'   — Side-by-side contrast with bridge symbol (VS / ⇔ / ≠)
   Every node is clickable to reveal a crisp KaTeX insight bar.
   Contract: window.AfinApp.ConceptDiagrams = { render }
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  const App = window.AfinApp;
  App.CONCEPT_DIAGRAMS = App.CONCEPT_DIAGRAMS || {};

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toneClass(tone) {
    const valid = { gold: 1, cyan: 1, emerald: 1, rose: 1, violet: 1 };
    return 'cd-tone-' + (valid[tone] ? tone : 'gold');
  }

  function renderNodeBtn(node, idx, activeIdx, extraCls) {
    const cls = 'cd-node ' + toneClass(node.tone) + (extraCls ? ' ' + extraCls : '') + (idx === activeIdx ? ' is-selected' : '');
    let h = '<button type="button" class="' + cls + '" data-cd-idx="' + idx + '">';
    if (node.badge) h += '<span class="cd-badge">' + node.badge + '</span>';
    h += '<div class="cd-node-title">' + node.title + '</div>';
    if (node.formula) h += '<div class="cd-node-formula">' + node.formula + '</div>';
    h += '</button>';
    return h;
  }

  function buildDiagramBody(spec, activeIdx) {
    const nodes = spec.nodes || [];
    const kind = spec.kind || 'flow';

    if (kind === 'flow') {
      const flowCls = 'cd-flow' + (nodes.length >= 4 ? ' cd-flow-n4' : '');
      let h = '<div class="' + flowCls + '">';
      nodes.forEach(function (n, i) {
        h += renderNodeBtn(n, i, activeIdx, 'cd-flow-node');
        if (i < nodes.length - 1) {
          const arrowLbl = (spec.arrows && spec.arrows[i]) ? spec.arrows[i] : '';
          const isBreak = nodes.length === 4 && i === 1;
          h += '<div class="cd-arrow-h' + (isBreak ? ' cd-flow-break' : '') + '" aria-hidden="true">';
          if (arrowLbl) h += '<span class="cd-arrow-lbl">' + arrowLbl + '</span>';
          h += '<span class="cd-arrow-sym">→</span>';
          h += '</div>';
        }
      });
      h += '</div>';
      return h;
    }

    if (kind === 'commute') {
      // 2x2 Commutative / Structural Mapping Square (expects 4 nodes: [TL, TR, BL, BR])
      const topLbl = (spec.arrows && spec.arrows.top) || '→';
      const botLbl = (spec.arrows && spec.arrows.bottom) || '→';
      const leftLbl = (spec.arrows && spec.arrows.left) || '↓';
      const rightLbl = (spec.arrows && spec.arrows.right) || '↓';
      const topDir = (spec.arrows && spec.arrows.topDir) || '→';
      const botDir = (spec.arrows && spec.arrows.bottomDir) || '→';
      const leftDir = (spec.arrows && spec.arrows.leftDir) || '↓';
      const rightDir = (spec.arrows && spec.arrows.rightDir) || '↓';

      let h = '<div class="cd-commute">';
      h += '  <div class="cd-cm-cell">' + (nodes[0] ? renderNodeBtn(nodes[0], 0, activeIdx, '') : '') + '</div>';
      h += '  <div class="cd-cm-harrow"><span class="cd-arrow-lbl">' + topLbl + '</span><span class="cd-arrow-sym">' + topDir + '</span></div>';
      h += '  <div class="cd-cm-cell">' + (nodes[1] ? renderNodeBtn(nodes[1], 1, activeIdx, '') : '') + '</div>';

      h += '  <div class="cd-cm-varrow"><span class="cd-arrow-sym">' + leftDir + '</span><span class="cd-arrow-lbl">' + leftLbl + '</span></div>';
      h += '  <div class="cd-cm-center">' + (spec.centerLabel ? '<span>' + spec.centerLabel + '</span>' : '') + '</div>';
      h += '  <div class="cd-cm-varrow"><span class="cd-arrow-sym">' + rightDir + '</span><span class="cd-arrow-lbl">' + rightLbl + '</span></div>';

      h += '  <div class="cd-cm-cell">' + (nodes[2] ? renderNodeBtn(nodes[2], 2, activeIdx, '') : '') + '</div>';
      h += '  <div class="cd-cm-harrow"><span class="cd-arrow-lbl">' + botLbl + '</span><span class="cd-arrow-sym">' + botDir + '</span></div>';
      h += '  <div class="cd-cm-cell">' + (nodes[3] ? renderNodeBtn(nodes[3], 3, activeIdx, '') : '') + '</div>';
      h += '</div>';
      return h;
    }

    if (kind === 'tree') {
      // Root node [0] + Decision branches [1..n]
      const branches = nodes.slice(1);
      let h = '<div class="cd-tree">';
      h += '  <div class="cd-tree-root">' + (nodes[0] ? renderNodeBtn(nodes[0], 0, activeIdx, 'cd-tree-root-btn') : '') + '</div>';
      h += '  <div class="cd-tree-stem" aria-hidden="true"></div>';
      h += '  <div class="cd-tree-branches" style="--cd-cols:' + Math.max(2, Math.min(4, branches.length)) + '">';
      branches.forEach(function (br, bi) {
        const realIdx = bi + 1;
        const cond = (spec.branchLabels && spec.branchLabels[bi]) || '';
        h += '    <div class="cd-tree-branch">';
        if (cond) h += '      <div class="cd-branch-cond">' + cond + '</div>';
        h += '      ' + renderNodeBtn(br, realIdx, activeIdx, 'cd-tree-leaf');
        h += '    </div>';
      });
      h += '  </div>';
      h += '</div>';
      return h;
    }

    if (kind === 'hierarchy') {
      // Nested / Layered Inclusion Ladder (with optional dual counter-arrow note!)
      let h = '<div class="cd-hierarchy">';
      h += '  <div class="cd-hier-track">';
      nodes.forEach(function (n, i) {
        h += renderNodeBtn(n, i, activeIdx, 'cd-hier-node');
        if (i < nodes.length - 1) {
          const rel = (spec.relations && spec.relations[i]) || '⊂';
          h += '<span class="cd-hier-rel">' + rel + '</span>';
        }
      });
      h += '  </div>';
      if (spec.dualCaption) {
        h += '  <div class="cd-hier-dual">' + spec.dualCaption + '</div>';
      }
      h += '</div>';
      return h;
    }

    // 'compare' — Side-by-side 2 or 3 column contrast with central bridge
    const bridge = spec.bridge || 'VS';
    if (nodes.length === 2) {
      let h = '<div class="cd-compare-2">';
      h += renderNodeBtn(nodes[0], 0, activeIdx, 'cd-cmp-node');
      h += '<div class="cd-cmp-bridge">' + bridge + '</div>';
      h += renderNodeBtn(nodes[1], 1, activeIdx, 'cd-cmp-node');
      h += '</div>';
      return h;
    }
    let h = '<div class="cd-compare-multi" style="--cd-cols:' + Math.min(4, Math.max(2, nodes.length)) + '">';
    nodes.forEach(function (n, i) {
      h += renderNodeBtn(n, i, activeIdx, 'cd-cmp-node');
    });
    h += '</div>';
    return h;
  }

  function render(container, unitId) {
    if (!container) return;
    const spec = (App.CONCEPT_DIAGRAMS || {})[unitId];
    if (!spec || !Array.isArray(spec.nodes) || !spec.nodes.length) {
      container.innerHTML = '';
      return;
    }

    let selectedIdx = -1;

    function paint() {
      const selNode = selectedIdx >= 0 ? spec.nodes[selectedIdx] : null;
      let h = '<section class="cd-card cd-card-clean">';
      h += '  <div class="cd-header">';
      h += '    <strong class="cd-title">' + spec.title + '</strong>';
      h += '    <span class="cd-tap-hint">Bấm từng ô để xem giải thích</span>';
      h += '  </div>';
      h += '  <div class="cd-stage">' + buildDiagramBody(spec, selectedIdx) + '</div>';
      if (selNode && selNode.detail) {
        h += '  <div class="cd-detail-bar ' + toneClass(selNode.tone) + ' tab-panel-enter">';
        h += '    <span class="cd-detail-icon">' + App.icon('lightbulb', 13) + '</span>';
        h += '    <div class="cd-detail-text"><strong>' + (selNode.badge ? selNode.badge + ' · ' : '') + selNode.title + ':</strong> ' + selNode.detail + '</div>';
        h += '  </div>';
      }
      h += '</section>';

      container.innerHTML = h;
      App.renderMath(container);

      container.querySelectorAll('[data-cd-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = Number(btn.dataset.cdIdx);
          selectedIdx = (selectedIdx === idx) ? -1 : idx;
          if (App.SoundFX) App.SoundFX.play('pop');
          paint();
        });
      });
    }

    paint();
  }

  App.ConceptDiagrams = {
    render: render
  };
})();
