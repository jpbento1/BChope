// BChope@ v75 - Diferenciação clara (lógica e tooltips) entre "Inicializar" (Firmeware: reset TOTAL da Flash) e "Restaurar TODOS os Parâmetros" (Grupo 5: apenas Grupos 6 a 10 e calibrações, preservando Firmeware) + Item "Auto-Calibrar" (EOL e Calibração) iniciado pelo botão alinhado aos checkboxes antes do rótulo + Respeito integral ao limite físico da bomba a seco (<= DelayBomba HW - 2 s = 28 s, zero pausas de reset) + Atualização dos tooltips + Calibração EOL Passo 2 (TeB) usando Bomba (zero compressor na EOL) + Espera Pós-Boia 30s pré-calibração (EOL e Esvaziar Tanque) com confirmação do calibrador + Coloração/limpeza de Status em conclusões de ciclos e utilidades + Utilidade "Esvaziar Tanque & Serpentina" usando Bomba (sem compressor) + Novo parâmetro calibrável "Tempo Esvaziar Serpentina ( Bomba )" na aba Calibração (bit 3) e Grupo 7 + Link "( Feito )" para antecipar espera conservadora (30s) de inicialização das válvulas em EOL e Calibração (waitType=7) + Espera Pós-Boia na Descarga como calibração assistida por confirmação do calibrador (rosa COLOR_CHK1) + Atualização de tooltips de Descarga/Utilidades + Fix definitivo dos checkboxes em EOL e Calibração dentro do Shadow DOM (listener change/click direto no checkbox + remoção do stopPropagation em fase de captura + fallback no input oculto) + Layout expandido de 1. Estado (mensagens alinhadas à direita ocupando até 6ch do fim de "Processo ou Ciclo", sem quebra de linha) + Alinhamento pixel-exato à esquerda de 2. Sensores & Feedback com 1. Estado + Checkboxes de pré-seleção e alteração em tempo real nos parâmetros de EOL e Calibração (substituindo ↳, desabilitando após conclusão, mantendo futuros editáveis durante execução) + Ordenação cronológica dos parâmetros EOL + Coloração imediata de TODOS os parâmetros coletados + Símbolo ✓ (+2 espaços) persistente nos parâmetros alterados na última calibração + Cancelamento imediato global no Status (( Reiniciar ) primeiro, ( Cancelar ) sempre depois e visível em 100% da EOL/Calibração) + POST direto /button/.../press com fallback + stopImmediatePropagation (sem abrir tooltip ao clicar Status piscante) + trava anti-pisca pós-cancelamento + Inversão/troca de tamanhos de fonte nos parâmetros numéricos (valor atual maior e em destaque vs. limites mínimo/máximo menores e discretos) + Renomeado "Última Calibração" para "Última Atualização" na guia Firmeware + Item "Última Calibração" + botão "Inicializar" no topo da guia Firmeware (atualização da memória Flash com valores iniciais cravados no código + feedback Inicializando.../Inicializado ✓) + Atualização de nomenclatura/links/tooltips (Pulso Bomba na Diluição substituindo Volume do Dispenser, Tempo Expulsão Balde [ TeB ] direto na EOL, Tc teórico via Ze com serpentina, Td bypass x serpentina) + Cálculo dinâmico exato de largura nas 2 colunas de 2. Sensores & Feedback (zero corte nos labels, folga mínima de 2ch até valores/checklists, 1ª coluna alinhada aos demais grupos, 2ª coluna com indentação de 3ch aproveitando espaço extra) + Layout responsivo em 2 colunas por categoria no grupo 2. Sensores & Feedback (Sensores à esquerda, Feedback à direita quando largura >= 640px) + Correção definitiva da ordem numérica 1..10 (suporte a ShadowRoot, cards por grupo, siblings planos, tabela rows e hosts Shadow DOM + CSS order + dedup wrapper) + Fix ordem estrita dos grupos (1. Estado sempre no topo + ordem numérica 1..10 imune à ordem de chegada SSE) + Troca posição/numeração dos grupos 1. Estado (topo) e 2. Sensores & Feedback (abaixo, recolhível/expansível iniciando expandido) + Push-button condicional "Apagar" (somente quando há calibração EC/CC=1, feedback Apagando.../Apagado ✓) + Calibração "Informar" meramente informativo idêntico à EOL + Todos os 8 itens de Calibração vinculados bidirecionalmente aos Grupos 6 e 9 + Fix links Firmeware + Delegação global em fase de captura imune a reciclagem Lit/tempo + Botão "Desligar Tudo" restrito exclusivamente aos 9 dispositivos da guia Testes + Emergência "Desligar Tudo" (amarelo) no topo de Testes + Calibração reordenada sem 1º separador + Status "Aguardando Calibração..." em âmbar + Link "Última Calibração ( Apagar )" em EOL e Calibração + Exclusividade Utilidades/Ciclos/EOL/Calibração + Bloqueio de edição de parâmetros durante operações + Blindagem anti-travamento de comandos (retry POST + Digest 401 + watchdog SSE /events c/ preservação de abas/grupos + cache de compactação anti-reflow) + "fluxo de água para descarte parou" + Configuração estilo Última Calibração (valor à direita amarelo) + EOL ordem (Configuração, Fonte Externa, Última Calibração, separador) + "fluxo de descarte parou" + Fix scroll centralizado na área livre abaixo dos grupos 1 e 2 + pulso de destaque + Fix links calibrável Grupo 6/Firmeware (normalização de espaços) + Nova ordem abas 3. Manutenção (Firmeware, EOL, Testes, Utilidades, Calibração) + Visibilidade/Bloqueio Local vs Remoto (modo=teste vs demais modos) + Taxa de Aquecimento (s/°C) substituindo Pr+Et+c_agua + Diâmetro Interno das Mangueiras (mm) e Comprimentos dos 3 trechos (cm) com volumes derivados informativos + Aba Calibração com rótulo fixo "Configuração: Com Serpentina" em amarelo (igual à EOL) + EOL Config em amarelo após Última Calibração + Zn Bomba & Torneira juntos na EOL + Fix separador Firmeware + Tips apenas por clique + Defaults (calibrável) com links + Fix estabilidade das tips (ignora auto-scroll de logs/cliques sintéticos; tip permanece aberto com mouse parado) + Aba Firmeware (10 físicas editáveis + 24 informativas) + Fix ordem abas Dev + Tips detalhadas e disparo por clique + Sem cabeçalho ESPHome + Estado fixo no topo + Calibração por Fonte/Serpentina + (opaco + separador) + Grupo Dev com abas horizontais + largura dos títulos sincronizada com o corpo + grupos recolhíveis empilhados + bloqueio remoto (ESPHome Web Server v3)
(function() {
  const LOCAL_HOSTS = new Set(['192.168.31.86', 'localhost', '127.0.0.1', 'bchope.local']);
  const isRemoteAccess = !LOCAL_HOSTS.has((window.location.hostname || '').toLowerCase());

  const FIXED_GROUPS = ['1. Estado', '2. Sensores & Feedback'];
  const COLLAPSIBLE_FIXED_GROUPS = new Set(['2. Sensores & Feedback']);
  const SENSORS_GROUP_NAME = '2. Sensores & Feedback';
  const SENSORS_TWO_COL_HYSTERESIS_PX = 10;
  const SENSORS_COL_LEFT = [
    'Temperatura Tanque',
    'Tanque Vazio ( Boia Nível BAIXO )',
    'Tanque Cheio ( Boia Nível ALTO )',
    'Pressão na Torneira ( Pressostato )',
    'Fluxo na Bomba ( Fluxostato )'
  ];
  const SENSORS_COL_RIGHT = [
    'Bomba Ligada',
    'Resistência Ligada',
    'Compressor Ligado',
    'Válvula Torneira Aberta'
  ];
  const DEV_TABS = ['Firmeware', 'EOL', 'Testes', 'Utilidades', 'Calibração'];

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

  // --------------------------------------------------------------------------
  // Blindagem contra comandos travados (retry automático em POST + Digest 401
  // + watchdog do stream SSE /events com preservação da aba/grupos abertos)
  // --------------------------------------------------------------------------
  const UI_STATE_KEY = 'bchope_ui_state_v1';
  const SSE_RELOAD_GUARD_KEY = 'bchope_last_sse_reload';
  let lastSseActivityMs = Date.now();
  let activeSseInstance = null;
  let sseWatchdogBusy = false;

  // Estado da UI (restaurado de sessionStorage em caso de recuperação automática do SSE)
  let isTestMode = false;
  let devExpanded = false;
  let devActiveTab = isRemoteAccess ? 'Calibração' : 'Firmeware';
  const groupOpen = {};
  [...COLLAPSIBLE_FIXED_GROUPS, ...COLLAPSIBLE_GROUPS].forEach(g => {
    groupOpen[g] = true;
  });

  function loadUiState() {
    try {
      const raw = sessionStorage.getItem(UI_STATE_KEY);
      if (!raw) return;
      const st = JSON.parse(raw);
      if (typeof st.devExpanded === 'boolean') devExpanded = st.devExpanded;
      if (typeof st.devActiveTab === 'string' && DEV_TABS.includes(st.devActiveTab)) {
        devActiveTab = st.devActiveTab;
      }
      if (st.groupOpen && typeof st.groupOpen === 'object') {
        const lastReload = parseInt(sessionStorage.getItem(SSE_RELOAD_GUARD_KEY) || '0', 10);
        const isSseRecoveryReload = lastReload > 0 && (Date.now() - lastReload) < 15000;
        COLLAPSIBLE_GROUPS.forEach(g => {
          if (typeof st.groupOpen[g] === 'boolean') groupOpen[g] = st.groupOpen[g];
        });
        COLLAPSIBLE_FIXED_GROUPS.forEach(g => {
          // Sempre inicia expandido ao carregar a página; só preserva estado se for recuperação automática do SSE
          if (isSseRecoveryReload && typeof st.groupOpen[g] === 'boolean') {
            groupOpen[g] = st.groupOpen[g];
          } else {
            groupOpen[g] = true;
          }
        });
      }
    } catch (e) {}
  }

  function saveUiState() {
    try {
      sessionStorage.setItem(UI_STATE_KEY, JSON.stringify({
        devExpanded: !!devExpanded,
        devActiveTab: devActiveTab || 'Firmeware',
        groupOpen
      }));
    } catch (e) {}
  }

  loadUiState();

  const nativeFetch = window.fetch.bind(window);

  function triggerSafeSseRecovery() {
    if (sseWatchdogBusy || document.hidden) return;
    const now = Date.now();
    try {
      const lastReload = parseInt(sessionStorage.getItem(SSE_RELOAD_GUARD_KEY) || '0', 10);
      if (now - lastReload < 20000) return; // evita loop de reload
    } catch (e) {}
    sseWatchdogBusy = true;

    const ac = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const tmr = ac ? setTimeout(() => ac.abort(), 3000) : null;
    nativeFetch(`/?bchope_ping=${now}`, {
      method: 'HEAD',
      cache: 'no-store',
      credentials: 'same-origin',
      signal: ac ? ac.signal : undefined
    }).then((res) => {
      if (tmr) clearTimeout(tmr);
      if (res && res.ok) {
        saveUiState();
        try { sessionStorage.setItem(SSE_RELOAD_GUARD_KEY, String(Date.now())); } catch (e) {}
        window.location.reload();
      } else {
        sseWatchdogBusy = false;
      }
    }).catch(() => {
      if (tmr) clearTimeout(tmr);
      sseWatchdogBusy = false;
    });
  }

  // 1) Monitoramento do EventSource (/events)
  const NativeEventSource = window.EventSource;
  if (typeof NativeEventSource === 'function' && !NativeEventSource._bchopeWrapped) {
    function WrappedEventSource(url, config) {
      const es = new NativeEventSource(url, config);
      if (String(url || '').includes('/events')) {
        activeSseInstance = es;
        lastSseActivityMs = Date.now();
        const markAlive = () => { lastSseActivityMs = Date.now(); };
        ['open', 'message', 'ping', 'state', 'log'].forEach(ev => {
          es.addEventListener(ev, markAlive);
        });
        es.addEventListener('error', () => {
          if (es.readyState === 2) {
            setTimeout(triggerSafeSseRecovery, 1500);
          }
        });
      }
      return es;
    }
    WrappedEventSource.prototype = NativeEventSource.prototype;
    WrappedEventSource.CONNECTING = NativeEventSource.CONNECTING;
    WrappedEventSource.OPEN = NativeEventSource.OPEN;
    WrappedEventSource.CLOSED = NativeEventSource.CLOSED;
    WrappedEventSource._bchopeWrapped = true;
    window.EventSource = WrappedEventSource;
  }

  // 2) Interceptor resiliente de POST (comandos de switch/button/number)
  if (!window.fetch._bchopeWrapped) {
    const CMD_PATH_RE = /^\/(switch|button|number|select|light|fan|text)\//i;
    const RETRY_DELAYS_MS = [200, 500, 900];

    async function fetchWithTimeout(input, init, timeoutMs) {
      if (typeof AbortController === 'undefined' || (init && init.signal)) {
        return nativeFetch(input, init);
      }
      const ac = new AbortController();
      const tmr = setTimeout(() => ac.abort(), timeoutMs);
      try {
        return await nativeFetch(input, Object.assign({}, init, { signal: ac.signal }));
      } finally {
        clearTimeout(tmr);
      }
    }

    async function resilientFetch(input, init) {
      const method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      let pathname = '';
      let sameOrigin = true;
      try {
        const u = new URL(typeof input === 'string' ? input : input.url, window.location.href);
        pathname = u.pathname;
        sameOrigin = (u.origin === window.location.origin);
      } catch (e) {}

      if (!sameOrigin || method !== 'POST' || !CMD_PATH_RE.test(pathname)) {
        return nativeFetch(input, init);
      }

      const baseInit = Object.assign({}, init || {}, {
        cache: 'no-store',
        credentials: (init && init.credentials) || 'same-origin'
      });
      const sseBeforeCmd = lastSseActivityMs;

      let lastErr = null;
      for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
        try {
          const res = await fetchWithTimeout(input, baseInit, 4000);
          if (res.ok) {
            // Se o SSE já estava silencioso (>15s) e não respondeu ao comando em 900ms, recupera a tela
            if (activeSseInstance && (Date.now() - sseBeforeCmd > 15000)) {
              setTimeout(() => {
                if (lastSseActivityMs <= sseBeforeCmd) triggerSafeSseRecovery();
              }, 900);
            }
            return res;
          }
          if (res.status === 401) {
            // Força o navegador a renegociar nonce fresco do Digest Auth antes do retry do POST
            try {
              await fetchWithTimeout(`/?bchope_auth=${Date.now()}`, {
                method: 'GET', cache: 'no-store', credentials: 'same-origin'
              }, 3000);
            } catch (e) {}
          } else if (res.status < 500 && res.status !== 408) {
            return res;
          }
          lastErr = new Error(`HTTP ${res.status}`);
        } catch (err) {
          lastErr = err;
        }
        if (attempt < RETRY_DELAYS_MS.length) {
          await new Promise(r => setTimeout(r, RETRY_DELAYS_MS[attempt]));
        }
      }
      throw lastErr;
    }

    resilientFetch._bchopeWrapped = true;
    window.fetch = resilientFetch;
  }

  // Watchdog periódico do SSE (ESPHome envia ping a cada 10s; >28s sem sinal = conexão zumbi)
  setInterval(() => {
    if (document.hidden || !activeSseInstance) return;
    if (activeSseInstance.readyState === 2 || (Date.now() - lastSseActivityMs) > 28000) {
      triggerSafeSseRecovery();
    }
  }, 5000);
  let restoreLinkColor = '#03a9f4';
  const COLOR_CHK1 = '#ff80ab';      // Rosa vivo claro (Sem fluxo de descarte)
  const COLOR_CHK2 = '#f8bbd0';      // Rosa pétala bem claro (Válvula parou)
  const COLOR_CHK3 = '#ea80fc';      // Magenta / orquídea claro (Misturador desacoplou)
  const COLOR_CAL_AUTO = '#ffd54f';  // Âmbar / dourado claro (Calibrável automático, sem checkbox)

  // Cor fixa da palavra "calibrável" em Firmeware e nos grupos 6 a 10 (cor do evento assistido ou COLOR_CAL_AUTO)
  const CALIBRATABLE_PARAM_COLORS = {
    'Tempo Válvula Bomba': COLOR_CHK2,
    'Tempo Válvula Retorno': COLOR_CHK2,
    'Tempo Válvula Torneira': COLOR_CHK2,
    'Tempo Válvula Ar': COLOR_CHK2,
    'Vazão Real sem Serpentina ( Bomba )': COLOR_CAL_AUTO,
    'Vazão Real sem Serpentina ( Torneira )': COLOR_CAL_AUTO,
    'Tempo de Carga ( Bomba )': COLOR_CAL_AUTO,
    'Tempo de Carga ( Torneira )': COLOR_CAL_AUTO,
    'Vazão Efetiva na Serpentina ( Bomba )': COLOR_CAL_AUTO,
    'Vazão Efetiva na Serpentina ( Torneira )': COLOR_CAL_AUTO,
    'Redução de Vazão por Atrito ( Bomba )': COLOR_CAL_AUTO,
    'Redução de Vazão por Atrito ( Torneira )': COLOR_CAL_AUTO,
    'Volume da Serpentina': COLOR_CHK1,
    'Comprimento da Serpentina ( Default )': COLOR_CHK1,
    'Diâmetro Interno da Serpentina ( Default )': COLOR_CHK1,
    'Redução de Vazão — Bomba ( Default )': COLOR_CAL_AUTO,
    'Redução de Vazão — Torneira ( Default )': COLOR_CAL_AUTO,
    'Espera Pós-Boia na Descarga': COLOR_CHK1,
    'Tempo Esvaziar Serpentina ( Bomba )': COLOR_CHK1,
    'Taxa de Aquecimento': COLOR_CAL_AUTO,
    'Histerese Térmica SW': COLOR_CAL_AUTO,
    'Divisor Qa Serpentina Água': COLOR_CHK1,
    'Tempo Expulsão Balde': COLOR_CHK1,
    'Velocidade Máxima PWM Misturador': COLOR_CHK3,
    'Degrau Rampa PWM Misturador': COLOR_CHK3
  };

  // Mapeamento bidirecional de navegação: Firmeware / Grupos 6..10 <-> Grupo 3 (EOL ou Calibração)
  const PARAM_TO_CAL_TARGET = {
    'Tempo Válvula Bomba': { tab: 'EOL', key: '↳ Tempo Válvula Bomba  [ TvB ]' },
    'Tempo Válvula Retorno': { tab: 'EOL', key: '↳ Tempo Válvula Retorno  [ TvR ]' },
    'Tempo Válvula Torneira': { tab: 'EOL', key: '↳ Tempo Válvula Torneira  [ TvT ]' },
    'Tempo Válvula Ar': { tab: 'EOL', key: '↳ Tempo Válvula Ar  [ TvA ]' },
    'Vazão Real sem Serpentina ( Bomba )': { tab: 'EOL', key: '↳ Vazão Real sem Serpentina — Bomba  [ Zn ]' },
    'Vazão Real sem Serpentina ( Torneira )': { tab: 'EOL', key: '↳ Vazão Real sem Serpentina — Torneira  [ Zn ]' },
    'Tempo de Carga ( Bomba )': { tab: 'Calibração', key: '↳ Tempo de Carga — Bomba  [ Tc ]' },
    'Tempo de Carga ( Torneira )': { tab: 'Calibração', key: '↳ Tempo de Carga — Torneira  [ Tc ]' },
    'Vazão Efetiva na Serpentina ( Bomba )': { tab: 'Calibração', key: '↳ Vazão Efetiva na Serpentina — Bomba  [ Ze ]' },
    'Vazão Efetiva na Serpentina ( Torneira )': { tab: 'Calibração', key: '↳ Vazão Efetiva na Serpentina — Torneira  [ Ze ]' },
    'Redução de Vazão por Atrito ( Bomba )': { tab: 'Calibração', key: '↳ Redução de Vazão por Atrito — Bomba  [ Pa ]' },
    'Redução de Vazão por Atrito ( Torneira )': { tab: 'Calibração', key: '↳ Redução de Vazão por Atrito — Torneira  [ Pa ]' },
    'Volume da Serpentina': { tab: 'Calibração', key: '↳ Volume da Serpentina  [ Vs ]' },
    'Comprimento da Serpentina ( Default )': { tab: 'Calibração', key: '↳ Volume da Serpentina  [ Vs ]' },
    'Diâmetro Interno da Serpentina ( Default )': { tab: 'Calibração', key: '↳ Volume da Serpentina  [ Vs ]' },
    'Redução de Vazão — Bomba ( Default )': { tab: 'Calibração', key: '↳ Redução de Vazão por Atrito — Bomba  [ Pa ]' },
    'Redução de Vazão — Torneira ( Default )': { tab: 'Calibração', key: '↳ Redução de Vazão por Atrito — Torneira  [ Pa ]' },
    'Espera Pós-Boia na Descarga': { tab: 'EOL', key: '↳ Espera Pós-Boia na Descarga' },
    'Tempo Esvaziar Serpentina ( Bomba )': { tab: 'Calibração', key: '↳ Tempo Esvaziar Serpentina ( Bomba )' },
    'Taxa de Aquecimento': { tab: 'EOL', key: '↳ Taxa de Aquecimento' },
    'Histerese Térmica SW': { tab: 'EOL', key: '↳ Histerese Térmica SW' },
    'Divisor Qa Serpentina Água': { tab: 'Calibração', key: '↳ Divisor Qa Serpentina Água' },
    'Tempo Expulsão Balde': { tab: 'EOL', key: '↳ Tempo Expulsão Balde  [ TeB ]' },
    'Velocidade Máxima PWM Misturador': { tab: 'EOL', key: '↳ Velocidade Máxima PWM Misturador' },
    'Degrau Rampa PWM Misturador': { tab: 'EOL', key: '↳ Degrau Rampa PWM Misturador' }
  };

  // Todos os itens de EOL (12 links, em ordem cronológica) e Calibração (8 links) -> Grupos 6 a 10
  const CAL_TO_PARAM_TARGET = [
    // --- EOL (12 links, na ordem exata do processo) ---
    { calKey: 'Tempo Válvula Bomba  [ TvB ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Bomba' },
    { calKey: 'Tempo Válvula Retorno  [ TvR ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Retorno' },
    { calKey: 'Tempo Válvula Torneira  [ TvT ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Torneira' },
    { calKey: 'Tempo Válvula Ar  [ TvA ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Ar' },
    { calKey: 'Tempo Expulsão Balde  [ TeB ]', group: '9. Params ( Flash ): Pneumáticos ( Secagem )', param: 'Tempo Expulsão Balde' },
    { calKey: 'Vazão Real sem Serpentina — Bomba  [ Zn ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Vazão Real sem Serpentina ( Bomba )' },
    { calKey: 'Vazão Real sem Serpentina — Torneira  [ Zn ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Vazão Real sem Serpentina ( Torneira )' },
    { calKey: 'Velocidade Máxima PWM Misturador', group: '10. Params ( Flash ): Segurança', param: 'Velocidade Máxima PWM Misturador' },
    { calKey: 'Degrau Rampa PWM Misturador', group: '10. Params ( Flash ): Segurança', param: 'Degrau Rampa PWM Misturador' },
    { calKey: 'Taxa de Aquecimento', group: '8. Params ( Flash ): Térmicos', param: 'Taxa de Aquecimento' },
    { calKey: 'Histerese Térmica SW', group: '8. Params ( Flash ): Térmicos', param: 'Histerese Térmica SW' },
    { calKey: 'Espera Pós-Boia na Descarga', group: '7. Params ( Flash ): Limpeza e Enxágue', param: 'Espera Pós-Boia na Descarga' },
    // --- Calibração (todos os 8 itens -> Grupos 6 e 9) ---
    { calKey: 'Tempo de Carga — Bomba  [ Tc ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo de Carga ( Bomba )' },
    { calKey: 'Tempo de Carga — Torneira  [ Tc ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo de Carga ( Torneira )' },
    { calKey: 'Vazão Efetiva na Serpentina — Bomba  [ Ze ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Vazão Efetiva na Serpentina ( Bomba )' },
    { calKey: 'Vazão Efetiva na Serpentina — Torneira  [ Ze ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Vazão Efetiva na Serpentina ( Torneira )' },
    { calKey: 'Redução de Vazão por Atrito — Bomba  [ Pa ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Redução de Vazão por Atrito ( Bomba )' },
    { calKey: 'Redução de Vazão por Atrito — Torneira  [ Pa ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Redução de Vazão por Atrito ( Torneira )' },
    { calKey: 'Volume da Serpentina  [ Vs ]', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Volume da Serpentina' },
    { calKey: 'Divisor Qa Serpentina Água', group: '9. Params ( Flash ): Pneumáticos ( Secagem )', param: 'Divisor Qa Serpentina Água' },
    { calKey: 'Tempo Esvaziar Serpentina ( Bomba )', group: '7. Params ( Flash ): Limpeza e Enxágue', param: 'Tempo Esvaziar Serpentina ( Bomba )' }
  ];

  // Todos os 22 parâmetros exibidos em EOL (14) e Calibração (8) que recebem checkbox à esquerda no lugar de "↳"
  const ALL_CAL_PARAM_KEYS = [
    'Tempo Válvula Bomba  [ TvB ]',
    'Tempo Válvula Retorno  [ TvR ]',
    'Tempo Válvula Torneira  [ TvT ]',
    'Tempo Válvula Ar  [ TvA ]',
    'Tempo Expulsão Balde  [ TeB ]',
    'Vazão Real sem Serpentina — Bomba  [ Zn ]',
    'Vazão Real sem Serpentina — Torneira  [ Zn ]',
    'Velocidade Máxima PWM Misturador',
    'Degrau Rampa PWM Misturador',
    'Taxa de Aquecimento',
    'Tempo de Aquecimento  [ t ]',
    'Histerese Térmica SW',
    'Tempo de Descarga  [ Td ]',
    'Espera Pós-Boia na Descarga',
    'Tempo de Carga — Bomba  [ Tc ]',
    'Tempo de Carga — Torneira  [ Tc ]',
    'Vazão Efetiva na Serpentina — Bomba  [ Ze ]',
    'Vazão Efetiva na Serpentina — Torneira  [ Ze ]',
    'Redução de Vazão por Atrito — Bomba  [ Pa ]',
    'Redução de Vazão por Atrito — Torneira  [ Pa ]',
    'Volume da Serpentina  [ Vs ]',
    'Divisor Qa Serpentina Água',
    'Tempo Esvaziar Serpentina ( Bomba )'
  ];

  function normalizeSpaces(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  // Índices normalizados para casamento imune a variações de espaços em branco
  const CALIBRATABLE_BY_NORM = {};
  Object.keys(CALIBRATABLE_PARAM_COLORS).forEach(k => {
    CALIBRATABLE_BY_NORM[normalizeSpaces(k)] = { name: k, color: CALIBRATABLE_PARAM_COLORS[k] };
  });
  const PARAM_TO_CAL_BY_NORM = {};
  Object.keys(PARAM_TO_CAL_TARGET).forEach(k => {
    PARAM_TO_CAL_BY_NORM[normalizeSpaces(k)] = PARAM_TO_CAL_TARGET[k];
  });
  const CAL_TO_PARAM_BY_NORM = {};
  CAL_TO_PARAM_TARGET.forEach(def => {
    CAL_TO_PARAM_BY_NORM[normalizeSpaces(def.calKey)] = def;
  });

  let lastCalTorneira = false;
  let isParamsLocked = false;
  let opTimerStartMs = null;
  let opLastLabel = '';
  const apagarBtnState = {
    fw: { phase: 'idle', ts: 0, row: null, startSeq: 0 },
    eol: { phase: 'idle', ts: 0, row: null },
    cal: { phase: 'idle', ts: 0, row: null }
  };
  const ALL_CAL_PARAM_KEYS_NORM = ALL_CAL_PARAM_KEYS.map(k => ({ raw: k, norm: normalizeSpaces(k) }));
  let calCancelPendingTs = 0;
  let calDonePendingTs = 0;
  const selMaskPending = {
    eol: { mask: 8191, ts: 0 },
    cal: { mask: 15, ts: 0 }
  };

  function ensureBlinkStyle(targetEl) {
    const rootNode = (targetEl && typeof targetEl.getRootNode === 'function') ? targetEl.getRootNode() : document;
    const container = (rootNode && rootNode.nodeType === 11) ? rootNode : (document.head || document.documentElement);
    if (!container || container.querySelector('#bchope-blink-style')) return;
    const st = document.createElement('style');
    st.id = 'bchope-blink-style';
    st.textContent =
      '@keyframes bchope-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0.25; } } ' +
      '.bchope-blink { animation: bchope-blink 0.9s linear infinite !important; } ' +
      '@keyframes bchope-row-pulse { ' +
        '0%   { background-color: rgba(3, 169, 244, 0.42); box-shadow: inset 0 0 0 1px rgba(56, 189, 248, 0.95); } ' +
        '25%  { background-color: rgba(3, 169, 244, 0.14); box-shadow: inset 0 0 0 1px rgba(56, 189, 248, 0.45); } ' +
        '50%  { background-color: rgba(3, 169, 244, 0.42); box-shadow: inset 0 0 0 1px rgba(56, 189, 248, 0.95); } ' +
        '75%  { background-color: rgba(3, 169, 244, 0.14); box-shadow: inset 0 0 0 1px rgba(56, 189, 248, 0.45); } ' +
        '100% { background-color: transparent; box-shadow: none; } ' +
      '} ' +
      '.bchope-row-flash, .bchope-row-flash > td, .bchope-row-flash > th { ' +
        'animation: bchope-row-pulse 2.6s ease-in-out 1 !important; ' +
      '} ' +
      '.bchope-apagar-btn { ' +
        'display: inline-flex !important; align-items: center !important; justify-content: center !important; ' +
        'margin-left: 8px !important; padding: 0 8px !important; height: 19px !important; min-height: 19px !important; max-height: 19px !important; ' +
        'line-height: 17px !important; font-size: 0.80em !important; font-weight: 500 !important; ' +
        'border-radius: 4px !important; border: 1px solid rgba(239, 154, 154, 0.78) !important; ' +
        'background: rgba(239, 154, 154, 0.14) !important; color: #ef9a9a !important; ' +
        'cursor: pointer !important; user-select: none !important; text-transform: none !important; ' +
        'box-sizing: border-box !important; vertical-align: middle !important; ' +
        'transition: background-color 0.15s ease, transform 0.08s ease, opacity 0.15s ease !important; ' +
      '} ' +
      '.bchope-apagar-btn:hover:not(:disabled) { ' +
        'background: rgba(239, 154, 154, 0.30) !important; border-color: #ef9a9a !important; ' +
      '} ' +
      '.bchope-apagar-btn:active:not(:disabled) { ' +
        'transform: scale(0.94) !important; background: rgba(239, 154, 154, 0.42) !important; ' +
      '} ' +
      '.bchope-apagar-btn[data-phase="pending"] { ' +
        'color: #ffd54f !important; border-color: rgba(255, 213, 79, 0.75) !important; ' +
        'background: rgba(255, 213, 79, 0.14) !important; cursor: wait !important; opacity: 0.85 !important; ' +
      '} ' +
      '.bchope-apagar-btn[data-phase="done"] { ' +
        'color: #81c784 !important; border-color: rgba(129, 199, 132, 0.85) !important; ' +
        'background: rgba(129, 199, 132, 0.16) !important; cursor: default !important; opacity: 1 !important; ' +
      '} ' +
      '.bchope-apagar-btn:disabled:not([data-phase="pending"]):not([data-phase="done"]) { ' +
        'opacity: 0.4 !important; cursor: not-allowed !important; ' +
      '} ' +
      '.bchope-calibravel-word[data-can-nav="1"]:hover, [data-bchope-cal-nav-key][data-can-nav="1"]:hover { ' +
        'text-decoration: underline !important; ' +
      '} ' +
      '.bchope-param-chk { ' +
        'width: 14px !important; height: 14px !important; min-width: 14px !important; min-height: 14px !important; max-height: 14px !important; ' +
        'margin: 0 8px 0 0 !important; padding: 0 !important; vertical-align: middle !important; ' +
        'cursor: pointer !important; flex: 0 0 auto !important; pointer-events: auto !important; ' +
      '} ' +
      '.bchope-param-chk:disabled { cursor: not-allowed !important; opacity: 0.58 !important; } ' +
      '.bchope-param-ok { ' +
        'display: inline !important; white-space: pre !important; font-weight: 700 !important; ' +
        'color: #81c784 !important; user-select: none !important; pointer-events: none !important; ' +
      '}';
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

  // Mede exatamente o limite inferior (em coordenadas da viewport) dos grupos congelados (1 e 2)
  function getStickyHeaderBottom(root) {
    let maxBottom = 0;
    function scan(r) {
      if (!r) return;
      const stickies = r.querySelectorAll('.bchope-top-sticky, .bchope-top-sticky-row');
      stickies.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect && rect.height > 0 && rect.bottom > maxBottom) {
          maxBottom = rect.bottom;
        }
      });
      r.querySelectorAll('*').forEach(el => {
        if (el.shadowRoot) scan(el.shadowRoot);
      });
    }
    scan(root || document);
    return maxBottom;
  }

  // Localiza o ancestral rolável interno (se existir no Shadow DOM); caso contrário retorna null (rolagem de window)
  function findScrollContainer(el) {
    let anc = el ? (el.parentElement || (el.getRootNode && el.getRootNode().host)) : null;
    while (anc) {
      if (anc.nodeType === 1 && anc !== document.body && anc !== document.documentElement) {
        const cs = getComputedStyle(anc);
        const ov = cs.overflowY;
        if ((ov === 'auto' || ov === 'scroll' || ov === 'overlay') && (anc.scrollHeight > anc.clientHeight + 2)) {
          return anc;
        }
      }
      anc = anc.parentElement || (anc.getRootNode && anc.getRootNode().host) || null;
    }
    return null;
  }

  function flashRowHighlight(row) {
    if (!row) return;
    ensureBlinkStyle(row);
    if (row._bchopeFlashTimer) {
      clearTimeout(row._bchopeFlashTimer);
      row._bchopeFlashTimer = null;
    }
    row.classList.remove('bchope-row-flash');
    void row.offsetWidth; // força reinício limpo da animação se clicar 2x no mesmo item
    row.classList.add('bchope-row-flash');
    row._bchopeFlashTimer = setTimeout(() => {
      row.classList.remove('bchope-row-flash');
      row._bchopeFlashTimer = null;
    }, 2700);
  }

  // Posiciona o item no centro vertical EXATO da área livre para rolagem (abaixo dos grupos congelados 1 e 2)
  function scrollToRowWithOffset(row) {
    if (!row) return;
    const rect = row.getBoundingClientRect();
    if (!rect || rect.height <= 0) return;

    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    const stickyBottom = getStickyHeaderBottom(document);
    const scrollEl = findScrollContainer(row);

    if (scrollEl) {
      const cRect = scrollEl.getBoundingClientRect();
      const freeTop = Math.max(cRect.top, stickyBottom);
      const freeBottom = Math.min(cRect.bottom, vh);
      const freeCenterY = freeTop + Math.max(0, freeBottom - freeTop) / 2;
      const rowCenterY = rect.top + (rect.height / 2);
      const deltaY = rowCenterY - freeCenterY;
      const maxScroll = Math.max(0, scrollEl.scrollHeight - scrollEl.clientHeight);
      const targetTop = Math.min(maxScroll, Math.max(0, scrollEl.scrollTop + deltaY));
      scrollEl.scrollTo({ top: Math.round(targetTop), behavior: 'smooth' });
    } else {
      const freeTop = Math.min(stickyBottom, Math.max(0, vh - 40));
      const freeBottom = vh;
      const freeCenterY = freeTop + Math.max(0, freeBottom - freeTop) / 2;
      const rowCenterY = rect.top + (rect.height / 2);
      const deltaY = rowCenterY - freeCenterY;
      const curScrollY = window.scrollY || document.documentElement.scrollTop || (document.body ? document.body.scrollTop : 0) || 0;
      const docHeight = Math.max(
        document.documentElement ? document.documentElement.scrollHeight : 0,
        document.body ? document.body.scrollHeight : 0
      );
      const maxScroll = Math.max(0, docHeight - vh);
      const targetY = Math.min(maxScroll, Math.max(0, curScrollY + deltaY));
      window.scrollTo({ top: Math.round(targetY), behavior: 'smooth' });
    }

    flashRowHighlight(row);
  }

  function getVisibleDevTabs() {
    // Local: tudo liberado (todas as 5 abas visíveis)
    // Remoto + modo=teste: todas as 5 abas visíveis (mas ações proibidas)
    // Remoto + qualquer outro modo: apenas "Calibração" visível (e ações proibidas)
    if (!isRemoteAccess || isTestMode) {
      return DEV_TABS;
    }
    return ['Calibração'];
  }

  function isTabVisible(tabName) {
    return getVisibleDevTabs().includes(tabName);
  }

  let navScrollToken = 0;

  function scheduleFindAndScroll(predicate) {
    const myToken = ++navScrollToken;
    const delays = [50, 140, 260, 420, 650];
    let done = false;

    const tryFind = (idx) => {
      if (done || myToken !== navScrollToken) return;
      const targetRow = findRowAcrossRoots(document, (r) => {
        const rect = r.getBoundingClientRect();
        if (!rect || rect.height <= 0) return false;
        return predicate(r);
      });
      if (targetRow) {
        done = true;
        scrollToRowWithOffset(targetRow);
        return;
      }
      if (idx + 1 < delays.length) {
        setTimeout(() => {
          if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(() => tryFind(idx + 1));
          } else {
            tryFind(idx + 1);
          }
        }, delays[idx + 1] - delays[idx]);
      } else {
        const fallback = findRowAcrossRoots(document, predicate);
        if (fallback) {
          done = true;
          scrollToRowWithOffset(fallback);
        }
      }
    };

    setTimeout(() => {
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => requestAnimationFrame(() => tryFind(0)));
      } else {
        tryFind(0);
      }
    }, delays[0]);
  }

  function getRowLabelOnlyText(row) {
    if (!row) return '';
    const cells = Array.from(row.children || []);
    const labelCell = cells.length >= 3 ? cells[1] : (cells[0] || row);
    const clone = labelCell.cloneNode(true);
    clone.querySelectorAll('.bchope-calibravel-tag, .bchope-cal-date, .bchope-apagar-btn, .bchope-apagar-tag, .bchope-param-ok, .bchope-param-chk').forEach(el => el.remove());
    return normalizeSpaces(clone.textContent);
  }

  function navigateToCalibrationItem(paramName) {
    const target = PARAM_TO_CAL_BY_NORM[normalizeSpaces(paramName)];
    if (!target || !isTabVisible(target.tab)) return;
    const normTargetKey = normalizeSpaces(target.key.replace(/^↳\s*/, ''));
    devExpanded = true;
    devActiveTab = target.tab;
    saveUiState();
    applyAll();
    scheduleFindAndScroll((r) => {
      if (r.dataset && r.dataset.bchopeCalParamRow === '1') {
        return normalizeSpaces(r.dataset.bchopeCalParamKey || '') === normTargetKey || normalizeSpaces(r.textContent).includes(normTargetKey);
      }
      return normalizeSpaces(r.textContent).includes('↳ ' + normTargetKey);
    });
  }

  function navigateToParamItem(targetDef) {
    if (!targetDef) return;
    if (targetDef.tab && !isTabVisible(targetDef.tab)) return;
    const targetParam = targetDef.param || (lastCalTorneira ? targetDef.paramTorneira : targetDef.paramBalde);
    if (!targetParam) return;
    const normParam = normalizeSpaces(targetParam);
    if (targetDef.tab) {
      devExpanded = true;
      devActiveTab = targetDef.tab;
    } else if (targetDef.group && Object.prototype.hasOwnProperty.call(groupOpen, targetDef.group)) {
      groupOpen[targetDef.group] = true;
    }
    saveUiState();
    applyAll();
    scheduleFindAndScroll((r) => {
      if (r.dataset && r.dataset.bchopeCalParamRow === '1') return false;
      const raw = normalizeSpaces(r.textContent);
      if (raw.includes('↳')) return false;
      const lbl = getRowLabelOnlyText(r);
      if (lbl === normParam) return true;
      return raw.startsWith(normParam) || (lbl && lbl.includes(normParam));
    });
  }

  function triggerApagarCalibration(kind, btnEl) {
    if (isRemoteAccess) return;
    const st = apagarBtnState[kind];
    if (!st || st.phase !== 'idle') return;
    st.phase = 'pending';
    st.ts = Date.now();
    if (kind === 'fw') {
      st.startSeq = window._bchopeLastFwInitSeq || 0;
    }
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.dataset.phase = 'pending';
      btnEl.textContent = (kind === 'fw') ? 'Inicializando...' : 'Apagando...';
    }
    const btnRow = (kind === 'fw')
      ? window._bchopeFwInitBtnRow
      : ((kind === 'eol') ? window._bchopeEolApagarBtnRow : window._bchopeCalApagarBtnRow);
    const slug = (kind === 'fw')
      ? 'fw_inicializar_flash'
      : ((kind === 'eol') ? 'eol_apagar_calibracao' : 'cal_apagar_calibracao');
    pressHiddenButton(btnRow, slug);
    setTimeout(() => {
      if (st.phase === 'pending' && (Date.now() - st.ts) >= 4800) {
        st.phase = 'idle';
        applyAll();
      }
    }, 5000);
  }

  function pressHiddenButton(btnRow, buttonSlug, fallbackFn) {
    if (isRemoteAccess) return;
    if (buttonSlug) {
      window.fetch(`/button/${buttonSlug}/press`, { method: 'POST', credentials: 'same-origin' })
        .then((res) => {
          if (res && res.ok) return;
          if (typeof fallbackFn === 'function') fallbackFn();
          else if (btnRow) clickNativeSwitchInRow(btnRow);
        })
        .catch(() => {
          if (typeof fallbackFn === 'function') fallbackFn();
          else if (btnRow) clickNativeSwitchInRow(btnRow);
        });
      return;
    }
    if (btnRow) clickNativeSwitchInRow(btnRow);
  }

  function triggerStatusWaitAction() {
    if (isRemoteAccess || !window._bchopeAnyCalRunning) return;
    const wt = window._bchopeCurWaitType || 0;
    const isEol = !!window._bchopeIsEolRunning;
    if (wt === 1) {
      pressHiddenButton(
        isEol ? window._bchopeEolAck1Row : window._bchopeCalAck1Row,
        isEol ? 'eol_ack_sem_fluxo' : 'cal_ack_sem_fluxo'
      );
    } else if (wt === 2) {
      pressHiddenButton(window._bchopeEolAck2Row, 'eol_ack_valvula');
    } else if (wt === 3) {
      pressHiddenButton(window._bchopeEolAck3Row, 'eol_ack_misturador');
    } else if (wt === 4) {
      pressHiddenButton(window._bchopeContinueBtnRow, 'cal_continuar_teste');
    }
  }

  function triggerCancelCalibrationNow(valCell) {
    if (isRemoteAccess) return;
    calCancelPendingTs = Date.now();
    window._bchopeCurWaitType = 0;
    if (valCell) {
      valCell.classList.remove('bchope-blink');
      valCell.style.removeProperty('cursor');
      const dl = valCell.querySelector('.bchope-done-link');
      const rl = valCell.querySelector('.bchope-restart-link');
      const cl = valCell.querySelector('.bchope-cancel-link');
      if (dl) dl.remove();
      if (rl) rl.remove();
      if (cl) {
        cl.textContent = '( Cancelando... )';
        cl.style.setProperty('opacity', '0.65', 'important');
        cl.style.setProperty('pointer-events', 'none', 'important');
      }
    }
    const fallbackTurnOff = () => {
      const targetRow = window._bchopeIsEolRunning ? window._bchopeEolAutoCalRow : window._bchopeCalAutoCalRow;
      if (targetRow) clickNativeSwitchInRow(targetRow);
    };
    pressHiddenButton(window._bchopeCancelAllBtnRow, 'cal_cancelar_tudo', fallbackTurnOff);
  }

  function setHiddenNumberRowValue(row, val) {
    if (!row) return false;
    function findInputDeep(node) {
      if (!node || !node.querySelector) return null;
      const direct = node.querySelector('input[type="number"], input[type="text"], input');
      if (direct) return direct;
      const all = Array.from(node.querySelectorAll('*'));
      for (const el of all) {
        if (el.shadowRoot) {
          const inner = findInputDeep(el.shadowRoot);
          if (inner) return inner;
        }
      }
      return null;
    }
    const inp = findInputDeep(row);
    if (!inp) return false;
    inp.value = String(val);
    inp.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    return true;
  }

  function sendCalSelMask(kind, bit, isChecked) {
    if (isRemoteAccess) return;
    const isEol = (kind === 'eol');
    const maxMask = isEol ? 8191 : 15;
    const locked = isEol ? (window._bchopeEolLockedMask || 0) : (window._bchopeCalLockedMask || 0);
    if ((locked & (1 << bit)) !== 0) return;

    const pend = selMaskPending[kind];
    const baseMask = (pend && pend.ts > 0 && (Date.now() - pend.ts) < 2500)
      ? pend.mask
      : (isEol ? (window._bchopeEolSelMask ?? 8191) : (window._bchopeCalSelMask ?? 15));

    const nextMask = isChecked
      ? ((baseMask | (1 << bit)) & maxMask)
      : ((baseMask & ~(1 << bit)) & maxMask);

    pend.mask = nextMask;
    pend.ts = Date.now();
    if (isEol) window._bchopeEolSelMask = nextMask;
    else window._bchopeCalSelMask = nextMask;

    const slug = isEol ? 'eol_sel_mask' : 'cal_sel_mask';
    const fallbackRow = isEol ? window._bchopeEolSelMaskRow : window._bchopeCalSelMaskRow;
    window.fetch(`/number/${slug}/set?value=${nextMask}`, { method: 'POST', credentials: 'same-origin' })
      .then((res) => {
        if (!res || !res.ok) setHiddenNumberRowValue(fallbackRow, nextMask);
      })
      .catch(() => {
        setHiddenNumberRowValue(fallbackRow, nextMask);
      });
    applyAll();
  }

  // Delegação global em fase de captura: imune à reciclagem de nós DOM pelo Lit e à degradação com o tempo
  function handleDelegatedNavAction(e) {
    const path = (typeof e.composedPath === 'function') ? e.composedPath() : [];
    for (const node of path) {
      if (!node || node.nodeType !== 1) continue;
      if (node.classList && node.classList.contains('bchope-param-chk')) {
        // NÃO chama stopPropagation em fase de captura (permite o evento chegar ao <input> dentro do Shadow DOM)
        // Retornar aqui já impede o acionamento do link cal-to-param da célula pai
        hideTooltip();
        return;
      }
      if (node.classList && node.classList.contains('bchope-cancel-link')) {
        if (isRemoteAccess) return;
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
        hideTooltip();
        triggerCancelCalibrationNow(node.parentElement);
        return;
      }
      if (node.classList && node.classList.contains('bchope-done-link')) {
        if (isRemoteAccess) return;
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
        hideTooltip();
        calDonePendingTs = Date.now();
        node.style.setProperty('opacity', '0.55', 'important');
        node.style.setProperty('pointer-events', 'none', 'important');
        node.style.setProperty('cursor', 'wait', 'important');
        pressHiddenButton(window._bchopeContinueBtnRow, 'cal_continuar_teste');
        return;
      }
      if (node.classList && node.classList.contains('bchope-restart-link')) {
        if (isRemoteAccess) return;
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
        hideTooltip();
        pressHiddenButton(window._bchopeRestartBtnRow, 'cal_reiniciar_teste');
        return;
      }
      if (node.dataset && node.dataset.bchopeStatusAction === '1') {
        if (isRemoteAccess) return;
        const wt = window._bchopeCurWaitType || 0;
        if (window._bchopeAnyCalRunning && wt >= 1 && wt <= 4) {
          e.preventDefault();
          e.stopPropagation();
          if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
          hideTooltip();
          triggerStatusWaitAction();
          return;
        }
      }
      if (node.classList && node.classList.contains('bchope-apagar-btn')) {
        if (node.disabled || isRemoteAccess) return;
        const kind = node.dataset.bchopeApagarKind;
        if (kind === 'fw' || kind === 'eol' || kind === 'cal') {
          e.preventDefault();
          e.stopPropagation();
          hideTooltip();
          triggerApagarCalibration(kind, node);
          return;
        }
      }
      if (node.classList && node.classList.contains('bchope-calibravel-word') && node.dataset && node.dataset.bchopeNavParam) {
        if (node.dataset.canNav !== '1') return;
        e.preventDefault();
        e.stopPropagation();
        hideTooltip();
        navigateToCalibrationItem(node.dataset.bchopeNavParam);
        return;
      }
      if (node.dataset && node.dataset.bchopeCalNavKey) {
        if (node.dataset.canNav !== '1') return;
        const calDef = CAL_TO_PARAM_BY_NORM[normalizeSpaces(node.dataset.bchopeCalNavKey)];
        if (calDef) {
          e.preventDefault();
          e.stopPropagation();
          hideTooltip();
          navigateToParamItem(calDef);
          return;
        }
      }
    }
  }

  document.addEventListener('click', handleDelegatedNavAction, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') handleDelegatedNavAction(e);
  }, true);

  const TOOLTIP_RULES = [
    // 2. Sensores & Feedback
    { match: 'Temperatura Tanque', tip: 'Temperatura atual da água medida pelo sensor DS18B20 no tanque.' },
    { match: 'Tanque Vazio ( Boia Nível BAIXO )', tip: 'Indica nível mínimo no tanque; bloqueia a resistência para evitar aquecimento a seco.' },
    { match: 'Tanque Cheio ( Boia Nível ALTO )', tip: 'Indica tanque cheio no volume útil; encerra a carga e evita transbordamento.' },
    { match: 'Pressão na Torneira ( Pressostato )', tip: 'Confirma presença de água pressurizada na entrada da rede hidráulica (Torneira).' },
    { match: 'Fluxo na Bomba ( Fluxostato )', tip: 'Detecta passagem real de água pela bomba; protege contra funcionamento a seco.' },
    { match: 'Bomba Ligada', tip: 'Feedback físico de que a bomba está efetivamente energizada (após bloqueios de hardware).' },
    { match: 'Resistência Ligada', tip: 'Feedback físico de que a resistência está efetivamente energizada.' },
    { match: 'Compressor Ligado', tip: 'Feedback físico de que o compressor de ar está efetivamente energizado.' },
    { match: 'Válvula Torneira Aberta', tip: 'Feedback físico de que a válvula da entrada da torneira está efetivamente acionada.' },

    // 1. Estado
    { match: 'Processo ou Ciclo', tip: 'Mostra qual ciclo, rotina ou utilidade está em execução no momento (ou se a máquina está pronta).' },
    { match: 'Operação', tip: 'Etapa macro atual dentro do processo em andamento, acompanhada do tempo decorrido ( mm:ss ).' },
    { match: 'Passo', tip: 'Ação detalhada sendo executada na operação corrente.' },

    // 3. Manutenção > EOL & Calibração
    { match: 'Última Calibração', tip: 'Data e hora da última calibração doméstica concluída para a fonte selecionada (Balde ou Torneira).' },
    { match: '↳ fluxo de água para descarte parou', tip: 'Na purga pneumática (EOL modo Balde / Calibração) e na Espera Pós-Boia (EOL), clique no aviso piscante em Status assim que cessar a água no descarte / o tanque esvaziar.' },
    { match: '↳ válvula parou', tip: 'No teste EOL das 4 válvulas motorizadas, clique no aviso piscante em Status assim que o motor de cada válvula parar.' },
    { match: '↳ misturador desacoplou', tip: 'Na rampa PWM EOL do misturador magnético, clique no aviso piscante em Status caso o peixinho perca o acoplamento.' },
    { match: 'Auto-Calibrar', tip: 'Inicia a rotina de medição empírica dos parâmetros com serpentina acoplada, com tempo estimado ao lado.' },
    { match: '↳ Tempo Válvula Bomba  [ TvB ]', tip: 'Tempo calibrado de comutação da válvula seletora da bomba (Balde x Tanque).\nCálculo (EOL): TvB = ⌈t_curso⌉ + 1 s, onde t_curso é o tempo medido do acionamento até a parada do motor.' },
    { match: '↳ Tempo Válvula Retorno  [ TvR ]', tip: 'Tempo calibrado de comutação da válvula de retorno (Descarte x Tanque).\nCálculo (EOL): TvR = ⌈t_curso⌉ + 1 s, onde t_curso é o tempo medido do acionamento até a parada do motor.' },
    { match: '↳ Tempo Válvula Torneira  [ TvT ]', tip: 'Tempo calibrado de abertura/fechamento da válvula da torneira.\nCálculo (EOL): TvT = ⌈t_curso⌉ + 1 s, onde t_curso é o tempo medido do acionamento até a parada do motor.' },
    { match: '↳ Tempo Válvula Ar  [ TvA ]', tip: 'Tempo calibrado de comutação da válvula pneumática (Torneira x Balde).\nCálculo (EOL): TvA = ⌈t_curso⌉ + 1 s, onde t_curso é o tempo medido do acionamento até a parada do motor.' },
    { match: '↳ Velocidade Máxima PWM Misturador', tip: 'Velocidade máxima (duty PWM em %) suportada pelo misturador magnético sem desacoplar o peixinho.\nCálculo (EOL): varredura de 30% a 100% (5 s por patamar), gravando o maior nível estável antes de desacoplar.' },
    { match: '↳ Degrau Rampa PWM Misturador', tip: 'Intervalo entre degraus de 10% na partida do misturador magnético para evitar desacoplamento.\nCálculo (EOL): testa degraus decrescentes (1000 → 700 → 500 → 350 → 200 ms; fallback 1500/2000 ms) e grava o menor estável.' },
    { match: '↳ Vazão Real sem Serpentina — Bomba  [ Zn ]', tip: 'Vazão livre da bomba (modo Balde) sem a restrição da serpentina (bypass).\nCálculo (EOL): Zn = (VtU / t_carga) × 60 (L/min), onde VtU = volume útil do tanque (L) e t_carga = tempo de carga em bypass (s), descontada a escorva.' },
    { match: '↳ Vazão Real sem Serpentina — Torneira  [ Zn ]', tip: 'Vazão livre da rede hidráulica (Torneira) sem a restrição da serpentina (bypass).\nCálculo (EOL): Zn = (VtU / t_carga) × 60 (L/min), onde VtU = volume útil do tanque (L) e t_carga = tempo de enchimento em bypass (s).' },
    { match: '↳ Tempo de Carga — Bomba  [ Tc ]', tip: 'Tempo real para encher o tanque via bomba com serpentina acoplada (descontando a escorva).\nCálculo: medido diretamente na Carga 2; sem calibração, estimado por Tc = ⌈(VtU / Ze) × 60⌉ s (VtU = volume útil, Ze = vazão efetiva na serpentina).' },
    { match: '↳ Tempo de Carga — Torneira  [ Tc ]', tip: 'Tempo real para encher o tanque pela pressão da torneira com serpentina acoplada.\nCálculo: medido diretamente na Carga 2; sem calibração, estimado por Tc = ⌈(VtU / Ze) × 60⌉ s (VtU = volume útil, Ze = vazão efetiva na serpentina).' },
    { match: '↳ Tempo de Descarga  [ Td ]', tip: 'Tempo total de esvaziamento do tanque em modo bypass (EOL).\nCálculo (EOL): Td = Td_eol + Td_extra, onde Td_eol = tempo medido até a boia baixa atuar em bypass (estimado por VtU / Zn_bomba) e Td_extra = espera pós-boia. Nos ciclos com serpentina, Td é medido separadamente na Calibração e na Lavagem.' },
    { match: '↳ Espera Pós-Boia na Descarga', tip: 'Tempo extra de bomba ligada após a boia baixa atuar para esgotar totalmente a água que cobre a resistência no fundo do tanque.\nCálculo (EOL): cronometrado respeitando o limite físico da bomba a seco (até DelayBomba HW − 2 s = 28 s) até o calibrador confirmar em Status que o tanque esvaziou (valor inicial pré-calibração: 28 s).' },
    { match: '↳ Tempo de Aquecimento  [ t ]', tip: 'Tempo estimado para aquecer o tanque até a temperatura alvo e limite máximo de segurança (Max).\nCálculo: t = taxa × ΔT e Max = t × F_aq, onde taxa = Taxa de Aquecimento (s/°C), ΔT = T_alvo − Ta (°C) e F_aq = Fator Margem Aquecimento.' },
    { match: '↳ Taxa de Aquecimento', tip: 'Tempo necessário para elevar a temperatura da água do tanque em 1 °C (s/°C).\nCálculo (EOL): taxa = dt / ΔT, onde dt = tempo medido com a resistência ligada (s) e ΔT = elevação de temperatura (+2,0 °C).' },
    { match: '↳ Histerese Térmica SW', tip: 'Faixa abaixo da temperatura alvo para religar a resistência na manutenção térmica.\nCálculo (EOL): H = overshoot + 0,5 °C (entre 0,5 e 3,0 °C), onde overshoot = pico térmico 15 s após desligar a resistência menos a temperatura de corte.' },
    { match: '↳ Vazão Efetiva na Serpentina — Bomba  [ Ze ]', tip: 'Vazão real da bomba com a serpentina acoplada.\nCálculo: Ze = (VtU / Tc) × 60 na calibração; sem calibração, estimado por Ze = Zn × (1 − Pa), onde Zn = vazão livre e Pa = perda por atrito.' },
    { match: '↳ Vazão Efetiva na Serpentina — Torneira  [ Ze ]', tip: 'Vazão real da torneira com a serpentina acoplada.\nCálculo: Ze = (VtU / Tc) × 60 na calibração; sem calibração, estimado por Ze = Zn × (1 − Pa), onde Zn = vazão livre e Pa = perda por atrito.' },
    { match: '↳ Redução de Vazão por Atrito — Bomba  [ Pa ]', tip: 'Percentual de perda de vazão causado pelo atrito da serpentina no modo Bomba.\nCálculo: Pa = 1 − (Ze / Zn), onde Ze = vazão efetiva com serpentina e Zn = vazão livre da bomba em bypass.' },
    { match: '↳ Redução de Vazão por Atrito — Torneira  [ Pa ]', tip: 'Percentual de perda de vazão causado pelo atrito da serpentina no modo Torneira.\nCálculo: Pa = 1 − (Ze / Zn), onde Ze = vazão efetiva com serpentina e Zn = vazão livre da torneira em bypass.' },
    { match: '↳ Volume da Serpentina  [ Vs ]', tip: 'Volume interno estimado da serpentina.\nCálculo: Vs = (Ze / 60) × (T1 − T2) na calibração (T1 = carga vazia, T2 = carga cheia, Ze = vazão efetiva); fallback teórico: Vs = π × (Ds/2)² × (Ls × 100) / 1000.' },
    { match: '↳ Divisor Qa Serpentina Água', tip: 'Fator redutor da vazão do compressor ao empurrar coluna de água na serpentina.\nCálculo: div_Qa = Qn / ((Vs / t_purga) × 60), onde Qn = vazão nominal do compressor (L/min), Vs = volume da serpentina (L) e t_purga = tempo até parar água no descarte (s).' },
    { match: '↳ Tempo Esvaziar Serpentina ( Bomba )', tip: 'Tempo contínuo em que a bomba empurra água da serpentina após o fluxostato acusar ausência de fluxo (utilidade Esvaziar Tanque & Serpentina, sem compressor).\nCálculo (Calibração): cronometrado em tiro único respeitando integralmente o limite físico da bomba a seco (<= DelayBomba HW − 2 s = 28 s), sem pausas de reset.' },
    { match: '↳ Tempo Expulsão Balde  [ TeB ]', tip: 'Tempo de expulsão de água no trecho do balde/bypass.\nCálculo (EOL): medido usando a própria bomba (sem compressor) até o calibrador confirmar que a água parou no descarte (1 a 30 s).' },
    { match: '↳ Restaurar (', tip: 'Restaura apenas este parâmetro para o valor padrão de fábrica definido no firmware.' },

    // 3. Manutenção > Utilidades
    { match: 'Esvaziar Tanque & Serpentina', tip: 'Esvazia completamente o tanque (até boia baixa + Espera Pós-Boia) e usa a própria bomba (sem ligar o compressor) pelo tempo calibrado para empurrar toda a água da serpentina para o descarte.' },
    { match: 'Esvaziar Tanque', tip: 'Esvazia completamente o tanque: drena até a boia baixa e continua pelo tempo calibrado de Espera Pós-Boia para remover a água sobre a resistência.' },
    { match: 'Encher Tanque', tip: 'Executa uma carga completa até a boia de nível alto usando a fonte selecionada em Ciclos.' },
    { match: 'Circulação de Água no Tanque', tip: 'Enche o tanque (se necessário) e circula água continuamente pela serpentina até você desligar.' },
    { match: 'Circulação de Água no Dispenser', tip: 'Enche o tanque (se necessário) e circula água continuamente passando pelo dispenser até você desligar.' },

    // 3. Manutenção > Testes
    { match: 'Desligar Tudo', tip: 'Botão de emergência da guia Testes: desliga de uma vez todos os 9 dispositivos acionados manualmente em Testes (não atua em Ciclos, EOL, Calibração ou Utilidades).' },
    { match: 'Válvula Bomba ( Balde x Tanque )', tip: 'Comuta manualmente a sucção da bomba entre Balde (OFF) e Tanque (ON).' },
    { match: 'Válvula Retorno ( Descarte x Tanque )', tip: 'Comuta manualmente o retorno da serpentina entre Descarte (OFF) e Tanque (ON).' },
    { match: 'Válvula Ar ( Torneira x Balde )', tip: 'Comuta manualmente a linha de ar do compressor entre Torneira (OFF) e Balde (ON).' },
    { match: 'Válvula Dispenser', tip: 'Abre ou fecha manualmente a válvula do dispenser de percarbonato.' },
    { match: 'Válvula Torneira', tip: 'Abre ou fecha manualmente a válvula da entrada de água da torneira.' },

    // 4. Ciclos
    { match: 'Enxágue | Lavagem', tip: 'Ciclo completo de limpeza química: carga, aquecimento, enxágue inicial, diluição, limpeza com molhos e enxágue final.\nTempo previsto: soma de carga (Tc), maior tempo entre aquecimento (t) e enxágue (Te), pulsos de diluição, 3 circulações + 3 molhos e rodadas de enxágue final + descargas.' },
    { match: 'Enxágue', exactPrefix: true, tip: 'Executa apenas o enxágue da serpentina com água limpa, descartando no ralo.\nTempo previsto: Te = ⌈((Vs × f_ren) / Ze) × 60⌉ s, onde Vs = volume da serpentina, f_ren = fator de renovação de água e Ze = vazão efetiva.' },
    { match: 'Secagem', exactPrefix: true, tip: 'Sopro pneumático sequencial para expulsar água e secar linhas da torneira, balde, tanque, dispenser e serpentina.\nTempo previsto: T_sec = Tft + Tfb + Tfd + Tfs (soma das 4 etapas pneumáticas calculadas pelos volumes, vazões Qs/Qa/Qt e fator de renovação de ar).' },
    { match: 'Completo', exactPrefix: true, tip: 'Executa a Lavagem completa seguida automaticamente pelo ciclo de Secagem.\nTempo previsto: T_completo = T_lavagem + T_secagem.' },

    // 5. Params ( Flash )
    { match: 'Restaurar TODOS os Parâmetros', tip: 'Restaura APENAS os parâmetros dos Grupos 6 a 10 (usuário e calibração), as medições empíricas e os históricos de EOL/Calibração para o padrão de fábrica.\nPRESERVA intactas as dimensões físicas da máquina e as constantes internas da guia Firmeware.\nPara zerar e regravar TODA a memória Flash (incluindo a guia Firmeware após recompilar), use o botão "Inicializar" na guia Firmeware.' },

    // 3. Manutenção > Firmeware — Bloco 1: Constantes Primárias Físicas da Máquina (Editáveis)
    { match: 'Volume Total do Tanque', tip: 'Capacidade física total do reservatório em aço inox 304 (usada no cálculo do tempo de secagem pneumática do tanque).' },
    { match: 'Volume Máximo do Tanque', tip: 'Limite físico de segurança do reservatório acima da boia alta para validação contra transbordamento.' },
    { match: 'Pulso Bomba na Diluição', tip: 'Duração fixa (Tp) de cada pulso contínuo da bomba ao injetar água quente pelo dispenser na diluição.\nRaciocínio: o dispenser opera por arraste contínuo (sem enchimento total); Tp = 13 s (Produção) gera 6 pulsos (~1:49 min), mantendo o preparo dentro da janela ótima do percarbonato (1,5–2,0 min).' },
    { match: 'Diâmetro Interno das Mangueiras', tip: 'Diâmetro interno físico das mangueiras hidráulicas internas da máquina (em mm); base para calcular automaticamente o volume dos 3 trechos.' },
    { match: 'Comprimento Trecho Torneira', tip: 'Comprimento físico total (em cm) das mangueiras e conexões entre a válvula da torneira e a entrada da serpentina.' },
    { match: 'Comprimento Trecho Bomba | Bypass', tip: 'Comprimento físico total (em cm) das mangueiras e conexões no trecho entre a sucção do balde, bomba e bypass.' },
    { match: 'Comprimento Trecho Retorno-Descarte', tip: 'Comprimento físico total (em cm) das mangueiras e conexões entre a válvula de retorno e a saída de descarte.' },
    { match: 'Temperatura Máxima Bloqueio HW', tip: 'Temperatura de atuação física do termostato bimetálico (hardware), limite superior absoluto de validação.' },
    { match: 'Delay Bloqueio Bomba HW', tip: 'Temporização física do circuito de hardware anti-funcionamento a seco da bomba; teto de validação do timeout SW.' },
    { match: 'Delay Bloqueio Compressor HW', tip: 'Temporização máxima física do circuito de hardware de proteção do compressor; teto de validação do timeout SW.' },

    // 3. Manutenção > Firmeware — Bloco 2: Constantes Derivadas, Teóricas, Processo, Segurança SW e Fallbacks (Informativas)
    { match: 'Volume Trecho Torneira', tip: 'Volume interno calculado da tubulação entre a válvula da torneira e a entrada da serpentina (usado na secagem).\nCálculo: Vtt = π × (D_mm / 20)² × Ltt_cm / 1000 (L), onde D_mm = Diâmetro Interno das Mangueiras (mm) e Ltt_cm = Comprimento Trecho Torneira (cm).' },
    { match: 'Volume Trecho Bomba | Bypass', tip: 'Volume interno calculado do trecho entre a sucção do balde, bomba e bypass (usado na secagem e purga).\nCálculo: Vtb = π × (D_mm / 20)² × Ltb_cm / 1000 (L), onde D_mm = Diâmetro Interno das Mangueiras (mm) e Ltb_cm = Comprimento Trecho Bomba | Bypass (cm).' },
    { match: 'Volume Trecho Retorno-Descarte', tip: 'Volume interno calculado da tubulação entre a válvula de retorno e a saída de descarte (usado na secagem).\nCálculo: Vtd = π × (D_mm / 20)² × Ltd_cm / 1000 (L), onde D_mm = Diâmetro Interno das Mangueiras (mm) e Ltd_cm = Comprimento Trecho Retorno-Descarte (cm).' },
    { match: 'Fator de Renovação de Água', tip: 'Número de trocas completas de volume usadas nos enxágues, rodadas finais e pulsos de diluição.\nRaciocínio: na diluição contínua (resíduo ≈ e⁻ⁿ), 3 trocas completas (n = 3) reduzem os resíduos a menos de 5% sem desperdiçar água.' },
    { match: 'Pausa Bomba na Diluição', tip: 'Tempo de descanso da bomba entre pulsos consecutivos de diluição do percarbonato no dispenser.\nRaciocínio: estimativa prática (5 s) para o misturador magnético dissolver o pó antes do próximo pulso, evitando arrastar grânulos para a bomba.' },
    { match: 'Limpeza: Circulação Inicial', tip: 'Duração da primeira circulação contínua da solução quente de percarbonato pela serpentina.\nRaciocínio: estimativa de processo CIP (180 s = 3 min) para preencher a serpentina, aquecer o metal e iniciar o desprendimento de sujeira.' },
    { match: 'Limpeza: Tempo de Molho', tip: 'Tempo de repouso com a bomba desligada entre circulações para ação química.\nRaciocínio: estimativa de processo (120 s × 3 molhos) para o oxigênio ativo do percarbonato quebrar proteínas e pedra cervejeira.' },
    { match: 'Limpeza: Circulação Curta', tip: 'Duração das circulações intermediárias (2ª e 3ª iterações) entre os molhos.\nRaciocínio: estimativa prática (30 s) suficiente para deslocar a solução já reagida e renovar a solução quente ativa na serpentina.' },
    { match: 'Enxágue Final: Duração Total', tip: 'Duração de circulação com água limpa em cada rodada do enxágue final pós-limpeza.\nRaciocínio: estimativa prática (60 s por rodada, repetida pelo Fator de Renovação de Água) para eliminar totalmente traços químicos.' },
    { match: 'Enxágue Final: Dispenser ON', tip: 'Tempo inicial de cada rodada do enxágue final com a válvula do dispenser aberta.\nRaciocínio: estimativa prática (10 s iniciais) para enxaguar o copo do dispenser antes de direcionar o fluxo principal à serpentina.' },
    { match: 'Fator de Renovação de Ar', tip: 'Quantidade de trocas completas de volume de ar injetadas pelo compressor para secar tubulações e tanque.\nRaciocínio: estimativa psicrométrica prática (60 trocas de volume) para que o fluxo de ar evapore e arraste o filme de umidade residual após expulsar a água líquida.' },
    { match: 'Período Pulso Secagem Tanque', tip: 'Intervalo total de cada ciclo periódico de drenagem assistida durante a secagem do tanque.\nRaciocínio: estimativa empírica (75 s) para que gotículas escorram das paredes até o fundo antes do próximo pulso de drenagem.' },
    { match: 'Pulso Dispenser Secagem', tip: 'Duração de abertura da válvula do dispenser em cada pulso de secagem do tanque.\nRaciocínio: estimativa prática (20 s) para desviar parte do fluxo de ar pelo dispenser e secar sua câmara sem perder pressão no tanque.' },
    { match: 'Pulso Bomba Secagem', tip: 'Tempo de acionamento breve da bomba em cada pulso de secagem para drenar gotículas do fundo.\nRaciocínio: estimativa conservadora (10 s, bem abaixo do Timeout Bomba Seco SW) para drenar o resíduo sem forçar a bomba a seco.' },
    { match: 'Temperatura Máxima Bloqueio SW', tip: 'Limite térmico máximo monitorado por software que desliga imediatamente a resistência.\nRaciocínio: definido com margem logo abaixo do termostato físico (HW − 2 °C, ex.: 58 °C para HW de 60 °C) para o software cortar antes do hardware.' },
    { match: 'Timeout Bomba Seco SW', tip: 'Tempo máximo contínuo de bomba ligada sem sinal no fluxostato antes do corte por software (também ativo na guia Testes).\nRaciocínio: sincronizado automaticamente em DelayBomba HW − 2 s (28 s para HW de 30 s) para cortar sempre antes do relé físico sem burlar a proteção.' },
    { match: 'Timeout Bomba Contínuo SW', tip: 'Tempo máximo contínuo permitido para a bomba operar sem pausa antes do bloqueio de segurança.\nRaciocínio: estimado acima da maior etapa contínua da bomba (Circulação Inicial de 180 s ou Enxágue) com ~30% de folga (ex.: 240 s).' },
    { match: 'Timeout Compressor SW', tip: 'Tempo máximo contínuo permitido para o compressor operar antes do corte por software.\nRaciocínio: estimado entre o tempo total de secagem (~431 s) e o Delay Bloqueio Compressor HW (600 s), mantendo margem segura contra superaquecimento.' },
    { match: 'Timeout Misturador SW', tip: 'Tempo máximo contínuo permitido para o misturador magnético ligado.\nRaciocínio: estimado acima da rampa PWM somada a todos os pulsos e pausas da diluição (N × (Tp + pausa)), com folga de segurança (ex.: 180 s).' },
    { match: 'Timeout Feedback Dispositivos HW', tip: 'Tempo máximo de espera pelo retorno físico de 12 V (optoacoplador) confirmando energização de Bomba, Resistência, Compressor ou Torneira.\nRaciocínio: estimativa conservadora (1500 ms) acima da soma do atracamento do relé + debounce de 100 ms + ciclo de supervisão de 500 ms.' },
    { match: 'Fator Margem Aquecimento', tip: 'Multiplicador de segurança aplicado ao tempo estimado de aquecimento para gerar o timeout térmico.\nCálculo: Timeout_Aq = t_aquec × Fator (t_aquec = tempo teórico; ex.: 1,50 = +50% de folga para variação de tensão ou perda térmica).' },
    { match: 'Fator Margem Carga | Descarga', tip: 'Multiplicador de segurança aplicado aos tempos estimados de carga e descarga para gerar seus timeouts.\nCálculo: Timeout = T_est × Fator (T_est = Tc ou Td; ex.: 2,00 = dobro do tempo normal para tolerar baixa pressão da rede ou escorva lenta).' },
    { match: 'Comprimento da Serpentina ( Default )', tip: 'Comprimento de referência da serpentina (m) usado apenas como fallback antes da calibração de Vs.\nEstimativa: valor típico de chopeira comercial (26 m), usado no cálculo teórico Vs = π × (Ds/2)² × (Ls × 100) / 1000 (Ds = diâmetro em cm, Ls = comprimento em m).' },
    { match: 'Diâmetro Interno da Serpentina ( Default )', tip: 'Diâmetro interno de referência do tubo (cm) usado apenas como fallback antes da calibração de Vs.\nEstimativa: medida interna típica de tubo inox 3/8" (0,75 cm), usada em Vs = π × (Ds/2)² × (Ls × 100) / 1000 (Ds = diâmetro em cm, Ls = comprimento em m).' },
    { match: 'Redução de Vazão — Bomba ( Default )', tip: 'Perda de carga percentual na serpentina no modo Bomba/Balde (fallback inicial, atualizada na Calibração).\nCálculo: Pa = 1 − (Ze / Zn), onde Ze = vazão efetiva com serpentina e Zn = vazão livre da bomba (estimativa inicial de ~45% pela restrição de 26 m de tubo fino).' },
    { match: 'Redução de Vazão — Torneira ( Default )', tip: 'Perda de carga percentual na serpentina no modo Torneira (fallback inicial, atualizada na Calibração).\nCálculo: Pa = 1 − (Ze / Zn), onde Ze = vazão efetiva com serpentina e Zn = vazão livre da torneira (estimativa inicial de ~35%, menor que na bomba pela pressão da rede).' },

    // Demais parâmetros (Camadas 2 e 3 nos grupos 6 a 10)
    { match: 'Tempo Válvula Bomba', tip: 'Tempo de espera para a válvula seletora da bomba concluir o curso mecânico.\nCálculo (EOL): TvB = ⌈t_curso⌉ + 1 s de folga (t_curso cronometrado até a parada do motor).' },
    { match: 'Tempo Válvula Retorno', tip: 'Tempo de espera para a válvula de retorno concluir o curso mecânico.\nCálculo (EOL): TvR = ⌈t_curso⌉ + 1 s de folga (t_curso cronometrado até a parada do motor).' },
    { match: 'Tempo Válvula Torneira', tip: 'Tempo de espera para a válvula da torneira abrir ou fechar totalmente.\nCálculo (EOL): TvT = ⌈t_curso⌉ + 1 s de folga (t_curso cronometrado até a parada do motor).' },
    { match: 'Tempo Válvula Ar', tip: 'Tempo de espera para a válvula pneumática concluir a comutação.\nCálculo (EOL): TvA = ⌈t_curso⌉ + 1 s de folga (t_curso cronometrado até a parada do motor).' },
    { match: 'Volume Útil do Tanque', tip: 'Volume de água entre a boia baixa e a boia alta; régua mestra para vazões, aquecimento e diluição.\nMedição: obtido na bancada medindo em jarra graduada a água descarregada entre a boia alta e a boia baixa.' },
    { match: 'Vazão Real sem Serpentina ( Bomba )', tip: 'Vazão de referência da bomba (modo Balde) sem a serpentina acoplada.\nCálculo (EOL): Zn = (VtU / t_carga) × 60 (L/min), onde VtU = volume útil do tanque (L) e t_carga = tempo de carga em bypass (s), descontando a escorva.' },
    { match: 'Vazão Real sem Serpentina ( Torneira )', tip: 'Vazão de referência da rede hidráulica (modo Torneira) sem a serpentina acoplada.\nCálculo: Zn = (VtU / t_carga) × 60 (L/min), onde VtU = volume útil do tanque (L) e t_carga = tempo de enchimento em bypass (s).' },
    { match: 'Tempo de Carga ( Bomba )', tip: 'Tempo real para encher o tanque via bomba com serpentina acoplada (atualizado pela Calibração e Lavagem).\nCálculo: medido na Carga 2; sem calibração, estimado por Tc = ⌈(VtU / Ze) × 60⌉ s.' },
    { match: 'Tempo de Carga ( Torneira )', tip: 'Tempo real para encher o tanque pela pressão da torneira com serpentina acoplada (atualizado pela Calibração e Lavagem).\nCálculo: medido na Carga 2; sem calibração, estimado por Tc = ⌈(VtU / Ze) × 60⌉ s.' },
    { match: 'Vazão Efetiva na Serpentina ( Bomba )', tip: 'Vazão real da bomba com a serpentina acoplada.\nCálculo: Ze = (VtU / Tc) × 60 na calibração; sem calibração, estimado por Ze = Zn × (1 − Pa).' },
    { match: 'Vazão Efetiva na Serpentina ( Torneira )', tip: 'Vazão real da torneira com a serpentina acoplada.\nCálculo: Ze = (VtU / Tc) × 60 na calibração; sem calibração, estimado por Ze = Zn × (1 − Pa).' },
    { match: 'Redução de Vazão por Atrito ( Bomba )', tip: 'Perda percentual de vazão causada pelo atrito da serpentina no modo Bomba.\nCálculo: Pa = 1 − (Ze / Zn), onde Ze = vazão efetiva com serpentina e Zn = vazão livre em bypass.' },
    { match: 'Redução de Vazão por Atrito ( Torneira )', tip: 'Perda percentual de vazão causada pelo atrito da serpentina no modo Torneira.\nCálculo: Pa = 1 − (Ze / Zn), onde Ze = vazão efetiva com serpentina e Zn = vazão livre em bypass.' },
    { match: 'Volume da Serpentina', tip: 'Volume interno da serpentina usado nos cálculos de enxágue e secagem.\nCálculo: Vs = (Ze / 60) × (T1 − T2) na calibração; fallback teórico: Vs = π × (Ds/2)² × (Ls × 100) / 1000.' },
    { match: 'Espera Pós-Boia na Descarga', tip: 'Tempo extra que a bomba continua ligada após a boia baixa atuar para esgotar totalmente a água sobre a resistência no fundo do tanque (usado em todo o sistema, incluindo Esvaziar Tanque).\nCálculo (EOL): cronometrado respeitando o limite físico a seco (até DelayBomba HW − 2 s = 28 s) até a confirmação do calibrador em Status (padrão pré-calibração: 28 s).' },
    { match: 'Tempo Esvaziar Serpentina ( Bomba )', tip: 'Tempo contínuo de bomba após ausência de vazão no fluxostato para empurrar água da serpentina (utilidade Esvaziar Tanque & Serpentina, sem compressor).\nCálculo (Calibração): tiro único respeitando integralmente o limite físico da bomba a seco (<= DelayBomba HW − 2 s = 28 s).' },
    { match: 'Pulsos de Diluição', tip: 'Telemetria calculada: quantidade (N) e duração (Tp) de cada pulso da bomba para diluir o percarbonato.\nCálculo: N = ⌈(((VtU × f_ren) / Zn) × 60) / Tp⌉, onde VtU = volume útil, f_ren = renovação de água, Zn = vazão livre da bomba e Tp = Pulso Bomba na Diluição.' },
    { match: 'Taxa de Aquecimento', tip: 'Tempo real necessário para aquecer o tanque em 1 °C (em s/°C), calibrável na EOL e auto-atualizado durante a Lavagem.\nCálculo: taxa = dt / ΔT (s/°C), onde dt = tempo de aquecimento (s) e ΔT = elevação de temperatura (°C); tempo previsto = taxa × (T_alvo − Ta).' },
    { match: 'Temperatura Alvo', tip: 'Temperatura desejada da água para iniciar a diluição e a limpeza química.\nRaciocínio: escolha operacional (padrão 50 °C — faixa ótima de ativação do percarbonato, com margem abaixo do bloqueio SW de 58 °C).' },
    { match: 'Histerese Térmica SW', tip: 'Diferença de temperatura abaixo do alvo para religar a resistência durante a manutenção térmica.\nCálculo (EOL): H = overshoot + 0,5 °C (0,5 a 3,0 °C), onde overshoot = pico térmico medido 15 s após desligar a resistência.' },
    { match: 'Variação Térmica Necessária', tip: 'Telemetria calculada: elevação de temperatura (ΔT) necessária para atingir a temperatura alvo.\nCálculo: ΔT = T_alvo − Ta, onde T_alvo = temperatura alvo e Ta = temperatura ambiente/atual lida no sensor DS18B20.' },
    { match: 'Vazão Nominal Compressor', tip: 'Vazão livre nominal do compressor de ar (em L/min).\nOrigem: especificação física de placa do compressor; base para estimar Qs = Qn/div_Qs, Qa = Qn/div_Qa e Qt = Qn/div_Qt.' },
    { match: 'Divisor Qs Serpentina Ar', tip: 'Redutor de vazão de ar do compressor ao soprar apenas ar pela serpentina.\nEstimativa: valor empírico de projeto (2,0 → metade de Qn) para representar a perda de carga do ar em alta velocidade no tubo longo e fino.' },
    { match: 'Divisor Qa Serpentina Água', tip: 'Redutor de vazão do compressor enquanto ainda está empurrando coluna de água na serpentina.\nCálculo (Calibração): div_Qa = Qn / ((Vs / t_purga) × 60), onde Qn = vazão nominal (L/min), Vs = volume da serpentina (L) e t_purga = tempo até parar água (s); estimativa inicial: 12,0.' },
    { match: 'Divisor Qt Tanque Ar', tip: 'Redutor de vazão de ar do compressor durante a secagem do tanque.\nEstimativa: valor empírico de projeto (2,0 → metade de Qn) considerando a contrapressão nas válvulas e conexões até o tanque.' },
    { match: 'Tempo Expulsão Balde', tip: 'Tempo de expulsão de água na linha do balde/bypass.\nCálculo (EOL): medido usando a bomba (sem compressor) até cessar a água no descarte (1 a 30 s).' },
    { match: 'Margem Fluxo Torneira', tip: 'Folga extra adicionada ao tempo de secagem da linha da torneira.\nEstimativa: margem prática fixa (2 s) somada em Tft = Tes + Tst + margem (Tes = expulsão de água da serpentina, Tst = secagem do trecho torneira).' },
    { match: 'Velocidade Máxima PWM Misturador', tip: 'Potência PWM máxima (30% a 100%) atingida pelo misturador magnético após a rampa de partida.\nCálculo (EOL): varredura de 30% a 100% (5 s por patamar), gravando a maior velocidade estável sem desacoplar o peixinho.' },
    { match: 'Degrau Rampa PWM Misturador', tip: 'Tempo de permanência em cada degrau de 10% na partida do misturador até a velocidade máxima.\nCálculo (EOL): testa degraus decrescentes (1000 → 700 → 500 → 350 → 200 ms; fallback 1500/2000 ms) e grava o menor degrau estável.' }
  ];

  // Tooltip customizado flutuante (APENAS por clique — sem disparo por tempo de mouse):
  // - Abre imediatamente ao clicar no texto/linha do item
  // - NUNCA fecha enquanto o mouse estiver parado (ignora auto-scroll de logs, cliques sintéticos de <label> e micro-tremores)
  // - Só fecha ao mover o mouse de verdade (>= 4 px) para fora da linha, clicar novamente/fora/em controle, rolar a página principal, pressionar Esc ou sair da aba
  let tooltipEl = null;
  let tooltipTargetRow = null;
  let tooltipVisible = false;
  let tooltipAnchorX = 0;
  let tooltipAnchorY = 0;
  let tooltipLastClickOpenAt = 0;
  let tooltipLastClickRow = null;
  let lastWindowScrollX = window.scrollX || 0;
  let lastWindowScrollY = window.scrollY || 0;
  const TOOLTIP_MOVE_TOLERANCE_PX = 4;

  function ensureTooltipEl() {
    if (tooltipEl && document.body && document.body.contains(tooltipEl)) return tooltipEl;
    if (!document.body) return null;
    tooltipEl = document.createElement('div');
    tooltipEl.className = 'bchope-tooltip';
    tooltipEl.style.setProperty('position', 'fixed', 'important');
    tooltipEl.style.setProperty('z-index', '2147483647', 'important');
    tooltipEl.style.setProperty('max-width', '420px', 'important');
    tooltipEl.style.setProperty('padding', '9px 12px', 'important');
    tooltipEl.style.setProperty('border-radius', '6px', 'important');
    tooltipEl.style.setProperty('background', 'rgba(20, 24, 30, 0.97)', 'important');
    tooltipEl.style.setProperty('color', '#f1f5f9', 'important');
    tooltipEl.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.2)', 'important');
    tooltipEl.style.setProperty('box-shadow', '0 6px 22px rgba(0, 0, 0, 0.5)', 'important');
    tooltipEl.style.setProperty('font-size', '12.5px', 'important');
    tooltipEl.style.setProperty('line-height', '1.42', 'important');
    tooltipEl.style.setProperty('pointer-events', 'none', 'important');
    tooltipEl.style.setProperty('display', 'none', 'important');
    tooltipEl.style.setProperty('white-space', 'pre-line', 'important');
    document.body.appendChild(tooltipEl);
    return tooltipEl;
  }

  function hideTooltip() {
    tooltipTargetRow = null;
    tooltipVisible = false;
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

  function showTooltipNow(row, x, y) {
    if (!row || !row._bchopeTipText) return;
    const el = ensureTooltipEl();
    if (!el) return;
    tooltipTargetRow = row;
    tooltipVisible = true;
    tooltipAnchorX = x;
    tooltipAnchorY = y;
    tooltipLastClickOpenAt = Date.now();
    tooltipLastClickRow = row;
    lastWindowScrollX = window.scrollX || 0;
    lastWindowScrollY = window.scrollY || 0;
    el.textContent = row._bchopeTipText;
    el.style.setProperty('display', 'block', 'important');
    positionTooltip(x, y);
  }

  function resolveTooltipForRow(row, txt, rawText) {
    const normRaw = normalizeSpaces(rawText);
    if (row.dataset.bchopeFwUltima === '1' || normRaw.includes('Última Atualização') || normRaw.includes('Última Calibração [FW]')) {
      return 'Data e hora da última gravação na memória Flash.\nBotão "Inicializar" (Reset TOTAL de fábrica): regrava TODA a memória Flash com os valores iniciais do código — inclui as dimensões físicas e constantes da guia Firmeware, todos os parâmetros dos Grupos 6 a 10, medições empíricas e históricos de EOL/Calibração. Use após recompilar o firmware.\nDiferença: "Restaurar TODOS os Parâmetros" (Grupo 5) restaura apenas os Grupos 6 a 10 e calibrações, preservando a guia Firmeware.';
    }
    if (row.dataset.bchopeEolUltima === '1' || normRaw.includes('Última Calibração [EOL]')) {
      return 'Data e hora da última calibração de fábrica (EOL) concluída em modo bypass.';
    }
    if (row.dataset.bchopeEolFonte === '1' || normRaw.includes('Fonte Externa [EOL]')) {
      return 'Define a fonte de água usada na calibração EOL em bypass (OFF = Balde, calibra Zn Bomba e expulsão do balde; ON = Torneira, calibra Zn Torneira).';
    }
    if (row.dataset.bchopeEolCfg === '1' || normRaw.includes('Configuração [EOL]') || (txt.startsWith('Configuração') && txt.includes('By-Pass'))) {
      return 'Montagem obrigatória da bancada EOL: conecte a mangueira em by-pass direto, sem serpentina acoplada.';
    }
    if (row.dataset.bchopeCalCfg === '1' || (txt.startsWith('Configuração') && txt.includes('Com Serpentina'))) {
      return 'Montagem obrigatória da Calibração: mantenha a serpentina da chopeira conectada à máquina.';
    }
    if (txt === 'Informar' || normRaw.includes('Informar [Cal]')) {
      return 'Eventos assistidos obrigatórios durante a rotina: confirme cada etapa clicando no aviso piscante em destaque na barra Status.';
    }
    if (row.dataset.bchopeEolAutoCal === '1' || normRaw.includes('Auto-Calibrar [EOL]')) {
      return 'Inicia a calibração completa de fábrica (EOL) em modo bypass para todos os parâmetros da Camada 2 (com tempo estimado ao lado).';
    }
    if (row.dataset.bchopeCalFonte === '1' || normRaw.includes('Fonte Externa [Cal]')) {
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

    const isCalRow = row && row.dataset && row.dataset.bchopeCalParamRow === '1';
    const calKeyNorm = isCalRow ? normalizeSpaces(row.dataset.bchopeCalParamKey || '') : '';
    for (const rule of TOOLTIP_RULES) {
      const normMatch = normalizeSpaces(rule.match);
      if (isCalRow && normMatch.startsWith('↳ ')) {
        const bareMatch = normalizeSpaces(normMatch.slice(2));
        if (calKeyNorm === bareMatch || normRaw.includes(bareMatch)) return rule.tip;
      }
      if (rule.exactPrefix) {
        if (txt === normMatch || txt.startsWith(normMatch + ' (')) return rule.tip;
      } else if (normRaw.includes(normMatch) || txt.includes(normMatch)) {
        return rule.tip;
      }
    }
    return null;
  }

  function bindTooltipToRow(row, tipText) {
    if (!row || !tipText) return;
    row._bchopeTipText = tipText;
  }

  function findTooltipRowFromEvent(e) {
    const path = (typeof e.composedPath === 'function') ? e.composedPath() : [];
    for (const node of path) {
      if (node && node.nodeType === 1 && node._bchopeTipText) {
        return node;
      }
    }
    for (const node of path) {
      if (node && node.nodeType === 1 && (node.tagName === 'TR' || (node.classList && node.classList.contains('entity-row')))) {
        if (node.classList.contains('bchope-dev-bar') || (node.closest && node.closest('.bchope-dev-bar'))) return null;
        const txt = cleanText(node);
        if (ALL_GROUPS.includes(txt)) return null;
        const tip = resolveTooltipForRow(node, txt, node.textContent || '');
        if (tip) {
          node._bchopeTipText = tip;
          return node;
        }
        return null;
      }
    }
    return null;
  }

  function isInteractiveEventTarget(e) {
    const path = (typeof e.composedPath === 'function') ? e.composedPath() : [];
    for (const node of path) {
      if (!node || node.nodeType !== 1) continue;
      const tag = (node.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'button' || tag === 'select' || tag === 'textarea' || tag === 'a') return true;
      const role = node.getAttribute && node.getAttribute('role');
      if (role === 'button' || role === 'switch') return true;
      if (node.classList && (
        node.classList.contains('bchope-cal-chk') ||
        node.classList.contains('bchope-param-chk') ||
        node.classList.contains('bchope-calibravel-word') ||
        node.classList.contains('bchope-apagar-link') ||
        node.classList.contains('bchope-apagar-btn') ||
        node.classList.contains('bchope-done-link') ||
        node.classList.contains('bchope-restart-link') ||
        node.classList.contains('bchope-cancel-link') ||
        node.classList.contains('bchope-dev-tab') ||
        node.classList.contains('bchope-dev-bar')
      )) return true;
      if (node.dataset && node.dataset.bchopeGroupBound) return true;
    }
    return false;
  }

  function hasMouseReallyMovedFrom(x, y, refX, refY) {
    return (Math.abs(x - refX) >= TOOLTIP_MOVE_TOLERANCE_PX) || (Math.abs(y - refY) >= TOOLTIP_MOVE_TOLERANCE_PX);
  }

  // Sem disparo por hover! Só fecha um tip já aberto se o mouse realmente se mover para fora da linha dele.
  function handlePointerMoveForTooltip(e) {
    if (!tooltipVisible || !tooltipTargetRow) return;
    if (!hasMouseReallyMovedFrom(e.clientX, e.clientY, tooltipAnchorX, tooltipAnchorY)) return;
    const foundRow = findTooltipRowFromEvent(e);
    if (foundRow !== tooltipTargetRow) {
      hideTooltip();
    }
  }

  document.addEventListener('pointermove', handlePointerMoveForTooltip, true);
  document.addEventListener('mousemove', handlePointerMoveForTooltip, true);

  // Disparo exclusivo da dica por clique no texto/linha do item
  document.addEventListener('click', (e) => {
    const clickRow = findTooltipRowFromEvent(e);
    const elapsedSinceOpen = Date.now() - tooltipLastClickOpenAt;
    const justOpenedThisRow = elapsedSinceOpen < 350 && clickRow && clickRow === tooltipLastClickRow;

    if (isInteractiveEventTarget(e)) {
      if (justOpenedThisRow) return;
      hideTooltip();
      return;
    }

    if (!clickRow) {
      hideTooltip();
      return;
    }

    // Se já está aberto nesta mesma linha (clique subsequente intencional), fecha; caso contrário, abre
    if (tooltipVisible && tooltipTargetRow === clickRow && elapsedSinceOpen >= 350) {
      hideTooltip();
      return;
    }

    showTooltipNow(clickRow, e.clientX, e.clientY);
  }, true);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideTooltip();
  }, true);

  // Escuta APENAS rolagem real da janela principal (ignora auto-scroll dos logs do ESPHome)
  window.addEventListener('scroll', () => {
    const sx = window.scrollX || 0;
    const sy = window.scrollY || 0;
    if (Math.abs(sx - lastWindowScrollX) >= 2 || Math.abs(sy - lastWindowScrollY) >= 2) {
      lastWindowScrollX = sx;
      lastWindowScrollY = sy;
      hideTooltip();
    }
  }, false);

  window.addEventListener('blur', hideTooltip);
  window.addEventListener('focus', () => {
    applyAll();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hideTooltip();
    } else {
      applyAll();
      if (activeSseInstance && (activeSseInstance.readyState === 2 || (Date.now() - lastSseActivityMs) > 28000)) {
        triggerSafeSseRecovery();
      }
    }
  });

  // Última largura válida medida de um corpo de grupo visível (usada quando um grupo está retraído)
  let lastKnownBodyMetrics = null;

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
      saveUiState();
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

  function isNavLinkElement(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.dataset && (el.dataset.bchopeGroupBound || el.dataset.bchopeNavParam || el.dataset.bchopeCalNavKey)) return true;
    if (el.classList && (el.classList.contains('bchope-calibravel-word') || el.classList.contains('bchope-calibravel-tag'))) return true;
    return false;
  }

  function applyRemoteLockInRoot(root) {
    if (!isRemoteAccess || !root) return;

    const controls = root.querySelectorAll('button, input, select, textarea, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]');
    controls.forEach(el => {
      if (isNavLinkElement(el) || el.closest('.bchope-dev-bar')) return;
      freezeElement(el, false);
    });

    const rows = root.querySelectorAll('tr, .entity-row');
    rows.forEach(row => {
      const txt = cleanText(row);
      if (ALL_GROUPS.includes(txt) || row.closest('.bchope-dev-bar')) return;
      const hasNav = !!row.querySelector('.bchope-calibravel-word, [data-bchope-cal-nav-key]');
      const rowCtrls = Array.from(row.querySelectorAll('button, input, select, textarea, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]'))
        .filter(c => !isNavLinkElement(c));
      if (rowCtrls.length > 0) {
        if (!hasNav) {
          freezeElement(row, true);
          row.querySelectorAll('*').forEach(child => {
            if (!isNavLinkElement(child)) freezeElement(child, false);
          });
        } else {
          // Mantém o link de navegação clicável congelando apenas os controles de escrita/acionamento
          rowCtrls.forEach(c => freezeElement(c, false));
        }
      }
    });
  }

  function findGroupBody(titleEl) {
    let header = titleEl;
    const targetName = cleanText(titleEl);
    while (header.parentElement && cleanText(header.parentElement) === targetName) {
      header = header.parentElement;
    }

    // Se o cabeçalho ficou dentro de uma <tr> (e não subiu para <thead>), trata como tabela em linhas (rows)
    const tr = (header.tagName === 'TR') ? header : header.closest('tr');
    if (tr) {
      return { type: 'rows', header: tr, body: null };
    }

    let sib = header.nextElementSibling;
    if (
      sib &&
      !ALL_GROUPS.includes(cleanText(sib)) &&
      !sib.classList.contains('bchope-dev-bar') &&
      !sib.classList.contains('bchope-top-sticky')
    ) {
      return { type: 'container', header, body: sib };
    }

    return { type: 'none', header, body: null };
  }

  function getDirectChildren(parent) {
    return parent ? Array.from(parent.children || []) : [];
  }

  function getParentSkippingSticky(node) {
    let p = node ? node.parentNode : null;
    if (p && p.nodeType === 1 && p.classList && p.classList.contains('bchope-top-sticky')) {
      p = p.parentNode;
    }
    return p;
  }

  function getAncestorsChain(node) {
    const out = [];
    let cur = node;
    while (cur) {
      out.push(cur);
      cur = cur.parentNode;
    }
    return out;
  }

  // Encontra o ancestral comum mais próximo de todos os grupos (Element ou ShadowRoot), ignorando .bchope-top-sticky
  function findCommonGroupParent(groups) {
    const valid = (groups || []).filter(g => g && g.info && g.info.header);
    if (!valid.length) return null;
    if (valid.length === 1) {
      return getParentSkippingSticky(valid[0].info.header);
    }
    let common = getAncestorsChain(getParentSkippingSticky(valid[0].info.header));
    for (let i = 1; i < valid.length; i++) {
      const ancSet = new Set(getAncestorsChain(getParentSkippingSticky(valid[i].info.header)));
      common = common.filter(n => ancSet.has(n));
    }
    for (const n of common) {
      if (n && n.nodeType === 1 && n.classList && n.classList.contains('bchope-top-sticky')) continue;
      return n;
    }
    return common[0] || null;
  }

  // Retorna os nós de topo do grupo sob commonParent (ou wrapper):
  // - Layout plano (header + body filhos diretos): [header, body]
  // - Layout com card envolvendo header + body: [card]
  function getGroupTopNodes(info, commonParent, wrapper) {
    if (!info || !info.header || !commonParent) return [];
    const hp = info.header.parentNode;
    if (hp === commonParent || (wrapper && hp === wrapper)) {
      const nodes = [info.header];
      if (info.body && (info.body.parentNode === commonParent || (wrapper && info.body.parentNode === wrapper))) {
        nodes.push(info.body);
      }
      return nodes;
    }
    let cur = info.header;
    while (cur && cur.parentNode && cur.parentNode !== commonParent && cur.parentNode !== wrapper) {
      cur = cur.parentNode;
    }
    if (cur && (cur.parentNode === commonParent || (wrapper && cur.parentNode === wrapper))) {
      return [cur];
    }
    return [info.header, ...(info.body ? [info.body] : [])];
  }

  // Reordena nós filhos em sequência exata (sem bug de anchor e sem reflow se já estiverem na ordem)
  function reorderChildrenSequence(parent, desiredNodes, pinToTop) {
    if (!parent || !desiredNodes || !desiredNodes.length) return;
    const seen = new Set();
    const valid = [];
    desiredNodes.forEach(n => {
      if (n && !seen.has(n)) {
        seen.add(n);
        valid.push(n);
      }
    });
    if (!valid.length) return;

    const curChildren = getDirectChildren(parent);
    let inOrder = true;
    if (pinToTop) {
      if (curChildren.length < valid.length) {
        inOrder = false;
      } else {
        for (let i = 0; i < valid.length; i++) {
          if (curChildren[i] !== valid[i]) {
            inOrder = false;
            break;
          }
        }
      }
    } else {
      const present = curChildren.filter(ch => seen.has(ch));
      if (present.length !== valid.length) {
        inOrder = false;
      } else {
        for (let i = 0; i < valid.length; i++) {
          if (present[i] !== valid[i]) {
            inOrder = false;
            break;
          }
        }
      }
    }

    if (!inOrder) {
      let prev = null;
      valid.forEach(node => {
        if (!prev) {
          if (parent.firstElementChild !== node) {
            parent.insertBefore(node, parent.firstChild);
          }
        } else if (node.parentNode !== parent || prev.nextElementSibling !== node) {
          parent.insertBefore(node, prev.nextSibling);
        }
        prev = node;
      });
    }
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
        if (info.body.dataset && info.body.dataset.bchopeSensors2Col === '1') {
          if (info.body.style.display === 'none') {
            info.body.style.setProperty('display', 'grid', 'important');
          }
        } else {
          info.body.style.removeProperty('display');
        }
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
    if (!el.dataset || el.dataset.bchopeCompacted !== '1') {
      const tag = (el.tagName || '').toLowerCase();
      if (tag === 'input') {
        if (el.classList && el.classList.contains('bchope-param-chk')) return;
        const isNumBox = (el.type === 'number') || (el.type === 'text' && (el.hasAttribute('min') || el.hasAttribute('max')));
        el.style.setProperty('height', isNumBox ? '23px' : '20px', 'important');
        el.style.setProperty('min-height', isNumBox ? '23px' : '20px', 'important');
        el.style.setProperty('max-height', isNumBox ? '24px' : '22px', 'important');
        el.style.setProperty('padding-top', '0', 'important');
        el.style.setProperty('padding-bottom', '0', 'important');
        el.style.setProperty('margin-top', '0', 'important');
        el.style.setProperty('margin-bottom', '0', 'important');
        el.style.setProperty('line-height', isNumBox ? '21px' : '20px', 'important');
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
      if (el.dataset) el.dataset.bchopeCompacted = '1';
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
      if (el.classList && (el.classList.contains('bchope-cal-date') || el.classList.contains('bchope-caret') || el.classList.contains('bchope-calibravel-tag') || el.classList.contains('bchope-calibravel-word') || el.classList.contains('bchope-informar-u') || el.classList.contains('bchope-done-link') || el.classList.contains('bchope-restart-link') || el.classList.contains('bchope-cancel-link') || el.classList.contains('bchope-op-timer') || el.classList.contains('bchope-eol-cfg-hi') || el.classList.contains('bchope-apagar-tag') || el.classList.contains('bchope-apagar-link') || el.classList.contains('bchope-apagar-btn') || el.classList.contains('bchope-param-chk') || el.classList.contains('bchope-param-ok'))) return;
      compactInnerControl(el);
    });
    // Também compacta custom elements filhos que possuam shadowRoot (ex: esp-switch, esp-number, esp-button)
    Array.from(row.querySelectorAll('*')).forEach(el => {
      if (el.shadowRoot) compactInnerControl(el);
    });
  }

  // Troca os tamanhos de fonte entre o valor atual (<input>) e os limites mín/máx dos parâmetros numéricos:
  // o valor atual assume o tamanho maior (com destaque) e os limites mínimo/máximo assumem o tamanho menor.
  function swapNumericParamFontSizes(row) {
    if (!row || row.nodeType !== 1) return;
    const cells = Array.from(row.children || []);
    const ctrlCell = cells.length >= 2 ? cells[cells.length - 1] : row;
    if (!ctrlCell) return;

    const numInputs = [];
    const visitedScopes = new Set();

    function scanForNumInputs(node, scopeRoot) {
      if (!node || !node.querySelectorAll) return;
      node.querySelectorAll('input').forEach(inp => {
        if (inp.classList && inp.classList.contains('bchope-cal-chk')) return;
        const t = (inp.type || '').toLowerCase();
        const isNum = (t === 'number') || (t === 'text' && (inp.hasAttribute('min') || inp.hasAttribute('max') || inp.hasAttribute('step')));
        if (isNum) {
          numInputs.push({ input: inp, scope: scopeRoot });
        }
      });
      node.querySelectorAll('*').forEach(el => {
        if (el.shadowRoot) {
          scanForNumInputs(el.shadowRoot, el.shadowRoot);
        }
      });
    }

    scanForNumInputs(ctrlCell, ctrlCell);
    if (!numInputs.length) return;

    numInputs.forEach(({ input, scope }) => {
      // Captura os tamanhos originais apenas uma vez (evita alternância a cada ciclo de 300ms)
      let origInputFs = parseFloat(input.dataset.bchopeOrigInputFs || '');
      let origLimitFs = parseFloat(input.dataset.bchopeOrigLimitFs || '');

      if (!(origInputFs > 0) || !(origLimitFs > 0)) {
        origInputFs = parseFloat(getComputedStyle(input).fontSize) || 12;

        // Procura o tamanho original dos rótulos de limites (elementos com dígitos dentro do escopo, fora do <input>)
        let maxLimitFs = 0;
        const measureScope = (sc) => {
          if (!sc || !sc.querySelectorAll) return;
          sc.querySelectorAll('*').forEach(el => {
            if (el === input || el.contains(input)) return;
            const tg = (el.tagName || '').toLowerCase();
            if (tg === 'style' || tg === 'script' || tg === 'svg' || tg === 'button') return;
            const txt = (el.textContent || '').trim();
            if (txt && /\d/.test(txt)) {
              const fs = parseFloat(getComputedStyle(el).fontSize) || 0;
              if (fs > maxLimitFs) maxLimitFs = fs;
            }
          });
        };
        measureScope(scope);
        if (scope !== ctrlCell) measureScope(ctrlCell);

        if (!(maxLimitFs > 0)) {
          const refEl = (input.parentElement && input.parentElement !== row) ? input.parentElement : ctrlCell;
          maxLimitFs = parseFloat(getComputedStyle(refEl).fontSize) || 14;
        }
        origLimitFs = maxLimitFs;

        input.dataset.bchopeOrigInputFs = String(origInputFs);
        input.dataset.bchopeOrigLimitFs = String(origLimitFs);
      }

      // Captura largura original do <input> quando estiver visível
      if (!input.dataset.bchopeOrigInputW) {
        const r = input.getBoundingClientRect();
        if (r && r.width > 20) {
          input.dataset.bchopeOrigInputW = String(Math.round(r.width));
        }
      }

      // Troca direta quando os limites já são claramente maiores (>= 2px); senão garante contraste limpo
      let targetInputFs;
      let targetLimitFs;
      if ((origLimitFs - origInputFs) >= 2.0) {
        targetInputFs = origLimitFs;
        targetLimitFs = origInputFs;
      } else {
        const hi = Math.max(origLimitFs, origInputFs);
        const lo = Math.min(origLimitFs, origInputFs);
        targetInputFs = Math.min(16, Math.round((hi + 1.5) * 10) / 10);
        targetLimitFs = Math.max(10, Math.round((lo - 2.0) * 10) / 10);
      }

      const limitOpacity = isRemoteAccess ? '0.38' : '0.72';

      // Aplica o tamanho menor aos limites (contêineres herdam para text nodes puros; opacidade apenas em folhas sem <input>)
      const styleLimitsInScope = (sc) => {
        if (!sc || visitedScopes.has(sc)) return;
        visitedScopes.add(sc);
        if (sc.nodeType === 1) {
          sc.style.setProperty('font-size', `${targetLimitFs}px`, 'important');
          sc.style.setProperty('font-weight', '400', 'important');
        }
        if (!sc.querySelectorAll) return;
        sc.querySelectorAll('*').forEach(el => {
          if (el === input) return;
          const tg = (el.tagName || '').toLowerCase();
          if (tg === 'style' || tg === 'script' || tg === 'svg' || tg === 'button') return;
          el.style.setProperty('font-size', `${targetLimitFs}px`, 'important');
          el.style.setProperty('font-weight', '400', 'important');
          if (!el.contains(input)) {
            el.style.setProperty('opacity', limitOpacity, 'important');
          }
        });
      };

      styleLimitsInScope(scope);
      if (scope !== ctrlCell) styleLimitsInScope(ctrlCell);

      // Aplica o tamanho maior e destaque ao valor atual no <input>
      input.style.setProperty('font-size', `${targetInputFs}px`, 'important');
      input.style.setProperty('font-weight', '600', 'important');
      input.style.setProperty('height', '23px', 'important');
      input.style.setProperty('min-height', '23px', 'important');
      input.style.setProperty('max-height', '24px', 'important');
      input.style.setProperty('line-height', '21px', 'important');
      input.style.setProperty('padding-left', '4px', 'important');
      input.style.setProperty('padding-right', '4px', 'important');
      input.style.setProperty('box-sizing', 'border-box', 'important');
      if (!isRemoteAccess) {
        input.style.setProperty('opacity', '1', 'important');
      }

      // Garante largura horizontal confortável para o valor maior não cortar dígitos
      const origW = parseFloat(input.dataset.bchopeOrigInputW || '0') || 0;
      const scale = (origInputFs > 0) ? (targetInputFs / origInputFs) : 1;
      if (origW > 20 && scale > 1.05) {
        const scaledW = Math.min(104, Math.max(68, Math.ceil(origW * scale)));
        input.style.setProperty('min-width', `${scaledW}px`, 'important');
      } else {
        input.style.setProperty('min-width', '5.2em', 'important');
      }
      input.dataset.bchopeNumValSwapped = '1';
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

  let _bchopeMeasureCtx = null;
  function measureTextPx(text, refEl) {
    if (!text) return 0;
    try {
      if (!_bchopeMeasureCtx) {
        const c = document.createElement('canvas');
        _bchopeMeasureCtx = c.getContext('2d');
      }
      if (_bchopeMeasureCtx) {
        const cs = refEl ? getComputedStyle(refEl) : null;
        const fontStr = (cs && cs.font && cs.font.trim())
          ? cs.font
          : `${(cs && cs.fontWeight) || '400'} ${(cs && cs.fontSize) || '14px'} ${(cs && cs.fontFamily) || 'sans-serif'}`;
        _bchopeMeasureCtx.font = fontStr;
        return _bchopeMeasureCtx.measureText(text).width;
      }
    } catch (e) {}
    return text.length * 7.8;
  }

  function measureValueCellPx(valCell, isTempRow) {
    if (!valCell) return isTempRow ? 62 : 34;
    const rawTxt = normalizeSpaces(valCell.textContent || '');
    const txtW = rawTxt ? measureTextPx(rawTxt, valCell) : 0;
    let floorW = isTempRow
      ? measureTextPx('100.0 °C', valCell)
      : Math.max(measureTextPx('OFF', valCell), 28);

    let visualW = 0;
    const scanVisual = (node) => {
      if (!node || !node.querySelectorAll) return;
      node.querySelectorAll('svg, img, input, button, [role="switch"], [class*="switch"], [class*="badge"], [class*="icon"], [class*="check"]').forEach(el => {
        const r = el.getBoundingClientRect();
        if (r && r.width > 0 && r.width <= 110 && r.width > visualW) {
          visualW = r.width;
        }
      });
      node.querySelectorAll('*').forEach(el => {
        if (el.shadowRoot) scanVisual(el.shadowRoot);
      });
    };
    scanVisual(valCell);
    return Math.ceil(Math.max(txtW, floorW, visualW) + 6);
  }

  function hasVisibleIconContent(cell) {
    if (!cell) return false;
    if (cell.querySelector('svg, img, canvas')) return true;
    const txt = cleanText(cell);
    return txt.length > 0;
  }

  function captureNativeRowMetrics(row, refEstadoIndentPx) {
    if (!row || row.dataset.bchopeSensorsMetricsCaptured === '1') return;
    const cells = Array.from(row.children || []);
    if (cells.length < 2) return;
    const rowRect = row.getBoundingClientRect();
    if (!rowRect || rowRect.width <= 50) return;

    const labelCell = cells.length >= 3 ? cells[1] : cells[0];
    const lblRect = labelCell.getBoundingClientRect();
    const csRow = getComputedStyle(row);
    const padL = parseFloat(csRow.paddingLeft) || 0;
    const padR = parseFloat(csRow.paddingRight) || 0;
    let totalIndent = (lblRect && lblRect.left >= rowRect.left)
      ? Math.round(lblRect.left - rowRect.left)
      : 0;
    if (totalIndent <= 0 && refEstadoIndentPx > 0) {
      totalIndent = refEstadoIndentPx;
    }
    const iconTrack = (cells.length >= 3)
      ? Math.max(0, Math.round(totalIndent - padL))
      : 0;

    row.dataset.bchopeOrigPadLeft = String(Math.round(padL));
    row.dataset.bchopeOrigPadRight = String(Math.round(padR));
    row.dataset.bchopeOrigTotalIndent = String(totalIndent);
    row.dataset.bchopeOrigIconTrack = String(iconTrack);
    row.dataset.bchopeSensorsMetricsCaptured = '1';
  }

  function clearSensorsRowStyles(row) {
    if (!row) return;
    delete row.dataset.bchopeSensorsCol;
    row.style.removeProperty('grid-column');
    row.style.removeProperty('grid-row');
    row.style.removeProperty('min-width');
    row.style.removeProperty('width');
    row.style.removeProperty('border-left');
    row.style.removeProperty('padding-left');
    row.style.removeProperty('padding-right');
    row.style.removeProperty('margin-left');
    row.style.removeProperty('column-gap');
    row.style.removeProperty('gap');
    row.style.removeProperty('grid-template-columns');
    if (row.dataset.bchopeSensorsFlex === '1') {
      delete row.dataset.bchopeSensorsFlex;
      row.style.removeProperty('display');
      row.style.removeProperty('align-items');
      row.style.removeProperty('justify-content');
      row.style.removeProperty('flex-wrap');
    }
    Array.from(row.children || []).forEach(cell => {
      if (cell.dataset && cell.dataset.bchopeSensorsHiddenIcon === '1') {
        delete cell.dataset.bchopeSensorsHiddenIcon;
        cell.style.removeProperty('display');
      }
      cell.style.removeProperty('flex');
      cell.style.removeProperty('width');
      cell.style.removeProperty('min-width');
      cell.style.removeProperty('max-width');
      cell.style.removeProperty('overflow');
      cell.style.removeProperty('text-overflow');
      cell.style.removeProperty('white-space');
      cell.style.removeProperty('padding-left');
      cell.style.removeProperty('padding-right');
      cell.style.removeProperty('margin-left');
      cell.style.removeProperty('margin-right');
      cell.style.removeProperty('justify-self');
      cell.style.removeProperty('text-align');
      Array.from(cell.children || []).forEach(ch => {
        if (ch.dataset && ch.dataset.bchopeSensorsLabelInner === '1') {
          delete ch.dataset.bchopeSensorsLabelInner;
          ch.style.removeProperty('overflow');
          ch.style.removeProperty('text-overflow');
          ch.style.removeProperty('max-width');
          ch.style.removeProperty('white-space');
        }
      });
    });
  }

  function measureFirstTextLeftX(el) {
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

  // Layout otimizado de "1. Estado": mantém mensagens alinhadas à direita, mas libera a área de valor
  // o máximo possível para a esquerda até ~6 caracteres de distância do fim de "Processo ou Ciclo".
  function applyEstadoLayout(info) {
    if (!info || !info.body) return;
    const allRows = Array.from(info.body.querySelectorAll('tr, .entity-row'));
    if (!allRows.length) return;

    const procRow = allRows.find(r => getRowLabelOnlyText(r).startsWith('Processo ou Ciclo')) || allRows[0];
    const procCells = Array.from(procRow.children || []);
    const procLblCell = procCells.length >= 3 ? procCells[1] : (procCells[0] || procRow);

    // Captura a indentação esquerda nativa de "Processo ou Ciclo" uma única vez (antes do override)
    let textIndentPx = parseFloat(info.body.dataset.bchopeEstadoTextIndent || '');
    if (!(textIndentPx > 0)) {
      const rr = procRow.getBoundingClientRect();
      const tx = measureFirstTextLeftX(procLblCell);
      if (rr && rr.width > 50 && tx !== null && tx >= rr.left) {
        textIndentPx = Math.round(tx - rr.left);
        info.body.dataset.bchopeEstadoTextIndent = String(textIndentPx);
      } else {
        textIndentPx = 44;
      }
    }

    const chPx = Math.max(7, measureTextPx('0', procLblCell));
    const procTextW = Math.ceil(measureTextPx('Processo ou Ciclo', procLblCell)) + 2;
    const gap6ChPx = Math.ceil(6 * chPx);

    allRows.forEach(row => {
      const cells = Array.from(row.children || []);
      if (cells.length < 2) return;
      const hasIconSlot = cells.length >= 3;
      const iconCell = hasIconSlot ? cells[0] : null;
      const labelCell = hasIconSlot ? cells[1] : cells[0];
      const valCell = cells[cells.length - 1];

      row.style.setProperty('display', 'flex', 'important');
      row.style.setProperty('align-items', 'center', 'important');
      row.style.setProperty('justify-content', 'flex-start', 'important');
      row.style.setProperty('flex-wrap', 'nowrap', 'important');
      row.style.setProperty('column-gap', '0', 'important');
      row.style.setProperty('gap', '0', 'important');
      row.style.setProperty('width', '100%', 'important');
      row.style.setProperty('min-width', '0', 'important');
      row.style.setProperty('box-sizing', 'border-box', 'important');

      let padL = textIndentPx;
      if (iconCell) {
        if (!hasVisibleIconContent(iconCell)) {
          iconCell.style.setProperty('display', 'none', 'important');
        } else {
          iconCell.style.removeProperty('display');
          iconCell.style.setProperty('flex', '0 0 auto', 'important');
          iconCell.style.setProperty('padding-left', '0', 'important');
          iconCell.style.setProperty('padding-right', '4px', 'important');
          iconCell.style.setProperty('margin-left', '0', 'important');
          iconCell.style.setProperty('margin-right', '0', 'important');
          const ir = iconCell.getBoundingClientRect();
          if (ir && ir.width > 0 && ir.width < padL) padL = Math.max(0, Math.round(padL - ir.width));
        }
      }
      row.style.setProperty('padding-left', `${padL}px`, 'important');
      row.style.setProperty('margin-left', '0', 'important');

      labelCell.style.setProperty('flex', `0 0 ${procTextW}px`, 'important');
      labelCell.style.setProperty('width', `${procTextW}px`, 'important');
      labelCell.style.setProperty('min-width', `${procTextW}px`, 'important');
      labelCell.style.setProperty('max-width', `${procTextW}px`, 'important');
      labelCell.style.setProperty('padding-left', '0', 'important');
      labelCell.style.setProperty('padding-right', '0', 'important');
      labelCell.style.setProperty('margin-left', '0', 'important');
      labelCell.style.setProperty('margin-right', `${gap6ChPx}px`, 'important');
      labelCell.style.setProperty('text-align', 'left', 'important');
      labelCell.style.setProperty('white-space', 'nowrap', 'important');
      labelCell.style.setProperty('overflow', 'visible', 'important');

      if (valCell && valCell !== labelCell) {
        valCell.style.setProperty('display', 'flex', 'important');
        valCell.style.setProperty('flex-direction', 'row', 'important');
        valCell.style.setProperty('flex-wrap', 'nowrap', 'important');
        valCell.style.setProperty('align-items', 'center', 'important');
        valCell.style.setProperty('justify-content', 'flex-end', 'important');
        valCell.style.setProperty('flex', '1 1 auto', 'important');
        valCell.style.setProperty('min-width', '0', 'important');
        valCell.style.setProperty('max-width', 'none', 'important');
        valCell.style.setProperty('width', 'auto', 'important');
        valCell.style.setProperty('margin-left', '0', 'important');
        valCell.style.setProperty('padding-left', '0', 'important');
        valCell.style.setProperty('text-align', 'right', 'important');
        valCell.style.setProperty('white-space', 'nowrap', 'important');
        valCell.style.setProperty('overflow', 'hidden', 'important');
        valCell.style.setProperty('text-overflow', 'ellipsis', 'important');

        Array.from(valCell.children || []).forEach(ch => {
          if (ch.nodeType !== 1) return;
          if (ch.classList && (ch.classList.contains('bchope-op-timer') || ch.classList.contains('bchope-done-link') || ch.classList.contains('bchope-restart-link') || ch.classList.contains('bchope-cancel-link'))) {
            ch.style.setProperty('flex', '0 0 auto', 'important');
            ch.style.setProperty('white-space', 'nowrap', 'important');
          } else {
            ch.style.setProperty('flex', '0 1 auto', 'important');
            ch.style.setProperty('min-width', '0', 'important');
            ch.style.setProperty('max-width', 'none', 'important');
            ch.style.setProperty('white-space', 'nowrap', 'important');
            ch.style.setProperty('overflow', 'hidden', 'important');
            ch.style.setProperty('text-overflow', 'ellipsis', 'important');
          }
        });
      }
    });
  }

  function applySingleColUnclippedRow(row, targetIndentPx) {
    const cells = Array.from(row.children || []);
    if (cells.length < 2) return;
    const hasIconSlot = cells.length >= 3;
    const iconCell = hasIconSlot ? cells[0] : null;
    const labelCell = hasIconSlot ? cells[1] : cells[0];
    const valCell = cells[cells.length - 1];

    row.dataset.bchopeSensorsFlex = '1';
    row.style.setProperty('display', 'flex', 'important');
    row.style.setProperty('align-items', 'center', 'important');
    row.style.setProperty('justify-content', 'space-between', 'important');
    row.style.setProperty('flex-wrap', 'nowrap', 'important');
    row.style.setProperty('column-gap', '0', 'important');
    row.style.setProperty('gap', '0', 'important');
    row.style.setProperty('width', '100%', 'important');
    row.style.setProperty('min-width', '0', 'important');
    row.style.setProperty('box-sizing', 'border-box', 'important');

    let padL = Math.max(0, targetIndentPx || 0);
    if (iconCell) {
      if (!hasVisibleIconContent(iconCell)) {
        iconCell.dataset.bchopeSensorsHiddenIcon = '1';
        iconCell.style.setProperty('display', 'none', 'important');
      } else {
        if (iconCell.dataset && iconCell.dataset.bchopeSensorsHiddenIcon === '1') {
          delete iconCell.dataset.bchopeSensorsHiddenIcon;
          iconCell.style.removeProperty('display');
        }
        iconCell.style.setProperty('flex', '0 0 auto', 'important');
        iconCell.style.setProperty('width', 'auto', 'important');
        iconCell.style.setProperty('min-width', '0', 'important');
        iconCell.style.setProperty('padding-left', '0', 'important');
        iconCell.style.setProperty('padding-right', '4px', 'important');
        iconCell.style.setProperty('margin-left', '0', 'important');
        iconCell.style.setProperty('margin-right', '0', 'important');
        const ir = iconCell.getBoundingClientRect();
        if (ir && ir.width > 0 && ir.width < padL) padL = Math.max(0, Math.round(padL - ir.width));
      }
    }
    row.style.setProperty('padding-left', `${padL}px`, 'important');
    row.style.setProperty('margin-left', '0', 'important');

    labelCell.style.setProperty('flex', '1 1 auto', 'important');
    labelCell.style.setProperty('min-width', '0', 'important');
    labelCell.style.setProperty('max-width', 'none', 'important');
    labelCell.style.setProperty('width', 'auto', 'important');
    labelCell.style.setProperty('padding-left', '0', 'important');
    labelCell.style.setProperty('margin-left', '0', 'important');
    labelCell.style.setProperty('overflow', 'visible', 'important');
    labelCell.style.setProperty('text-overflow', 'clip', 'important');
    labelCell.style.setProperty('white-space', 'nowrap', 'important');
    labelCell.style.setProperty('text-align', 'left', 'important');
    Array.from(labelCell.children || []).forEach(ch => {
      if (ch.nodeType === 1) {
        ch.dataset.bchopeSensorsLabelInner = '1';
        ch.style.setProperty('overflow', 'visible', 'important');
        ch.style.setProperty('text-overflow', 'clip', 'important');
        ch.style.setProperty('max-width', 'none', 'important');
        ch.style.setProperty('white-space', 'nowrap', 'important');
      }
    });

    valCell.style.setProperty('flex', '0 0 auto', 'important');
    valCell.style.setProperty('width', 'auto', 'important');
    valCell.style.setProperty('min-width', '0', 'important');
    valCell.style.setProperty('max-width', 'none', 'important');
    valCell.style.setProperty('margin-left', 'auto', 'important');
    valCell.style.setProperty('padding-left', '2ch', 'important');
    valCell.style.setProperty('padding-right', '0', 'important');
    valCell.style.setProperty('white-space', 'nowrap', 'important');
    valCell.style.setProperty('text-align', 'right', 'important');
    valCell.style.setProperty('overflow', 'visible', 'important');
  }

  function applySensorsTwoColumnLayout(info, ownMetrics, refEstadoInfo) {
    if (!info || !info.body) return;
    const allRows = Array.from(info.body.querySelectorAll('tr, .entity-row'));
    if (!allRows.length) return;

    const rowContainer = allRows[0].parentElement;
    if (!rowContainer) return;
    const directRows = allRows.filter(r => r.parentElement === rowContainer);
    if (!directRows.length) return;

    const parentTable = (rowContainer.tagName === 'TBODY' || rowContainer.tagName === 'THEAD')
      ? rowContainer.closest('table')
      : null;

    // Mede a coordenada X real do primeiro caractere de "Processo ou Ciclo" em "1. Estado"
    // para alinhar a 1ª coluna de "2. Sensores & Feedback" pixel-a-pixel com "1. Estado"
    let estadoTextLeftX = null;
    let refEstadoIndentPx = 0;
    if (refEstadoInfo && refEstadoInfo.body) {
      const estRows = Array.from(refEstadoInfo.body.querySelectorAll('tr, .entity-row'));
      const estRow = estRows.find(r => getRowLabelOnlyText(r).startsWith('Processo ou Ciclo')) || estRows[0];
      if (estRow) {
        const estCells = Array.from(estRow.children || []);
        if (estCells.length >= 2) {
          const estLbl = estCells.length >= 3 ? estCells[1] : estCells[0];
          const er = estRow.getBoundingClientRect();
          const tx = measureFirstTextLeftX(estLbl);
          if (tx !== null) estadoTextLeftX = tx;
          if (er && er.width > 50 && tx !== null && tx >= er.left) {
            refEstadoIndentPx = Math.round(tx - er.left);
          }
        }
      }
      if (!(refEstadoIndentPx > 0)) {
        refEstadoIndentPx = parseFloat(refEstadoInfo.body.dataset.bchopeEstadoTextIndent || '0') || 0;
      }
    }

    // Captura métricas nativas antes de qualquer override
    directRows.forEach(r => captureNativeRowMetrics(r, refEstadoIndentPx));

    // Classifica por categoria: Coluna 1 = Sensores, Coluna 2 = Feedback
    const leftItems = [];
    const rightItems = [];
    const extraItems = [];

    directRows.forEach((row, domIdx) => {
      const lbl = getRowLabelOnlyText(row);
      const raw = normalizeSpaces(cleanText(row));
      const lIdx = SENSORS_COL_LEFT.findIndex(k => lbl === normalizeSpaces(k) || raw.startsWith(normalizeSpaces(k)));
      if (lIdx !== -1) {
        leftItems.push({ row, order: lIdx, lbl });
        return;
      }
      const rIdx = SENSORS_COL_RIGHT.findIndex(k => lbl === normalizeSpaces(k) || raw.startsWith(normalizeSpaces(k)));
      if (rIdx !== -1) {
        rightItems.push({ row, order: rIdx, lbl });
        return;
      }
      extraItems.push({ row, order: 100 + domIdx, lbl });
    });

    leftItems.sort((a, b) => a.order - b.order);
    rightItems.sort((a, b) => a.order - b.order);
    extraItems.forEach(item => {
      if (rightItems.length < leftItems.length) rightItems.push(item);
      else leftItems.push(item);
    });

    // Calcula largura exata necessária (em px reais) para zero cortes + >= 2ch entre label e valor
    const sampleRow = directRows[0];
    const sampleCells = Array.from(sampleRow.children || []);
    const sampleLblCell = sampleCells.length >= 3 ? sampleCells[1] : (sampleCells[0] || sampleRow);
    const chPx = Math.max(7, measureTextPx('0', sampleLblCell));
    const gap2ChPx = Math.ceil(2 * chPx);
    const indent3ChPx = Math.ceil(3 * chPx);
    const col1RightPadPx = 12;

    const origPadR = parseFloat(sampleRow.dataset.bchopeOrigPadRight || '8') || 8;
    const origTotalIndent = parseFloat(sampleRow.dataset.bchopeOrigTotalIndent || '0') || refEstadoIndentPx || 0;
    const contRectNow = rowContainer.getBoundingClientRect();
    let col1TargetIndentPx = refEstadoIndentPx || origTotalIndent;
    if (estadoTextLeftX !== null && contRectNow && contRectNow.width > 50 && estadoTextLeftX >= contRectNow.left) {
      col1TargetIndentPx = Math.round(estadoTextLeftX - contRectNow.left);
    }

    let col1MinW = 0;
    leftItems.forEach(({ row, lbl }) => {
      const cells = Array.from(row.children || []);
      const lblCell = cells.length >= 3 ? cells[1] : (cells[0] || row);
      const valCell = cells.length >= 2 ? cells[cells.length - 1] : null;
      const isTemp = lbl.toLowerCase().includes('temperatura');
      const lblW = Math.ceil(measureTextPx(lbl, lblCell)) + 4;
      const valW = measureValueCellPx(valCell, isTemp);
      const needW = Math.ceil(col1TargetIndentPx + lblW + gap2ChPx + valW + col1RightPadPx);
      if (needW > col1MinW) col1MinW = needW;
    });

    let col2MinW = 0;
    rightItems.forEach(({ row, lbl }) => {
      const cells = Array.from(row.children || []);
      const iconCell = cells.length >= 3 ? cells[0] : null;
      const lblCell = cells.length >= 3 ? cells[1] : (cells[0] || row);
      const valCell = cells.length >= 2 ? cells[cells.length - 1] : null;
      const hasIcon = hasVisibleIconContent(iconCell);
      let iconExtra = 0;
      if (hasIcon && iconCell) {
        const ir = iconCell.getBoundingClientRect();
        iconExtra = Math.ceil((ir && ir.width > 0 && ir.width <= 32 ? ir.width : 18) + 4);
      }
      const lblW = Math.ceil(measureTextPx(lbl, lblCell)) + 4;
      const valW = measureValueCellPx(valCell, false);
      const needW = Math.ceil(indent3ChPx + iconExtra + lblW + gap2ChPx + valW + origPadR + 2);
      if (needW > col2MinW) col2MinW = needW;
    });

    const minTotalTwoColW = col1MinW + col2MinW + 2;

    const bodyRect = info.body.getBoundingClientRect();
    const contRect = rowContainer.getBoundingClientRect();
    const availW = Math.max(
      (bodyRect && bodyRect.width > 50) ? bodyRect.width : 0,
      (contRect && contRect.width > 50) ? contRect.width : 0,
      (ownMetrics && ownMetrics.width > 50) ? ownMetrics.width : 0
    );

    const wasTwoCol = (rowContainer.dataset.bchopeSensors2Col === '1');
    const threshold = wasTwoCol ? (minTotalTwoColW - SENSORS_TWO_COL_HYSTERESIS_PX) : minTotalTwoColW;
    const useTwoCols = (availW >= threshold) && (leftItems.length >= 1) && (rightItems.length >= 1);

    if (!useTwoCols) {
      if (wasTwoCol) {
        delete rowContainer.dataset.bchopeSensors2Col;
        rowContainer.style.removeProperty('display');
        rowContainer.style.removeProperty('grid-template-columns');
        rowContainer.style.removeProperty('column-gap');
        rowContainer.style.removeProperty('row-gap');
        if (rowContainer !== info.body) {
          rowContainer.style.removeProperty('width');
          rowContainer.style.removeProperty('box-sizing');
        }
        if (parentTable && parentTable.dataset.bchopeSensorsTable === '1') {
          delete parentTable.dataset.bchopeSensorsTable;
          parentTable.style.removeProperty('display');
          parentTable.style.removeProperty('width');
        }
        directRows.forEach(clearSensorsRowStyles);
      }
      // Mesmo em 1 coluna (telas estreitas), alinha com "1. Estado", maximiza o label e mantém folga >= 2ch
      directRows.forEach(row => applySingleColUnclippedRow(row, col1TargetIndentPx));
      return;
    }

    if (parentTable) {
      parentTable.dataset.bchopeSensorsTable = '1';
      parentTable.style.setProperty('display', 'block', 'important');
      parentTable.style.setProperty('width', '100%', 'important');
    }

    // Distribui o espaço excedente: garante 100% do mínimo sem corte em ambas e amplia o espaço da coluna direita
    // (aproveitando a vantagem da indentação reduzida de 3ch na 2ª coluna)
    const extraW = Math.max(0, Math.floor(availW - minTotalTwoColW));
    const col1FinalW = col1MinW + Math.floor(extraW * 0.42);

    rowContainer.dataset.bchopeSensors2Col = '1';
    rowContainer.style.setProperty('display', 'grid', 'important');
    rowContainer.style.setProperty('grid-template-columns', `${col1FinalW}px minmax(${col2MinW}px, 1fr)`, 'important');
    rowContainer.style.setProperty('column-gap', '0', 'important');
    rowContainer.style.setProperty('row-gap', '0', 'important');
    rowContainer.style.setProperty('width', '100%', 'important');
    rowContainer.style.setProperty('box-sizing', 'border-box', 'important');

    const placeRow = (row, colNum, rowNum) => {
      const cells = Array.from(row.children || []);
      const hasIconSlot = cells.length >= 3;
      const iconCell = hasIconSlot ? cells[0] : null;
      const labelCell = hasIconSlot ? cells[1] : (cells[0] || row);
      const valCell = cells.length >= 2 ? cells[cells.length - 1] : null;

      row.dataset.bchopeSensorsCol = String(colNum);
      row.dataset.bchopeSensorsFlex = '1';
      row.style.setProperty('grid-column', String(colNum), 'important');
      row.style.setProperty('grid-row', String(rowNum), 'important');
      row.style.setProperty('display', 'flex', 'important');
      row.style.setProperty('align-items', 'center', 'important');
      row.style.setProperty('justify-content', 'space-between', 'important');
      row.style.setProperty('flex-wrap', 'nowrap', 'important');
      row.style.setProperty('column-gap', '0', 'important');
      row.style.setProperty('gap', '0', 'important');
      row.style.setProperty('min-width', '0', 'important');
      row.style.setProperty('width', '100%', 'important');
      row.style.setProperty('box-sizing', 'border-box', 'important');

      if (colNum === 1) {
        // 1ª coluna: alinhada pixel-a-pixel com o início dos rótulos de "1. Estado"
        row.style.removeProperty('border-left');
        row.style.setProperty('margin-left', '0', 'important');
        row.style.setProperty('padding-right', `${col1RightPadPx}px`, 'important');

        let padL = Math.max(0, col1TargetIndentPx);
        if (iconCell) {
          if (!hasVisibleIconContent(iconCell)) {
            iconCell.dataset.bchopeSensorsHiddenIcon = '1';
            iconCell.style.setProperty('display', 'none', 'important');
          } else {
            if (iconCell.dataset && iconCell.dataset.bchopeSensorsHiddenIcon === '1') {
              delete iconCell.dataset.bchopeSensorsHiddenIcon;
              iconCell.style.removeProperty('display');
            }
            iconCell.style.setProperty('flex', '0 0 auto', 'important');
            iconCell.style.setProperty('width', 'auto', 'important');
            iconCell.style.setProperty('min-width', '0', 'important');
            iconCell.style.setProperty('padding-left', '0', 'important');
            iconCell.style.setProperty('padding-right', '4px', 'important');
            iconCell.style.setProperty('margin-left', '0', 'important');
            iconCell.style.setProperty('margin-right', '0', 'important');
            const ir = iconCell.getBoundingClientRect();
            if (ir && ir.width > 0 && ir.width < padL) padL = Math.max(0, Math.round(padL - ir.width));
          }
        }
        row.style.setProperty('padding-left', `${padL}px`, 'important');
        labelCell.style.setProperty('padding-left', '0', 'important');
        labelCell.style.setProperty('margin-left', '0', 'important');
      } else {
        // 2ª coluna: indentação de exatamente 3 caracteres a partir do limite esquerdo da coluna
        row.style.setProperty('border-left', '1px solid rgba(255, 255, 255, 0.14)', 'important');
        row.style.setProperty('padding-left', '3ch', 'important');
        row.style.setProperty('margin-left', '0', 'important');
        row.style.removeProperty('padding-right');

        if (iconCell) {
          if (!hasVisibleIconContent(iconCell)) {
            iconCell.dataset.bchopeSensorsHiddenIcon = '1';
            iconCell.style.setProperty('display', 'none', 'important');
          } else {
            if (iconCell.dataset && iconCell.dataset.bchopeSensorsHiddenIcon === '1') {
              delete iconCell.dataset.bchopeSensorsHiddenIcon;
              iconCell.style.removeProperty('display');
            }
            iconCell.style.setProperty('flex', '0 0 auto', 'important');
            iconCell.style.setProperty('width', 'auto', 'important');
            iconCell.style.setProperty('min-width', '0', 'important');
            iconCell.style.setProperty('padding-left', '0', 'important');
            iconCell.style.setProperty('padding-right', '4px', 'important');
            iconCell.style.setProperty('margin-left', '0', 'important');
            iconCell.style.setProperty('margin-right', '0', 'important');
          }
        }
        labelCell.style.setProperty('padding-left', '0', 'important');
        labelCell.style.setProperty('margin-left', '0', 'important');
      }

      // Dá o maior espaço possível para o label sem nenhum corte
      labelCell.style.setProperty('flex', '1 1 auto', 'important');
      labelCell.style.setProperty('min-width', '0', 'important');
      labelCell.style.setProperty('max-width', 'none', 'important');
      labelCell.style.setProperty('width', 'auto', 'important');
      labelCell.style.setProperty('overflow', 'visible', 'important');
      labelCell.style.setProperty('text-overflow', 'clip', 'important');
      labelCell.style.setProperty('white-space', 'nowrap', 'important');
      labelCell.style.setProperty('text-align', 'left', 'important');
      Array.from(labelCell.children || []).forEach(ch => {
        if (ch.nodeType === 1) {
          ch.dataset.bchopeSensorsLabelInner = '1';
          ch.style.setProperty('overflow', 'visible', 'important');
          ch.style.setProperty('text-overflow', 'clip', 'important');
          ch.style.setProperty('max-width', 'none', 'important');
          ch.style.setProperty('white-space', 'nowrap', 'important');
        }
      });

      // Valor (temperatura / checklist) colado à direita com distância mínima de 2 caracteres do label
      if (valCell && valCell !== labelCell) {
        valCell.style.setProperty('flex', '0 0 auto', 'important');
        valCell.style.setProperty('width', 'auto', 'important');
        valCell.style.setProperty('min-width', '0', 'important');
        valCell.style.setProperty('max-width', 'none', 'important');
        valCell.style.setProperty('margin-left', 'auto', 'important');
        valCell.style.setProperty('padding-left', '2ch', 'important');
        valCell.style.setProperty('padding-right', '0', 'important');
        valCell.style.setProperty('white-space', 'nowrap', 'important');
        valCell.style.setProperty('text-align', 'right', 'important');
        valCell.style.setProperty('overflow', 'visible', 'important');
      }
    };

    leftItems.forEach((item, idx) => placeRow(item.row, 1, idx + 1));
    rightItems.forEach((item, idx) => placeRow(item.row, 2, idx + 1));
  }

  function applyFixedTopGroups(fixedList, allFoundGroups, refMetrics) {
    if (!fixedList || !fixedList.length) return;

    // Ordena na ordem exata de FIXED_GROUPS ("1. Estado" seguido de "2. Sensores & Feedback")
    fixedList.sort((a, b) => FIXED_GROUPS.indexOf(a.name) - FIXED_GROUPS.indexOf(b.name));

    const first = fixedList[0];
    const commonParent = findCommonGroupParent(allFoundGroups && allFoundGroups.length ? allFoundGroups : fixedList);
    if (!commonParent) return;

    const GAP_PX = '24px';
    const bgRefEl = (commonParent.nodeType === 1) ? (commonParent.parentElement || commonParent) : (commonParent.host || document.body);
    const pageBg = getOpaquePageBg(bgRefEl);
    const dividerLine = 'rgba(128, 128, 128, 0.35)';

    if (first.info.type === 'container') {
      // Localiza ou cria um único wrapper .bchope-top-sticky diretamente sob commonParent (suporta Element e ShadowRoot)
      let existingWrappers = getDirectChildren(commonParent).filter(c => c.classList && c.classList.contains('bchope-top-sticky'));
      let wrapper = existingWrappers[0] || null;
      // Remove eventuais wrappers duplicados criados anteriormente em cards internos
      if (commonParent.querySelectorAll) {
        Array.from(commonParent.querySelectorAll('.bchope-top-sticky')).forEach(w => {
          if (w !== wrapper) {
            while (w.firstChild) {
              if (w.parentNode) w.parentNode.insertBefore(w.firstChild, w);
              else break;
            }
            w.remove();
          }
        });
      }
      if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.className = 'bchope-top-sticky';
      }

      // Garante que o bloco fixo (1. Estado + 2. Sensores & Feedback) esteja SEMPRE no topo absoluto do container
      if (wrapper.parentNode !== commonParent || commonParent.firstElementChild !== wrapper) {
        commonParent.insertBefore(wrapper, commonParent.firstChild);
      }

      // Monta a sequência exata de nós na ordem numérica (1. Estado primeiro, 2. Sensores & Feedback abaixo)
      const desiredNodes = [];
      fixedList.forEach(({ info }) => {
        const nodes = getGroupTopNodes(info, commonParent, wrapper);
        nodes.forEach(n => desiredNodes.push(n));
      });

      reorderChildrenSequence(wrapper, desiredNodes, true);

      // Reforça ordem visual via CSS flex column + order (imune a qualquer grid/flex externo)
      wrapper.style.setProperty('display', 'flex', 'important');
      wrapper.style.setProperty('flex-direction', 'column', 'important');
      wrapper.style.setProperty('order', '-1000', 'important');
      desiredNodes.forEach((n, idx) => {
        if (n && n.style) {
          n.style.setProperty('order', String(idx + 1), 'important');
          n.style.setProperty('width', '100%', 'important');
          n.style.setProperty('box-sizing', 'border-box', 'important');
        }
      });

      fixedList.forEach(({ name, el, info }, grpIdx) => {
        const isCollapsibleFixed = COLLAPSIBLE_FIXED_GROUPS.has(name);
        const isOpen = isCollapsibleFixed ? (groupOpen[name] !== false) : true;

        if (isCollapsibleFixed) {
          updateCaret(el, isOpen);
          bindClick(info.header, name);
          if (info.header !== el) bindClick(el, name);
        } else {
          info.header.style.setProperty('cursor', 'default', 'important');
        }
        setGroupVisibility(info, isOpen, false);

        const ownMetrics = (isOpen ? measureBodyMetrics(info.body) : null) || refMetrics;
        if (ownMetrics) lastKnownBodyMetrics = ownMetrics;

        info.header.style.setProperty('display', 'block', 'important');
        info.header.style.setProperty('background-color', pageBg, 'important');
        compactFixedHeader(info.header, el);
        if (grpIdx > 0) {
          info.header.style.setProperty('margin-top', '4px', 'important');
        } else {
          info.header.style.setProperty('margin-top', '0', 'important');
        }
        syncBarWidthToBody(info.header, el, ownMetrics);

        if (info.body && isOpen) {
          info.body.style.setProperty('background-color', pageBg, 'important');
          info.body.style.setProperty('padding-top', '0', 'important');
          info.body.style.setProperty('padding-bottom', '2px', 'important');
          info.body.style.setProperty('margin-top', '0', 'important');
          info.body.style.setProperty('margin-bottom', '2px', 'important');
          info.body.querySelectorAll('tr, .entity-row').forEach(compactFixedRow);
          if (name === '1. Estado') {
            applyEstadoLayout(info);
          } else if (name === SENSORS_GROUP_NAME) {
            const estEntry = fixedList.find(g => g.name === '1. Estado');
            applySensorsTwoColumnLayout(info, ownMetrics, estEntry ? estEntry.info : null);
          }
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
      const tableParent = first.info.header.parentNode;
      const allOrderedGroupRows = [];
      const allFixedRows = [];

      fixedList.forEach(({ name, el, info }) => {
        const isCollapsibleFixed = COLLAPSIBLE_FIXED_GROUPS.has(name);
        const isOpen = isCollapsibleFixed ? (groupOpen[name] !== false) : true;

        if (isCollapsibleFixed) {
          updateCaret(el, isOpen);
          bindClick(info.header, name);
          if (info.header !== el) bindClick(el, name);
        } else {
          info.header.style.setProperty('cursor', 'default', 'important');
        }
        setGroupVisibility(info, isOpen, false);
        syncTableHeaderRow(info.header);
        compactFixedHeader(info.header, el);
        allOrderedGroupRows.push(info.header);
        allFixedRows.push(info.header);

        let next = info.header.nextElementSibling;
        while (next && !ALL_GROUPS.includes(cleanText(next)) && !next.classList.contains('bchope-dev-bar')) {
          allOrderedGroupRows.push(next);
          if (isOpen) {
            compactFixedRow(next);
            allFixedRows.push(next);
          } else {
            next.classList.remove('bchope-top-sticky-row');
          }
          next = next.nextElementSibling;
        }
      });

      // Garante que as linhas dos grupos fixos estejam no topo absoluto da tabela na ordem exata (1. Estado -> 2. Sensores)
      if (tableParent && allOrderedGroupRows.length) {
        reorderChildrenSequence(tableParent, allOrderedGroupRows, true);
      }

      let offsetTop = 0;
      allFixedRows.forEach((row, idx) => {
        const isLast = (idx === allFixedRows.length - 1);
        const z = String(999 - idx);
        row.classList.add('bchope-top-sticky-row');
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
            cell.style.removeProperty('padding-bottom');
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

  // Garante que TODOS os grupos na página sigam rigorosamente a numeração 1 -> 2 -> 3. Manutenção -> 4..10
  function enforceAllGroupsNumericalOrder(foundGroups) {
    if (!foundGroups || !foundGroups.length) return;

    const containerGroups = foundGroups.filter(g => g.info && g.info.type === 'container');
    if (containerGroups.length) {
      const commonParent = findCommonGroupParent(containerGroups);
      if (!commonParent) return;

      const directChildren = getDirectChildren(commonParent);
      const wrapper = directChildren.find(c => c.classList && c.classList.contains('bchope-top-sticky')) || null;
      const devBar = directChildren.find(c => c.classList && c.classList.contains('bchope-dev-bar')) || null;

      const desiredSeq = [];
      if (wrapper) desiredSeq.push(wrapper);

      if (devBar) desiredSeq.push(devBar);

      const devGroups = containerGroups
        .filter(g => DEV_TABS.includes(g.name))
        .sort((a, b) => DEV_TABS.indexOf(a.name) - DEV_TABS.indexOf(b.name));
      const visibleTabs = getVisibleDevTabs();
      devGroups.forEach(g => {
        const nodes = getGroupTopNodes(g.info, commonParent, wrapper);
        const showThisTab = visibleTabs.includes(g.name) && devExpanded && (devActiveTab === g.name);
        nodes.forEach(n => {
          if (n !== wrapper) {
            // Em layout de card por grupo, oculta o card inteiro da aba inativa para evitar espaço vazio
            if (n !== g.info.header && n !== g.info.body) {
              if (!showThisTab) n.style.setProperty('display', 'none', 'important');
              else n.style.removeProperty('display');
            }
            desiredSeq.push(n);
          }
        });
      });

      const otherGroups = containerGroups
        .filter(g => COLLAPSIBLE_GROUPS.includes(g.name))
        .sort((a, b) => COLLAPSIBLE_GROUPS.indexOf(a.name) - COLLAPSIBLE_GROUPS.indexOf(b.name));
      otherGroups.forEach(g => {
        const nodes = getGroupTopNodes(g.info, commonParent, wrapper);
        nodes.forEach(n => {
          if (n !== wrapper) desiredSeq.push(n);
        });
      });

      if (desiredSeq.length >= 2) {
        reorderChildrenSequence(commonParent, desiredSeq, true);
        desiredSeq.forEach((node, idx) => {
          if (node && node.style) {
            node.style.setProperty('order', String(idx === 0 && node === wrapper ? -1000 : (idx + 1)), 'important');
          }
        });
      }
      return;
    }

    // Modo tabela (rows): reordena todas as linhas de todos os grupos (1 -> 2 -> 3 -> 4..10)
    const rowGroups = foundGroups.filter(g => g.info && g.info.type === 'rows');
    if (rowGroups.length >= 2) {
      const tableParent = rowGroups[0].info.header.parentNode;
      if (!tableParent) return;
      const devBar = getDirectChildren(tableParent).find(c => c.classList && c.classList.contains('bchope-dev-bar')) || null;
      const collectRows = (g) => {
        const rows = [g.info.header];
        let next = g.info.header.nextElementSibling;
        while (next && !ALL_GROUPS.includes(cleanText(next)) && !next.classList.contains('bchope-dev-bar')) {
          rows.push(next);
          next = next.nextElementSibling;
        }
        return rows;
      };
      const seq = [];
      const fixedG = rowGroups.filter(g => FIXED_GROUPS.includes(g.name)).sort((a, b) => FIXED_GROUPS.indexOf(a.name) - FIXED_GROUPS.indexOf(b.name));
      fixedG.forEach(g => seq.push(...collectRows(g)));
      if (devBar) seq.push(devBar);
      const devG = rowGroups.filter(g => DEV_TABS.includes(g.name)).sort((a, b) => DEV_TABS.indexOf(a.name) - DEV_TABS.indexOf(b.name));
      devG.forEach(g => seq.push(...collectRows(g)));
      const otherG = rowGroups.filter(g => COLLAPSIBLE_GROUPS.includes(g.name)).sort((a, b) => COLLAPSIBLE_GROUPS.indexOf(a.name) - COLLAPSIBLE_GROUPS.indexOf(b.name));
      otherG.forEach(g => seq.push(...collectRows(g)));
      if (seq.length) {
        reorderChildrenSequence(tableParent, seq, true);
      }
    }
  }

  function ensureDevBar(root, firstDevInfo, allFoundGroups, refMetrics, refHeaderStyle) {
    if (!firstDevInfo || !firstDevInfo.header) return;
    const commonParent = (firstDevInfo.type === 'container')
      ? (findCommonGroupParent(allFoundGroups) || firstDevInfo.header.parentNode)
      : firstDevInfo.header.parentNode;
    if (!commonParent) return;

    const wrapper = getDirectChildren(commonParent).find(c => c.classList && c.classList.contains('bchope-top-sticky')) || null;
    const anchorNode = (firstDevInfo.type === 'container')
      ? (getGroupTopNodes(firstDevInfo, commonParent, wrapper)[0] || firstDevInfo.header)
      : firstDevInfo.header;
    let bar = getDirectChildren(commonParent).find(c => c.classList && c.classList.contains('bchope-dev-bar')) || null;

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
          } else if (isTabVisible(label)) {
            devActiveTab = label;
            devExpanded = true;
          }
          saveUiState();
          applyAll();
        });

        container.appendChild(btn);
      });

      commonParent.insertBefore(bar, anchorNode && anchorNode.parentNode === commonParent ? anchorNode : null);
    } else if (bar.parentNode !== commonParent || (anchorNode && anchorNode.parentNode === commonParent && !(bar.compareDocumentPosition(anchorNode) & Node.DOCUMENT_POSITION_FOLLOWING))) {
      commonParent.insertBefore(bar, anchorNode && anchorNode.parentNode === commonParent ? anchorNode : null);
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

    // Garante aba ativa válida dentro das abas permitidas no modo/acesso atual
    const visibleTabs = getVisibleDevTabs();
    if (!visibleTabs.includes(devActiveTab)) {
      devActiveTab = visibleTabs[0] || 'Calibração';
    }
    bar.style.removeProperty('display');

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
        if (!visibleTabs.includes(tab)) {
          btn.style.setProperty('display', 'none', 'important');
          return;
        }
        btn.style.setProperty('display', 'inline-flex', 'important');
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
      const isDesligarTudo = rowTxt.includes('Desligar Tudo');
      const targetWord = isDesligarTudo ? 'Desligar' : (isResetAll ? 'Restaurar' : 'Clique');

      const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT);
      let tn;
      let changed = false;
      while ((tn = walker.nextNode())) {
        if (tn.nodeValue && /^\s*(press|clique|restaurar|desligar)\s*$/i.test(tn.nodeValue)) {
          if (tn.nodeValue.trim() !== targetWord) {
            tn.nodeValue = targetWord;
            changed = true;
          }
        }
      }
      if (changed || /^\s*(clique|restaurar|desligar)\s*$/i.test(btn.textContent || '')) {
        btn.style.setProperty('text-transform', 'none', 'important');
      }
      if (isResetAll) {
        btn.title = 'Restaura apenas os Grupos 6 a 10, medições empíricas e calibrações (EOL/Doméstica), preservando as dimensões físicas e constantes da guia Firmeware.';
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
      const EOL_INFO_SUBS = ['↳ fluxo de água para descarte parou', '↳ válvula parou', '↳ misturador desacoplou'];
      const isEolInfoSub = EOL_INFO_SUBS.some(k => rawText.includes(k));
      const isEolConfigRow = row.dataset.bchopeEolCfg === '1' || rawText.includes('Configuração [EOL]') || (txt.startsWith('Configuração') && txt.includes('By-Pass'));
      const isCalConfigRow = !isEolConfigRow && (row.dataset.bchopeCalCfg === '1' || (txt.startsWith('Configuração') && txt.includes('Com Serpentina')));
      if (isEolConfigRow) {
        row.dataset.bchopeEolCfg = '1';
        stripTagFromRowText(row, '[EOL]');
      } else if (isCalConfigRow) {
        row.dataset.bchopeCalCfg = '1';
      }
      const isConfigInfoRow = isEolConfigRow || isCalConfigRow;
      if (isEolInfoSub && rawText.includes('[Cal]')) {
        row.dataset.bchopeCalInfoSub = '1';
        stripTagFromRowText(row, '[Cal]');
      }
      const isEolInfoHeader = (txt === 'Informar' || rawText.includes('Informar [Cal]') || row.dataset.bchopeCalInfoHdr === '1');
      if (rawText.includes('Informar [Cal]') || row.dataset.bchopeCalInfoHdr === '1') {
        row.dataset.bchopeCalInfoHdr = '1';
        stripTagFromRowText(row, '[Cal]');
      }
      const normRawClean = normalizeSpaces(rawText.replace(/✓/g, ''));
      const matchedCalParam = (!isReset && !isTempo && !isEolInfoSub)
        ? ALL_CAL_PARAM_KEYS_NORM.find(k => {
            if (rawText.includes('↳ ')) return normRawClean.includes(k.norm);
            if (row.dataset.bchopeCalParamRow === '1') return normRawClean.includes(k.norm);
            return false;
          })
        : null;
      const isStatusSub = !!matchedCalParam;
      if (isStatusSub) {
        row.dataset.bchopeCalParamRow = '1';
        row.dataset.bchopeCalParamKey = matchedCalParam.raw;
        // Remove o caractere "↳" à esquerda para ser substituído pelo checkbox na etapa de UI da calibração
        const wArrow = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
        let tArr;
        while ((tArr = wArrow.nextNode())) {
          if (tArr.nodeValue && tArr.nodeValue.includes('↳')) {
            tArr.nodeValue = tArr.nodeValue.replace(/^\s*↳\s*/, '');
          }
        }
      } else if (row.dataset.bchopeCalParamRow === '1') {
        delete row.dataset.bchopeCalParamRow;
        delete row.dataset.bchopeCalParamKey;
        const oldChk = row.querySelector('.bchope-param-chk');
        if (oldChk) oldChk.remove();
        const oldOk = row.querySelector('.bchope-param-ok');
        if (oldOk) oldOk.remove();
      }
      const isDesligarTudo = txt.startsWith('Desligar Tudo');
      const isAutoCalCmd = txt.startsWith('Auto-Calibrar');
      const prevRow = row.previousElementSibling;
      const prevRowTxt = prevRow ? cleanText(prevRow) : '';
      const isAfterUltimaCal = !!(prevRow && (
        prevRow.dataset.bchopeFwUltima === '1' ||
        prevRow.dataset.bchopeEolUltima === '1' ||
        prevRow.dataset.bchopeCalUltima === '1' ||
        prevRowTxt.startsWith('Última Atualização') ||
        prevRowTxt.startsWith('Última Calibração')
      ));
      const isAfterDesligarTudo = prevRowTxt.startsWith('Desligar Tudo');
      const isFwReadonlyStart = txt.startsWith('Volume Trecho Torneira');

      // Aplica a mesma altura uniforme dos grupos 1 e 2 em todos os grupos,
      // com separação visual idêntica abaixo de "Desligar Tudo" (Testes), abaixo de "Última Atualização" / "Última Calibração" (Firmeware, EOL e Calibração),
      // acima de "Auto-Calibrar" (EOL e Calibração) e entre físicas editáveis e teóricas informativas em Firmeware
      if (isAutoCalCmd || isAfterUltimaCal || isAfterDesligarTudo || isFwReadonlyStart) {
        applyUniformRowHeight(row, 8);
        row.style.setProperty('margin-top', '10px', 'important');
        row.style.setProperty('border-top', '1px solid rgba(255,255,255,0.12)', 'important');
        row.style.setProperty('padding-top', '8px', 'important');
      } else {
        applyUniformRowHeight(row, 0);
        if (txt.startsWith('Última Atualização') || txt.startsWith('Última Calibração') || isConfigInfoRow) {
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

      swapNumericParamFontSizes(row);

      if (isDesligarTudo) {
        row.style.setProperty('color', COLOR_CAL_AUTO, 'important');
        row.style.setProperty('font-weight', '600', 'important');
        Array.from(row.children).forEach(cell => {
          cell.style.setProperty('color', COLOR_CAL_AUTO, 'important');
          cell.style.setProperty('font-weight', '600', 'important');
        });
        const styleEmergencyBtn = (b) => {
          b.style.setProperty('color', COLOR_CAL_AUTO, 'important');
          b.style.setProperty('border', `1px solid ${COLOR_CAL_AUTO}`, 'important');
          b.style.setProperty('background', 'rgba(255, 213, 79, 0.14)', 'important');
          b.style.setProperty('font-weight', '600', 'important');
          b.style.setProperty('border-radius', '4px', 'important');
          b.style.setProperty('padding', '0 10px', 'important');
        };
        row.querySelectorAll('button, [role="button"], .btn').forEach(styleEmergencyBtn);
        Array.from(row.querySelectorAll('*')).forEach(el => {
          if (el.shadowRoot) el.shadowRoot.querySelectorAll('button, [role="button"], .btn').forEach(styleEmergencyBtn);
        });
      }

      if (isAutoCalCmd) {
        // Inicia "Auto-Calibrar" (EOL e Calibração) com o botão/switch à esquerda (16px),
        // alinhado aos checkboxes dos parâmetros abaixo, antes do rótulo (usando flex order, imune ao Lit)
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('flex-direction', 'row', 'important');
        row.style.setProperty('justify-content', 'flex-start', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '16px', 'important');
        row.style.setProperty('padding-right', '8px', 'important');
        row.style.setProperty('gap', '0', 'important');
        row.style.setProperty('column-gap', '0', 'important');

        const cells = Array.from(row.children);
        const labelIdx = cells.length >= 3 ? 1 : 0;
        const ctrlIdx = cells.length >= 2 ? (cells.length - 1) : -1;
        cells.forEach((cell, idx) => {
          if (idx === ctrlIdx) {
            cell.style.setProperty('order', '1', 'important');
            cell.style.setProperty('display', 'inline-flex', 'important');
            cell.style.setProperty('align-items', 'center', 'important');
            cell.style.setProperty('justify-content', 'flex-start', 'important');
            cell.style.setProperty('flex', '0 0 auto', 'important');
            cell.style.setProperty('width', 'auto', 'important');
            cell.style.setProperty('min-width', '0', 'important');
            cell.style.setProperty('margin-left', '0', 'important');
            cell.style.setProperty('margin-right', '10px', 'important');
            cell.style.setProperty('padding-left', '0', 'important');
            cell.style.setProperty('padding-right', '0', 'important');
            cell.style.setProperty('text-align', 'left', 'important');
            Array.from(cell.children || []).forEach(ch => {
              if (ch.nodeType === 1) {
                ch.style.setProperty('margin-left', '0', 'important');
                ch.style.setProperty('padding-left', '0', 'important');
                ch.style.setProperty('justify-content', 'flex-start', 'important');
                if (ch.shadowRoot) {
                  ch.shadowRoot.querySelectorAll('div, label, span, .switch, .control').forEach(inner => {
                    inner.style.setProperty('margin-left', '0', 'important');
                    inner.style.setProperty('padding-left', '0', 'important');
                    inner.style.setProperty('justify-content', 'flex-start', 'important');
                  });
                }
              }
            });
          } else if (idx === labelIdx) {
            cell.style.setProperty('order', '2', 'important');
            cell.style.setProperty('display', 'inline-flex', 'important');
            cell.style.setProperty('align-items', 'center', 'important');
            cell.style.setProperty('flex', '0 1 auto', 'important');
            cell.style.setProperty('width', 'auto', 'important');
            cell.style.setProperty('min-width', '0', 'important');
            cell.style.setProperty('max-width', 'none', 'important');
            cell.style.setProperty('margin-left', '0', 'important');
            cell.style.setProperty('padding-left', '0', 'important');
            cell.style.setProperty('text-align', 'left', 'important');
            cell.style.setProperty('white-space', 'nowrap', 'important');
            cell.style.setProperty('overflow', 'visible', 'important');
          } else {
            cell.style.setProperty('display', 'none', 'important');
          }
        });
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

      if (isConfigInfoRow) {
        // Mesmo layout de "Última Calibração": "Configuração" (sem ":") à esquerda e valor amarelo justificado à direita
        const cells = Array.from(row.children);
        if (cells.length >= 2) {
          const valCell = cells[cells.length - 1];
          valCell.style.removeProperty('display');
          valCell.style.setProperty('color', COLOR_CAL_AUTO, 'important');
          valCell.style.setProperty('font-weight', '500', 'important');
          valCell.style.setProperty('text-align', 'right', 'important');
          valCell.style.setProperty('white-space', 'nowrap', 'important');
          valCell.style.setProperty('overflow', 'visible', 'important');
          valCell.style.setProperty('text-overflow', 'clip', 'important');
          valCell.style.setProperty('max-width', 'none', 'important');
          valCell.querySelectorAll('*').forEach(ch => {
            ch.style.setProperty('color', COLOR_CAL_AUTO, 'important');
            ch.style.setProperty('font-weight', '500', 'important');
          });
        }
      } else if (isEolInfoHeader) {
        // Cabeçalho informativo "Informar" na aba EOL (sem coluna de estado à direita)
        const cells = Array.from(row.children);
        cells.forEach((cell, idx) => {
          const cText = (cell.textContent || '').trim();
          if (idx === cells.length - 1 && cells.length >= 2 && (cText === '' || cText === 'unknown' || cText === '—')) {
            cell.style.setProperty('display', 'none', 'important');
          } else if (cText.length > 0) {
            cell.style.setProperty('overflow', 'visible', 'important');
            cell.style.setProperty('text-overflow', 'clip', 'important');
            cell.style.setProperty('max-width', 'none', 'important');
            cell.style.setProperty('white-space', 'pre', 'important');
          }
        });
      }

      if (isEolInfoSub) {
        // Mesmo formato e indentação (88px + "↳") dos subitens dos grupos de parâmetros (grupos 6..10), puramente informativo
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'flex-start', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '88px', 'important');
        row.style.setProperty('gap', '0', 'important');
        row.style.setProperty('cursor', 'default', 'important');

        const cells = Array.from(row.children);
        cells.forEach(cell => {
          const cText = (cell.textContent || '').trim();
          if (cText.includes('↳')) {
            cell.style.setProperty('display', 'inline-flex', 'important');
            cell.style.setProperty('align-items', 'center', 'important');
            cell.style.setProperty('flex', '0 0 auto', 'important');
            cell.style.setProperty('width', 'auto', 'important');
            cell.style.setProperty('min-width', '0', 'important');
            cell.style.setProperty('max-width', 'none', 'important');
            cell.style.setProperty('overflow', 'visible', 'important');
            cell.style.setProperty('text-overflow', 'clip', 'important');
            cell.style.setProperty('text-align', 'left', 'important');
            cell.style.setProperty('white-space', 'nowrap', 'important');
            cell.style.setProperty('margin-left', '0', 'important');
            cell.style.setProperty('padding-left', '0', 'important');
            cell.style.setProperty('cursor', 'default', 'important');
          } else {
            cell.style.setProperty('display', 'none', 'important');
          }
        });
      } else if (isReset) {
        // Remove visualmente a tag única "[R01]".."[R53]" e qualquer "*" residual no rótulo "↳ Restaurar (...)"
        const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
        let tn;
        while ((tn = walker.nextNode())) {
          if (tn.nodeValue && (/\[R\d+\]/.test(tn.nodeValue) || /\*+/.test(tn.nodeValue))) {
            tn.nodeValue = tn.nodeValue
              .replace(/\s*\[R\d+\]\s*/g, '')
              .replace(/\s*\*+\s*/g, ' ')
              .replace(/\s+\)$/, ' )')
              .replace(/\s+$/, '');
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
          const resetBlocked = isRemoteAccess || isParamsLocked;
          labelCell.style.setProperty('color', linkColor, 'important');
          labelCell.style.setProperty('opacity', resetBlocked ? '0.45' : '1', 'important');
          labelCell.style.setProperty('cursor', resetBlocked ? 'not-allowed' : 'pointer', 'important');
          labelCell.style.setProperty('user-select', 'none', 'important');
          labelCell.setAttribute('tabindex', resetBlocked ? '-1' : '0');
          if (resetBlocked) labelCell.style.removeProperty('text-decoration');

          if (!labelCell.dataset.bchopeResetClickBound && realBtn) {
            labelCell.dataset.bchopeResetClickBound = '1';
            labelCell.setAttribute('role', 'button');
            const triggerReset = (e) => {
              if (isRemoteAccess || isParamsLocked) return;
              e.preventDefault();
              e.stopPropagation();
              realBtn.click();
            };
            labelCell.addEventListener('click', triggerReset);
            labelCell.addEventListener('keydown', (e) => {
              if (e.key === 'Enter' || e.key === ' ') triggerReset(e);
            });
            labelCell.addEventListener('mouseenter', () => {
              if (!isRemoteAccess && !isParamsLocked) labelCell.style.setProperty('text-decoration', 'underline', 'important');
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
        ensureBlinkStyle(row);
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'space-between', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('padding-left', '16px', 'important');
        row.style.setProperty('padding-right', '8px', 'important');
        const cells = Array.from(row.children);
        const paramKeyNorm = normalizeSpaces(row.dataset.bchopeCalParamKey || '');
        const calDef = CAL_TO_PARAM_BY_NORM[paramKeyNorm] || null;
        const labelIdx = cells.length >= 3 ? 1 : 0;
        cells.forEach((cell, idx) => {
          cell.style.setProperty('width', 'auto', 'important');
          cell.style.setProperty('padding-left', '0', 'important');
          cell.style.setProperty('white-space', 'nowrap', 'important');
          if (idx === cells.length - 1) {
            cell.style.setProperty('margin-left', 'auto', 'important');
            cell.style.setProperty('text-align', 'right', 'important');
            cell.style.setProperty('padding-left', '8px', 'important');
          } else if (idx === labelIdx) {
            cell.style.setProperty('display', 'inline-flex', 'important');
            cell.style.setProperty('align-items', 'center', 'important');
            cell.style.setProperty('text-align', 'left', 'important');
            cell.style.setProperty('overflow', 'visible', 'important');
            if (calDef) {
              const canNav = !calDef.tab || isTabVisible(calDef.tab);
              cell.dataset.bchopeGroupBound = 'cal-to-param';
              cell.dataset.bchopeCalNavKey = calDef.calKey;
              cell.dataset.canNav = canNav ? '1' : '0';
              cell.style.setProperty('cursor', canNav ? 'pointer' : 'default', 'important');
              cell.style.setProperty('user-select', 'none', 'important');
              cell.style.setProperty('pointer-events', canNav ? 'auto' : 'none', 'important');
              if (canNav) {
                cell.setAttribute('role', 'button');
                cell.setAttribute('tabindex', '0');
              } else {
                cell.removeAttribute('role');
                cell.removeAttribute('tabindex');
              }
            } else if (cell.dataset.bchopeCalNavKey) {
              delete cell.dataset.bchopeCalNavKey;
              delete cell.dataset.canNav;
              cell.removeAttribute('role');
              cell.removeAttribute('tabindex');
              cell.style.removeProperty('cursor');
            }
          } else {
            cell.style.setProperty('display', 'none', 'important');
          }
        });
      } else if (!rawText.includes('↳') && !isCycleRow && row.dataset.bchopeCalParamRow !== '1') {
        // Em Firmeware e nos grupos 6 a 10, adiciona "  ( calibrável )" com delegação global imune ao Lit
        let anchorTextNode = null;
        let targetParent = null;
        let matchedEntry = null;
        const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
        let tn;
        while ((tn = walker.nextNode())) {
          if (tn.parentElement && (tn.parentElement.classList.contains('bchope-calibravel-tag') || tn.parentElement.classList.contains('bchope-calibravel-word'))) continue;
          const normNode = normalizeSpaces(tn.nodeValue);
          if (Object.prototype.hasOwnProperty.call(CALIBRATABLE_BY_NORM, normNode)) {
            anchorTextNode = tn;
            targetParent = tn.parentElement;
            matchedEntry = CALIBRATABLE_BY_NORM[normNode];
            break;
          }
        }
        const existingTag = row.querySelector('.bchope-calibravel-tag');
        if (anchorTextNode && targetParent && matchedEntry) {
          ensureBlinkStyle(row);
          const matchedParamName = matchedEntry.name;
          const wordColor = matchedEntry.color || restoreLinkColor;
          let anc = targetParent;
          while (anc && anc !== row) {
            anc.style.setProperty('overflow', 'visible', 'important');
            anc.style.setProperty('text-overflow', 'clip', 'important');
            anc.style.setProperty('max-width', 'none', 'important');
            anc.style.setProperty('white-space', 'nowrap', 'important');
            anc = anc.parentElement;
          }
          let tagSpan = existingTag;
          if (tagSpan && tagSpan.parentNode !== anchorTextNode.parentNode) {
            tagSpan.remove();
            tagSpan = null;
          }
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
            wordSpan.style.setProperty('user-select', 'none', 'important');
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
            const targetDef = PARAM_TO_CAL_BY_NORM[normalizeSpaces(matchedParamName)];
            const canNav = !!(targetDef && isTabVisible(targetDef.tab));
            wordSpanNow.dataset.bchopeNavParam = matchedParamName;
            wordSpanNow.dataset.canNav = canNav ? '1' : '0';
            wordSpanNow.style.setProperty('color', wordColor, 'important');
            wordSpanNow.style.setProperty('cursor', canNav ? 'pointer' : 'default', 'important');
            wordSpanNow.style.setProperty('pointer-events', canNav ? 'auto' : 'none', 'important');
            if (canNav) {
              wordSpanNow.setAttribute('role', 'button');
              wordSpanNow.setAttribute('tabindex', '0');
            } else {
              wordSpanNow.removeAttribute('role');
              wordSpanNow.removeAttribute('tabindex');
            }
          }
        } else if (existingTag) {
          // Linha reciclada pelo Lit para outro item que não é calibrável: limpa tag órfã
          existingTag.remove();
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

  function collectInteractiveControls(container) {
    const out = [];
    const sel = 'button, input, select, textarea, [role="switch"], [role="button"], [class*="switch"], [class*="button"], [class*="toggle"]';
    function walk(node) {
      if (!node || !node.querySelectorAll) return;
      node.querySelectorAll(sel).forEach(el => {
        if (el.dataset && (el.dataset.bchopeGroupBound === 'cal-nav' || el.dataset.bchopeGroupBound === 'cal-to-param')) return;
        out.push(el);
      });
      node.querySelectorAll('*').forEach(el => {
        if (el.shadowRoot) walk(el.shadowRoot);
      });
    }
    walk(container);
    return out;
  }

  function setControlInteractiveState(row, enabled, controlsOnly) {
    if (!row || isRemoteAccess) return;
    const controls = collectInteractiveControls(row);
    if (!enabled) {
      if (!controlsOnly) {
        row.style.setProperty('opacity', '0.45', 'important');
        row.style.setProperty('pointer-events', 'none', 'important');
      } else {
        row.style.removeProperty('opacity');
        row.style.removeProperty('pointer-events');
      }
      controls.forEach(el => {
        if ('disabled' in el) el.disabled = true;
        el.setAttribute('aria-disabled', 'true');
        el.style.setProperty('pointer-events', 'none', 'important');
        el.style.setProperty('cursor', 'not-allowed', 'important');
        if (controlsOnly) el.style.setProperty('opacity', '0.45', 'important');
      });
    } else {
      row.style.removeProperty('opacity');
      row.style.removeProperty('pointer-events');
      controls.forEach(el => {
        if ('disabled' in el) el.disabled = false;
        el.removeAttribute('aria-disabled');
        el.style.removeProperty('pointer-events');
        el.style.removeProperty('cursor');
        el.style.removeProperty('opacity');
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
    if (!row) return false;
    function findSelectorDeep(node, selector) {
      if (!node || !node.querySelector) return null;
      const direct = node.querySelector(selector);
      if (direct) return direct;
      const all = Array.from(node.querySelectorAll('*'));
      for (const el of all) {
        if (el.shadowRoot) {
          const inner = findSelectorDeep(el.shadowRoot, selector);
          if (inner) return inner;
        }
      }
      return null;
    }
    const target =
      findSelectorDeep(row, 'button') ||
      findSelectorDeep(row, 'input[type="checkbox"]') ||
      findSelectorDeep(row, '[role="switch"], [role="button"]');
    if (target) {
      target.click();
      return true;
    }
    return false;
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
    const labelCell = (targetRow.children.length >= 3) ? targetRow.children[1] : targetRow.children[0];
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

  function updateApagarButtonInRow(row, kind, hasCalOrSeq, canInteract) {
    if (!row) return;
    const st = apagarBtnState[kind];
    if (!st) return;
    st.row = row;

    const isFw = (kind === 'fw');

    // Remove eventual span legado caso exista de versão anterior
    const legacy = row.querySelector('.bchope-apagar-tag');
    if (legacy) legacy.remove();

    // Transição de estado:
    // - FW ("Inicializar"): confirma quando fwInitSeq > startSeq -> mostra "Inicializado ✓" por 1.8s
    // - EOL/Cal ("Apagar"): confirma quando hasCal=false -> mostra "Apagado ✓" por 1.8s
    const now = Date.now();
    if (st.phase === 'pending') {
      const confirmed = isFw ? (Number(hasCalOrSeq) > (st.startSeq || 0)) : !hasCalOrSeq;
      if (confirmed) {
        st.phase = 'done';
        st.ts = now;
        flashRowHighlight(row);
      } else if (now - st.ts > 5000) {
        st.phase = 'idle';
      }
    } else if (st.phase === 'done') {
      if (now - st.ts > 1800) {
        st.phase = 'idle';
      }
    }

    const shouldShow = isFw || !!hasCalOrSeq || st.phase === 'pending' || st.phase === 'done';
    let btn = row.querySelector('.bchope-apagar-btn');

    if (!shouldShow) {
      if (btn) btn.style.setProperty('display', 'none', 'important');
      return;
    }

    ensureBlinkStyle(row);

    if (!btn) {
      let anchorTextNode = null;
      let targetParent = null;
      const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
      let tn;
      while ((tn = walker.nextNode())) {
        if (tn.parentElement && tn.parentElement.classList.contains('bchope-apagar-btn')) continue;
        if (tn.nodeValue && (tn.nodeValue.includes('Última Atualização') || tn.nodeValue.includes('Última Calibração'))) {
          anchorTextNode = tn;
          targetParent = tn.parentElement;
          break;
        }
      }
      if (anchorTextNode && targetParent) {
        let anc = targetParent;
        while (anc && anc !== row) {
          anc.style.setProperty('overflow', 'visible', 'important');
          anc.style.setProperty('text-overflow', 'clip', 'important');
          anc.style.setProperty('max-width', 'none', 'important');
          anc.style.setProperty('white-space', 'nowrap', 'important');
          anc = anc.parentElement;
        }
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bchope-apagar-btn';
        btn.dataset.bchopeGroupBound = 'apagar-cal';
        btn.dataset.bchopeApagarKind = kind;
        btn.title = isFw
          ? 'Reset TOTAL da Flash (pós-recompilação): restaura Firmeware (dimensões físicas e constantes) + Grupos 6 a 10 + calibrações (EOL e Doméstica) para os valores do código.'
          : 'Apagar calibração desta fonte e restaurar os parâmetros envolvidos para o padrão';
        if (anchorTextNode.parentNode) {
          anchorTextNode.parentNode.insertBefore(btn, anchorTextNode.nextSibling);
        } else {
          targetParent.appendChild(btn);
        }
      }
    }

    if (!btn) return;
    btn.style.removeProperty('display');
    btn.dataset.bchopeApagarKind = kind;
    btn.dataset.phase = st.phase;

    if (st.phase === 'pending') {
      btn.textContent = isFw ? 'Inicializando...' : 'Apagando...';
      btn.disabled = true;
    } else if (st.phase === 'done') {
      btn.textContent = isFw ? 'Inicializado ✓' : 'Apagado ✓';
      btn.disabled = true;
    } else {
      btn.textContent = isFw ? 'Inicializar' : 'Apagar';
      btn.disabled = isRemoteAccess || !canInteract;
    }
  }

  function applyCalibrationUIInRoot(root) {
    if (!root) return;
    const rows = Array.from(root.querySelectorAll('tr, .entity-row'));
    if (!rows.length) return;

    let calFlags = null;
    let eolEstText = '';
    let calEstText = '';
    let fwUltimaRow = null;
    let eolUltimaRow = null;
    let calUltimaRow = null;
    let eolAutoCalRow = null;
    let calAutoCalRow = null;
    let eolFonteRow = null;
    let eolInfo1Row = null;
    let eolInfo2Row = null;
    let eolInfo3Row = null;
    let calInfo1Row = null;
    let calStatusRow = null;
    let calFonteRow = null;
    let cicloFonteRow = null;
    let cicloEnxagueRow = null;
    let cicloLavagemRow = null;
    let cicloSecagemRow = null;
    let cicloCompletoRow = null;
    let utilEsvaziarTanqueRow = null;
    let utilEsvaziarTudoRow = null;
    let utilEncherTanqueRow = null;
    let utilCircTanqueRow = null;
    let utilCircDispenserRow = null;
    let desligarTudoRow = null;
    const paramControlRows = [];

    rows.forEach(row => {
      const raw = (row.textContent || '').replace(/\s+/g, ' ').trim();
      const txt = cleanText(row);
      if (raw.startsWith('Cal UI Flags')) {
        const m = raw.match(/M:(\d)\|F:(\d)\|S:(\d)\|I1:(\d)\|EF:(\d)\|R:(\d)\|ER:(\d)\|W:(\d)(?:\|CA:(\d+))?(?:\|EC:(\d)\|CC:(\d))?(?:\|FI:(\d+))?(?:\|ES:(\d+)\|EL:(\d+)\|ED:(\d+)\|CS:(\d+)\|CL:(\d+)\|CD:(\d+))?\|ST:(\d{19,20})/);
        if (m) {
          isTestMode = (m[1] === '1');
          const caVal = (m[9] !== undefined) ? (parseInt(m[9], 10) || 0) : (m[6] === '1' ? 6 : (m[7] === '1' ? 7 : 0));
          const fwSeq = (m[12] !== undefined) ? (parseInt(m[12], 10) || 0) : 0;
          window._bchopeLastFwInitSeq = fwSeq;
          const srvEolSel = (m[13] !== undefined) ? (parseInt(m[13], 10) || 0) : 8191;
          const srvEolLock = (m[14] !== undefined) ? (parseInt(m[14], 10) || 0) : 0;
          const srvEolDone = (m[15] !== undefined) ? (parseInt(m[15], 10) || 0) : 0;
          const srvCalSel = (m[16] !== undefined) ? (parseInt(m[16], 10) || 0) : 15;
          const srvCalLock = (m[17] !== undefined) ? (parseInt(m[17], 10) || 0) : 0;
          const srvCalDone = (m[18] !== undefined) ? (parseInt(m[18], 10) || 0) : 0;
          const stStr = m[19] || '00000000000000000000';

          const nowMs = Date.now();
          let effEolSel = srvEolSel;
          if (selMaskPending.eol.ts > 0) {
            if (srvEolSel === selMaskPending.eol.mask || (nowMs - selMaskPending.eol.ts) >= 2500) {
              selMaskPending.eol.ts = 0;
            } else {
              effEolSel = (srvEolSel & srvEolLock) | (selMaskPending.eol.mask & ~srvEolLock);
            }
          }
          let effCalSel = srvCalSel;
          if (selMaskPending.cal.ts > 0) {
            if (srvCalSel === selMaskPending.cal.mask || (nowMs - selMaskPending.cal.ts) >= 2500) {
              selMaskPending.cal.ts = 0;
            } else {
              effCalSel = (srvCalSel & srvCalLock) | (selMaskPending.cal.mask & ~srvCalLock);
            }
          }

          window._bchopeEolSelMask = effEolSel;
          window._bchopeEolLockedMask = srvEolLock;
          window._bchopeCalSelMask = effCalSel;
          window._bchopeCalLockedMask = srvCalLock;

          calFlags = {
            torneira: (lastCalTorneira = (m[2] === '1')),
            serpentina: m[3] === '1',
            i1: m[4] === '1',
            eolTorneira: m[5] === '1',
            calRunning: m[6] === '1',
            eolRunning: m[7] === '1',
            waitType: parseInt(m[8], 10) || 0,
            cicloAtivo: caVal,
            eolHasCal: m[10] === '1',
            calHasCal: m[11] === '1',
            fwInitSeq: fwSeq,
            eolSelMask: effEolSel,
            eolLockedMask: srvEolLock,
            eolLastChanged: srvEolDone,
            calSelMask: effCalSel,
            calLockedMask: srvCalLock,
            calLastChanged: srvCalDone,
            st: Array.from(stStr).map(ch => parseInt(ch, 10) || 0)
          };
        }
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('EOL Sel Mask')) {
        window._bchopeEolSelMaskRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Sel Mask')) {
        window._bchopeCalSelMaskRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Ack Sem Fluxo')) {
        window._bchopeCalAck1Row = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Reiniciar Teste')) {
        window._bchopeRestartBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Continuar Teste')) {
        window._bchopeContinueBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Cancelar Tudo')) {
        window._bchopeCancelAllBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Cancelar Etapa')) {
        window._bchopeCancelStepBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('FW Inicializar Flash')) {
        window._bchopeFwInitBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('EOL Apagar Calibracao')) {
        window._bchopeEolApagarBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Apagar Calibracao')) {
        window._bchopeCalApagarBtnRow = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('EOL Ack Sem Fluxo')) {
        window._bchopeEolAck1Row = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('EOL Ack Valvula')) {
        window._bchopeEolAck2Row = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('EOL Ack Misturador')) {
        window._bchopeEolAck3Row = row;
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('EOL Tempo Estimado')) {
        const m = raw.match(/\([^)]+\)/);
        if (m) eolEstText = m[0];
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal Tempo Estimado')) {
        const m = raw.match(/\([^)]+\)/);
        if (m) calEstText = m[0];
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Última Atualização') || raw.startsWith('Última Calibração [FW]') || row.dataset.bchopeFwUltima === '1') {
        row.dataset.bchopeFwUltima = '1';
        fwUltimaRow = row;
        stripTagFromRowText(row, '[FW]');
      } else if (raw.startsWith('Última Calibração [EOL]') || row.dataset.bchopeEolUltima === '1') {
        row.dataset.bchopeEolUltima = '1';
        eolUltimaRow = row;
        stripTagFromRowText(row, '[EOL]');
      } else if (raw.startsWith('Última Calibração')) {
        row.dataset.bchopeCalUltima = '1';
        calUltimaRow = row;
      } else if (raw.startsWith('Fonte Externa [EOL]') || row.dataset.bchopeEolFonte === '1') {
        row.dataset.bchopeEolFonte = '1';
        eolFonteRow = row;
        stripTagFromRowText(row, '[EOL]');
      } else if (raw.startsWith('Auto-Calibrar [EOL]') || row.dataset.bchopeEolAutoCal === '1') {
        row.dataset.bchopeEolAutoCal = '1';
        eolAutoCalRow = row;
        window._bchopeEolAutoCalRow = row;
        stripTagFromRowText(row, '[EOL]');
      } else if (raw.startsWith('Auto-Calibrar')) {
        calAutoCalRow = row;
        window._bchopeCalAutoCalRow = row;
      } else if (raw.startsWith('Configuração [EOL]') || row.dataset.bchopeEolCfg === '1') {
        row.dataset.bchopeEolCfg = '1';
        stripTagFromRowText(row, '[EOL]');
      } else if (raw.includes('↳ fluxo de água para descarte parou')) {
        if (row.dataset.bchopeCalInfoSub === '1' || raw.includes('[Cal]')) {
          row.dataset.bchopeCalInfoSub = '1';
          calInfo1Row = row;
          stripTagFromRowText(row, '[Cal]');
        } else {
          eolInfo1Row = row;
        }
      } else if (raw.includes('↳ válvula parou')) {
        eolInfo2Row = row;
      } else if (raw.includes('↳ misturador desacoplou')) {
        eolInfo3Row = row;
      } else if (raw.startsWith('Status') && !raw.startsWith('Status &')) {
        calStatusRow = row;
      } else if (raw.startsWith('Fonte Externa [Cal]') || row.dataset.bchopeCalFonte === '1') {
        row.dataset.bchopeCalFonte = '1';
        calFonteRow = row;
        stripTagFromRowText(row, '[Cal]');
      } else if (txt.startsWith('Fonte Externa [ Balde x Torneira ]')) {
        cicloFonteRow = row;
      } else if (txt === 'Enxágue | Lavagem' || txt.startsWith('Enxágue | Lavagem (')) {
        cicloLavagemRow = row;
      } else if (txt === 'Enxágue' || txt.startsWith('Enxágue (')) {
        cicloEnxagueRow = row;
      } else if (txt === 'Secagem' || txt.startsWith('Secagem (')) {
        cicloSecagemRow = row;
      } else if (txt === 'Completo' || txt.startsWith('Completo (')) {
        cicloCompletoRow = row;
      } else if (txt.startsWith('Esvaziar Tanque & Serpentina')) {
        utilEsvaziarTudoRow = row;
      } else if (txt.startsWith('Esvaziar Tanque')) {
        utilEsvaziarTanqueRow = row;
      } else if (txt.startsWith('Encher Tanque')) {
        utilEncherTanqueRow = row;
      } else if (txt.startsWith('Circulação de Água no Tanque')) {
        utilCircTanqueRow = row;
      } else if (txt.startsWith('Circulação de Água no Dispenser')) {
        utilCircDispenserRow = row;
      } else if (txt.startsWith('Desligar Tudo')) {
        desligarTudoRow = row;
      } else if (raw.includes('Restaurar TODOS os Parâmetros') || raw.includes('↳ Restaurar (')) {
        paramControlRows.push(row);
      } else if (!txt.startsWith('Desligar Tudo') && !ALL_GROUPS.includes(txt)) {
        // Detecta linhas de edição numérica (Firmeware editáveis e Grupos 6..10), inclusive dentro de Shadow DOM
        let hasNumInput = false;
        const ctrls = collectInteractiveControls(row);
        for (const c of ctrls) {
          const t = (c.tagName || '').toLowerCase();
          if (t === 'input' && c.type !== 'checkbox' && c.type !== 'radio' && !c.classList.contains('bchope-cal-chk')) {
            hasNumInput = true;
            break;
          }
        }
        if (hasNumInput) paramControlRows.push(row);
      }
    });

    // Exibe o tempo estimado ao lado de "Auto-Calibrar" em ambas as abas (EOL e Calibração)
    attachEstBadgeToRow(eolAutoCalRow, eolEstText);
    attachEstBadgeToRow(calAutoCalRow, calEstText);

    if (!calFlags) return;

    const ca = calFlags.cicloAtivo || 0;
    const opCoreRunning = (ca >= 2 && ca <= 7);      // Ciclos (2..5), Calibração (6), EOL (7)
    const utilRunning = (ca >= 10 && ca <= 14);      // Utilidades (10..14)
    const anyOpRunning = opCoreRunning || utilRunning;
    isParamsLocked = opCoreRunning;

    const anyRunning = calFlags.calRunning || calFlags.eolRunning;
    const COLOR_UPDATED = '#81c784';   // Verde claro (sucesso)
    const COLOR_CANCELLED = '#ef9a9a'; // Vermelho claro (cancelado / timeout)
    const COLOR_IGNORED = '#647d96';   // Azul suave (ignorado)

    // Push-button "Inicializar" em Firmeware (sempre visível) e condicional "Apagar" em EOL e Calibração
    updateApagarButtonInRow(fwUltimaRow, 'fw', calFlags.fwInitSeq || 0, !anyOpRunning);
    updateApagarButtonInRow(eolUltimaRow, 'eol', !!calFlags.eolHasCal, !anyOpRunning);
    updateApagarButtonInRow(calUltimaRow, 'cal', !!calFlags.calHasCal, !anyOpRunning);

    // 1. Abas EOL e Calibração: legenda visual puramente informativa (sem botões/checkboxes) alinhada às cores dos parâmetros
    const paintInfoRow = (row, active, color) => {
      if (!row) return;
      if (!active) {
        row.style.setProperty('opacity', '0.5', 'important');
        row.style.removeProperty('color');
        row.querySelectorAll('*').forEach(ch => ch.style.removeProperty('color'));
      } else {
        row.style.setProperty('opacity', '1', 'important');
        row.style.setProperty('color', color, 'important');
        row.querySelectorAll('*').forEach(ch => ch.style.setProperty('color', color, 'important'));
      }
    };
    const eolSel = calFlags.eolSelMask ?? 8191;
    const calSel = calFlags.calSelMask ?? 15;
    paintInfoRow(eolInfo1Row, (!calFlags.eolTorneira && ((eolSel & (1 << 4)) !== 0)) || ((eolSel & (1 << 12)) !== 0), COLOR_CHK1);
    paintInfoRow(eolInfo2Row, (eolSel & 0x0F) !== 0, COLOR_CHK2);
    paintInfoRow(eolInfo3Row, (eolSel & ((1 << 7) | (1 << 8))) !== 0, COLOR_CHK3);
    paintInfoRow(calInfo1Row, (calSel & ((1 << 1) | (1 << 2) | (1 << 3))) !== 0, COLOR_CHK1);

    // 2. Destaque visual, texto clicável e links ( Reiniciar ) primeiro, ( Cancelar ) depois no item "Status"
    const cancelJustClicked = (calCancelPendingTs > 0 && (Date.now() - calCancelPendingTs) < 4000);
    const doneJustClicked = (calDonePendingTs > 0 && (Date.now() - calDonePendingTs) < 2500);
    if (!anyRunning) {
      calCancelPendingTs = 0;
      calDonePendingTs = 0;
    } else if ((calFlags.waitType || 0) !== 7) {
      calDonePendingTs = 0;
    }
    const effWt = (anyRunning && !cancelJustClicked) ? (calFlags.waitType || 0) : 0;
    window._bchopeAnyCalRunning = anyRunning;
    window._bchopeCurWaitType = effWt;
    window._bchopeIsEolRunning = calFlags.eolRunning;

    if (calStatusRow) {
      const cells = Array.from(calStatusRow.children);
      const valCell = cells.length > 1 ? cells[cells.length - 1] : calStatusRow;
      const stDisp = getComputedStyle(calStatusRow).display;
      if (stDisp.includes('grid')) {
        calStatusRow.style.setProperty('grid-template-columns', cells.length >= 3 ? 'auto auto 1fr' : 'auto 1fr', 'important');
      }
      valCell.style.setProperty('max-width', 'none', 'important');
      valCell.style.setProperty('white-space', 'nowrap', 'important');
      valCell.dataset.bchopeStatusAction = '1';

      const stText = (valCell.textContent || '').replace(/\s*\(\s*(Feito|Reiniciar|Cancelar|Cancelando\.\.\.)\s*\)/g, '').trim();
      const isActionWait = (effWt >= 1 && effWt <= 4);
      const showDone = anyRunning && !cancelJustClicked && (effWt === 7);
      const showRestart = anyRunning && !cancelJustClicked && (effWt === 1 || effWt === 2 || effWt === 3 || effWt === 6);
      const showCancel = anyRunning;

      ensureBlinkStyle(valCell);
      let doneLink = valCell.querySelector('.bchope-done-link');
      let restartLink = valCell.querySelector('.bchope-restart-link');
      let cancelLink = valCell.querySelector('.bchope-cancel-link');

      if (anyRunning) {
        const waitColor = effWt === 1 ? COLOR_CHK1 : (effWt === 2 ? COLOR_CHK2 : ((effWt === 3 || effWt === 4) ? COLOR_CHK3 : '#81d4fa'));
        valCell.style.setProperty('color', waitColor, 'important');
        valCell.style.setProperty('font-weight', isActionWait ? '600' : '400', 'important');
        valCell.style.setProperty('cursor', (isActionWait && !isRemoteAccess) ? 'pointer' : 'default', 'important');
        if (isActionWait) valCell.classList.add('bchope-blink');
        else valCell.classList.remove('bchope-blink');

        if (showDone && !isRemoteAccess) {
          if (!doneLink) {
            doneLink = document.createElement('span');
            doneLink.className = 'bchope-done-link';
            doneLink.textContent = '( Feito )';
            doneLink.dataset.bchopeGroupBound = 'cal-done';
            doneLink.style.setProperty('margin-left', '10px', 'important');
            doneLink.style.setProperty('flex', '0 0 auto', 'important');
            doneLink.style.setProperty('white-space', 'nowrap', 'important');
            doneLink.style.setProperty('text-decoration', 'underline', 'important');
            doneLink.style.setProperty('font-weight', '600', 'important');
            doneLink.title = 'Clique se as válvulas já pararam de atuar para antecipar o início da calibração';
            valCell.appendChild(doneLink);
          }
          doneLink.style.setProperty('color', COLOR_UPDATED, 'important');
          doneLink.style.setProperty('cursor', doneJustClicked ? 'wait' : 'pointer', 'important');
          doneLink.style.setProperty('opacity', doneJustClicked ? '0.55' : '1', 'important');
          doneLink.style.setProperty('pointer-events', doneJustClicked ? 'none' : 'auto', 'important');
        } else if (doneLink) {
          doneLink.remove();
          doneLink = null;
        }

        if (showRestart && !isRemoteAccess) {
          if (!restartLink) {
            restartLink = document.createElement('span');
            restartLink.className = 'bchope-restart-link';
            restartLink.textContent = '( Reiniciar )';
            restartLink.dataset.bchopeGroupBound = 'cal-restart';
            restartLink.style.setProperty('margin-left', '10px', 'important');
            restartLink.style.setProperty('flex', '0 0 auto', 'important');
            restartLink.style.setProperty('white-space', 'nowrap', 'important');
            restartLink.style.setProperty('cursor', 'pointer', 'important');
            restartLink.style.setProperty('text-decoration', 'underline', 'important');
            restartLink.style.setProperty('font-weight', '500', 'important');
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
            cancelLink.dataset.bchopeGroupBound = 'cal-cancel';
            cancelLink.style.setProperty('margin-left', '10px', 'important');
            cancelLink.style.setProperty('flex', '0 0 auto', 'important');
            cancelLink.style.setProperty('white-space', 'nowrap', 'important');
            cancelLink.style.setProperty('text-decoration', 'underline', 'important');
            cancelLink.style.setProperty('font-weight', '500', 'important');
            valCell.appendChild(cancelLink);
          }
          cancelLink.textContent = cancelJustClicked ? '( Cancelando... )' : '( Cancelar )';
          cancelLink.style.setProperty('color', COLOR_CANCELLED, 'important');
          cancelLink.style.setProperty('cursor', cancelJustClicked ? 'wait' : 'pointer', 'important');
          cancelLink.style.setProperty('opacity', cancelJustClicked ? '0.65' : '1', 'important');
          cancelLink.style.setProperty('pointer-events', cancelJustClicked ? 'none' : 'auto', 'important');
        } else if (cancelLink) {
          cancelLink.remove();
          cancelLink = null;
        }

        // Garante ordem estrita no DOM mesmo após re-renderizações do Lit: <texto> ( Feito ) ( Reiniciar ) ( Cancelar )
        const orderedLinks = [doneLink, restartLink, cancelLink].filter(Boolean);
        let needsReorder = false;
        if (orderedLinks.length) {
          if (valCell.lastChild !== orderedLinks[orderedLinks.length - 1]) {
            needsReorder = true;
          } else {
            for (let li = 0; li < orderedLinks.length - 1; li++) {
              if (orderedLinks[li].nextSibling !== orderedLinks[li + 1]) {
                needsReorder = true;
                break;
              }
            }
          }
          if (needsReorder) {
            orderedLinks.forEach(lk => valCell.appendChild(lk));
          }
        }
      } else {
        valCell.classList.remove('bchope-blink');
        valCell.style.removeProperty('cursor');
        if (doneLink) doneLink.remove();
        if (restartLink) restartLink.remove();
        if (cancelLink) cancelLink.remove();
        if (/parcialmente/i.test(stText)) {
          valCell.style.setProperty('color', COLOR_CAL_AUTO, 'important');
          valCell.style.setProperty('font-weight', '500', 'important');
        } else if (/^(Concluíd|Calibração EOL concluída|Calibração concluída|Auto-Calibração concluída|Calibração terminada|Enxágue concluído|Lavagem concluída|Secagem concluída|Ciclo Completo concluído|Tanque esvaziado|Tanque e serpentina esvaziados|Tanque cheio)/i.test(stText)) {
          valCell.style.setProperty('color', COLOR_UPDATED, 'important');
          valCell.style.setProperty('font-weight', '500', 'important');
        } else if (/^(Aguardando Calibração|Selecione ao menos)/i.test(stText)) {
          valCell.style.setProperty('color', COLOR_CAL_AUTO, 'important');
          valCell.style.setProperty('font-weight', '500', 'important');
        } else if (/sem alterações|cancelad|interrompid|abortad|bloqueio|timeout|falha|não acionado|sem pressão|sem fluxo/i.test(stText)) {
          valCell.style.setProperty('color', COLOR_CANCELLED, 'important');
          valCell.style.setProperty('font-weight', '500', 'important');
        } else {
          valCell.style.removeProperty('color');
          valCell.style.removeProperty('font-weight');
        }
      }
    }

    // 3. Exclusividade entre EOL (7), Calibração (6), Ciclos (2..5) e Utilidades (10..14)
    //    + proibição de alteração de parâmetros durante operações de Calibração, EOL e Ciclos (2..7)
    if (eolFonteRow) setControlInteractiveState(eolFonteRow, !anyOpRunning);
    if (calFonteRow) setControlInteractiveState(calFonteRow, !anyOpRunning);
    if (cicloFonteRow) setControlInteractiveState(cicloFonteRow, !anyOpRunning);

    if (eolAutoCalRow) setControlInteractiveState(eolAutoCalRow, !anyOpRunning || ca === 7);
    if (calAutoCalRow) setControlInteractiveState(calAutoCalRow, !anyOpRunning || ca === 6);

    if (cicloEnxagueRow) setControlInteractiveState(cicloEnxagueRow, !anyOpRunning || ca === 2);
    if (cicloLavagemRow) setControlInteractiveState(cicloLavagemRow, !anyOpRunning || ca === 3);
    if (cicloSecagemRow) setControlInteractiveState(cicloSecagemRow, !anyOpRunning || ca === 4);
    if (cicloCompletoRow) setControlInteractiveState(cicloCompletoRow, !anyOpRunning || ca === 5);

    if (utilEsvaziarTanqueRow) setControlInteractiveState(utilEsvaziarTanqueRow, !anyOpRunning || ca === 10);
    if (utilEsvaziarTudoRow) setControlInteractiveState(utilEsvaziarTudoRow, !anyOpRunning || ca === 11);
    if (utilEncherTanqueRow) setControlInteractiveState(utilEncherTanqueRow, !anyOpRunning || ca === 12);
    if (utilCircTanqueRow) setControlInteractiveState(utilCircTanqueRow, !anyOpRunning || ca === 13);
    if (utilCircDispenserRow) setControlInteractiveState(utilCircDispenserRow, !anyOpRunning || ca === 14);
    if (desligarTudoRow) setControlInteractiveState(desligarTudoRow, !anyOpRunning);

    paramControlRows.forEach(r => {
      setControlInteractiveState(r, !opCoreRunning, true);
    });

    // 4. Checkboxes, travamento progressivo, coloração em tempo real e símbolo "✓" dos 22 parâmetros (14 EOL + 8 Calibração)
    const PARAM_DEFS = [
      // --- EOL (Camada 2 — Bypass, em ordem cronológica exata do processo) ---
      { kind: 'eol', key: 'Tempo Válvula Bomba  [ TvB ]', idx: 0, bit: 0, okBit: 0, ignored: false, assistedColor: COLOR_CHK2 },
      { kind: 'eol', key: 'Tempo Válvula Retorno  [ TvR ]', idx: 1, bit: 1, okBit: 1, ignored: false, assistedColor: COLOR_CHK2 },
      { kind: 'eol', key: 'Tempo Válvula Torneira  [ TvT ]', idx: 2, bit: 2, okBit: 2, ignored: false, assistedColor: COLOR_CHK2 },
      { kind: 'eol', key: 'Tempo Válvula Ar  [ TvA ]', idx: 3, bit: 3, okBit: 3, ignored: false, assistedColor: COLOR_CHK2 },
      { kind: 'eol', key: 'Tempo Expulsão Balde  [ TeB ]', idx: 18, bit: 4, okBit: 4, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK1 : null },
      { kind: 'eol', key: 'Vazão Real sem Serpentina — Bomba  [ Zn ]', idx: 6, bit: 5, okBit: 5, ignored: calFlags.eolTorneira, assistedColor: null },
      { kind: 'eol', key: 'Vazão Real sem Serpentina — Torneira  [ Zn ]', idx: 7, bit: 6, okBit: 6, ignored: !calFlags.eolTorneira, assistedColor: null },
      { kind: 'eol', key: 'Velocidade Máxima PWM Misturador', idx: 4, bit: 7, okBit: 7, ignored: false, assistedColor: COLOR_CHK3 },
      { kind: 'eol', key: 'Degrau Rampa PWM Misturador', idx: 5, bit: 8, okBit: 8, ignored: false, assistedColor: COLOR_CHK3 },
      { kind: 'eol', key: 'Taxa de Aquecimento', idx: 12, bit: 9, okBit: 9, ignored: false, assistedColor: null },
      { kind: 'eol', key: 'Tempo de Aquecimento  [ t ]', idx: 11, bit: 9, okBit: 9, ignored: false, assistedColor: null },
      { kind: 'eol', key: 'Histerese Térmica SW', idx: 13, bit: 10, okBit: 10, ignored: false, assistedColor: null },
      { kind: 'eol', key: 'Tempo de Descarga  [ Td ]', idx: 9, bit: 11, okBit: 11, ignored: false, assistedColor: null },
      { kind: 'eol', key: 'Espera Pós-Boia na Descarga', idx: 10, bit: 12, okBit: 12, ignored: false, assistedColor: COLOR_CHK1 },
      // --- Calibração (Camada 3 — Com Serpentina; Tc/Ze/Pa acoplados na Carga 2 = bit 0; Vs = bit 1; Divisor Qa = bit 2) ---
      { kind: 'cal', key: 'Tempo de Carga — Bomba  [ Tc ]', idx: 8, bit: 0, okBit: 0, ignored: calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Tempo de Carga — Torneira  [ Tc ]', idx: 8, bit: 0, okBit: 0, ignored: !calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Vazão Efetiva na Serpentina — Bomba  [ Ze ]', idx: 14, bit: 0, okBit: 1, ignored: calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Vazão Efetiva na Serpentina — Torneira  [ Ze ]', idx: 14, bit: 0, okBit: 1, ignored: !calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Redução de Vazão por Atrito — Bomba  [ Pa ]', idx: 15, bit: 0, okBit: 2, ignored: calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Redução de Vazão por Atrito — Torneira  [ Pa ]', idx: 15, bit: 0, okBit: 2, ignored: !calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Volume da Serpentina  [ Vs ]', idx: 16, bit: 1, okBit: 3, ignored: false, assistedColor: COLOR_CHK1 },
      { kind: 'cal', key: 'Divisor Qa Serpentina Água', idx: 17, bit: 2, okBit: 4, ignored: false, assistedColor: COLOR_CHK1 },
      { kind: 'cal', key: 'Tempo Esvaziar Serpentina ( Bomba )', idx: 19, bit: 3, okBit: 5, ignored: false, assistedColor: COLOR_CHK1 }
    ];

    const paintDeepColor = (node, color) => {
      if (!node) return;
      if (node.nodeType === 1) {
        if (node.classList && (node.classList.contains('bchope-param-ok') || node.classList.contains('bchope-param-chk'))) return;
        if (color) node.style.setProperty('color', color, 'important');
        else node.style.removeProperty('color');
      }
      if (node.shadowRoot) paintDeepColor(node.shadowRoot, color);
      if (node.children) {
        Array.from(node.children).forEach(ch => paintDeepColor(ch, color));
      }
    };

    rows.forEach(row => {
      if (row.dataset.bchopeCalParamRow !== '1') return;
      const keyNorm = normalizeSpaces(row.dataset.bchopeCalParamKey || '');
      const def = PARAM_DEFS.find(d => normalizeSpaces(d.key) === keyNorm);
      if (!def) return;

      const isEol = (def.kind === 'eol');
      const thisRunning = isEol ? calFlags.eolRunning : calFlags.calRunning;
      const otherOpRunning = anyOpRunning && !thisRunning;
      const selMask = isEol ? (calFlags.eolSelMask ?? 8191) : (calFlags.calSelMask ?? 15);
      const lockedMask = isEol ? (calFlags.eolLockedMask ?? 0) : (calFlags.calLockedMask ?? 0);
      const lastChangedMask = isEol ? (calFlags.eolLastChanged ?? 0) : (calFlags.calLastChanged ?? 0);

      const isSelected = !def.ignored && ((selMask & (1 << def.bit)) !== 0);
      const isLockedByProgress = thisRunning && ((lockedMask & (1 << def.bit)) !== 0);
      const stVal = calFlags.st ? (calFlags.st[def.idx] || 0) : 0;
      const showLastOk = !thisRunning && !def.ignored && ((lastChangedMask & (1 << def.okBit)) !== 0);

      // 4A. Garante checkbox à esquerda do nome na célula de rótulo (substituindo "↳")
      const cells = Array.from(row.children);
      const labelCell = cells.length >= 3 ? cells[1] : (cells[0] || row);
      if (labelCell) {
        let chk = labelCell.querySelector('.bchope-param-chk');
        if (!chk) {
          chk = document.createElement('input');
          chk.type = 'checkbox';
          chk.className = 'bchope-param-chk';
          labelCell.insertBefore(chk, labelCell.firstChild);
        }
        if (!chk.dataset.bchopeChkBound) {
          chk.dataset.bchopeChkBound = '1';
          chk.addEventListener('click', (e) => {
            e.stopPropagation();
            hideTooltip();
          });
          chk.addEventListener('change', (e) => {
            e.stopPropagation();
            hideTooltip();
            if (chk.disabled || isRemoteAccess) {
              e.preventDefault();
              return;
            }
            const kind = chk.dataset.bchopeSelKind;
            const bit = parseInt(chk.dataset.bchopeSelBit || '-1', 10);
            if ((kind === 'eol' || kind === 'cal') && bit >= 0) {
              sendCalSelMask(kind, bit, !!chk.checked);
            }
          });
        }
        chk.dataset.bchopeSelKind = def.kind;
        chk.dataset.bchopeSelBit = String(def.bit);
        const chkDisabled = isRemoteAccess || def.ignored || otherOpRunning || isLockedByProgress;
        chk.disabled = chkDisabled;
        if (chk.checked !== isSelected) chk.checked = isSelected;
        chk.title = def.ignored
          ? 'Não se aplica à fonte externa selecionada'
          : (isLockedByProgress
            ? 'Parâmetro já em processamento ou concluído nesta execução'
            : 'Marque para incluir ou desmarque para pular este parâmetro na calibração');

        // 4B. Símbolo "✓" (2 espaços após o nome) quando alterado na última calibração concluída
        let okSpan = labelCell.querySelector('.bchope-param-ok');
        if (showLastOk) {
          if (!okSpan) {
            okSpan = document.createElement('span');
            okSpan.className = 'bchope-param-ok';
            okSpan.textContent = '  ✓';
            okSpan.title = 'Alterado na última calibração concluída';
            labelCell.appendChild(okSpan);
          } else if (labelCell.lastChild !== okSpan) {
            labelCell.appendChild(okSpan);
          }
        } else if (okSpan) {
          okSpan.remove();
        }
      }

      // 4C. Coloração de estado em tempo real (TODOS os parâmetros)
      let targetColor = null;
      let targetOpacity = '1';

      if (def.ignored) {
        targetColor = COLOR_IGNORED;
        targetOpacity = '0.58';
      } else if (stVal === 1) {
        targetColor = COLOR_UPDATED;
        targetOpacity = '1';
      } else if (stVal === 2) {
        targetColor = COLOR_CANCELLED;
        targetOpacity = '1';
      } else if (!isSelected) {
        targetColor = isLockedByProgress ? COLOR_IGNORED : null;
        targetOpacity = isLockedByProgress ? '0.48' : '0.52';
      } else if (def.assistedColor) {
        targetColor = def.assistedColor;
        targetOpacity = '1';
      }

      row.style.setProperty('opacity', targetOpacity, 'important');
      paintDeepColor(row, targetColor);
      const chkEl = labelCell ? labelCell.querySelector('.bchope-param-chk') : null;
      if (chkEl) {
        const acc = (stVal === 1) ? COLOR_UPDATED : (stVal === 2 ? COLOR_CANCELLED : (def.assistedColor || '#03a9f4'));
        chkEl.style.setProperty('accent-color', acc, 'important');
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
        const isOpen = COLLAPSIBLE_FIXED_GROUPS.has(name) ? (groupOpen[name] !== false) : true;
        setGroupVisibility(info, isOpen, false);
        if (isOpen) {
          const m = measureBodyMetrics(info.body);
          if (m) refMetrics = m;
        }
      } else if (DEV_TABS.includes(name)) {
        if (!firstDevInfo) firstDevInfo = info;
        info.header.style.setProperty('display', 'none', 'important');
        const visibleTabs = getVisibleDevTabs();
        if (!visibleTabs.includes(devActiveTab)) {
          devActiveTab = visibleTabs[0] || 'Calibração';
        }
        const showThisTab = visibleTabs.includes(name) && devExpanded && (devActiveTab === name);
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

    // Rede de segurança: se cada grupo vier encapsulado em seu próprio ShadowRoot, ordena os hosts no pai comum
    if (foundGroups.length === 1 && root && root.host && root.host.parentNode) {
      const host = root.host;
      host.dataset.bchopeGroupHost = foundGroups[0].name;
      const hostParent = host.parentNode;
      const taggedHosts = getDirectChildren(hostParent).filter(ch => ch.dataset && ch.dataset.bchopeGroupHost);
      if (taggedHosts.length >= 2) {
        const sortedHosts = [...taggedHosts].sort((a, b) => ALL_GROUPS.indexOf(a.dataset.bchopeGroupHost) - ALL_GROUPS.indexOf(b.dataset.bchopeGroupHost));
        reorderChildrenSequence(hostParent, sortedHosts, true);
        sortedHosts.forEach((h, idx) => h.style.setProperty('order', String(idx + 1), 'important'));
      }
    }

    // Aplica fixação no topo e compactação para os grupos fixos ("1. Estado" e "2. Sensores & Feedback")
    const fixedFound = foundGroups.filter(g => FIXED_GROUPS.includes(g.name));
    if (fixedFound.length) {
      applyFixedTopGroups(fixedFound, foundGroups, refMetrics);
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

    const devFound = foundGroups
      .filter(g => DEV_TABS.includes(g.name))
      .sort((a, b) => DEV_TABS.indexOf(a.name) - DEV_TABS.indexOf(b.name));
    if (devFound.length) {
      ensureDevBar(root, devFound[0].info, foundGroups, refMetrics, refHeaderStyle);
    } else if (firstDevInfo) {
      ensureDevBar(root, firstDevInfo, foundGroups, refMetrics, refHeaderStyle);
    }

    enforceAllGroupsNumericalOrder(foundGroups);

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

    const formatted = `( ${formatMmSs(Date.now() - opTimerStartMs)} )`;
    if (!timerSpan) {
      const sp = document.createElement('span');
      sp.className = 'bchope-op-timer';
      sp.style.setProperty('margin-left', '8px', 'important');
      sp.style.setProperty('flex', '0 0 auto', 'important');
      sp.style.setProperty('white-space', 'nowrap', 'important');
      sp.style.setProperty('opacity', '0.82', 'important');
      sp.textContent = formatted;
      valCell.appendChild(sp);
    } else {
      if (timerSpan.textContent !== formatted) timerSpan.textContent = formatted;
      if (valCell.lastChild !== timerSpan) valCell.appendChild(timerSpan);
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
