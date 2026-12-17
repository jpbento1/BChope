// BChope@ - Todos os grupos recolhíveis/expansíveis + alinhamento/indentação + bloqueio remoto rígido (ESPHome Web Server v3)
(function() {
  const LOCAL_HOSTS = new Set(['192.168.31.86', 'localhost', '127.0.0.1']);
  const isRemoteAccess = !LOCAL_HOSTS.has((window.location.hostname || '').toLowerCase());

  const GROUP_LIST = [
    'Testes',
    'Utilidades',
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

  // Todos iniciam expandidos (true), exceto Testes e Utilidades (false)
  const groupOpen = {};
  GROUP_LIST.forEach(g => {
    groupOpen[g] = (g !== 'Testes' && g !== 'Utilidades');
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

    if ('disabled' in el) {
      el.disabled = true;
    }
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

    // Trava qualquer controle nativo ou custom element interativo
    const controls = root.querySelectorAll('button, input, select, textarea, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]');
    controls.forEach(el => {
      if (el.dataset.bchopeGroupBound) return;
      freezeElement(el, false);
    });

    // Trava a linha inteira que contém controle interativo para não responder a clique nem mover
    const rows = root.querySelectorAll('tr, .entity-row');
    rows.forEach(row => {
      const txt = cleanText(row);
      if (GROUP_LIST.includes(txt)) return;
      const hasControl = row.querySelector('button, input, select, textarea, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]');
      if (hasControl) {
        freezeElement(row, true);
        row.querySelectorAll('*').forEach(child => {
          if (!child.dataset.bchopeGroupBound) {
            freezeElement(child, false);
          }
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
    if (sib && !GROUP_LIST.includes(cleanText(sib))) {
      return { type: 'container', header, body: sib };
    }

    const tr = header.closest('tr');
    if (tr) {
      return { type: 'rows', header: tr, body: null };
    }

    return { type: 'none', header, body: null };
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

    const allEls = Array.from(root.querySelectorAll('*'));
    allEls.forEach(el => {
      if (el.shadowRoot) processRoot(el.shadowRoot);

      const t = cleanText(el);
      if (!GROUP_LIST.includes(t)) return;
      if (Array.from(el.children).some(ch => cleanText(ch) === t)) return;

      const isOpen = groupOpen[t];
      updateCaret(el, isOpen);

      const info = findGroupBody(el);
      bindClick(info.header, t);
      if (info.header !== el) bindClick(el, t);

      if (info.type === 'container' && info.body) {
        if (!isOpen) {
          info.body.style.setProperty('display', 'block', 'important');
          info.body.style.setProperty('width', '100%', 'important');
          info.body.style.setProperty('height', '0', 'important');
          info.body.style.setProperty('min-height', '0', 'important');
          info.body.style.setProperty('overflow', 'hidden', 'important');
          info.body.style.setProperty('padding', '0', 'important');
          info.body.style.setProperty('margin', '0 0 10px 0', 'important');
          info.body.style.setProperty('border', '0', 'important');
        } else {
          info.body.style.removeProperty('display');
          info.body.style.removeProperty('width');
          info.body.style.removeProperty('height');
          info.body.style.removeProperty('min-height');
          info.body.style.removeProperty('overflow');
          info.body.style.removeProperty('padding');
          info.body.style.removeProperty('margin');
          info.body.style.removeProperty('border');
        }
      } else if (info.type === 'rows') {
        let next = info.header.nextElementSibling;
        while (next && !GROUP_LIST.includes(cleanText(next))) {
          if (!isOpen) {
            next.style.setProperty('display', 'none', 'important');
          } else {
            next.style.removeProperty('display');
          }
          next = next.nextElementSibling;
        }
      }
    });

    applyRemoteLockInRoot(root);
  }

  function applyAll() {
    processRoot(document);
  }

  setInterval(applyAll, 300);
})();