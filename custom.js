// BChope@ v21 - Sem cabeçalho ESPHome + Estado fixo no topo + Calibração por Fonte/Serpentina + (opaco + separador) + Grupo Dev com abas horizontais + largura dos títulos sincronizada com o corpo + grupos recolhíveis empilhados + bloqueio remoto (ESPHome Web Server v3)
(function() {
  const LOCAL_HOSTS = new Set(['192.168.31.86', 'localhost', '127.0.0.1']);
  const isRemoteAccess = !LOCAL_HOSTS.has((window.location.hostname || '').toLowerCase());

  const FIXED_GROUPS = ['1. Sensores & Feedback', '2. Estado'];
  const DEV_TABS = ['Calibração', 'Testes', 'Utilidades'];

  const COLLAPSIBLE_GROUPS = [
    '4. Ciclos',
    '5. Params ( Flash )',
    '6. Params ( Flash ): Válvulas e Hidráulica',
    '7. Params ( Flash ): Limpeza e Enxágue',
    '8. Params ( Flash ): Térmicos',
    '9. Params ( Flash ): Pneumáticos ( Secagem )',
    '10. Params ( Flash ): Segurança'
  ];

  const ALL_GROUPS = [...FIXED_GROUPS, ...DEV_TABS, ...COLLAPSIBLE_GROUPS];
  const UNIFORM_ROW_HEIGHT_PX = 26;

  // Estado inicial: 3. Manutenção só aparece se secrets.yaml -> modo: "teste" (case-insensitive)
  let isTestMode = false;
  let devExpanded = false;
  let devActiveTab = 'Calibração';

  // Última largura válida medida de um corpo de grupo visível (usada quando um grupo está retraído)
  let lastKnownBodyMetrics = null;

  const groupOpen = {};
  COLLAPSIBLE_GROUPS.forEach(g => {
    groupOpen[g] = true;
  });

  function cleanText(node) {
    if (!node) return '';
    return (node.textContent || '')
      .replace(/[▾▴]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function hideTopHeaderInRoot(root) {
    if (!root) return;
    // Oculta o cabeçalho/logo do ESPHome no topo da página
    const headers = root.querySelectorAll('header, esp-logo, .logo, a[href*="esphome.io"]');
    headers.forEach(el => {
      if (el.closest && el.closest('.bchope-dev-bar')) return;
      el.style.setProperty('display', 'none', 'important');
    });

    // Remove espaço superior excedente no container principal para "Estado" ficar colado no topo
    const mains = root.querySelectorAll('main, .container, .content');
    mains.forEach(el => {
      el.style.setProperty('padding-top', '0', 'important');
      el.style.setProperty('margin-top', '0', 'important');
    });
  }

  function updateCaret(titleEl, isOpen) {
    let caret = titleEl.querySelector('.bchope-caret');
    if (!caret) {
      caret = document.createElement('span');
      caret.className = 'bchope-caret';
      caret.style.setProperty('margin-left', '8px', 'important');
      caret.style.setProperty('font-size', '0.9em', 'important');
      caret.style.setProperty('opacity', '0.85', 'important');
      titleEl.appendChild(caret);
    }
    const arrow = isOpen ? '▴' : '▾';
    if (caret.textContent !== arrow) caret.textContent = arrow;
  }

  function bindClick(el, groupName) {
    if (!el || el.nodeType !== 1) return;
    el.style.setProperty('cursor', 'pointer', 'important');
    el.style.setProperty('user-select', 'none', 'important');
    el.style.setProperty('pointer-events', 'auto', 'important');
    if (el.dataset.bchopeGroupBound === groupName) return;
    el.dataset.bchopeGroupBound = groupName;
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    const toggle = (e) => {
      e.preventDefault();
      e.stopPropagation();
      groupOpen[groupName] = !groupOpen[groupName];
      applyAll();
    };
    el.addEventListener('click', toggle);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') toggle(e);
    });
  }

  function blockEvent(e) {
    e.preventDefault();
    e.stopPropagation();
    if (typeof e.stopImmediatePropagation === 'function') {
      e.stopImmediatePropagation();
    }
    return false;
  }

  function freezeElement(el, isRowContainer) {
    if (!el || el.nodeType !== 1 || el.dataset.bchopeGroupBound) return;

    if ('disabled' in el) el.disabled = true;
    el.setAttribute('aria-disabled', 'true');
    el.setAttribute('tabindex', '-1');

    el.style.setProperty('pointer-events', 'none', 'important');
    el.style.setProperty('touch-action', 'none', 'important');
    el.style.setProperty('user-select', 'none', 'important');
    el.style.setProperty('transform', 'none', 'important');
    el.style.setProperty('translate', 'none', 'important');
    el.style.setProperty('transition', 'none', 'important');
    el.style.setProperty('animation', 'none', 'important');

    if (isRowContainer) {
      el.style.setProperty('opacity', '0.6', 'important');
    } else {
      el.style.setProperty('cursor', 'not-allowed', 'important');
      el.style.setProperty('opacity', '0.45', 'important');
      el.style.setProperty('filter', 'grayscale(70%)', 'important');
    }

    if (!el.dataset.bchopeRemoteFrozen) {
      el.dataset.bchopeRemoteFrozen = '1';
      ['click', 'dblclick', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'touchstart', 'touchmove', 'touchend', 'keydown', 'change', 'input'].forEach(ev => {
        el.addEventListener(ev, blockEvent, { capture: true, passive: false });
      });
    }
  }

  function applyRemoteLockInRoot(root) {
    if (!isRemoteAccess || !root) return;

    const controls = root.querySelectorAll('button, input, select, textarea, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]');
    controls.forEach(el => {
      if (el.dataset.bchopeGroupBound || el.closest('.bchope-dev-bar')) return;
      freezeElement(el, false);
    });

    const rows = root.querySelectorAll('tr, .entity-row');
    rows.forEach(row => {
      const txt = cleanText(row);
      if (ALL_GROUPS.includes(txt) || row.closest('.bchope-dev-bar')) return;
      const hasControl = row.querySelector('button, input, select, textarea, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]');
      if (hasControl) {
        freezeElement(row, true);
        row.querySelectorAll('*').forEach(child => {
          if (!child.dataset.bchopeGroupBound) freezeElement(child, false);
        });
      }
    });
  }

  function findGroupBody(titleEl) {
    let header = titleEl;
    const targetName = cleanText(titleEl);
    while (header.parentElement && cleanText(header.parentElement) === targetName) {
      header = header.parentElement;
    }

    let sib = header.nextElementSibling;
    if (sib && !ALL_GROUPS.includes(cleanText(sib)) && !sib.classList.contains('bchope-dev-bar')) {
      return { type: 'container', header, body: sib };
    }

    const tr = header.closest('tr');
    if (tr) {
      return { type: 'rows', header: tr, body: null };
    }

    return { type: 'none', header, body: null };
  }

  function measureBodyMetrics(bodyEl) {
    if (!bodyEl || bodyEl.nodeType !== 1) return null;
    const rect = bodyEl.getBoundingClientRect();
    if (!rect || rect.width <= 50 || rect.height <= 0) return null;
    const cs = getComputedStyle(bodyEl);
    return {
      width: Math.round(rect.width * 100) / 100,
      marginLeft: cs.marginLeft,
      marginRight: cs.marginRight
    };
  }

  function syncBarWidthToBody(barEl, innerEl, metrics) {
    if (!barEl || barEl.nodeType !== 1) return;
    barEl.style.setProperty('box-sizing', 'border-box', 'important');
    barEl.style.setProperty('grid-column', '1 / -1', 'important');

    if (metrics && metrics.width > 50) {
      barEl.style.setProperty('width', `${metrics.width}px`, 'important');
      barEl.style.setProperty('max-width', `${metrics.width}px`, 'important');
      barEl.style.setProperty('min-width', `${metrics.width}px`, 'important');
      if (metrics.marginLeft) barEl.style.setProperty('margin-left', metrics.marginLeft, 'important');
      if (metrics.marginRight) barEl.style.setProperty('margin-right', metrics.marginRight, 'important');
    } else {
      barEl.style.setProperty('width', '100%', 'important');
      barEl.style.removeProperty('max-width');
      barEl.style.removeProperty('min-width');
    }

    if (innerEl && innerEl !== barEl) {
      innerEl.style.setProperty('display', 'block', 'important');
      innerEl.style.setProperty('width', '100%', 'important');
      innerEl.style.setProperty('box-sizing', 'border-box', 'important');
    }
  }

  function syncTableHeaderRow(headerRow) {
    if (!headerRow || headerRow.tagName !== 'TR') return;
    const table = headerRow.closest('table');
    if (!table) return;
    let maxCols = 1;
    table.querySelectorAll('tr').forEach(tr => {
      if (tr === headerRow) return;
      let cols = 0;
      Array.from(tr.children).forEach(cell => {
        cols += parseInt(cell.getAttribute('colspan') || '1', 10);
      });
      if (cols > maxCols) maxCols = cols;
    });
    if (headerRow.children.length === 1) {
      const cell = headerRow.children[0];
      if (maxCols > 1) cell.colSpan = maxCols;
      cell.style.setProperty('width', '100%', 'important');
      cell.style.setProperty('box-sizing', 'border-box', 'important');
    }
  }

  // preserveLine = true mantém o corpo com width: 100% e height: 0 ao retrair,
  // impedindo que o grupo abaixo suba para ficar lado a lado com o grupo retraído.
  function setGroupVisibility(info, isOpen, preserveLine) {
    if (info.type === 'container' && info.body) {
      if (!isOpen) {
        if (preserveLine) {
          info.body.style.setProperty('display', 'block', 'important');
          info.body.style.setProperty('width', '100%', 'important');
          info.body.style.setProperty('flex', '0 0 100%', 'important');
          info.body.style.setProperty('grid-column', '1 / -1', 'important');
          info.body.style.setProperty('height', '0', 'important');
          info.body.style.setProperty('min-height', '0', 'important');
          info.body.style.setProperty('overflow', 'hidden', 'important');
          info.body.style.setProperty('padding', '0', 'important');
          info.body.style.setProperty('margin', '0 0 10px 0', 'important');
          info.body.style.setProperty('border', '0', 'important');
        } else {
          info.body.style.setProperty('display', 'none', 'important');
        }
      } else {
        info.body.style.removeProperty('display');
        info.body.style.removeProperty('width');
        info.body.style.removeProperty('flex');
        info.body.style.removeProperty('grid-column');
        info.body.style.removeProperty('height');
        info.body.style.removeProperty('min-height');
        info.body.style.removeProperty('overflow');
        info.body.style.removeProperty('padding');
        info.body.style.removeProperty('margin');
        info.body.style.removeProperty('border');
      }
    } else if (info.type === 'rows') {
      let next = info.header.nextElementSibling;
      while (next && !ALL_GROUPS.includes(cleanText(next)) && !next.classList.contains('bchope-dev-bar')) {
        if (!isOpen) {
          next.style.setProperty('display', 'none', 'important');
        } else {
          next.style.removeProperty('display');
        }
        next = next.nextElementSibling;
      }
    }
  }

  function ensureStickyAncestors(el) {
    document.documentElement.style.setProperty('margin-top', '0', 'important');
    document.documentElement.style.setProperty('padding-top', '0', 'important');
    if (document.body) {
      document.body.style.setProperty('margin-top', '0', 'important');
      document.body.style.setProperty('padding-top', '0', 'important');
    }

    let anc = el ? (el.parentElement || (el.getRootNode && el.getRootNode().host)) : null;
    while (anc) {
      if (anc.nodeType === 1) {
        const ov = getComputedStyle(anc).overflowY;
        if (ov === 'hidden') anc.style.setProperty('overflow-y', 'visible', 'important');
        anc.style.setProperty('margin-top', '0', 'important');
        anc.style.setProperty('padding-top', '0', 'important');
      }
      anc = anc.parentElement || (anc.getRootNode && anc.getRootNode().host) || null;
    }
  }

  function isOpaqueColor(color) {
    if (!color || color === 'transparent') return false;
    const m = color.match(/^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*([\d.]+))?\s*\)$/i);
    if (!m) return true;
    return m[1] === undefined ? true : parseFloat(m[1]) >= 0.99;
  }

  function getOpaquePageBg(startEl) {
    let el = startEl;
    while (el) {
      if (el.nodeType === 1 && !el.classList.contains('bchope-estado-sticky') && !el.classList.contains('bchope-top-sticky')) {
        const bg = getComputedStyle(el).backgroundColor;
        if (isOpaqueColor(bg)) return bg;
      }
      el = el.parentElement || (el.getRootNode && el.getRootNode().host) || null;
    }
    const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
    if (isOpaqueColor(htmlBg)) return htmlBg;
    return 'Canvas';
  }

  function compactInnerControl(el) {
    if (!el || el.nodeType !== 1) return;
    const tag = (el.tagName || '').toLowerCase();
    if (tag === 'input') {
      el.style.setProperty('height', '20px', 'important');
      el.style.setProperty('min-height', '20px', 'important');
      el.style.setProperty('max-height', '22px', 'important');
      el.style.setProperty('padding-top', '0', 'important');
      el.style.setProperty('padding-bottom', '0', 'important');
      el.style.setProperty('margin-top', '0', 'important');
      el.style.setProperty('margin-bottom', '0', 'important');
      el.style.setProperty('line-height', '20px', 'important');
      el.style.setProperty('box-sizing', 'border-box', 'important');
    } else if (tag === 'button') {
      el.style.setProperty('height', '20px', 'important');
      el.style.setProperty('min-height', '20px', 'important');
      el.style.setProperty('max-height', '22px', 'important');
      el.style.setProperty('padding-top', '0', 'important');
      el.style.setProperty('padding-bottom', '0', 'important');
      el.style.setProperty('margin-top', '0', 'important');
      el.style.setProperty('margin-bottom', '0', 'important');
      el.style.setProperty('line-height', '20px', 'important');
      el.style.setProperty('box-sizing', 'border-box', 'important');
    } else if (tag === 'td' || tag === 'th' || tag === 'div' || tag === 'span' || tag === 'label' || tag.includes('-')) {
      el.style.setProperty('padding-top', '0', 'important');
      el.style.setProperty('padding-bottom', '0', 'important');
      el.style.setProperty('margin-top', '0', 'important');
      el.style.setProperty('margin-bottom', '0', 'important');
      el.style.setProperty('min-height', '0', 'important');
      el.style.setProperty('line-height', '1.2', 'important');
      if (tag === 'td' || tag === 'th') {
        el.style.setProperty('height', `${UNIFORM_ROW_HEIGHT_PX}px`, 'important');
        el.style.setProperty('vertical-align', 'middle', 'important');
        el.style.setProperty('box-sizing', 'border-box', 'important');
      }
    }
    if (el.shadowRoot) {
      el.shadowRoot.querySelectorAll('div, span, label, input, button, .row, .control, .entity-row').forEach(ch => {
        compactInnerControl(ch);
      });
    }
  }

  function applyUniformRowHeight(row, extraTopPadPx) {
    if (!row || row.nodeType !== 1) return;
    const extra = extraTopPadPx || 0;
    const totalH = UNIFORM_ROW_HEIGHT_PX + extra;

    row.style.setProperty('box-sizing', 'border-box', 'important');
    row.style.setProperty('height', `${totalH}px`, 'important');
    row.style.setProperty('min-height', `${totalH}px`, 'important');
    row.style.setProperty('max-height', `${totalH}px`, 'important');
    if (extra === 0) {
      row.style.setProperty('padding-top', '0', 'important');
      row.style.setProperty('margin-top', '0', 'important');
    }
    row.style.setProperty('padding-bottom', '0', 'important');
    row.style.setProperty('margin-bottom', '0', 'important');
    row.style.setProperty('line-height', '1.2', 'important');
    row.style.setProperty('align-items', 'center', 'important');

    row.querySelectorAll('td, th, div, span, label, input, button').forEach(el => {
      if (el.classList && (el.classList.contains('bchope-cal-date') || el.classList.contains('bchope-caret'))) return;
      compactInnerControl(el);
    });
    // Também compacta custom elements filhos que possuam shadowRoot (ex: esp-switch, esp-number, esp-button)
    Array.from(row.querySelectorAll('*')).forEach(el => {
      if (el.shadowRoot) compactInnerControl(el);
    });
  }

  function compactFixedRow(row) {
    applyUniformRowHeight(row, 0);
  }

  function compactFixedHeader(headerEl, titleEl) {
    [headerEl, titleEl].forEach(el => {
      if (!el || el.nodeType !== 1) return;
      el.style.setProperty('padding-top', '2px', 'important');
      el.style.setProperty('padding-bottom', '2px', 'important');
      el.style.setProperty('margin-top', '0', 'important');
      el.style.setProperty('margin-bottom', '1px', 'important');
      el.style.setProperty('min-height', '0', 'important');
      el.style.setProperty('line-height', '1.2', 'important');
    });
  }

  function applyFixedTopGroups(fixedList, refMetrics) {
    if (!fixedList || !fixedList.length) return;

    // Ordena na ordem exata de FIXED_GROUPS ("Estado" seguido de "2. Sensores & Estados")
    fixedList.sort((a, b) => FIXED_GROUPS.indexOf(a.name) - FIXED_GROUPS.indexOf(b.name));

    const first = fixedList[0];
    const parent = first.info.header.parentElement;
    if (!parent) return;

    const GAP_PX = '12px';
    const pageBg = getOpaquePageBg(parent.parentElement || parent);
    const dividerLine = 'rgba(128, 128, 128, 0.35)';

    if (first.info.type === 'container') {
      let wrapper = parent.classList.contains('bchope-top-sticky')
        ? parent
        : parent.querySelector(':scope > .bchope-top-sticky');

      if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.className = 'bchope-top-sticky';
        parent.insertBefore(wrapper, first.info.header);
      }

      fixedList.forEach(({ el, info }) => {
        info.header.style.setProperty('cursor', 'default', 'important');
        setGroupVisibility(info, true, false);

        if (info.header.parentElement !== wrapper) wrapper.appendChild(info.header);
        if (info.body && info.body.parentElement !== wrapper) wrapper.appendChild(info.body);

        const ownMetrics = measureBodyMetrics(info.body) || refMetrics;
        if (ownMetrics) lastKnownBodyMetrics = ownMetrics;

        info.header.style.setProperty('display', 'block', 'important');
        info.header.style.setProperty('background-color', pageBg, 'important');
        compactFixedHeader(info.header, el);
        syncBarWidthToBody(info.header, el, ownMetrics);

        if (info.body) {
          info.body.style.setProperty('background-color', pageBg, 'important');
          info.body.style.setProperty('padding-top', '0', 'important');
          info.body.style.setProperty('padding-bottom', '2px', 'important');
          info.body.style.setProperty('margin-top', '0', 'important');
          info.body.style.setProperty('margin-bottom', '2px', 'important');
          info.body.querySelectorAll('tr, .entity-row').forEach(compactFixedRow);
        }
      });

      wrapper.style.setProperty('position', 'sticky', 'important');
      wrapper.style.setProperty('top', '0', 'important');
      wrapper.style.setProperty('z-index', '999', 'important');
      wrapper.style.setProperty('background-color', pageBg, 'important');
      wrapper.style.setProperty('margin-top', '0', 'important');
      wrapper.style.setProperty('padding-top', '4px', 'important');
      wrapper.style.setProperty('padding-bottom', '6px', 'important');
      wrapper.style.setProperty('box-shadow', `inset 0 -1px 0 ${dividerLine}`, 'important');
      wrapper.style.setProperty('border-bottom', `${GAP_PX} solid ${pageBg}`, 'important');
      wrapper.style.setProperty('width', '100%', 'important');
      wrapper.style.setProperty('flex', '0 0 100%', 'important');
      wrapper.style.setProperty('grid-column', '1 / -1', 'important');
      wrapper.style.setProperty('box-sizing', 'border-box', 'important');

      ensureStickyAncestors(wrapper);
    } else if (first.info.type === 'rows') {
      const allFixedRows = [];
      fixedList.forEach(({ el, info }) => {
        info.header.style.setProperty('cursor', 'default', 'important');
        setGroupVisibility(info, true, false);
        syncTableHeaderRow(info.header);
        compactFixedHeader(info.header, el);
        allFixedRows.push(info.header);

        let next = info.header.nextElementSibling;
        while (next && !ALL_GROUPS.includes(cleanText(next)) && !next.classList.contains('bchope-dev-bar')) {
          compactFixedRow(next);
          allFixedRows.push(next);
          next = next.nextElementSibling;
        }
      });

      let offsetTop = 0;
      allFixedRows.forEach((row, idx) => {
        const isLast = (idx === allFixedRows.length - 1);
        const z = String(999 - idx);
        row.style.setProperty('position', 'sticky', 'important');
        row.style.setProperty('top', `${offsetTop}px`, 'important');
        row.style.setProperty('z-index', z, 'important');
        row.style.setProperty('background-color', pageBg, 'important');

        row.querySelectorAll('td, th').forEach(cell => {
          cell.style.setProperty('position', 'sticky', 'important');
          cell.style.setProperty('top', `${offsetTop}px`, 'important');
          cell.style.setProperty('z-index', z, 'important');
          cell.style.setProperty('background-color', pageBg, 'important');
          if (isLast) {
            cell.style.setProperty('padding-bottom', '6px', 'important');
            cell.style.setProperty('box-shadow', `inset 0 -1px 0 ${dividerLine}`, 'important');
            cell.style.setProperty('border-bottom', `${GAP_PX} solid ${pageBg}`, 'important');
          } else {
            cell.style.removeProperty('box-shadow');
            cell.style.removeProperty('border-bottom');
          }
        });

        if (isLast) {
          row.style.setProperty('box-shadow', `inset 0 -1px 0 ${dividerLine}`, 'important');
          row.style.setProperty('border-bottom', `${GAP_PX} solid ${pageBg}`, 'important');
        } else {
          row.style.removeProperty('box-shadow');
          row.style.removeProperty('border-bottom');
        }
        offsetTop += Math.round(row.getBoundingClientRect().height || 0);
      });
      ensureStickyAncestors(first.info.header);
    }
  }

  function ensureDevBar(root, firstDevInfo, refMetrics, refHeaderStyle) {
    if (!firstDevInfo || !firstDevInfo.header || !firstDevInfo.header.parentElement) return;
    const parent = firstDevInfo.header.parentElement;
    let bar = parent.querySelector(':scope > .bchope-dev-bar');

    if (!bar) {
      bar = document.createElement(firstDevInfo.type === 'rows' ? 'tr' : 'div');
      bar.className = 'bchope-dev-bar';
      bar.dataset.bchopeGroupBound = 'dev-bar';

      const container = firstDevInfo.type === 'rows' ? document.createElement('td') : bar;
      if (firstDevInfo.type === 'rows') {
        container.colSpan = 10;
        bar.appendChild(container);
      }

      container.style.setProperty('display', 'flex', 'important');
      container.style.setProperty('flex-wrap', 'wrap', 'important');
      container.style.setProperty('align-items', 'center', 'important');
      container.style.setProperty('column-gap', '8px', 'important');
      container.style.setProperty('row-gap', '6px', 'important');
      container.style.setProperty('padding', '6px 12px 6px 16px', 'important');
      container.style.setProperty('margin', '8px 0 6px 0', 'important');
      container.style.setProperty('box-sizing', 'border-box', 'important');

      const labels = ['Dev', ...DEV_TABS];
      labels.forEach(label => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bchope-dev-tab';
        btn.dataset.tab = label;
        btn.dataset.bchopeGroupBound = 'dev-tab';
        btn.style.setProperty('cursor', 'pointer', 'important');
        btn.style.setProperty('display', 'inline-flex', 'important');
        btn.style.setProperty('align-items', 'center', 'important');
        btn.style.setProperty('justify-content', 'center', 'important');
        btn.style.setProperty('flex', '0 0 auto', 'important');
        btn.style.setProperty('width', 'auto', 'important');
        btn.style.setProperty('min-width', 'fit-content', 'important');
        btn.style.setProperty('max-width', 'none', 'important');
        btn.style.setProperty('margin', '0', 'important');
        btn.style.setProperty('padding', '5px 12px', 'important');
        btn.style.setProperty('border-radius', '6px', 'important');
        btn.style.setProperty('border', '1px solid rgba(255,255,255,0.2)', 'important');
        btn.style.setProperty('background', 'transparent', 'important');
        btn.style.setProperty('color', 'inherit', 'important');
        btn.style.setProperty('font-weight', '400', 'important');
        btn.style.setProperty('font-size', '0.92em', 'important');
        btn.style.setProperty('line-height', '1.25', 'important');
        btn.style.setProperty('white-space', 'nowrap', 'important');
        btn.style.setProperty('box-sizing', 'border-box', 'important');
        btn.style.setProperty('position', 'static', 'important');
        btn.style.setProperty('transform', 'none', 'important');
        btn.style.setProperty('text-transform', 'none', 'important');
        btn.style.setProperty('pointer-events', 'auto', 'important');

        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (label === 'Dev') {
            devExpanded = !devExpanded;
          } else {
            devActiveTab = label;
            devExpanded = true;
          }
          applyAll();
        });

        container.appendChild(btn);
      });

      parent.insertBefore(bar, firstDevInfo.header);
    }

    const barBg = (refHeaderStyle && refHeaderStyle.backgroundColor) ? refHeaderStyle.backgroundColor : 'rgba(30, 34, 40, 0.92)';
    const barRadius = (refHeaderStyle && refHeaderStyle.borderRadius) ? refHeaderStyle.borderRadius : '4px';
    const barBorder = (refHeaderStyle && refHeaderStyle.border && refHeaderStyle.border !== '0px none rgb(0, 0, 0)') ? refHeaderStyle.border : '1px solid rgba(255,255,255,0.12)';
    const targetBox = (firstDevInfo.type === 'rows') ? (bar.querySelector('td') || bar) : bar;

    targetBox.style.setProperty('background-color', barBg, 'important');
    targetBox.style.setProperty('border-radius', barRadius, 'important');
    targetBox.style.setProperty('border', barBorder, 'important');

    if (firstDevInfo.type !== 'rows') {
      syncBarWidthToBody(bar, null, refMetrics);
      bar.style.setProperty('flex', '0 0 auto', 'important');
    } else {
      syncTableHeaderRow(bar);
    }

    // Exibe a barra "3. Manutenção" somente quando modo == "teste"
    if (!isTestMode) {
      bar.style.setProperty('display', 'none', 'important');
      return;
    } else {
      bar.style.removeProperty('display');
    }

    // Alinha exatamente o início do texto "3. Manutenção" com a coordenada X dos títulos dos demais grupos
    let computedPadLeft = '8px';
    if (refHeaderStyle && typeof refHeaderStyle.titleTextLeftX === 'number') {
      const boxRect = targetBox.getBoundingClientRect();
      if (boxRect && boxRect.width > 0) {
        const delta = Math.round(refHeaderStyle.titleTextLeftX - boxRect.left);
        if (delta >= 0 && delta <= 48) {
          computedPadLeft = `${delta}px`;
        }
      }
    }
    targetBox.style.setProperty('padding-left', computedPadLeft, 'important');

    const refFontSize = (refHeaderStyle && refHeaderStyle.fontSize) ? refHeaderStyle.fontSize : '1em';

    // Atualiza rótulos e destaque visual das abas (evitando qualquer sobreposição horizontal)
    bar.querySelectorAll('.bchope-dev-tab').forEach(btn => {
      const tab = btn.dataset.tab;
      btn.style.setProperty('text-transform', 'none', 'important');
      btn.style.setProperty('width', 'auto', 'important');
      btn.style.setProperty('min-width', 'fit-content', 'important');
      btn.style.setProperty('max-width', 'none', 'important');
      btn.style.setProperty('flex', '0 0 auto', 'important');
      btn.style.setProperty('white-space', 'nowrap', 'important');
      btn.style.setProperty('position', 'static', 'important');
      btn.style.setProperty('transform', 'none', 'important');
      btn.style.setProperty('box-sizing', 'border-box', 'important');

      if (tab === 'Dev') {
        btn.textContent = `3. Manutenção ${devExpanded ? '▴' : '▾'}`;
        // Visual idêntico aos títulos dos outros grupos (sem negrito e alinhado à esquerda)
        btn.style.setProperty('background', 'transparent', 'important');
        btn.style.setProperty('border', 'none', 'important');
        btn.style.setProperty('margin', '0 10px 0 0', 'important');
        btn.style.setProperty('padding', '2px 4px 2px 0', 'important');
        btn.style.setProperty('font-size', refFontSize, 'important');
        btn.style.setProperty('font-weight', '400', 'important');
        btn.style.setProperty('box-shadow', 'none', 'important');
      } else {
        btn.textContent = tab;
        btn.style.setProperty('margin', '0', 'important');
        btn.style.setProperty('padding', '4px 12px', 'important');
        btn.style.setProperty('font-weight', '400', 'important');
        const isActive = (tab === devActiveTab);
        if (isActive && devExpanded) {
          btn.style.setProperty('background', 'rgba(3, 169, 244, 0.28)', 'important');
          btn.style.setProperty('border-color', '#03a9f4', 'important');
        } else {
          btn.style.setProperty('background', 'transparent', 'important');
          btn.style.setProperty('border-color', 'rgba(255,255,255,0.18)', 'important');
        }
      }
    });
  }

  function renamePressButtonsInRoot(root) {
    if (!root) return;
    const btns = root.querySelectorAll('button, [role="button"], .btn');
    btns.forEach(btn => {
      if (btn.closest && btn.closest('.bchope-dev-bar')) return;
      const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
      let tn;
      let changed = false;
      while ((tn = walker.nextNode())) {
        if (tn.nodeValue && /^\s*press\s*$/i.test(tn.nodeValue)) {
          tn.nodeValue = tn.nodeValue.replace(/press/i, 'Clique');
          changed = true;
        }
      }
      if (changed || /^\s*clique\s*$/i.test(btn.textContent || '')) {
        btn.style.setProperty('text-transform', 'none', 'important');
      }
    });
  }

  function styleRowsInRoot(root) {
    const rows = Array.from(root.querySelectorAll('tr, .entity-row'));
    rows.forEach(row => {
      if (row.classList.contains('bchope-dev-bar') || (row.closest && row.closest('.bchope-dev-bar'))) return;
      const txt = cleanText(row);
      if (ALL_GROUPS.includes(txt)) return;

      const rawText = row.textContent || '';
      const isCycleRow = ['Ciclo Enxágue', 'Ciclo Lavagem', 'Ciclo Secagem', 'Ciclo Completo'].some(k => txt.startsWith(k));
      const isReset = rawText.includes('↳ Restaurar (');
      const isTempo = !isCycleRow && txt.startsWith('Tempo Previsto ');
      const isStatusSub = rawText.includes('↳ ') && !isReset && !isTempo;
      const isAutoCalCmd = txt.startsWith('Auto-Calibrar');

      // Aplica a mesma altura uniforme dos grupos 1 e 2 em todos os grupos
      if (isAutoCalCmd) {
        applyUniformRowHeight(row, 8);
        row.style.setProperty('margin-top', '10px', 'important');
        row.style.setProperty('border-top', '1px solid rgba(255,255,255,0.12)', 'important');
        row.style.setProperty('padding-top', '8px', 'important');
      } else {
        applyUniformRowHeight(row, 0);
      }

      if (isCycleRow) {
        // Expande a 1ª coluna dos itens do grupo 4. Ciclos para que "( Tempo —  30:17 min )" nunca seja cortado
        const rowDisp = getComputedStyle(row).display;
        const cells = Array.from(row.children);
        if (rowDisp.includes('grid')) {
          if (cells.length >= 3) {
            row.style.setProperty('grid-template-columns', 'auto 1fr auto', 'important');
          } else if (cells.length === 2) {
            row.style.setProperty('grid-template-columns', '1fr auto', 'important');
          }
        }
        cells.forEach((cell, idx) => {
          const hasSwitch = !!cell.querySelector('input, button, [role="switch"], [class*="switch"], [class*="toggle"]') || (idx === cells.length - 1 && cells.length >= 2);
          if (hasSwitch) {
            cell.style.setProperty('flex', '0 0 auto', 'important');
            cell.style.setProperty('width', 'auto', 'important');
            cell.style.setProperty('min-width', '0', 'important');
          } else {
            const cText = (cell.textContent || '').trim();
            if (cText.length > 0) {
              cell.style.setProperty('flex', '1 1 auto', 'important');
              cell.style.setProperty('width', 'auto', 'important');
              cell.style.setProperty('min-width', '330px', 'important');
              cell.style.setProperty('max-width', 'none', 'important');
              cell.style.setProperty('overflow', 'visible', 'important');
              cell.style.setProperty('text-overflow', 'clip', 'important');
              cell.style.setProperty('white-space', 'nowrap', 'important');
            }
          }
        });
      }

      if (isReset) {
        // Remove visualmente qualquer "*" residual no rótulo "↳ Restaurar (...)"
        const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
        let tn;
        while ((tn = walker.nextNode())) {
          if (tn.nodeValue && /\*+/.test(tn.nodeValue)) {
            tn.nodeValue = tn.nodeValue.replace(/\s*\*+\s*/g, ' ').replace(/\s+\)$/, ' )');
          }
        }
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'flex-start', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '88px', 'important');
        row.style.setProperty('gap', '0', 'important');

        const cells = Array.from(row.children);
        let labelCell = null;
        let pressCell = null;

        cells.forEach(cell => {
          const cText = (cell.textContent || '').trim();
          const hasBtn = !!cell.querySelector('button, [role="button"]');
          if (cText.includes('Restaurar (')) {
            labelCell = cell;
          } else if (hasBtn || /^(press|clique)$/i.test(cText)) {
            pressCell = cell;
          } else {
            // Oculta célula de ícone vazia para controlar o recuo exato via padding-left
            cell.style.setProperty('display', 'none', 'important');
          }
        });

        if (labelCell) {
          labelCell.style.setProperty('display', 'inline-flex', 'important');
          labelCell.style.setProperty('align-items', 'center', 'important');
          labelCell.style.setProperty('flex', '0 0 221px', 'important');
          labelCell.style.setProperty('width', '221px', 'important');
          labelCell.style.setProperty('min-width', '221px', 'important');
          labelCell.style.setProperty('max-width', 'none', 'important');
          labelCell.style.setProperty('overflow', 'visible', 'important');
          labelCell.style.setProperty('text-overflow', 'clip', 'important');
          labelCell.style.setProperty('text-align', 'left', 'important');
          labelCell.style.setProperty('white-space', 'nowrap', 'important');
          labelCell.style.setProperty('margin-left', '0', 'important');
          labelCell.style.setProperty('padding-left', '0', 'important');
        }
        if (pressCell && pressCell !== labelCell) {
          pressCell.style.setProperty('display', 'inline-flex', 'important');
          pressCell.style.setProperty('align-items', 'center', 'important');
          pressCell.style.setProperty('flex', '0 0 auto', 'important');
          pressCell.style.setProperty('width', 'auto', 'important');
          pressCell.style.setProperty('text-align', 'left', 'important');
          pressCell.style.setProperty('white-space', 'nowrap', 'important');
          pressCell.style.setProperty('margin-left', '0', 'important');
          pressCell.style.setProperty('padding-left', '0', 'important');
        }
      } else if (isTempo) {
        // Inlina "( Tempo —  mi:ss min )" na mesma linha do ciclo correspondente (4. Ciclos),
        // alinhando todos os "(" com o item "Ciclo Completo" (+ 5 espaços de folga)
        let valText = '';
        Array.from(row.children).forEach(cell => {
          const t = (cell.textContent || '').trim();
          if (t.includes('Tempo —')) valText = t;
        });
        const prevRow = row.previousElementSibling;
        if (prevRow && valText) {
          const CYCLE_NAMES = ['Ciclo Enxágue', 'Ciclo Lavagem', 'Ciclo Secagem', 'Ciclo Completo'];
          const prevRaw = prevRow.textContent || '';
          const matchedName = CYCLE_NAMES.find(k => prevRaw.includes(k));
          if (matchedName) {
            let nameSpan = prevRow.querySelector('.bchope-cycle-name');
            let targetParent = nameSpan ? nameSpan.parentElement : null;

            if (!nameSpan) {
              const walker = document.createTreeWalker(prevRow, NodeFilter.SHOW_TEXT);
              let tn;
              while ((tn = walker.nextNode())) {
                if (tn.parentElement && tn.parentElement.classList.contains('bchope-cycle-time')) continue;
                if (tn.nodeValue && tn.nodeValue.includes(matchedName)) {
                  targetParent = tn.parentElement;
                  nameSpan = document.createElement('span');
                  nameSpan.className = 'bchope-cycle-name';
                  nameSpan.textContent = tn.nodeValue.trim();
                  nameSpan.style.setProperty('display', 'inline-block', 'important');
                  nameSpan.style.setProperty('white-space', 'nowrap', 'important');
                  tn.parentNode.replaceChild(nameSpan, tn);
                  break;
                }
              }
            }

            if (nameSpan && targetParent) {
              // Garante que o contêiner do nome + tempo nunca corte o texto com "..."
              let anc = targetParent;
              while (anc && anc !== prevRow) {
                anc.style.setProperty('overflow', 'visible', 'important');
                anc.style.setProperty('text-overflow', 'clip', 'important');
                anc.style.setProperty('max-width', 'none', 'important');
                anc.style.setProperty('white-space', 'nowrap', 'important');
                anc = anc.parentElement;
              }

              let badge = prevRow.querySelector('.bchope-cycle-time');
              if (!badge) {
                badge = document.createElement('span');
                badge.className = 'bchope-cycle-time';
                badge.style.setProperty('display', 'inline', 'important');
                badge.style.setProperty('white-space', 'pre', 'important');
                badge.style.setProperty('color', 'inherit', 'important');
                badge.style.setProperty('opacity', '0.82', 'important');
                badge.style.setProperty('font-size', '0.92em', 'important');
                badge.style.setProperty('font-weight', '400', 'important');
                nameSpan.parentNode.insertBefore(badge, nameSpan.nextSibling);
              }
              if (badge.textContent !== valText) badge.textContent = valText;
              row.style.setProperty('display', 'none', 'important');
            }
          }
        }
      } else if (isStatusSub) {
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'space-between', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '16px', 'important');
        row.style.setProperty('padding-right', '8px', 'important');
        const cells = Array.from(row.children);
        cells.forEach((cell, idx) => {
          cell.style.setProperty('width', 'auto', 'important');
          cell.style.setProperty('padding-left', '0', 'important');
          cell.style.setProperty('white-space', 'nowrap', 'important');
          if (idx === cells.length - 1) {
            cell.style.setProperty('margin-left', 'auto', 'important');
            cell.style.setProperty('text-align', 'right', 'important');
            cell.style.setProperty('padding-left', '8px', 'important');
          } else {
            cell.style.setProperty('text-align', 'left', 'important');
            cell.style.setProperty('overflow', 'visible', 'important');
          }
        });
      }
    });

    // Alinha todos os "(" dos tempos em 4. Ciclos pela largura de "Ciclo Completo" + 5 espaços (~32px)
    const cycleNameSpans = Array.from(root.querySelectorAll('.bchope-cycle-name'));
    if (cycleNameSpans.length) {
      let maxNaturalW = 0;
      cycleNameSpans.forEach(sp => {
        sp.style.removeProperty('min-width');
        const w = sp.getBoundingClientRect().width || 0;
        if (w > maxNaturalW) maxNaturalW = w;
      });
      const targetMinW = maxNaturalW > 50 ? Math.ceil(maxNaturalW + 32) : 158;
      cycleNameSpans.forEach(sp => {
        sp.style.setProperty('display', 'inline-block', 'important');
        sp.style.setProperty('min-width', `${targetMinW}px`, 'important');
      });
    }
  }

  function setControlInteractiveState(row, enabled) {
    if (!row || isRemoteAccess) return;
    const controls = row.querySelectorAll('button, input, select, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]');
    if (!enabled) {
      row.style.setProperty('opacity', '0.45', 'important');
      row.style.setProperty('pointer-events', 'none', 'important');
      controls.forEach(el => {
        if ('disabled' in el) el.disabled = true;
        el.setAttribute('aria-disabled', 'true');
        el.style.setProperty('pointer-events', 'none', 'important');
        el.style.setProperty('cursor', 'not-allowed', 'important');
      });
    } else {
      row.style.removeProperty('opacity');
      row.style.removeProperty('pointer-events');
      controls.forEach(el => {
        if ('disabled' in el) el.disabled = false;
        el.removeAttribute('aria-disabled');
        el.style.removeProperty('pointer-events');
        el.style.removeProperty('cursor');
      });
    }
  }

  function applyCalibrationUIInRoot(root) {
    if (!root) return;
    const rows = Array.from(root.querySelectorAll('tr, .entity-row'));
    if (!rows.length) return;

    let calFlags = null;
    let calDateText = '';
    let autoCalRow = null;
    let serpVaziaRow = null;
    let calFonteRow = null;
    let calSerpRow = null;

    rows.forEach(row => {
      const raw = (row.textContent || '').replace(/\s+/g, ' ').trim();
      if (raw.startsWith('Cal UI Flags')) {
        const m = raw.match(/(?:M:(\d)\|)?F:(\d)\|S:(\d)\|R:(\d)\|P:(\d)/);
        if (m) {
          if (m[1] !== undefined) isTestMode = (m[1] === '1');
          calFlags = {
            torneira: m[2] === '1',
            serpentina: m[3] === '1',
            running: m[4] === '1',
            purga: m[5] === '1'
          };
        }
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Última Calibração')) {
        const m = raw.match(/\([^)]+\)/);
        if (m) calDateText = m[0];
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Auto-Calibrar')) {
        autoCalRow = row;
      } else if (raw.startsWith('Serpentina Vazia')) {
        serpVaziaRow = row;
      } else if (raw.startsWith('Fonte Externa [Cal]') || row.dataset.bchopeCalFonte === '1') {
        row.dataset.bchopeCalFonte = '1';
        calFonteRow = row;
        // Remove visualmente o "[Cal]" mantendo o object_id único no ESPHome
        const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          if (n.nodeValue && n.nodeValue.includes('[Cal]')) {
            n.nodeValue = n.nodeValue.replace(/\s*\[Cal\]\s*/g, ' ');
          }
        }
      } else if (raw.startsWith('Serpentina Acoplada')) {
        calSerpRow = row;
      }
    });

    // Exibe a data/hora da última calibração à direita de "Auto-Calibrar", na mesma linha,
    // com 2 espaços entre eles e espaço interno nos parênteses: "Auto-Calibrar  ( dd/mm/aaaa hh:mm )"
    if (autoCalRow && calDateText) {
      const innerDate = calDateText.replace(/^\(\s*/, '').replace(/\s*\)$/, '').trim();
      const formattedDate = `\u00A0\u00A0( ${innerDate} )`;

      // Localiza exatamente o nó de texto "Auto-Calibrar" para inserir o span no mesmo contêiner inline
      let targetParent = autoCalRow.children[0] || autoCalRow;
      let anchorTextNode = null;
      const walker = document.createTreeWalker(autoCalRow, NodeFilter.SHOW_TEXT);
      let tn;
      while ((tn = walker.nextNode())) {
        if (tn.parentElement && tn.parentElement.classList.contains('bchope-cal-date')) continue;
        if (tn.nodeValue && tn.nodeValue.includes('Auto-Calibrar')) {
          anchorTextNode = tn;
          targetParent = tn.parentElement || targetParent;
          break;
        }
      }

      // Garante que o contêiner do rótulo não quebre linha nem empilhe em coluna
      if (targetParent && targetParent.nodeType === 1) {
        targetParent.style.setProperty('white-space', 'nowrap', 'important');
        const disp = getComputedStyle(targetParent).display;
        if (disp.includes('flex')) {
          targetParent.style.setProperty('flex-direction', 'row', 'important');
          targetParent.style.setProperty('align-items', 'center', 'important');
          targetParent.style.setProperty('flex-wrap', 'nowrap', 'important');
        }
      }
      const labelCell = autoCalRow.children[0];
      if (labelCell && labelCell !== targetParent) {
        labelCell.style.setProperty('white-space', 'nowrap', 'important');
      }

      let dateSpan = autoCalRow.querySelector('.bchope-cal-date');
      if (!dateSpan) {
        dateSpan = document.createElement('span');
        dateSpan.className = 'bchope-cal-date';
        dateSpan.style.setProperty('display', 'inline', 'important');
        dateSpan.style.setProperty('white-space', 'nowrap', 'important');
        dateSpan.style.setProperty('opacity', '0.78', 'important');
        dateSpan.style.setProperty('font-size', '0.9em', 'important');
        dateSpan.style.setProperty('font-weight', '400', 'important');
        if (anchorTextNode && anchorTextNode.parentNode) {
          anchorTextNode.parentNode.insertBefore(dateSpan, anchorTextNode.nextSibling);
        } else {
          targetParent.appendChild(dateSpan);
        }
      }
      if (dateSpan.textContent !== formattedDate) {
        dateSpan.textContent = formattedDate;
      }
    }

    if (!calFlags) return;

    // Habilita "Serpentina Vazia" somente durante a calibração com "Serpentina Acoplada" ON
    if (serpVaziaRow) {
      setControlInteractiveState(serpVaziaRow, calFlags.running && calFlags.serpentina);
    }

    // Bloqueia visualmente "Fonte Externa [Cal]" e "Serpentina Acoplada" durante a calibração
    if (calFonteRow) {
      setControlInteractiveState(calFonteRow, !calFlags.running);
    }
    if (calSerpRow) {
      setControlInteractiveState(calSerpRow, !calFlags.running);
    }

    // Em vez de ocultar, destaca parâmetros ignorados em azul fraco e sem brilho
    const IGNORED_WHEN_TORNEIRA = [
      'Tempo de Escorva da Bomba'
    ];
    const IGNORED_WHEN_SEM_SERPENTINA = [
      'Tempo de Carga ( Tc )',
      'Tempo de Descarga ( Td )',
      'Vazão Efetiva na Serpentina ( Ze )',
      'Volume da Serpentina ( Vs )'
    ];
    const ALL_CAL_PARAM_KEYS = [...IGNORED_WHEN_TORNEIRA, ...IGNORED_WHEN_SEM_SERPENTINA];
    const MUTED_BLUE = '#647d96';

    rows.forEach(row => {
      const raw = row.textContent || '';
      if (!ALL_CAL_PARAM_KEYS.some(k => raw.includes(k))) return;

      const ignoredForTorneira = calFlags.torneira && IGNORED_WHEN_TORNEIRA.some(k => raw.includes(k));
      const ignoredForSemSerp = !calFlags.serpentina && IGNORED_WHEN_SEM_SERPENTINA.some(k => raw.includes(k));

      if (ignoredForTorneira || ignoredForSemSerp) {
        row.style.setProperty('color', MUTED_BLUE, 'important');
        row.style.setProperty('opacity', '0.72', 'important');
        row.querySelectorAll('*').forEach(ch => {
          ch.style.setProperty('color', MUTED_BLUE, 'important');
        });
      } else {
        row.style.removeProperty('color');
        row.style.removeProperty('opacity');
        row.querySelectorAll('*').forEach(ch => {
          ch.style.removeProperty('color');
        });
      }
    });
  }

  function processRoot(root) {
    if (!root) return;

    hideTopHeaderInRoot(root);
    renamePressButtonsInRoot(root);
    styleRowsInRoot(root);
    applyCalibrationUIInRoot(root);

    let firstDevInfo = null;
    const foundGroups = [];
    const allEls = Array.from(root.querySelectorAll('*'));

    allEls.forEach(el => {
      if (el.shadowRoot) processRoot(el.shadowRoot);
      if (el.closest && el.closest('.bchope-dev-bar')) return;

      const t = cleanText(el);
      if (!ALL_GROUPS.includes(t)) return;
      if (Array.from(el.children).some(ch => cleanText(ch) === t)) return;

      foundGroups.push({ name: t, el, info: findGroupBody(el) });
    });

    // Primeiro aplica visibilidade e mede a largura real de um corpo de grupo aberto como referência
    let refMetrics = lastKnownBodyMetrics;
    foundGroups.forEach(({ name, info }) => {
      if (FIXED_GROUPS.includes(name)) {
        setGroupVisibility(info, true, false);
        const m = measureBodyMetrics(info.body);
        if (m) refMetrics = m;
      } else if (DEV_TABS.includes(name)) {
        if (!firstDevInfo) firstDevInfo = info;
        info.header.style.setProperty('display', 'none', 'important');
        const showThisTab = isTestMode && devExpanded && (devActiveTab === name);
        setGroupVisibility(info, showThisTab, false);
        if (showThisTab) {
          const m = measureBodyMetrics(info.body);
          if (m) refMetrics = m;
        }
      } else {
        const isOpen = groupOpen[name];
        setGroupVisibility(info, isOpen, true);
        if (isOpen) {
          const m = measureBodyMetrics(info.body);
          if (m) refMetrics = m;
        }
      }
    });

    if (refMetrics) lastKnownBodyMetrics = refMetrics;

    // Aplica fixação no topo e compactação para os grupos fixos ("Estado" e "2. Sensores & Estados")
    const fixedFound = foundGroups.filter(g => FIXED_GROUPS.includes(g.name));
    if (fixedFound.length) {
      applyFixedTopGroups(fixedFound, refMetrics);
    }

    // Agora aplica estilos dos cabeçalhos sincronizados com a largura exata do corpo dos grupos
    foundGroups.forEach(({ name, el, info }) => {
      if (FIXED_GROUPS.includes(name)) {
        return;
      }

      if (DEV_TABS.includes(name)) {
        return;
      }

      const isOpen = groupOpen[name];
      updateCaret(el, isOpen);
      bindClick(info.header, name);
      if (info.header !== el) bindClick(el, name);

      if (info.type === 'container') {
        const ownMetrics = isOpen ? (measureBodyMetrics(info.body) || refMetrics) : refMetrics;
        info.header.style.setProperty('display', 'block', 'important');
        syncBarWidthToBody(info.header, el, ownMetrics);
      } else if (info.type === 'rows') {
        syncTableHeaderRow(info.header);
      }
    });

    function measureTextLeftX(el) {
      if (!el) return null;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      let tn;
      while ((tn = walker.nextNode())) {
        if (tn.nodeValue && tn.nodeValue.trim().length > 0) {
          try {
            const range = document.createRange();
            range.selectNodeContents(tn);
            const r = range.getBoundingClientRect();
            if (r && r.width > 0) return r.left;
          } catch (e) {}
        }
      }
      const r = el.getBoundingClientRect();
      return (r && r.width > 0) ? r.left : null;
    }

    let refHeaderStyle = null;
    for (const g of foundGroups) {
      if (COLLAPSIBLE_GROUPS.includes(g.name) && g.info && g.info.header) {
        const csH = getComputedStyle(g.info.header);
        const csE = getComputedStyle(g.el);
        const bgH = isOpaqueColor(csH.backgroundColor) || (csH.backgroundColor && csH.backgroundColor !== 'rgba(0, 0, 0, 0)' && csH.backgroundColor !== 'transparent')
          ? csH.backgroundColor
          : (csE.backgroundColor && csE.backgroundColor !== 'rgba(0, 0, 0, 0)' && csE.backgroundColor !== 'transparent' ? csE.backgroundColor : null);
        if (bgH) {
          refHeaderStyle = {
            backgroundColor: bgH,
            borderRadius: csH.borderRadius !== '0px' ? csH.borderRadius : csE.borderRadius,
            border: csH.border,
            titleTextLeftX: measureTextLeftX(g.el),
            fontSize: csE.fontSize || csH.fontSize
          };
          break;
        }
      }
    }
    if (!refHeaderStyle || refHeaderStyle.titleTextLeftX === null) {
      const anyFixed = foundGroups.find(g => FIXED_GROUPS.includes(g.name));
      if (anyFixed) {
        refHeaderStyle = refHeaderStyle || {};
        refHeaderStyle.titleTextLeftX = measureTextLeftX(anyFixed.el);
      }
    }

    if (firstDevInfo) {
      ensureDevBar(root, firstDevInfo, refMetrics, refHeaderStyle);
    }

    applyRemoteLockInRoot(root);
  }

  function applyAll() {
    processRoot(document);
  }

  window.addEventListener('resize', () => {
    lastKnownBodyMetrics = null;
    applyAll();
  });

  setInterval(applyAll, 300);
})();
