// BChope@ - Ajuste visual + título do grupo "Testes & Utilidades" recolhível/expansível (ESPHome Web Server v3)
(function() {
  let testesOpen = false;

  const GROUP_TITLE = 'Testes & Utilidades';
  const NEXT_GROUP_TITLE = '1. Status e Telemetria';

  const TEST_ENTITY_EXACT = new Set([
    'Bomba',
    'Resistência',
    'Compressor',
    'Válvula Torneira',
    'Válvula Bomba ( Balde x Tanque )',
    'Válvula Retorno ( Descarte x Tanque )',
    'Válvula Dispenser',
    'Válvula Ar ( Torneira x Balde )',
    'Misturador',
    'Esvaziar Tanque',
    'Esvaziar Tanque & Serpentina',
    'Encher Tanque',
    'Circulação de Água no Tanque',
    'Circulação de Água no Dispenser'
  ]);

  const OTHER_GROUP_MARKERS = [
    '1. Status e Telemetria',
    '2. Sensores e Optoacoplador',
    '3. Ciclo',
    '4. Comandos de Ciclos',
    '5. Params (Flash)',
    '6. Params (Flash)',
    '7. Params (Flash)',
    '8. Params (Flash)',
    '9. Params (Flash)',
    '10. Params (Flash)',
    'OTA Update',
    'Debug Log'
  ];

  function getCleanTitleText(node) {
    if (!node) return '';
    return (node.textContent || '')
      .replace(/[▾▴]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getRowEntityName(row) {
    const cells = Array.from(row.children || []);
    for (const cell of cells) {
      const t = (cell.textContent || '').replace(/\s+/g, ' ').trim();
      if (t && t !== 'ON' && t !== 'OFF' && t !== 'PRESS') {
        return t;
      }
    }
    return (row.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function containsOtherGroup(node) {
    if (!node) return false;
    const t = node.textContent || '';
    return OTHER_GROUP_MARKERS.some(m => t.includes(m));
  }

  function isChildOf(node, ancestor) {
    let cur = node;
    while (cur && cur !== ancestor) {
      cur = cur.parentNode;
    }
    return cur === ancestor;
  }

  function updateCaret(titleEl) {
    let caret = titleEl.querySelector('.bchope-testes-caret');
    if (!caret) {
      caret = document.createElement('span');
      caret.className = 'bchope-testes-caret';
      caret.style.setProperty('margin-left', '8px', 'important');
      caret.style.setProperty('font-size', '0.9em', 'important');
      caret.style.setProperty('opacity', '0.85', 'important');
      titleEl.appendChild(caret);
    }
    const arrow = testesOpen ? '▴' : '▾';
    if (caret.textContent !== arrow) {
      caret.textContent = arrow;
    }
  }

  function bindTitleClick(targetEl) {
    if (!targetEl || targetEl.nodeType !== 1) return;
    targetEl.style.setProperty('cursor', 'pointer', 'important');
    targetEl.style.setProperty('user-select', 'none', 'important');
    targetEl.style.setProperty('pointer-events', 'auto', 'important');

    if (!targetEl.dataset.bchopeTitleBound) {
      targetEl.dataset.bchopeTitleBound = '1';
      targetEl.setAttribute('role', 'button');
      targetEl.setAttribute('tabindex', '0');
      targetEl.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        testesOpen = !testesOpen;
        applyAll();
      });
      targetEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          testesOpen = !testesOpen;
          applyAll();
        }
      });
    }
  }

  function collectRowsInRoot(root, out) {
    if (!root) return;
    const rows = root.querySelectorAll('tr, .entity-row');
    rows.forEach(r => out.push(r));
    root.querySelectorAll('*').forEach(el => {
      if (el.shadowRoot) collectRowsInRoot(el.shadowRoot, out);
    });
  }

  function setupTitleInRoot(root, allRows) {
    if (!root) return false;
    let found = false;

    const all = Array.from(root.querySelectorAll('*'));
    for (const el of all) {
      if (getCleanTitleText(el) !== GROUP_TITLE) continue;
      const hasInnerSame = Array.from(el.children).some(ch => getCleanTitleText(ch) === GROUP_TITLE);
      if (hasInnerSame) continue;

      const titleEl = el;
      updateCaret(titleEl);
      bindTitleClick(titleEl);

      let headerContainer = titleEl;
      if (
        titleEl.parentElement &&
        titleEl.parentElement !== root.body &&
        (titleEl.parentElement.textContent || '').trim().length <= 45 &&
        !containsOtherGroup(titleEl.parentElement)
      ) {
        headerContainer = titleEl.parentElement;
        bindTitleClick(headerContainer);
      }

      const testRows = allRows.filter(r => TEST_ENTITY_EXACT.has(getRowEntityName(r)));
      testRows.forEach(row => {
        if (row === headerContainer || row === titleEl || isChildOf(titleEl, row)) return;
        if (containsOtherGroup(row)) return;
        if (!testesOpen) {
          row.style.setProperty('display', 'none', 'important');
        } else {
          row.style.removeProperty('display');
        }
      });

      let sib = headerContainer.nextElementSibling;
      while (sib && !containsOtherGroup(sib)) {
        if ((sib.textContent || '').includes(NEXT_GROUP_TITLE)) break;
        if (!sib.querySelector || (!sib.querySelector('tr, .entity-row') && !isChildOf(sib, root))) {
          if (sib.tagName !== 'STYLE' && sib.tagName !== 'LINK' && sib.tagName !== 'SCRIPT') {
            if (!testesOpen) {
              sib.style.setProperty('display', 'none', 'important');
            } else {
              sib.style.removeProperty('display');
            }
          }
        }
        sib = sib.nextElementSibling;
      }

      found = true;
      break;
    }

    for (const el of all) {
      if (el.shadowRoot) {
        if (setupTitleInRoot(el.shadowRoot, allRows)) found = true;
      }
    }

    return found;
  }

  function styleRows(allRows) {
    allRows.forEach(row => {
      const exactName = getRowEntityName(row);
      if (TEST_ENTITY_EXACT.has(exactName)) return;

      const text = row.textContent || '';
      const isReset = text.includes('Restaurar Padrão');
      const isPrevisto = text.includes('Tempo Previsto (');
      const isStatusSub = text.includes('↳ ') && !isPrevisto;

      if (isReset) {
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'flex-start', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '76px', 'important');
        row.style.setProperty('gap', '20px', 'important');

        Array.from(row.children).forEach(cell => {
          cell.style.setProperty('width', 'auto', 'important');
          cell.style.setProperty('flex', '0 0 auto', 'important');
          cell.style.setProperty('text-align', 'left', 'important');
          cell.style.setProperty('margin-left', '0', 'important');
          cell.style.setProperty('padding-left', '0', 'important');
        });
      } else if (isPrevisto) {
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'flex-start', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '76px', 'important');
        row.style.setProperty('gap', '0px', 'important');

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
        row.style.setProperty('padding-left', '76px', 'important');
        row.style.setProperty('padding-right', '16px', 'important');

        const cells = Array.from(row.children);
        cells.forEach((cell, idx) => {
          cell.style.setProperty('width', 'auto', 'important');
          cell.style.setProperty('padding-left', '0', 'important');
          if (idx === cells.length - 1) {
            cell.style.setProperty('margin-left', 'auto', 'important');
            cell.style.setProperty('text-align', 'right', 'important');
          } else {
            cell.style.setProperty('text-align', 'left', 'important');
          }
        });
      }
    });
  }

  function applyAll() {
    const allRows = [];
    collectRowsInRoot(document, allRows);
    styleRows(allRows);
    setupTitleInRoot(document, allRows);
  }

  setInterval(applyAll, 300);
})();