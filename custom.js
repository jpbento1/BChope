// BChope@ - Estado fixo no topo + Grupo Dev com abas horizontais + grupos recolhíveis + bloqueio remoto (ESPHome Web Server v3)
(function() {
  const LOCAL_HOSTS = new Set(['192.168.31.86', 'localhost', '127.0.0.1']);
  const isRemoteAccess = !LOCAL_HOSTS.has((window.location.hostname || '').toLowerCase());

  const FIXED_GROUP = 'Estado';
  const DEV_TABS = ['Calibração', 'Testes', 'Utilidades'];

  const COLLAPSIBLE_GROUPS = [
    '1. Status & Telemetria',
    '2. Sensores & Estados',
    '3. Ciclos',
    '4. Params ( Flash )',
    '5. Params ( Flash ): Válvulas e Hidráulica',
    '6. Params ( Flash ): Limpeza e Enxágue',
    '7. Params ( Flash ): Térmicos',
    '8. Params ( Flash ): Pneumáticos ( Secagem )',
    '9. Params ( Flash ): Segurança'
  ];

  const ALL_GROUPS = [FIXED_GROUP, ...DEV_TABS, ...COLLAPSIBLE_GROUPS];

  // Estado inicial: Dev contraído com aba "Calibração" ativa; demais grupos expandidos
  let devExpanded = false;
  let devActiveTab = 'Calibração';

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

  function setGroupVisibility(info, isOpen) {
    if (info.type === 'container' && info.body) {
      if (!isOpen) {
        info.body.style.setProperty('display', 'none', 'important');
      } else {
        info.body.style.removeProperty('display');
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
    let anc = el ? el.parentElement : null;
    let depth = 0;
    while (anc && depth < 5) {
      const ov = getComputedStyle(anc).overflowY;
      if (ov === 'hidden') anc.style.setProperty('overflow-y', 'visible', 'important');
      anc = anc.parentElement;
      depth++;
    }
  }

  function applyFixedEstado(info) {
    const parent = info.header.parentElement;
    if (!parent) return;

    const GAP_PX = '12px'; // ajuste a altura do espaço aqui (ex: 8px, 12px, 16px)
    const bg = 'var(--card-background-color, #1c1c1c)';
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const pageBg = (bodyBg && bodyBg !== 'rgba(0, 0, 0, 0)' && bodyBg !== 'transparent')
      ? bodyBg
      : 'var(--primary-background-color, #111111)';

    if (info.type === 'container' && info.body) {
      let stickyTarget = parent;
      if (!parent.classList.contains('bchope-estado-sticky') && parent.children.length > 3) {
        const wrapper = document.createElement('div');
        wrapper.className = 'bchope-estado-sticky';
        parent.insertBefore(wrapper, info.header);
        wrapper.appendChild(info.header);
        wrapper.appendChild(info.body);
        stickyTarget = wrapper;
      }
      stickyTarget.style.setProperty('position', 'sticky', 'important');
      stickyTarget.style.setProperty('top', '0', 'important');
      stickyTarget.style.setProperty('z-index', '999', 'important');
      stickyTarget.style.setProperty('background', bg, 'important');
      stickyTarget.style.setProperty('padding-bottom', '6px', 'important');
      // Linha sutil encerrando o card + faixa opaca de separação na cor do fundo da página
      stickyTarget.style.setProperty('box-shadow', 'inset 0 -1px 0 rgba(255, 255, 255, 0.18)', 'important');
      stickyTarget.style.setProperty('border-bottom', `${GAP_PX} solid ${pageBg}`, 'important');
      ensureStickyAncestors(stickyTarget);
    } else if (info.type === 'rows') {
      const estadoRows = [info.header];
      let next = info.header.nextElementSibling;
      while (next && !ALL_GROUPS.includes(cleanText(next)) && !next.classList.contains('bchope-dev-bar')) {
        estadoRows.push(next);
        next = next.nextElementSibling;
      }
      let offsetTop = 0;
      estadoRows.forEach((row, idx) => {
        row.style.setProperty('position', 'sticky', 'important');
        row.style.setProperty('top', `${offsetTop}px`, 'important');
        row.style.setProperty('z-index', String(999 - idx), 'important');
        row.style.setProperty('background', bg, 'important');
        if (idx === estadoRows.length - 1) {
          row.style.setProperty('box-shadow', 'inset 0 -1px 0 rgba(255, 255, 255, 0.18)', 'important');
          row.style.setProperty('border-bottom', `${GAP_PX} solid ${pageBg}`, 'important');
          row.querySelectorAll('td, th').forEach(cell => {
            cell.style.setProperty('padding-bottom', '6px', 'important');
            cell.style.setProperty('box-shadow', 'inset 0 -1px 0 rgba(255, 255, 255, 0.18)', 'important');
            cell.style.setProperty('border-bottom', `${GAP_PX} solid ${pageBg}`, 'important');
          });
        }
        offsetTop += Math.round(row.getBoundingClientRect().height || 0);
      });
      ensureStickyAncestors(info.header);
    }

    // Sem contração/expansão
    info.header.style.setProperty('cursor', 'default', 'important');
    setGroupVisibility(info, true);
  }
    
  function ensureDevBar(root, firstDevInfo) {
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
      container.style.setProperty('gap', '6px', 'important');
      container.style.setProperty('padding', '8px 6px', 'important');
      container.style.setProperty('margin', '8px 0 6px 0', 'important');
      container.style.setProperty('border-bottom', '1px solid rgba(255,255,255,0.16)', 'important');

      const labels = ['Dev', ...DEV_TABS];
      labels.forEach(label => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bchope-dev-tab';
        btn.dataset.tab = label;
        btn.dataset.bchopeGroupBound = 'dev-tab';
        btn.style.setProperty('cursor', 'pointer', 'important');
        btn.style.setProperty('padding', '6px 12px', 'important');
        btn.style.setProperty('border-radius', '6px', 'important');
        btn.style.setProperty('border', '1px solid rgba(255,255,255,0.2)', 'important');
        btn.style.setProperty('background', 'transparent', 'important');
        btn.style.setProperty('color', 'inherit', 'important');
        btn.style.setProperty('font-weight', '600', 'important');
        btn.style.setProperty('font-size', '0.92em', 'important');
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

    // Atualiza rótulos e destaque visual das abas
    bar.querySelectorAll('.bchope-dev-tab').forEach(btn => {
      const tab = btn.dataset.tab;
      if (tab === 'Dev') {
        btn.textContent = `Dev ${devExpanded ? '▴' : '▾'}`;
        btn.style.setProperty('background', devExpanded ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)', 'important');
        btn.style.setProperty('border-color', 'rgba(255,255,255,0.35)', 'important');
      } else {
        btn.textContent = tab;
        const isActive = (tab === devActiveTab);
        if (isActive && devExpanded) {
          btn.style.setProperty('background', 'rgba(3, 169, 244, 0.28)', 'important');
          btn.style.setProperty('border-color', '#03a9f4', 'important');
        } else if (isActive) {
          btn.style.setProperty('background', 'rgba(3, 169, 244, 0.12)', 'important');
          btn.style.setProperty('border-color', 'rgba(3, 169, 244, 0.6)', 'important');
        } else {
          btn.style.setProperty('background', 'transparent', 'important');
          btn.style.setProperty('border-color', 'rgba(255,255,255,0.18)', 'important');
        }
      }
    });
  }

  function styleRowsInRoot(root) {
    const rows = Array.from(root.querySelectorAll('tr, .entity-row'));
    rows.forEach(row => {
      const txt = cleanText(row);
      const rawText = row.textContent || '';
      const isReset = rawText.includes('↳ Restaurar (');
      const isTempo = /↳\s*Tempo(?:\s*\*+)?\s*—/.test(rawText);
      const isStatusSub = rawText.includes('↳ ') && !isReset && !isTempo;
      const isFonteCmd = txt.startsWith('Fonte Externa ( Balde x Torneira )');

      if (isFonteCmd) {
        row.style.setProperty('margin-top', '18px', 'important');
        row.style.setProperty('border-top', '1px solid rgba(255,255,255,0.12)', 'important');
        row.style.setProperty('padding-top', '10px', 'important');
      }

      if (isReset) {
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'flex-start', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '96px', 'important');
        row.style.setProperty('gap', '16px', 'important');
        Array.from(row.children).forEach(cell => {
          cell.style.setProperty('width', 'auto', 'important');
          cell.style.setProperty('flex', '0 0 auto', 'important');
          cell.style.setProperty('text-align', 'left', 'important');
          cell.style.setProperty('margin-left', '0', 'important');
          cell.style.setProperty('padding-left', '0', 'important');
        });
      } else if (isTempo) {
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'flex-start', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '96px', 'important');
        row.style.setProperty('gap', '8px', 'important');
        Array.from(row.children).forEach(cell => {
          cell.style.setProperty('width', 'auto', 'important');
          cell.style.setProperty('flex', '0 0 auto', 'important');
          cell.style.setProperty('text-align', 'left', 'important');
          cell.style.setProperty('margin-left', '0', 'important');
          cell.style.setProperty('padding-left', '0', 'important');
          cell.style.setProperty('padding-right', '0', 'important');
        });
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
  }

  function processRoot(root) {
    if (!root) return;

    styleRowsInRoot(root);

    let firstDevInfo = null;
    const allEls = Array.from(root.querySelectorAll('*'));
    allEls.forEach(el => {
      if (el.shadowRoot) processRoot(el.shadowRoot);
      if (el.closest && el.closest('.bchope-dev-bar')) return;

      const t = cleanText(el);
      if (!ALL_GROUPS.includes(t)) return;
      if (Array.from(el.children).some(ch => cleanText(ch) === t)) return;

      const info = findGroupBody(el);

      if (t === FIXED_GROUP) {
        applyFixedEstado(info);
        return;
      }

      if (DEV_TABS.includes(t)) {
        if (!firstDevInfo) firstDevInfo = info;
        info.header.style.setProperty('display', 'none', 'important');
        const showThisTab = devExpanded && (devActiveTab === t);
        setGroupVisibility(info, showThisTab);
        return;
      }

      // Demais grupos recolhíveis padrão
      const isOpen = groupOpen[t];
      updateCaret(el, isOpen);
      bindClick(info.header, t);
      if (info.header !== el) bindClick(el, t);
      setGroupVisibility(info, isOpen);
    });

    if (firstDevInfo) {
      ensureDevBar(root, firstDevInfo);
    }

    applyRemoteLockInRoot(root);
  }

  function applyAll() {
    processRoot(document);
  }

  setInterval(applyAll, 300);
})();
