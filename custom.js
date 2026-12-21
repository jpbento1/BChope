// BChope@ v42 - Aba Fábrica | EOL (Camada 2) + Sem cabeçalho ESPHome + Estado fixo no topo + Calibração por Fonte/Serpentina + (opaco + separador) + Grupo Dev com abas horizontais + largura dos títulos sincronizada com o corpo + grupos recolhíveis empilhados + bloqueio remoto (ESPHome Web Server v3)
(function() {
  const LOCAL_HOSTS = new Set(['192.168.31.86', 'localhost', '127.0.0.1']);
  const isRemoteAccess = !LOCAL_HOSTS.has((window.location.hostname || '').toLowerCase());

  const FIXED_GROUPS = ['1. Sensores & Feedback', '2. Estado'];
  const DEV_TABS = ['Fábrica | EOL', 'Calibração', 'Testes', 'Utilidades'];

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
  let restoreLinkColor = '#03a9f4';
  const COLOR_CHK1 = '#ff80ab';      // Rosa vivo claro (Sem fluxo de descarte)
  const COLOR_CHK2 = '#f8bbd0';      // Rosa pétala bem claro (Válvula parou)
  const COLOR_CHK3 = '#ea80fc';      // Magenta / orquídea claro (Misturador desacoplou)
  const COLOR_CAL_AUTO = '#ffd54f';  // Âmbar / dourado claro (Calibrável automático, sem checkbox)

  // Cor fixa da palavra "calibrável" nos grupos 6 a 10 (cor do checkbox pai ou COLOR_CAL_AUTO)
  const CALIBRATABLE_PARAM_COLORS = {
    'Tempo Válvula Bomba': COLOR_CHK2,
    'Tempo Válvula Retorno': COLOR_CHK2,
    'Tempo Válvula Torneira': COLOR_CHK2,
    'Tempo Válvula Ar': COLOR_CHK2,
    'Vazão Real sem Serpentina ( Bomba )': COLOR_CAL_AUTO,
    'Vazão Real sem Serpentina ( Torneira )': COLOR_CAL_AUTO,
    'Redução de Vazão por Atrito ( Bomba )': COLOR_CAL_AUTO,
    'Redução de Vazão por Atrito ( Torneira )': COLOR_CAL_AUTO,
    'Espera Pós-Boia na Descarga': COLOR_CAL_AUTO,
    'Eficiência Térmica': COLOR_CAL_AUTO,
    'Histerese Térmica SW': COLOR_CAL_AUTO,
    'Divisor Qa Serpentina Água': COLOR_CHK1,
    'Tempo Extra Expulsão Balde': COLOR_CHK1,
    'Velocidade Máxima PWM Misturador': COLOR_CHK3,
    'Degrau Rampa PWM Misturador': COLOR_CHK3
  };

  // Mapeamento bidirecional de navegação: Grupo 6..10 <-> Grupo 3 (Fábrica | EOL ou Calibração)
  const PARAM_TO_CAL_TARGET = {
    'Tempo Válvula Bomba': { tab: 'Fábrica | EOL', key: '↳ Tempo Válvula Bomba  [ TvB ]' },
    'Tempo Válvula Retorno': { tab: 'Fábrica | EOL', key: '↳ Tempo Válvula Retorno  [ TvR ]' },
    'Tempo Válvula Torneira': { tab: 'Fábrica | EOL', key: '↳ Tempo Válvula Torneira  [ TvT ]' },
    'Tempo Válvula Ar': { tab: 'Fábrica | EOL', key: '↳ Tempo Válvula Ar  [ TvA ]' },
    'Vazão Real sem Serpentina ( Bomba )': { tab: 'Fábrica | EOL', key: '↳ Vazão Real sem Serpentina — Bomba  [ Zn ]' },
    'Vazão Real sem Serpentina ( Torneira )': { tab: 'Calibração', key: '↳ Vazão Real sem Serpentina — Torneira  [ Zn ]' },
    'Redução de Vazão por Atrito ( Bomba )': { tab: 'Calibração', key: '↳ Redução de Vazão por Atrito — Bomba  [ Pa ]' },
    'Redução de Vazão por Atrito ( Torneira )': { tab: 'Calibração', key: '↳ Redução de Vazão por Atrito — Torneira  [ Pa ]' },
    'Espera Pós-Boia na Descarga': { tab: 'Fábrica | EOL', key: '↳ Espera Pós-Boia na Descarga' },
    'Eficiência Térmica': { tab: 'Fábrica | EOL', key: '↳ Eficiência Térmica  [ Et ]' },
    'Histerese Térmica SW': { tab: 'Fábrica | EOL', key: '↳ Histerese Térmica SW' },
    'Divisor Qa Serpentina Água': { tab: 'Calibração', key: '↳ Divisor Qa Serpentina Água' },
    'Tempo Extra Expulsão Balde': { tab: 'Fábrica | EOL', key: '↳ Tempo Extra Expulsão Balde' },
    'Velocidade Máxima PWM Misturador': { tab: 'Fábrica | EOL', key: '↳ Velocidade Máxima PWM Misturador' },
    'Degrau Rampa PWM Misturador': { tab: 'Fábrica | EOL', key: '↳ Degrau Rampa PWM Misturador' }
  };

  const CAL_TO_PARAM_TARGET = [
    { calKey: 'Tempo Válvula Bomba  [ TvB ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Bomba' },
    { calKey: 'Tempo Válvula Retorno  [ TvR ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Retorno' },
    { calKey: 'Tempo Válvula Torneira  [ TvT ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Torneira' },
    { calKey: 'Tempo Válvula Ar  [ TvA ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Ar' },
    { calKey: 'Velocidade Máxima PWM Misturador', group: '10. Params ( Flash ): Segurança', param: 'Velocidade Máxima PWM Misturador' },
    { calKey: 'Degrau Rampa PWM Misturador', group: '10. Params ( Flash ): Segurança', param: 'Degrau Rampa PWM Misturador' },
    { calKey: 'Vazão Real sem Serpentina — Bomba  [ Zn ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Vazão Real sem Serpentina ( Bomba )' },
    { calKey: 'Vazão Real sem Serpentina — Torneira  [ Zn ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Vazão Real sem Serpentina ( Torneira )' },
    { calKey: 'Espera Pós-Boia na Descarga', group: '7. Params ( Flash ): Limpeza e Enxágue', param: 'Espera Pós-Boia na Descarga' },
    { calKey: 'Eficiência Térmica  [ Et ]', group: '8. Params ( Flash ): Térmicos', param: 'Eficiência Térmica' },
    { calKey: 'Histerese Térmica SW', group: '8. Params ( Flash ): Térmicos', param: 'Histerese Térmica SW' },
    { calKey: 'Redução de Vazão por Atrito — Bomba  [ Pa ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Redução de Vazão por Atrito ( Bomba )' },
    { calKey: 'Redução de Vazão por Atrito — Torneira  [ Pa ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Redução de Vazão por Atrito ( Torneira )' },
    { calKey: 'Divisor Qa Serpentina Água', group: '9. Params ( Flash ): Pneumáticos ( Secagem )', param: 'Divisor Qa Serpentina Água' },
    { calKey: 'Tempo Extra Expulsão Balde', group: '9. Params ( Flash ): Pneumáticos ( Secagem )', param: 'Tempo Extra Expulsão Balde' }
  ];

  let lastCalTorneira = false;
  let opTimerStartMs = null;
  let opLastLabel = '';

  function ensureBlinkStyle(targetEl) {
    const rootNode = (targetEl && typeof targetEl.getRootNode === 'function') ? targetEl.getRootNode() : document;
    const container = (rootNode && rootNode.nodeType === 11) ? rootNode : (document.head || document.documentElement);
    if (!container || container.querySelector('#bchope-blink-style')) return;
    const st = document.createElement('style');
    st.id = 'bchope-blink-style';
    st.textContent = '@keyframes bchope-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0.25; } } .bchope-blink { animation: bchope-blink 0.9s linear infinite !important; }';
    container.appendChild(st);
  }

  function formatMmSs(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function findRowAcrossRoots(root, predicate) {
    if (!root) return null;
    const rows = Array.from(root.querySelectorAll('tr, .entity-row'));
    for (const r of rows) {
      if (predicate(r)) return r;
    }
    const allEls = Array.from(root.querySelectorAll('*'));
    for (const el of allEls) {
      if (el.shadowRoot) {
        const found = findRowAcrossRoots(el.shadowRoot, predicate);
        if (found) return found;
      }
    }
    return null;
  }

  function getStickyHeaderOffset(root) {
    let maxBottom = 0;
    function scan(r) {
      if (!r) return;
      const stickies = r.querySelectorAll('.bchope-top-sticky');
      stickies.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect && rect.height > 0 && rect.bottom > maxBottom) maxBottom = rect.bottom;
      });
      r.querySelectorAll('*').forEach(el => {
        if (el.shadowRoot) scan(el.shadowRoot);
      });
    }
    scan(root || document);
    return maxBottom > 0 ? maxBottom + 12 : 180;
  }

  function flashRowHighlight(row) {
    if (!row) return;
    row.style.setProperty('transition', 'background-color 0.35s ease', 'important');
    row.style.setProperty('background-color', 'rgba(3, 169, 244, 0.24)', 'important');
    setTimeout(() => {
      row.style.removeProperty('background-color');
      setTimeout(() => row.style.removeProperty('transition'), 400);
    }, 1500);
  }

  function scrollToRowWithOffset(row) {
    if (!row) return;
    try {
      row.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    } catch (e) {
      const rect = row.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 800;
      const targetY = Math.max(0, window.scrollY + rect.top - (vh / 2) + (rect.height / 2));
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
    flashRowHighlight(row);
  }

  function navigateToCalibrationItem(paramName) {
    if (!isTestMode) return;
    const target = PARAM_TO_CAL_TARGET[paramName];
    if (!target) return;
    devExpanded = true;
    devActiveTab = target.tab;
    applyAll();
    setTimeout(() => {
      const targetRow = findRowAcrossRoots(document, (r) => {
        const raw = (r.textContent || '').replace(/\s+/g, ' ').trim();
        return raw.includes(target.key);
      });
      if (targetRow) scrollToRowWithOffset(targetRow);
    }, 80);
  }

  function navigateToParamItem(targetDef) {
    if (!targetDef) return;
    const targetParam = targetDef.param || (lastCalTorneira ? targetDef.paramTorneira : targetDef.paramBalde);
    if (!targetParam) return;
    if (targetDef.group && Object.prototype.hasOwnProperty.call(groupOpen, targetDef.group)) {
      groupOpen[targetDef.group] = true;
    }
    applyAll();
    setTimeout(() => {
      const targetRow = findRowAcrossRoots(document, (r) => {
        const raw = (r.textContent || '').replace(/\s+/g, ' ').trim();
        if (raw.includes('↳')) return false;
        return raw.startsWith(targetParam);
      });
      if (targetRow) scrollToRowWithOffset(targetRow);
    }, 80);
  }

  const TOOLTIP_DELAY_MS = 1500;
  const TOOLTIP_RULES = [
    // 1. Sensores & Feedback
    { match: 'Temperatura Tanque', tip: 'Temperatura atual da água medida pelo sensor DS18B20 no tanque.' },
    { match: 'Tanque Vazio ( Boia Nível BAIXO )', tip: 'Indica nível mínimo no tanque; bloqueia a resistência para evitar aquecimento a seco.' },
    { match: 'Tanque Cheio ( Boia Nível ALTO )', tip: 'Indica tanque cheio no volume útil; encerra a carga e evita transbordamento.' },
    { match: 'Pressão na Torneira ( Pressostato )', tip: 'Confirma presença de água pressurizada na entrada da rede hidráulica (Torneira).' },
    { match: 'Fluxo na Bomba ( Fluxostato )', tip: 'Detecta passagem real de água pela bomba; protege contra funcionamento a seco.' },
    { match: 'Bomba Ligada', tip: 'Feedback físico de que a bomba está efetivamente energizada (após bloqueios de hardware).' },
    { match: 'Resistência Ligada', tip: 'Feedback físico de que a resistência está efetivamente energizada.' },
    { match: 'Compressor Ligado', tip: 'Feedback físico de que o compressor de ar está efetivamente energizado.' },
    { match: 'Válvula Torneira Aberta', tip: 'Feedback físico de que a válvula da entrada da torneira está efetivamente acionada.' },

    // 2. Estado
    { match: 'Processo ou Ciclo', tip: 'Mostra qual ciclo, rotina ou utilidade está em execução no momento (ou se a máquina está pronta).' },
    { match: 'Operação', tip: 'Etapa macro atual dentro do processo em andamento, acompanhada do tempo decorrido ( mm:ss ).' },
    { match: 'Passo', tip: 'Ação detalhada sendo executada na operação corrente.' },

    // 3. Manutenção > Fábrica | EOL & Calibração
    { match: 'Última Calibração', tip: 'Data e hora da última calibração doméstica concluída para a fonte selecionada (Balde ou Torneira).' },
    { match: 'Serpentina Acoplada', tip: 'Informe se a serpentina está conectada (ON) ou em bypass direto (OFF) para escolher os parâmetros calibrados.' },
    { match: 'Informar: sem fluxo de descarte', tip: 'Marque para calibrar volume (Vs) e divisor Qa com ajuda visual; durante a purga, clique no botão quando parar de sair água no ralo.' },
    { match: 'Informar: válvula parou', tip: 'Teste obrigatório na calibração EOL: clique no botão assim que o ruído do motor de cada uma das 4 válvulas cessar.' },
    { match: 'Informar: misturador desacoplou', tip: 'Teste obrigatório na calibração EOL: clique no botão caso a barra magnética perca o acoplamento durante a rampa PWM.' },
    { match: 'Auto-Calibrar', tip: 'Inicia a rotina de medição empírica dos parâmetros domésticos (serpentina / torneira), com tempo estimado ao lado.' },
    { match: '↳ Tempo Válvula Bomba  [ TvB ]', tip: 'Tempo calibrado de comutação da válvula seletora da bomba (Balde x Tanque).' },
    { match: '↳ Tempo Válvula Retorno  [ TvR ]', tip: 'Tempo calibrado de comutação da válvula de retorno (Descarte x Tanque).' },
    { match: '↳ Tempo Válvula Torneira  [ TvT ]', tip: 'Tempo calibrado de abertura/fechamento da válvula de entrada da torneira.' },
    { match: '↳ Tempo Válvula Ar  [ TvA ]', tip: 'Tempo calibrado de comutação da válvula pneumática (Torneira x Balde).' },
    { match: '↳ Velocidade Máxima PWM Misturador', tip: 'Velocidade máxima (duty PWM em %) suportada pelo misturador magnético sem desacoplar o peixinho.' },
    { match: '↳ Degrau Rampa PWM Misturador', tip: 'Intervalo entre degraus de aceleração PWM do misturador magnético para evitar desacoplamento.' },
    { match: '↳ Vazão Real sem Serpentina — Bomba  [ Zn ]', tip: 'Vazão medida da bomba (modo Balde) sem a restrição da serpentina (modo bypass).' },
    { match: '↳ Vazão Real sem Serpentina — Torneira  [ Zn ]', tip: 'Vazão medida da torneira sem a restrição da serpentina (modo bypass).' },
    { match: '↳ Tempo de Carga — Bomba  [ Tc ]', tip: 'Tempo real medido para encher o tanque via bomba (descontando a escorva no modo Balde).' },
    { match: '↳ Tempo de Carga — Torneira  [ Tc ]', tip: 'Tempo real medido para encher o tanque pela pressão da torneira.' },
    { match: '↳ Tempo de Descarga  [ Td ]', tip: 'Tempo total de esvaziamento do tanque (até a boia baixa + espera pós-boia).' },
    { match: '↳ Espera Pós-Boia na Descarga', tip: 'Tempo adicional de bomba ligada após a boia baixa atuar, medido pelo fluxostato até cessar a água.' },
    { match: '↳ Tempo de Aquecimento  [ t ]', tip: 'Tempo estimado para aquecer o tanque até a temperatura alvo e limite máximo de segurança (Max).' },
    { match: '↳ Eficiência Térmica  [ Et ]', tip: 'Fração da potência da resistência efetivamente convertida em aquecimento da água.' },
    { match: '↳ Histerese Térmica SW', tip: 'Faixa de controle do termostato por software, ajustada conforme a inércia térmica medida.' },
    { match: '↳ Vazão Efetiva na Serpentina — Bomba  [ Ze ]', tip: 'Vazão real da bomba com a serpentina acoplada, já considerando a perda de carga.' },
    { match: '↳ Vazão Efetiva na Serpentina — Torneira  [ Ze ]', tip: 'Vazão real da torneira com a serpentina acoplada, já considerando a perda de carga.' },
    { match: '↳ Redução de Vazão por Atrito — Bomba  [ Pa ]', tip: 'Percentual de perda de vazão causado pelo atrito da serpentina no modo Bomba em relação a Zn.' },
    { match: '↳ Redução de Vazão por Atrito — Torneira  [ Pa ]', tip: 'Percentual de perda de vazão causado pelo atrito da serpentina no modo Torneira em relação a Zn.' },
    { match: '↳ Volume da Serpentina  [ Vs ]', tip: 'Volume interno estimado da serpentina, obtido pela diferença entre a carga com serpentina vazia e cheia.' },
    { match: '↳ Divisor Qa Serpentina Água', tip: 'Fator que relaciona a vazão nominal do compressor à vazão efetiva de expulsão de água na serpentina.' },
    { match: '↳ Tempo Extra Expulsão Balde', tip: 'Folga adicional na purga pneumática do trecho do balde/bypass até cessar a saída de água.' },
    { match: '↳ Restaurar (', tip: 'Restaura apenas este parâmetro para o valor padrão de fábrica definido no firmware.' },

    // 3. Manutenção > Utilidades
    { match: 'Esvaziar Tanque & Serpentina', tip: 'Descarrega o tanque e mantém a bomba ligada no tempo extra pós-boia para esgotar a linha.' },
    { match: 'Esvaziar Tanque', tip: 'Descarrega a água do tanque até a boia de nível baixo (sem esgotamento extra pós-boia).' },
    { match: 'Encher Tanque', tip: 'Executa uma carga completa até a boia de nível alto usando a fonte selecionada em Ciclos.' },
    { match: 'Circulação de Água no Tanque', tip: 'Enche o tanque (se necessário) e circula água continuamente pela serpentina até você desligar.' },
    { match: 'Circulação de Água no Dispenser', tip: 'Enche o tanque (se necessário) e circula água continuamente passando pelo dispenser até você desligar.' },

    // 3. Manutenção > Testes
    { match: 'Válvula Bomba ( Balde x Tanque )', tip: 'Comuta manualmente a sucção da bomba entre Balde (OFF) e Tanque (ON).' },
    { match: 'Válvula Retorno ( Descarte x Tanque )', tip: 'Comuta manualmente o retorno da serpentina entre Descarte (OFF) e Tanque (ON).' },
    { match: 'Válvula Ar ( Torneira x Balde )', tip: 'Comuta manualmente a linha de ar do compressor entre Torneira (OFF) e Balde (ON).' },
    { match: 'Válvula Dispenser', tip: 'Abre ou fecha manualmente a válvula do dispenser de percarbonato.' },
    { match: 'Válvula Torneira', tip: 'Abre ou fecha manualmente a válvula da entrada de água da torneira.' },

    // 4. Ciclos
    { match: 'Enxágue | Lavagem', tip: 'Ciclo completo de limpeza química: carga, aquecimento, enxágue inicial, diluição, limpeza com molhos e enxágue final.' },
    { match: 'Enxágue', exactPrefix: true, tip: 'Executa apenas o enxágue da serpentina com água limpa, descartando no ralo.' },
    { match: 'Secagem', exactPrefix: true, tip: 'Sopro pneumático sequencial para expulsar água e secar linhas da torneira, balde, tanque, dispenser e serpentina.' },
    { match: 'Completo', exactPrefix: true, tip: 'Executa a Lavagem completa seguida automaticamente pelo ciclo de Secagem.' },

    // 5. Params ( Flash )
    { match: 'Restaurar TODOS os Parâmetros', tip: 'Reverte todos os parâmetros da memória Flash e medições empíricas para os valores padrão de fábrica.' },

    // 6. Params: Válvulas e Hidráulica
    { match: 'Tempo Válvula Bomba', tip: 'Tempo de espera para a válvula seletora da bomba concluir o curso mecânico.' },
    { match: 'Tempo Válvula Retorno', tip: 'Tempo de espera para a válvula de retorno concluir o curso mecânico.' },
    { match: 'Tempo Válvula Torneira', tip: 'Tempo de espera para a válvula da torneira abrir ou fechar totalmente.' },
    { match: 'Tempo Válvula Ar', tip: 'Tempo de espera para a válvula pneumática concluir a comutação.' },
    { match: 'Volume Total do Tanque', tip: 'Capacidade física total do reservatório (usada no cálculo de secagem do tanque).' },
    { match: 'Volume Útil do Tanque', tip: 'Volume de água entre a boia baixa e a boia alta; base para cálculos de vazão, aquecimento e diluição.' },
    { match: 'Volume Máximo do Tanque', tip: 'Volume limite de segurança do tanque antes do transbordamento.' },
    { match: 'Volume do Dispenser', tip: 'Volume interno do compartimento de percarbonato; define a duração de cada pulso de diluição.' },
    { match: 'Vazão Real sem Serpentina ( Bomba )', tip: 'Vazão de referência da bomba (modo Balde) sem a serpentina acoplada; usada em pulsos, carga e atrito.' },
    { match: 'Vazão Real sem Serpentina ( Torneira )', tip: 'Vazão de referência da rede hidráulica (modo Torneira) sem a serpentina acoplada; usada em carga e atrito.' },
    { match: 'Comprimento da Serpentina', tip: 'Comprimento total da serpentina da chopeira (usado no cálculo teórico do volume interno).' },
    { match: 'Diâmetro Interno Serpentina', tip: 'Diâmetro interno do tubo da serpentina (usado no cálculo teórico do volume interno).' },
    { match: 'Fator de Renovação de Água', tip: 'Quantas vezes o volume da serpentina/tanque é renovado nos enxágues e na diluição.' },
    { match: 'Redução de Vazão por Atrito ( Bomba )', tip: 'Fração de perda de vazão imposta pela serpentina no modo Balde/Bomba (0.00 a 0.85).' },
    { match: 'Redução de Vazão por Atrito ( Torneira )', tip: 'Fração de perda de vazão imposta pela serpentina no modo Torneira (0.00 a 0.85).' },

    // 7. Params: Limpeza e Enxágue
    { match: 'Espera Pós-Boia na Descarga', tip: 'Tempo que a bomba continua ligada após a boia baixa atuar para esgotar o fundo do tanque.' },
    { match: 'Pausa Bomba na Diluição', tip: 'Intervalo de descanso da bomba entre pulsos de diluição do percarbonato.' },
    { match: 'Limpeza: Circulação Inicial', tip: 'Duração da primeira circulação contínua da solução quente de percarbonato na serpentina.' },
    { match: 'Limpeza: Tempo de Molho', tip: 'Tempo de repouso com a bomba desligada para ação química da solução na serpentina.' },
    { match: 'Limpeza: Circulação Curta', tip: 'Duração das circulações intermediárias (2ª e 3ª iterações) para renovar a solução na serpentina.' },
    { match: 'Enxágue Final: Duração Total', tip: 'Tempo total de circulação em cada rodada do enxágue final.' },
    { match: 'Enxágue Final: Dispenser ON', tip: 'Tempo em que a válvula do dispenser permanece aberta no início de cada rodada do enxágue final.' },
    { match: 'Pulsos de Diluição', tip: 'Telemetria calculada: quantidade e duração de cada pulso da bomba para diluir o percarbonato.' },

    // 8. Params: Térmicos
    { match: 'Potência da Resistência', tip: 'Potência nominal elétrica da resistência de aquecimento (em Watts).' },
    { match: 'Eficiência Térmica', tip: 'Rendimento térmico real do conjunto tanque + resistência (0.10 a 1.00).' },
    { match: 'Temperatura Alvo', tip: 'Temperatura desejada da água para iniciar a diluição e a limpeza química.' },
    { match: 'Histerese Térmica SW', tip: 'Diferença de temperatura abaixo do alvo para religar a resistência durante a manutenção térmica.' },
    { match: 'Temperatura Máxima Bloqueio SW', tip: 'Limite superior de temperatura por software que desliga a resistência por segurança.' },
    { match: 'Variação Térmica Necessária', tip: 'Telemetria: elevação de temperatura (ΔT) necessária para atingir a temperatura alvo.' },

    // 9. Params: Pneumáticos ( Secagem )
    { match: 'Fator de Renovação de Ar', tip: 'Quantas trocas de volume de ar o compressor faz para secar cada trecho interno.' },
    { match: 'Vazão Nominal Compressor', tip: 'Vazão livre nominal do compressor de ar (em L/min).' },
    { match: 'Divisor Qs Serpentina Ar', tip: 'Redutor de vazão de ar do compressor ao soprar apenas ar pela serpentina.' },
    { match: 'Divisor Qa Serpentina Água', tip: 'Redutor de vazão do compressor enquanto ainda está empurrando coluna de água.' },
    { match: 'Divisor Qt Tanque Ar', tip: 'Redutor de vazão de ar do compressor durante a secagem do tanque.' },
    { match: 'Volume Trecho Torneira', tip: 'Volume interno da tubulação da entrada da torneira (usado no tempo de secagem).' },
    { match: 'Volume Trecho Bomba | Bypass', tip: 'Volume interno do trecho entre balde, bomba e bypass (usado no tempo de secagem).' },
    { match: 'Volume Trecho Retorno-Descarte', tip: 'Volume interno do trecho entre a válvula de retorno e o descarte.' },
    { match: 'Tempo Extra Expulsão Balde', tip: 'Tempo adicional de sopro na linha do balde para garantir expulsão total da água.' },
    { match: 'Margem Fluxo Torneira', tip: 'Folga extra adicionada ao tempo de secagem da linha da torneira.' },
    { match: 'Período Pulso Secagem Tanque', tip: 'Intervalo total de cada ciclo de pulso durante a secagem do tanque.' },
    { match: 'Pulso Dispenser Secagem', tip: 'Tempo que a válvula do dispenser fica aberta em cada pulso de secagem do tanque.' },
    { match: 'Pulso Bomba Secagem', tip: 'Tempo que a bomba liga brevemente em cada pulso de secagem para drenar gotículas residuais.' },

    // 10. Params: Segurança
    { match: 'Timeout Bomba Seco SW', tip: 'Tempo máximo permitido de bomba ligada sem detectar fluxo no fluxostato antes de abortar.' },
    { match: 'Timeout Bomba Contínuo SW', tip: 'Tempo máximo contínuo que a bomba pode permanecer ligada sem pausa.' },
    { match: 'Timeout Compressor SW', tip: 'Tempo máximo contínuo permitido para o compressor antes do corte de segurança por software.' },
    { match: 'Timeout Misturador SW', tip: 'Tempo máximo contínuo permitido para o misturador magnético ligado.' },
    { match: 'Timeout Feedback Dispositivos HW', tip: 'Tempo máximo de espera pelo retorno físico de 12V (optoacoplador) confirmando que Bomba, Resistência, Compressor ou Válvula Torneira energizaram sem bloqueio de hardware.' },
    { match: 'Velocidade Máxima PWM Misturador', tip: 'Potência PWM máxima (30% a 100%) atingida pelo misturador magnético após a rampa de partida.' },
    { match: 'Degrau Rampa PWM Misturador', tip: 'Tempo de permanência em cada degrau de 10% na partida do misturador até a velocidade máxima.' },
    { match: 'Fator Margem Aquecimento', tip: 'Multiplicador aplicado ao tempo estimado de aquecimento para definir o timeout de segurança.' },
    { match: 'Fator Margem Carga | Descarga', tip: 'Multiplicador aplicado aos tempos de carga e descarga para definir seus timeouts de segurança.' }
  ];

  // Tooltip customizado flutuante com atraso de 3 segundos
  let tooltipEl = null;
  let tooltipTimer = null;
  let tooltipTargetRow = null;
  let tooltipLastX = 0;
  let tooltipLastY = 0;

  function ensureTooltipEl() {
    if (tooltipEl && document.body && document.body.contains(tooltipEl)) return tooltipEl;
    if (!document.body) return null;
    tooltipEl = document.createElement('div');
    tooltipEl.className = 'bchope-tooltip';
    tooltipEl.style.setProperty('position', 'fixed', 'important');
    tooltipEl.style.setProperty('z-index', '2147483647', 'important');
    tooltipEl.style.setProperty('max-width', '340px', 'important');
    tooltipEl.style.setProperty('padding', '8px 11px', 'important');
    tooltipEl.style.setProperty('border-radius', '6px', 'important');
    tooltipEl.style.setProperty('background', 'rgba(20, 24, 30, 0.96)', 'important');
    tooltipEl.style.setProperty('color', '#f1f5f9', 'important');
    tooltipEl.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.18)', 'important');
    tooltipEl.style.setProperty('box-shadow', '0 6px 20px rgba(0, 0, 0, 0.45)', 'important');
    tooltipEl.style.setProperty('font-size', '12.5px', 'important');
    tooltipEl.style.setProperty('line-height', '1.38', 'important');
    tooltipEl.style.setProperty('pointer-events', 'none', 'important');
    tooltipEl.style.setProperty('display', 'none', 'important');
    tooltipEl.style.setProperty('white-space', 'normal', 'important');
    document.body.appendChild(tooltipEl);
    return tooltipEl;
  }

  function hideTooltip() {
    if (tooltipTimer) {
      clearTimeout(tooltipTimer);
      tooltipTimer = null;
    }
    tooltipTargetRow = null;
    if (tooltipEl) {
      tooltipEl.style.setProperty('display', 'none', 'important');
    }
  }

  function positionTooltip(x, y) {
    if (!tooltipEl) return;
    const pad = 14;
    const vw = window.innerWidth || 1024;
    const vh = window.innerHeight || 768;
    const rect = tooltipEl.getBoundingClientRect();
    let left = x + 14;
    let top = y + 16;
    if (left + rect.width + pad > vw) left = Math.max(pad, x - rect.width - 14);
    if (top + rect.height + pad > vh) top = Math.max(pad, y - rect.height - 14);
    tooltipEl.style.setProperty('left', `${Math.round(left)}px`, 'important');
    tooltipEl.style.setProperty('top', `${Math.round(top)}px`, 'important');
  }

  function resolveTooltipForRow(row, txt, rawText) {
    if (row.dataset.bchopeEolUltima === '1' || rawText.includes('Última Calibração [EOL]')) {
      return 'Data e hora da última calibração de fábrica (EOL) concluída em modo bypass.';
    }
    if (row.dataset.bchopeEolFonte === '1' || rawText.includes('Fonte Externa [EOL]')) {
      return 'Define a fonte de água usada na calibração EOL em bypass (OFF = Balde, calibra Zn Bomba e expulsão do balde; ON = Torneira).';
    }
    if (row.dataset.bchopeEolInf1 === '1' || rawText.includes('Informar: sem fluxo de descarte [EOL]')) {
      return 'Teste obrigatório no modo Balde (bypass): durante a purga pneumática, clique no botão quando parar de sair água no ralo.';
    }
    if (row.dataset.bchopeEolAutoCal === '1' || rawText.includes('Auto-Calibrar [EOL]')) {
      return 'Inicia a calibração completa de fábrica (EOL) em modo bypass para todos os parâmetros da Camada 2 (com tempo estimado ao lado).';
    }
    if (row.dataset.bchopeCalFonte === '1' || rawText.includes('Fonte Externa [Cal]')) {
      return 'Define qual fonte de água será usada e calibrada nesta rotina (OFF = Balde, ON = Torneira).';
    }
    if (txt.startsWith('Fonte Externa [ Balde x Torneira ]')) {
      return 'Seleciona a origem da água para os ciclos: OFF usa sucção do Balde; ON usa pressão da Torneira.';
    }
    if (txt.startsWith('Status') && !txt.startsWith('Status &')) {
      return 'Mostra o andamento da calibração e destaca, na cor correspondente, quando uma ação do operador é aguardada.';
    }
    // Testes individuais de nome curto (exatos)
    if (txt === 'Bomba') return 'Acionamento manual direto da bomba para teste de bancada (supervisionado por feedback de hardware).';
    if (txt === 'Resistência') return 'Acionamento manual direto da resistência para teste (requer água no tanque e bloqueios físicos liberados).';
    if (txt === 'Compressor') return 'Acionamento manual direto do compressor de ar para teste pneumático.';
    if (txt === 'Misturador') return 'Liga ou desliga o misturador magnético executando a rampa suave de PWM.';

    for (const rule of TOOLTIP_RULES) {
      if (rule.exactPrefix) {
        if (txt === rule.match || txt.startsWith(rule.match + ' (')) return rule.tip;
      } else if (rawText.includes(rule.match) || txt.includes(rule.match)) {
        return rule.tip;
      }
    }
    return null;
  }

  function bindTooltipToRow(row, tipText) {
    if (!row || !tipText) return;
    row._bchopeTipText = tipText;
  }

  // Delegação global via composedPath() — funciona em qualquer nível de Shadow DOM do ESPHome v3
  document.addEventListener('pointermove', (e) => {
    tooltipLastX = e.clientX;
    tooltipLastY = e.clientY;
    const path = (typeof e.composedPath === 'function') ? e.composedPath() : [];
    let foundRow = null;
    for (const node of path) {
      if (node && node.nodeType === 1 && node._bchopeTipText) {
        foundRow = node;
        break;
      }
    }

    if (!foundRow) {
      if (tooltipTargetRow) hideTooltip();
      return;
    }

    if (foundRow === tooltipTargetRow) {
      if (tooltipEl && tooltipEl.style.display === 'block') {
        positionTooltip(tooltipLastX, tooltipLastY);
      }
      return;
    }

    hideTooltip();
    tooltipTargetRow = foundRow;
    tooltipTimer = setTimeout(() => {
      if (tooltipTargetRow !== foundRow || !foundRow._bchopeTipText) return;
      const el = ensureTooltipEl();
      if (!el) return;
      el.textContent = foundRow._bchopeTipText;
      el.style.setProperty('display', 'block', 'important');
      positionTooltip(tooltipLastX, tooltipLastY);
    }, TOOLTIP_DELAY_MS);
  }, true);

  document.addEventListener('pointerdown', hideTooltip, true);
  window.addEventListener('scroll', hideTooltip, true);
  window.addEventListener('blur', hideTooltip);

  // Estado inicial: 3. Manutenção só aparece se secrets.yaml -> modo: "teste" (case-insensitive)
  let isTestMode = false;
  let devExpanded = false;
  let devActiveTab = 'Fábrica | EOL';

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
      row.style.removeProperty('border-top');
    }
    row.style.setProperty('padding-bottom', '0', 'important');
    row.style.setProperty('margin-bottom', '0', 'important');
    row.style.setProperty('line-height', '1.2', 'important');
    row.style.setProperty('align-items', 'center', 'important');

    row.querySelectorAll('td, th, div, span, label, input, button').forEach(el => {
      if (el.classList && (el.classList.contains('bchope-cal-date') || el.classList.contains('bchope-caret') || el.classList.contains('bchope-calibravel-tag') || el.classList.contains('bchope-calibravel-word') || el.classList.contains('bchope-informar-u') || el.classList.contains('bchope-restart-link') || el.classList.contains('bchope-cancel-link') || el.classList.contains('bchope-op-timer'))) return;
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

    const GAP_PX = '24px';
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
      container.style.setProperty('margin', '8px 0 2px 0', 'important');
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
      const row = btn.closest ? btn.closest('tr, .entity-row') : null;
      const rowTxt = row ? (row.textContent || '') : '';
      const isResetAll = rowTxt.includes('Restaurar TODOS os Parâmetros');
      const targetWord = isResetAll ? 'Restaurar' : 'Clique';

      const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
      let tn;
      let changed = false;
      while ((tn = walker.nextNode())) {
        if (tn.nodeValue && /^\s*(press|clique|restaurar)\s*$/i.test(tn.nodeValue)) {
          if (tn.nodeValue.trim() !== targetWord) {
            tn.nodeValue = targetWord;
            changed = true;
          }
        }
      }
      if (changed || /^\s*(clique|restaurar)\s*$/i.test(btn.textContent || '')) {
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
      const CYCLE_NAMES = ['Enxágue | Lavagem', 'Enxágue', 'Secagem', 'Completo'];
      const isCycleRow = CYCLE_NAMES.some(k => txt === k || txt.startsWith(k + ' ('));
      const isReset = rawText.includes('↳ Restaurar (');
      const isTempo = !isCycleRow && txt.startsWith('Tempo Previsto ');
      const isStatusSub = rawText.includes('↳ ') && !isReset && !isTempo;
      const isAutoCalCmd = txt.startsWith('Auto-Calibrar');
      const prevRowTxt = row.previousElementSibling ? cleanText(row.previousElementSibling) : '';
      const isAfterUltimaCal = prevRowTxt.startsWith('Última Calibração');

      // Aplica a mesma altura uniforme dos grupos 1 e 2 em todos os grupos,
      // com separação visual idêntica abaixo de "Última Calibração" e acima de "Auto-Calibrar"
      if (isAutoCalCmd || isAfterUltimaCal) {
        applyUniformRowHeight(row, 8);
        row.style.setProperty('margin-top', '10px', 'important');
        row.style.setProperty('border-top', '1px solid rgba(255,255,255,0.12)', 'important');
        row.style.setProperty('padding-top', '8px', 'important');
      } else {
        applyUniformRowHeight(row, 0);
        if (txt.startsWith('Última Calibração')) {
          Array.from(row.children).forEach(cell => {
            cell.style.setProperty('padding-top', '0', 'important');
            cell.style.setProperty('padding-bottom', '0', 'important');
            cell.style.setProperty('margin-top', '0', 'important');
            cell.style.setProperty('margin-bottom', '0', 'important');
            cell.style.setProperty('line-height', `${UNIFORM_ROW_HEIGHT_PX}px`, 'important');
            cell.style.setProperty('height', `${UNIFORM_ROW_HEIGHT_PX}px`, 'important');
          });
        }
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

        const realBtn = pressCell ? (pressCell.querySelector('button, [role="button"], .btn') || pressCell) : null;
        let linkColor = restoreLinkColor;
        if (realBtn) {
          const csBtn = getComputedStyle(realBtn);
          if (csBtn && csBtn.color && csBtn.color !== 'rgba(0, 0, 0, 0)') {
            linkColor = csBtn.color;
            restoreLinkColor = linkColor;
          }
        }

        if (labelCell) {
          labelCell.style.setProperty('display', 'inline-flex', 'important');
          labelCell.style.setProperty('align-items', 'center', 'important');
          labelCell.style.setProperty('flex', '0 0 auto', 'important');
          labelCell.style.setProperty('width', 'auto', 'important');
          labelCell.style.setProperty('min-width', '0', 'important');
          labelCell.style.setProperty('max-width', 'none', 'important');
          labelCell.style.setProperty('overflow', 'visible', 'important');
          labelCell.style.setProperty('text-overflow', 'clip', 'important');
          labelCell.style.setProperty('text-align', 'left', 'important');
          labelCell.style.setProperty('white-space', 'nowrap', 'important');
          labelCell.style.setProperty('margin-left', '0', 'important');
          labelCell.style.setProperty('padding-left', '0', 'important');
          labelCell.style.setProperty('color', linkColor, 'important');
          labelCell.style.setProperty('cursor', isRemoteAccess ? 'not-allowed' : 'pointer', 'important');
          labelCell.style.setProperty('user-select', 'none', 'important');

          if (!labelCell.dataset.bchopeResetClickBound && realBtn) {
            labelCell.dataset.bchopeResetClickBound = '1';
            labelCell.setAttribute('role', 'button');
            labelCell.setAttribute('tabindex', isRemoteAccess ? '-1' : '0');
            const triggerReset = (e) => {
              if (isRemoteAccess) return;
              e.preventDefault();
              e.stopPropagation();
              realBtn.click();
            };
            labelCell.addEventListener('click', triggerReset);
            labelCell.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') triggerReset(e);
            });
            labelCell.addEventListener('mouseenter', () => {
              if (!isRemoteAccess) labelCell.style.setProperty('text-decoration', 'underline', 'important');
            });
            labelCell.addEventListener('mouseleave', () => {
              labelCell.style.removeProperty('text-decoration');
            });
          }
        }
        if (pressCell && pressCell !== labelCell) {
          // Oculta o botão "Clique" separado, pois o próprio "↳ Restaurar ( X )" agora dispara o clique
          pressCell.style.setProperty('display', 'none', 'important');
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
          const prevClean = cleanText(prevRow);
          const matchedName = CYCLE_NAMES.find(k => prevClean === k || prevClean.startsWith(k + ' ('));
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
            const calDef = CAL_TO_PARAM_TARGET.find(d => rawText.includes(d.calKey));
            if (calDef && (cell.textContent || '').includes('↳')) {
              cell.dataset.bchopeGroupBound = 'cal-to-param';
              cell.style.setProperty('cursor', 'pointer', 'important');
              cell.style.setProperty('user-select', 'none', 'important');
              if (!cell.dataset.bchopeCalNavBound) {
                cell.dataset.bchopeCalNavBound = '1';
                cell.setAttribute('role', 'button');
                cell.setAttribute('tabindex', '0');
                const go = (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  navigateToParamItem(calDef);
                };
                cell.addEventListener('click', go);
                cell.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') go(e);
                });
                cell.addEventListener('mouseenter', () => {
                  cell.style.setProperty('text-decoration', 'underline', 'important');
                });
                cell.addEventListener('mouseleave', () => {
                  cell.style.removeProperty('text-decoration');
                });
              }
            }
          }
        });
      } else if (!rawText.includes('↳') && !isCycleRow) {
        // Nos grupos 6 a 10, adiciona "  ( calibrável )" com a cor fixa do checkbox associado (ou cor de Restaurar)
        let anchorTextNode = null;
        let targetParent = null;
        let matchedParamName = null;
        const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
        let tn;
        while ((tn = walker.nextNode())) {
          if (tn.parentElement && (tn.parentElement.classList.contains('bchope-calibravel-tag') || tn.parentElement.classList.contains('bchope-calibravel-word'))) continue;
          const trimmed = (tn.nodeValue || '').trim();
          if (Object.prototype.hasOwnProperty.call(CALIBRATABLE_PARAM_COLORS, trimmed)) {
            anchorTextNode = tn;
            targetParent = tn.parentElement;
            matchedParamName = trimmed;
            break;
          }
        }
        if (anchorTextNode && targetParent && matchedParamName) {
          const wordColor = CALIBRATABLE_PARAM_COLORS[matchedParamName] || restoreLinkColor;
          let anc = targetParent;
          while (anc && anc !== row) {
            anc.style.setProperty('overflow', 'visible', 'important');
            anc.style.setProperty('text-overflow', 'clip', 'important');
            anc.style.setProperty('max-width', 'none', 'important');
            anc.style.setProperty('white-space', 'nowrap', 'important');
            anc = anc.parentElement;
          }
          let tagSpan = row.querySelector('.bchope-calibravel-tag');
          if (!tagSpan) {
            tagSpan = document.createElement('span');
            tagSpan.className = 'bchope-calibravel-tag';
            tagSpan.style.setProperty('display', 'inline', 'important');
            tagSpan.style.setProperty('white-space', 'pre', 'important');
            tagSpan.style.setProperty('color', 'inherit', 'important');
            tagSpan.style.setProperty('font-weight', '400', 'important');

            const openTxt = document.createTextNode('\u00A0\u00A0( ');
            const wordSpan = document.createElement('span');
            wordSpan.className = 'bchope-calibravel-word';
            wordSpan.textContent = 'calibrável';
            wordSpan.dataset.bchopeGroupBound = 'cal-nav';
            wordSpan.style.setProperty('color', wordColor, 'important');
            wordSpan.style.setProperty('user-select', 'none', 'important');
            wordSpan.addEventListener('mouseenter', () => {
              if (isTestMode) wordSpan.style.setProperty('text-decoration', 'underline', 'important');
            });
            wordSpan.addEventListener('mouseleave', () => {
              wordSpan.style.removeProperty('text-decoration');
            });
            wordSpan.addEventListener('click', (e) => {
              if (!isTestMode) return;
              e.preventDefault();
              e.stopPropagation();
              navigateToCalibrationItem(matchedParamName);
            });
            wordSpan.addEventListener('keydown', (e) => {
              if (isTestMode && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                e.stopPropagation();
                navigateToCalibrationItem(matchedParamName);
              }
            });
            const closeTxt = document.createTextNode(' )');

            tagSpan.appendChild(openTxt);
            tagSpan.appendChild(wordSpan);
            tagSpan.appendChild(closeTxt);

            if (anchorTextNode.parentNode) {
              anchorTextNode.parentNode.insertBefore(tagSpan, anchorTextNode.nextSibling);
            } else {
              targetParent.appendChild(tagSpan);
            }
          }
          const wordSpanNow = tagSpan.querySelector('.bchope-calibravel-word');
          if (wordSpanNow) {
            wordSpanNow.style.setProperty('color', wordColor, 'important');
            wordSpanNow.style.setProperty('cursor', isTestMode ? 'pointer' : 'default', 'important');
            wordSpanNow.style.setProperty('pointer-events', isTestMode ? 'auto' : 'none', 'important');
            if (isTestMode) {
              wordSpanNow.setAttribute('role', 'button');
              wordSpanNow.setAttribute('tabindex', '0');
            } else {
              wordSpanNow.removeAttribute('role');
              wordSpanNow.removeAttribute('tabindex');
              wordSpanNow.style.removeProperty('text-decoration');
            }
          }
        }
      }

      // Vincula o tooltip de 3 segundos ao item (exceto linhas ocultas/títulos)
      const tipText = resolveTooltipForRow(row, txt, rawText);
      if (tipText) {
        bindTooltipToRow(row, tipText);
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

  function setElementInteractiveState(el, enabled) {
    if (!el || isRemoteAccess) return;
    const controls = el.querySelectorAll('button, input, select, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]');
    if (!enabled) {
      el.style.setProperty('opacity', '0.42', 'important');
      el.style.setProperty('pointer-events', 'none', 'important');
      controls.forEach(c => {
        if ('disabled' in c) c.disabled = true;
        c.setAttribute('aria-disabled', 'true');
        c.style.setProperty('pointer-events', 'none', 'important');
        c.style.setProperty('cursor', 'not-allowed', 'important');
      });
    } else {
      el.style.removeProperty('opacity');
      el.style.removeProperty('pointer-events');
      controls.forEach(c => {
        if ('disabled' in c) c.disabled = false;
        c.removeAttribute('aria-disabled');
        c.style.removeProperty('pointer-events');
        c.style.removeProperty('cursor');
      });
    }
  }

  function clickNativeSwitchInRow(row) {
    if (!row) return;
    const target = row.querySelector('input[type="checkbox"], [role="switch"], button, [class*="switch"], [class*="toggle"]');
    if (target) {
      target.click();
      return;
    }
    // Procura também dentro de Shadow DOM de custom elements filhos (ex: esp-switch)
    const all = Array.from(row.querySelectorAll('*'));
    for (const el of all) {
      if (el.shadowRoot) {
        const inner = el.shadowRoot.querySelector('input[type="checkbox"], [role="switch"], button, label, .switch');
        if (inner) {
          inner.click();
          return;
        }
      }
    }
  }

  function setupAssistedInterventionRow(row, chkRow, labelText, isChecked, hasDependentActive, isRunning, isWaitingThis, accentColor) {
    if (!row) return;
    row._bchopeChkState = { isChecked, hasDependentActive, isRunning, chkRow };

    let anchorTextNode = null;
    let targetParent = null;
    const existingU = row.querySelector('.bchope-informar-u');
    if (existingU) {
      targetParent = existingU.parentElement;
    } else {
      const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
      let tn;
      while ((tn = walker.nextNode())) {
        if (tn.nodeValue && tn.nodeValue.includes(labelText)) {
          anchorTextNode = tn;
          targetParent = tn.parentElement;
          break;
        }
      }
      if (anchorTextNode && anchorTextNode.parentNode) {
        const val = anchorTextNode.nodeValue;
        const pos = val.indexOf('Informar');
        if (pos !== -1) {
          const before = val.slice(0, pos);
          const after = val.slice(pos + 'Informar'.length);
          const frag = document.createDocumentFragment();
          if (before) frag.appendChild(document.createTextNode(before));
          const uSpan = document.createElement('span');
          uSpan.className = 'bchope-informar-u';
          uSpan.textContent = 'Informar';
          uSpan.style.setProperty('text-decoration', 'underline', 'important');
          uSpan.style.setProperty('text-underline-offset', '2px', 'important');
          frag.appendChild(uSpan);
          if (after) frag.appendChild(document.createTextNode(after));
          anchorTextNode.parentNode.replaceChild(frag, anchorTextNode);
          anchorTextNode = uSpan;
        }
      }
    }

    let chk = row.querySelector('.bchope-cal-chk');
    if (!chk && targetParent) {
      chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.className = 'bchope-cal-chk';
      chk.style.setProperty('margin', '0 2ch 0 0', 'important');
      chk.style.setProperty('width', '15px', 'important');
      chk.style.setProperty('height', '15px', 'important');
      chk.style.setProperty('vertical-align', 'middle', 'important');
      chk.style.setProperty('accent-color', accentColor, 'important');
      chk.style.setProperty('cursor', 'pointer', 'important');
      chk.addEventListener('click', (e) => {
        e.stopPropagation();
      });
      chk.addEventListener('change', (e) => {
        e.stopPropagation();
        const st = row._bchopeChkState;
        if (!st || isRemoteAccess || !st.hasDependentActive || st.isRunning) {
          chk.checked = st ? !!st.isChecked : false;
          return;
        }
        if (st.chkRow) clickNativeSwitchInRow(st.chkRow);
      });
      const insertRef = anchorTextNode || row.querySelector('.bchope-informar-u');
      if (insertRef && insertRef.parentNode) {
        insertRef.parentNode.insertBefore(chk, insertRef);
      } else {
        targetParent.insertBefore(chk, targetParent.firstChild);
      }
    }

    const chkEnabled = !isRemoteAccess && hasDependentActive && !isRunning;
    if (chk) {
      if (chk.checked !== isChecked) chk.checked = isChecked;
      chk.disabled = !chkEnabled;
      chk.style.setProperty('pointer-events', chkEnabled ? 'auto' : 'none', 'important');
      chk.style.setProperty('opacity', chkEnabled ? '1' : '0.45', 'important');
      chk.style.setProperty('cursor', chkEnabled ? 'pointer' : 'not-allowed', 'important');
      chk.style.setProperty('accent-color', accentColor, 'important');
    }

    // Habilita o toggle direito SOMENTE quando o checkbox está marcado e estamos na janela desta intervenção
    const toggleEnabled = !isRemoteAccess && isRunning && hasDependentActive && isChecked && isWaitingThis;
    const cells = Array.from(row.children);
    const toggleCell = cells.length > 1 ? cells[cells.length - 1] : null;
    if (toggleCell) {
      setElementInteractiveState(toggleCell, toggleEnabled);
    }

    // Cor rosa/magenta quente no texto quando o checkbox está marcado (e há parâmetro ativo dependente)
    const labelCell = targetParent ? (targetParent.closest('td, div') || targetParent) : cells[0];
    if (labelCell && labelCell !== toggleCell) {
      if (!hasDependentActive) {
        labelCell.style.setProperty('opacity', '0.5', 'important');
        labelCell.style.removeProperty('color');
      } else if (isChecked) {
        labelCell.style.setProperty('opacity', '1', 'important');
        labelCell.style.setProperty('color', accentColor, 'important');
      } else {
        labelCell.style.removeProperty('opacity');
        labelCell.style.removeProperty('color');
      }
    }
  }

  function stripTagFromRowText(row, tag) {
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.includes(tag)) {
        n.nodeValue = n.nodeValue.replace(new RegExp('\\s*' + tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'g'), ' ').replace(/\s+$/, '');
      }
    }
  }

  function attachEstBadgeToRow(targetRow, estText) {
    if (!targetRow || !estText) return;
    const innerEst = estText.replace(/^\(\s*/, '').replace(/\s*\)$/, '').trim();
    const formattedDate = `\u00A0\u00A0( ${innerEst} )`;

    let targetParent = targetRow.children[0] || targetRow;
    let anchorTextNode = null;
    const walker = document.createTreeWalker(targetRow, NodeFilter.SHOW_TEXT);
    let tn;
    while ((tn = walker.nextNode())) {
      if (tn.parentElement && tn.parentElement.classList.contains('bchope-cal-date')) continue;
      if (tn.nodeValue && tn.nodeValue.includes('Auto-Calibrar')) {
        anchorTextNode = tn;
        targetParent = tn.parentElement || targetParent;
        break;
      }
    }

    if (targetParent && targetParent.nodeType === 1) {
      targetParent.style.setProperty('white-space', 'nowrap', 'important');
      const disp = getComputedStyle(targetParent).display;
      if (disp.includes('flex')) {
        targetParent.style.setProperty('flex-direction', 'row', 'important');
        targetParent.style.setProperty('align-items', 'center', 'important');
        targetParent.style.setProperty('flex-wrap', 'nowrap', 'important');
      }
    }
    const labelCell = targetRow.children[0];
    if (labelCell && labelCell !== targetParent) {
      labelCell.style.setProperty('white-space', 'nowrap', 'important');
    }

    let dateSpan = targetRow.querySelector('.bchope-cal-date');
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

  function setupEolInterventionRow(row, labelText, hasDependentActive, isRunning, isWaitingThis, accentColor) {
    if (!row) return;
    let targetParent = null;
    const existingU = row.querySelector('.bchope-informar-u');
    if (existingU) {
      targetParent = existingU.parentElement;
    } else {
      const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
      let tn;
      let anchorTextNode = null;
      while ((tn = walker.nextNode())) {
        if (tn.nodeValue && tn.nodeValue.includes(labelText)) {
          anchorTextNode = tn;
          targetParent = tn.parentElement;
          break;
        }
      }
      if (anchorTextNode && anchorTextNode.parentNode) {
        const val = anchorTextNode.nodeValue;
        const pos = val.indexOf('Informar');
        if (pos !== -1) {
          const before = val.slice(0, pos);
          const after = val.slice(pos + 'Informar'.length);
          const frag = document.createDocumentFragment();
          if (before) frag.appendChild(document.createTextNode(before));
          const uSpan = document.createElement('span');
          uSpan.className = 'bchope-informar-u';
          uSpan.textContent = 'Informar';
          uSpan.style.setProperty('text-decoration', 'underline', 'important');
          uSpan.style.setProperty('text-underline-offset', '2px', 'important');
          frag.appendChild(uSpan);
          if (after) frag.appendChild(document.createTextNode(after));
          anchorTextNode.parentNode.replaceChild(frag, anchorTextNode);
        }
      }
    }

    // Sem checkbox: todos os testes assistidos são obrigatórios na aba Fábrica | EOL
    const toggleEnabled = !isRemoteAccess && isRunning && hasDependentActive && isWaitingThis;
    const cells = Array.from(row.children);
    const toggleCell = cells.length > 1 ? cells[cells.length - 1] : null;
    if (toggleCell) {
      setElementInteractiveState(toggleCell, toggleEnabled);
    }

    const labelCell = targetParent ? (targetParent.closest('td, div') || targetParent) : cells[0];
    if (labelCell && labelCell !== toggleCell) {
      if (!hasDependentActive) {
        labelCell.style.setProperty('opacity', '0.5', 'important');
        labelCell.style.removeProperty('color');
      } else {
        labelCell.style.setProperty('opacity', '1', 'important');
        labelCell.style.setProperty('color', accentColor, 'important');
      }
    }
  }

  function applyCalibrationUIInRoot(root) {
    if (!root) return;
    const rows = Array.from(root.querySelectorAll('tr, .entity-row'));
    if (!rows.length) return;

    let calFlags = null;
    let eolEstText = '';
    let calEstText = '';
    let eolAutoCalRow = null;
    let calAutoCalRow = null;
    let eolFonteRow = null;
    let eolInfSemFluxoRow = null;
    let eolInfValvRow = null;
    let eolInfMistRow = null;
    let calInfSemFluxoRow = null;
    let chkSemFluxoRow = null;
    let calStatusRow = null;
    let calFonteRow = null;
    let calSerpRow = null;

    rows.forEach(row => {
      const raw = (row.textContent || '').replace(/\s+/g, ' ').trim();
      if (raw.startsWith('Cal UI Flags')) {
        const m = raw.match(/M:(\d)\|F:(\d)\|S:(\d)\|I1:(\d)\|EF:(\d)\|R:(\d)\|ER:(\d)\|W:(\d)\|ST:(\d{19})/);
        if (m) {
          isTestMode = (m[1] === '1');
          const stStr = m[9] || '0000000000000000000';
          calFlags = {
            torneira: (lastCalTorneira = (m[2] === '1')),
            serpentina: m[3] === '1',
            i1: m[4] === '1',
            eolTorneira: m[5] === '1',
            calRunning: m[6] === '1',
            eolRunning: m[7] === '1',
            waitType: parseInt(m[8], 10) || 0,
            st: Array.from(stStr).map(ch => parseInt(ch, 10) || 0)
          };
        }
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Chk Sem Fluxo')) {
        chkSemFluxoRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Reiniciar Teste')) {
        window._bchopeRestartBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Continuar Teste')) {
        window._bchopeContinueBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Cancelar Etapa')) {
        window._bchopeCancelStepBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('EOL Tempo Estimado')) {
        const m = raw.match(/\([^)]+\)/);
        if (m) eolEstText = m[0];
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Tempo Estimado')) {
        const m = raw.match(/\([^)]+\)/);
        if (m) calEstText = m[0];
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Última Calibração [EOL]') || row.dataset.bchopeEolUltima === '1') {
        row.dataset.bchopeEolUltima = '1';
        stripTagFromRowText(row, '[EOL]');
      } else if (raw.startsWith('Fonte Externa [EOL]') || row.dataset.bchopeEolFonte === '1') {
        row.dataset.bchopeEolFonte = '1';
        eolFonteRow = row;
        stripTagFromRowText(row, '[EOL]');
      } else if (raw.includes('Informar: sem fluxo de descarte [EOL]') || row.dataset.bchopeEolInf1 === '1') {
        row.dataset.bchopeEolInf1 = '1';
        eolInfSemFluxoRow = row;
        window._bchopeEolInf1Row = row;
        stripTagFromRowText(row, '[EOL]');
      } else if (raw.startsWith('Auto-Calibrar [EOL]') || row.dataset.bchopeEolAutoCal === '1') {
        row.dataset.bchopeEolAutoCal = '1';
        eolAutoCalRow = row;
        stripTagFromRowText(row, '[EOL]');
      } else if (raw.startsWith('Auto-Calibrar')) {
        calAutoCalRow = row;
      } else if (raw.includes('Informar: sem fluxo de descarte')) {
        calInfSemFluxoRow = row;
        window._bchopeCalInf1Row = row;
      } else if (raw.includes('Informar: válvula parou')) {
        eolInfValvRow = row;
        window._bchopeEolInf2Row = row;
      } else if (raw.includes('Informar: misturador desacoplou')) {
        eolInfMistRow = row;
        window._bchopeEolInf3Row = row;
      } else if (raw.startsWith('Status') && !raw.startsWith('Status &')) {
        calStatusRow = row;
      } else if (raw.startsWith('Fonte Externa [Cal]') || row.dataset.bchopeCalFonte === '1') {
        row.dataset.bchopeCalFonte = '1';
        calFonteRow = row;
        stripTagFromRowText(row, '[Cal]');
      } else if (raw.startsWith('Serpentina Acoplada')) {
        calSerpRow = row;
      }
    });

    // Exibe o tempo estimado ao lado de "Auto-Calibrar" em ambas as abas (Fábrica | EOL e Calibração)
    attachEstBadgeToRow(eolAutoCalRow, eolEstText);
    attachEstBadgeToRow(calAutoCalRow, calEstText);

    if (!calFlags) return;

    const anyRunning = calFlags.calRunning || calFlags.eolRunning;
    const COLOR_UPDATED = '#81c784';   // Verde claro (sucesso)
    const COLOR_CANCELLED = '#ef9a9a'; // Vermelho claro (cancelado / timeout)
    const COLOR_IGNORED = '#647d96';   // Azul suave (ignorado)

    // 1A. Aba Fábrica | EOL: 3 intervenções obrigatórias (sem checkbox)
    setupEolInterventionRow(
      eolInfSemFluxoRow, 'Informar: sem fluxo de descarte',
      !calFlags.eolTorneira, calFlags.eolRunning, calFlags.waitType === 1, COLOR_CHK1
    );
    setupEolInterventionRow(
      eolInfValvRow, 'Informar: válvula parou',
      true, calFlags.eolRunning, calFlags.waitType === 2, COLOR_CHK2
    );
    setupEolInterventionRow(
      eolInfMistRow, 'Informar: misturador desacoplou',
      true, calFlags.eolRunning, calFlags.waitType === 3, COLOR_CHK3
    );

    // 1B. Aba Calibração (Camada 3): 1 intervenção opcional com checkbox (somente se Serpentina ON)
    setupAssistedInterventionRow(
      calInfSemFluxoRow, chkSemFluxoRow, 'Informar: sem fluxo de descarte',
      calFlags.i1, calFlags.serpentina, calFlags.calRunning, calFlags.waitType === 1, COLOR_CHK1
    );

    // 2. Destaque visual, texto clicável e links ( Reiniciar ) / ( Cancelar ) no item "Status"
    window._bchopeCurWaitType = calFlags.waitType;
    window._bchopeIsEolRunning = calFlags.eolRunning;
    if (calStatusRow) {
      const cells = Array.from(calStatusRow.children);
      const valCell = cells.length > 1 ? cells[cells.length - 1] : calStatusRow;
      const stDisp = getComputedStyle(calStatusRow).display;
      if (stDisp.includes('grid')) {
        calStatusRow.style.setProperty('grid-template-columns', cells.length >= 3 ? 'auto auto 1fr' : 'auto 1fr', 'important');
      }
      valCell.style.setProperty('overflow', 'visible', 'important');
      valCell.style.setProperty('text-overflow', 'clip', 'important');
      valCell.style.setProperty('max-width', 'none', 'important');
      valCell.style.setProperty('white-space', 'nowrap', 'important');

      if (!valCell.dataset.bchopeStatusActionBound) {
        valCell.dataset.bchopeStatusActionBound = '1';
        valCell.addEventListener('click', (e) => {
          if (isRemoteAccess) return;
          if (e.target && e.target.closest && (e.target.closest('.bchope-restart-link') || e.target.closest('.bchope-cancel-link'))) return;
          const wt = window._bchopeCurWaitType || 0;
          const isEol = !!window._bchopeIsEolRunning;
          if (wt === 1) {
            const targetRow = isEol ? window._bchopeEolInf1Row : window._bchopeCalInf1Row;
            if (targetRow) { e.preventDefault(); e.stopPropagation(); clickNativeSwitchInRow(targetRow); }
          } else if (wt === 2 && window._bchopeEolInf2Row) {
            e.preventDefault(); e.stopPropagation();
            clickNativeSwitchInRow(window._bchopeEolInf2Row);
          } else if (wt === 3 && window._bchopeEolInf3Row) {
            e.preventDefault(); e.stopPropagation();
            clickNativeSwitchInRow(window._bchopeEolInf3Row);
          } else if (wt === 4 && window._bchopeContinueBtnRow) {
            e.preventDefault(); e.stopPropagation();
            clickNativeSwitchInRow(window._bchopeContinueBtnRow);
          }
        });
      }

      const stText = (valCell.textContent || '').trim();
      const wt = calFlags.waitType;
      const isActionWait = (wt >= 1 && wt <= 4);
      const showRestart = (wt === 1 || wt === 2 || wt === 3 || wt === 6);
      const showCancel = (wt >= 1 && wt <= 6);

      ensureBlinkStyle(valCell);
      let restartLink = valCell.querySelector('.bchope-restart-link');
      let cancelLink = valCell.querySelector('.bchope-cancel-link');

      if (wt > 0) {
        const waitColor = wt === 1 ? COLOR_CHK1 : (wt === 2 ? COLOR_CHK2 : ((wt === 3 || wt === 4) ? COLOR_CHK3 : '#81d4fa'));
        valCell.style.setProperty('color', waitColor, 'important');
        valCell.style.setProperty('font-weight', isActionWait ? '600' : '400', 'important');
        valCell.style.setProperty('cursor', (isActionWait && !isRemoteAccess) ? 'pointer' : 'default', 'important');
        if (isActionWait) valCell.classList.add('bchope-blink');
        else valCell.classList.remove('bchope-blink');

        if (showRestart && !isRemoteAccess) {
          if (!restartLink) {
            restartLink = document.createElement('span');
            restartLink.className = 'bchope-restart-link';
            restartLink.textContent = '  ( Reiniciar )';
            restartLink.style.setProperty('white-space', 'pre', 'important');
            restartLink.style.setProperty('cursor', 'pointer', 'important');
            restartLink.style.setProperty('text-decoration', 'underline', 'important');
            restartLink.style.setProperty('font-weight', '500', 'important');
            restartLink.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              if (window._bchopeRestartBtnRow) clickNativeSwitchInRow(window._bchopeRestartBtnRow);
            });
            valCell.appendChild(restartLink);
          }
          restartLink.style.setProperty('color', waitColor, 'important');
        } else if (restartLink) {
          restartLink.remove();
          restartLink = null;
        }

        if (showCancel && !isRemoteAccess) {
          if (!cancelLink) {
            cancelLink = document.createElement('span');
            cancelLink.className = 'bchope-cancel-link';
            cancelLink.textContent = '  ( Cancelar )';
            cancelLink.style.setProperty('white-space', 'pre', 'important');
            cancelLink.style.setProperty('cursor', 'pointer', 'important');
            cancelLink.style.setProperty('text-decoration', 'underline', 'important');
            cancelLink.style.setProperty('font-weight', '500', 'important');
            cancelLink.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              if (window._bchopeCancelStepBtnRow) clickNativeSwitchInRow(window._bchopeCancelStepBtnRow);
            });
            valCell.appendChild(cancelLink);
          }
          cancelLink.style.setProperty('color', COLOR_CANCELLED, 'important');
        } else if (cancelLink) {
          cancelLink.remove();
          cancelLink = null;
        }
      } else {
        valCell.classList.remove('bchope-blink');
        valCell.style.removeProperty('cursor');
        if (restartLink) restartLink.remove();
        if (cancelLink) cancelLink.remove();
        if (/^(Concluída|Calibração EOL concluída|Auto-Calibração concluída|Calibração terminada)/i.test(stText)) {
          valCell.style.setProperty('color', COLOR_UPDATED, 'important');
          valCell.style.setProperty('font-weight', '500', 'important');
        } else if (/cancelad|interrompida|timeout|falha/i.test(stText)) {
          valCell.style.setProperty('color', COLOR_CANCELLED, 'important');
          valCell.style.setProperty('font-weight', '500', 'important');
        } else if (anyRunning) {
          valCell.style.setProperty('color', '#81d4fa', 'important');
          valCell.style.setProperty('font-weight', '400', 'important');
        } else {
          valCell.style.removeProperty('color');
          valCell.style.removeProperty('font-weight');
        }
      }
    }

    // 3. Bloqueia seletores durante a execução da rotina correspondente
    if (eolFonteRow) {
      setControlInteractiveState(eolFonteRow, !calFlags.eolRunning);
    }
    if (calFonteRow) {
      setControlInteractiveState(calFonteRow, !calFlags.calRunning);
    }
    if (calSerpRow) {
      setControlInteractiveState(calSerpRow, !calFlags.calRunning);
    }

    // 4. Coloração dos 22 parâmetros (13 em Fábrica | EOL + 9 em Calibração)
    const PARAM_DEFS = [
      // --- Fábrica | EOL (Camada 2 — Bypass) ---
      { key: 'Tempo Válvula Bomba  [ TvB ]', idx: 0, ignored: false, assistedColor: COLOR_CHK2 },
      { key: 'Tempo Válvula Retorno  [ TvR ]', idx: 1, ignored: false, assistedColor: COLOR_CHK2 },
      { key: 'Tempo Válvula Torneira  [ TvT ]', idx: 2, ignored: false, assistedColor: COLOR_CHK2 },
      { key: 'Tempo Válvula Ar  [ TvA ]', idx: 3, ignored: false, assistedColor: COLOR_CHK2 },
      { key: 'Velocidade Máxima PWM Misturador', idx: 4, ignored: false, assistedColor: COLOR_CHK3 },
      { key: 'Degrau Rampa PWM Misturador', idx: 5, ignored: false, assistedColor: COLOR_CHK3 },
      { key: 'Vazão Real sem Serpentina — Bomba  [ Zn ]', idx: 6, ignored: calFlags.eolTorneira, assistedColor: null },
      { key: 'Tempo de Descarga  [ Td ]', idx: 9, ignored: false, assistedColor: null },
      { key: 'Espera Pós-Boia na Descarga', idx: 10, ignored: false, assistedColor: null },
      { key: 'Tempo de Aquecimento  [ t ]', idx: 11, ignored: false, assistedColor: null },
      { key: 'Eficiência Térmica  [ Et ]', idx: 12, ignored: false, assistedColor: null },
      { key: 'Histerese Térmica SW', idx: 13, ignored: false, assistedColor: null },
      { key: 'Tempo Extra Expulsão Balde', idx: 18, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK1 : null },
      // --- Calibração (Camada 3 — Serpentina / Torneira) ---
      { key: 'Vazão Real sem Serpentina — Torneira  [ Zn ]', idx: 7, ignored: calFlags.serpentina || !calFlags.torneira, assistedColor: null },
      { key: 'Tempo de Carga — Bomba  [ Tc ]', idx: 8, ignored: !calFlags.serpentina || calFlags.torneira, assistedColor: null },
      { key: 'Tempo de Carga — Torneira  [ Tc ]', idx: 8, ignored: !calFlags.serpentina || !calFlags.torneira, assistedColor: null },
      { key: 'Vazão Efetiva na Serpentina — Bomba  [ Ze ]', idx: 14, ignored: !calFlags.serpentina || calFlags.torneira, assistedColor: null },
      { key: 'Vazão Efetiva na Serpentina — Torneira  [ Ze ]', idx: 14, ignored: !calFlags.serpentina || !calFlags.torneira, assistedColor: null },
      { key: 'Redução de Vazão por Atrito — Bomba  [ Pa ]', idx: 15, ignored: !calFlags.serpentina || calFlags.torneira, assistedColor: null },
      { key: 'Redução de Vazão por Atrito — Torneira  [ Pa ]', idx: 15, ignored: !calFlags.serpentina || !calFlags.torneira, assistedColor: null },
      { key: 'Volume da Serpentina  [ Vs ]', idx: 16, ignored: !calFlags.serpentina || (calFlags.calRunning && !calFlags.i1), assistedColor: (calFlags.serpentina && calFlags.i1) ? COLOR_CHK1 : null },
      { key: 'Divisor Qa Serpentina Água', idx: 17, ignored: !calFlags.serpentina || (calFlags.calRunning && !calFlags.i1), assistedColor: (calFlags.serpentina && calFlags.i1) ? COLOR_CHK1 : null }
    ];

    rows.forEach(row => {
      const raw = row.textContent || '';
      if (!raw.includes('↳')) return;
      const def = PARAM_DEFS.find(d => raw.includes(d.key));
      if (!def) return;

      const stVal = calFlags.st ? (calFlags.st[def.idx] || 0) : 0;
      let targetColor = null;
      let targetOpacity = null;

      if (def.ignored) {
        targetColor = COLOR_IGNORED;
        targetOpacity = '0.72';
      } else if (stVal === 1) {
        targetColor = COLOR_UPDATED;
        targetOpacity = '1';
      } else if (stVal === 2) {
        targetColor = COLOR_CANCELLED;
        targetOpacity = '1';
      } else if (def.assistedColor) {
        targetColor = def.assistedColor;
        targetOpacity = '1';
      }

      if (targetColor) {
        row.style.setProperty('color', targetColor, 'important');
        row.style.setProperty('opacity', targetOpacity, 'important');
        row.querySelectorAll('*').forEach(ch => {
          ch.style.setProperty('color', targetColor, 'important');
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
          if (info.body) {
            info.body.style.setProperty('padding-top', '0', 'important');
            info.body.style.setProperty('margin-top', '0', 'important');
          }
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

  function updateOperacaoTimer(root) {
    const opRow = findRowAcrossRoots(root, (r) => {
      const t = cleanText(r);
      return t.startsWith('Operação') && !t.startsWith('Operações');
    });
    if (!opRow) return;
    const cells = Array.from(opRow.children);
    const valCell = cells.length > 1 ? cells[cells.length - 1] : null;
    if (!valCell) return;

    const timerSpan = valCell.querySelector('.bchope-op-timer');
    const rawVal = (valCell.textContent || '').replace(/\s*\(\s*\d{2}:\d{2}\s*\)\s*$/, '').trim();
    const isIdle = (!rawVal || rawVal === '—' || rawVal === '-');

    if (isIdle) {
      opTimerStartMs = null;
      opLastLabel = '';
      if (timerSpan) timerSpan.remove();
      return;
    }

    if (rawVal !== opLastLabel || opTimerStartMs === null) {
      opLastLabel = rawVal;
      opTimerStartMs = Date.now();
    }

    const formatted = ` ( ${formatMmSs(Date.now() - opTimerStartMs)} ) `;
    if (!timerSpan) {
      const sp = document.createElement('span');
      sp.className = 'bchope-op-timer';
      sp.style.setProperty('white-space', 'pre', 'important');
      sp.style.setProperty('opacity', '0.82', 'important');
      sp.textContent = formatted;
      valCell.appendChild(sp);
    } else if (timerSpan.textContent !== formatted) {
      timerSpan.textContent = formatted;
    }
  }

  function applyAll() {
    processRoot(document);
    updateOperacaoTimer(document);
  }

  window.addEventListener('resize', () => {
    lastKnownBodyMetrics = null;
    applyAll();
  });

  setInterval(applyAll, 300);
})();
