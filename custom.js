// BChope@ v98 - Reticências separadas entre espaços (" ... ") em todas as mensagens de tela + sinal "✓" persistente nas guias EOL e Calibração sempre que o parâmetro já estiver calibrado (diferente do valor original default) + Blindagem definitiva de sincronia e stand-by (watchdog SSE via GET /text_sensor/cal_ui_flags com renegociação Digest 401 + verificação de divergência ao retornar da aba em segundo plano + limpeza de caches voláteis na reconexão SSE + fim de retries cegos em POST já despachados + polling adaptativo 300ms ativo / 1200ms stand-by com pausa total quando aba oculta + limpeza segura de travas quando calFlags ausente) + Expansão padrão global da coluna de nomes de todos os parâmetros (zero cortes com "...") + aumento da fonte do botão "Restaurar" em 5. Params (Flash) + alinhamento tabular à direita dos valores temporários/coletados em EOL e Calibração (coluna uniforme 2ch à esquerda da coluna dos valores da Flash + correção do deslocamento :nth-child(3)) + Exibição em tempo real do valor sendo coletado na cor branca (na mesma posição 2ch à esquerda do valor ainda na Flash, sem riscá-lo enquanto em coleta) antes de virar verde com o valor antigo riscado ao concluir + Pré-visualização imediata dos valores coletados durante EOL e Calibração Doméstica (novo valor em verde à esquerda + 2ch de separação + valor ainda na Flash riscado e justificado à direita até commit ou cancelamento) + tooltip genérico de "( Feito )" para válvulas, pós-boia e enchimento pré-purga + Parágrafo adicional na seção "Obtenção" das dicas (tips) detalhando fórmulas, critérios teóricos e formas de obtenção de todas as variáveis de Firmeware (constantes, teóricas e calculadas) e parâmetros derivados dos Grupos 6 a 10 (mantendo intacta a estrutura de 3 seções) + renderização multiparágrafo limpa + clamp vertical do tooltip + Renomeado botão "Inicializar" na guia Firmeware para "Resetar Flash" (feedback Resetando.../Resetada ✓ e dicas atualizadas) + espaçamento extra de +2 caracteres (+2ch) em relação ao texto "Última Atualização" + Desativa automaticamente o switch "Auto-Calibrar" (EOL e Calibração Doméstica) quando nenhum parâmetro aplicável à Fonte Externa selecionada está ativo (mantendo-o habilitado apenas se já estiver em execução) + Dicas (tips) de todos os parâmetros (EOL, Calibração, Firmeware e Grupos 6 a 10) estruturadas em 3 seções visuais com linha horizontal divisória e títulos destacados: "Descrição", "Obtenção" e "Utilidade" + Alinhamento pixel-exato de HIDRÁULICA e PNEUMÁTICO com a borda visual pintada do switch Auto-Calibrar (ignorando wrappers transparentes do Shadow DOM + cache do offset em OFF) + Remoção de todas as siglas de parâmetros na tela, mensagens e tooltips + Revisão completa das dicas (tips) dos parâmetros de calibração com parágrafo dedicado à sua utilidade (cálculos e processos: ciclos, utilidades, testes e calibrações) + Grupos 6 a 10 com parâmetros calibráveis estritamente informativos (sem edição/Restaurar) + Editáveis sempre no TOPO de cada grupo (incluindo os 7 parâmetros físicos que mudam na troca de dispositivos e afetam cálculos/execução: mangueiras, comprimentos de trechos, Temp. Máx. HW e Delays Bomba/Compressor HW; excluindo parâmetros físicos que não afetam execução) + Separador visual entre editáveis e informativos nos Grupos 6, 8, 9, 10 e Firmeware + Tempo de Descarga [ Td ] movido da EOL (bypass) para Calibração Doméstica (com serpentina, bit 2, 6 itens / mask 63; EOL 13 itens / mask 8191) + Grupo 6 Tempo de Descarga exibindo Td real com serpentina com link bidirecional para Calibração + Renomeado "fluxo de água para descarte parou" para "fluxo no descarte parou" em EOL e Calibração + Alinhamento pixel-exato de HIDRÁULICA e PNEUMÁTICO com o switch/checkbox de Auto-Calibrar + Alinhamento dos itens de parâmetros de EOL e Calibração com os itens padrão dos Grupos 1 e 2 + Ordem cronológica 100% espelhada na Calibração Doméstica (PNEUMÁTICO -> HIDRÁULICA) + Auditoria estrita Primários vs Indiretos nas Calibrações: Calibração Doméstica enxuta com apenas 5 parâmetros primários efetivamente medidos (Tc Bomba/Torneira, Esvaziar Serpentina, Tes, Tfs_ar; bits 0..4, mask 31), movendo Ze Bomba/Torneira e Vs exclusivamente para o Grupo 6 (calculados automaticamente) + Novo item Tempo de Descarga no Grupo 6 fechando 100% dos links bidirecionais da EOL (14/14) e Calibração (5/5) + Links completos em todos os parâmetros indiretos (Ze, Pa, Vs, Pulsos de Diluição, Ls/Ds Default) + Abordagem 2 para Redução de Vazão por Atrito (Pa): removida da Flash, da aba Firmeware e da aba Calibração (8 itens individuais bits 0..7, mask 255), mantida somente como telemetria calculada de diagnóstico (1 - Ze/Zn) somente leitura no Grupo 6 + Bits individuais independentes (0..9, mask 1023) para TODOS os 10 itens de Calibração (fim do acoplamento Tc/Ze/Pa) + Alinhamento pixel-exato à esquerda dos títulos HIDRÁULICA e PNEUMÁTICO com os checkboxes dos parâmetros + Separador superior idêntico acima de HIDRÁULICA e PNEUMÁTICO em EOL e Calibração + Títulos "HIDRÁULICA" e "PNEUMÁTICO" em amarelo (#ffd54f) alinhados à esquerda (16px) com os checkboxes dos parâmetros, checkbox mestre à direita do título + tooltips dedicados + remoção robusta de [EOL]/[Cal] + proteção anti-reciclagem Lit em Restaurar e seções + Secagem pneumática orientada a tempos calibrados (TeB via compressor, Tsq por blocos acumulativos c/ "( +1 Bloco )" waitType=8, Tes e Tfs_ar em passada única de 2 cliques) + Remoção de Qn/Divisores/Fator Renovação Ar/Margem Fluxo Torneira + Títulos "Hidráulica" e "Pneumático" com checkboxes mestre tri-state (respeitando Fonte Externa e travamento progressivo) em EOL e Calibração Doméstica + Remoção da telemetria dinâmica "Tempo de Aquecimento [ t ]" da aba EOL (confirmando também remoção de "Variação Térmica Necessária") + Fix definitivo de corte em 1. Estado (Operação, Passo e Processo ou Ciclo com a mesma solução Grid/no-clip de Status) + "( Feito )" global para esperas de válvulas não calibradas em todas as operações (waitType=7) + Remoção da tip de Variação Térmica Necessária + Calibração BALDE como principal (específicos Balde + comuns) e TORNEIRA exclusiva (somente específicos Torneira) em EOL e Calibração Doméstica + Tempo restante em amarelo alinhado à direita do item Auto-Calibrar somente durante calibração em andamento + Link "( Feito )" em Status também para operações das guias Testes e Utilidades quando algum parâmetro de espera ainda estiver no valor original de fábrica (waitType=7) + Fix corte de mensagens no grupo 1. Estado (todas as informações alinhadas à direita com extensão livre até 4 caracteres de "Processo ou Ciclo", suporte completo a table/tbody e descendentes aninhados/Shadow DOM) + Atualização da tip de Inicializar (zera data/hora Última Atualização) + Diferenciação clara (lógica e tooltips) entre "Inicializar" (Firmeware: reset TOTAL da Flash) e "Restaurar TODOS os Parâmetros" (Grupo 5: apenas Grupos 6 a 10 e calibrações, preservando Firmeware) + Item "Auto-Calibrar" (EOL e Calibração) iniciado pelo botão alinhado aos checkboxes antes do rótulo + Respeito integral ao limite físico da bomba a seco (<= DelayBomba HW - 2 s = 28 s, zero pausas de reset) + Atualização dos tooltips + Calibração EOL Passo 2 (TeB) usando Bomba (zero compressor na EOL) + Espera Pós-Boia 30s pré-calibração (EOL e Esvaziar Tanque) com confirmação do calibrador + Coloração/limpeza de Status em conclusões de ciclos e utilidades + Utilidade "Esvaziar Tanque & Serpentina" usando Bomba (sem compressor) + Novo parâmetro calibrável "Tempo Esvaziar Serpentina ( Bomba )" na aba Calibração (bit 3) e Grupo 7 + Link "( Feito )" para antecipar espera conservadora (30s) de inicialização das válvulas em EOL e Calibração (waitType=7) + Espera Pós-Boia na Descarga como calibração assistida por confirmação do calibrador (rosa COLOR_CHK1) + Atualização de tooltips de Descarga/Utilidades + Fix definitivo dos checkboxes em EOL e Calibração dentro do Shadow DOM (listener change/click direto no checkbox + remoção do stopPropagation em fase de captura + fallback no input oculto) + Layout expandido de 1. Estado (mensagens alinhadas à direita ocupando até 6ch do fim de "Processo ou Ciclo", sem quebra de linha) + Alinhamento pixel-exato à esquerda de 2. Sensores & Feedback com 1. Estado + Checkboxes de pré-seleção e alteração em tempo real nos parâmetros de EOL e Calibração (substituindo ↳, desabilitando após conclusão, mantendo futuros editáveis durante execução) + Ordenação cronológica dos parâmetros EOL + Coloração imediata de TODOS os parâmetros coletados + Símbolo ✓ (+2 espaços) persistente nos parâmetros alterados na última calibração + Cancelamento imediato global no Status (( Reiniciar ) primeiro, ( Cancelar ) sempre depois e visível em 100% da EOL/Calibração) + POST direto /button/.../press com fallback + stopImmediatePropagation (sem abrir tooltip ao clicar Status piscante) + trava anti-pisca pós-cancelamento + Inversão/troca de tamanhos de fonte nos parâmetros numéricos (valor atual maior e em destaque vs. limites mínimo/máximo menores e discretos) + Renomeado "Última Calibração" para "Última Atualização" na guia Firmeware + Item "Última Calibração" + botão "Inicializar" no topo da guia Firmeware (atualização da memória Flash com valores iniciais cravados no código + feedback Inicializando.../Inicializado ✓) + Atualização de nomenclatura/links/tooltips (Pulso Bomba na Diluição substituindo Volume do Dispenser, Tempo Expulsão Balde [ TeB ] direto na EOL, Tc teórico via Ze com serpentina, Td bypass x serpentina) + Cálculo dinâmico exato de largura nas 2 colunas de 2. Sensores & Feedback (zero corte nos labels, folga mínima de 2ch até valores/checklists, 1ª coluna alinhada aos demais grupos, 2ª coluna com indentação de 3ch aproveitando espaço extra) + Layout responsivo em 2 colunas por categoria no grupo 2. Sensores & Feedback (Sensores à esquerda, Feedback à direita quando largura >= 640px) + Correção definitiva da ordem numérica 1..10 (suporte a ShadowRoot, cards por grupo, siblings planos, tabela rows e hosts Shadow DOM + CSS order + dedup wrapper) + Fix ordem estrita dos grupos (1. Estado sempre no topo + ordem numérica 1..10 imune à ordem de chegada SSE) + Troca posição/numeração dos grupos 1. Estado (topo) e 2. Sensores & Feedback (abaixo, recolhível/expansível iniciando expandido) + Push-button condicional "Apagar" (somente quando há calibração EC/CC=1, feedback Apagando.../Apagado ✓) + Calibração "Informar" meramente informativo idêntico à EOL + Todos os 8 itens de Calibração vinculados bidirecionalmente aos Grupos 6 e 9 + Fix links Firmeware + Delegação global em fase de captura imune a reciclagem Lit/tempo + Botão "Desligar Tudo" restrito exclusivamente aos 9 dispositivos da guia Testes + Emergência "Desligar Tudo" (amarelo) no topo de Testes + Calibração reordenada sem 1º separador + Status "Aguardando Calibração..." em âmbar + Link "Última Calibração ( Apagar )" em EOL e Calibração + Exclusividade Utilidades/Ciclos/EOL/Calibração + Bloqueio de edição de parâmetros durante operações + Blindagem anti-travamento de comandos (retry POST + Digest 401 + watchdog SSE /events c/ preservação de abas/grupos + cache de compactação anti-reflow) + "fluxo de água para descarte parou" + Configuração estilo Última Calibração (valor à direita amarelo) + EOL ordem (Configuração, Fonte Externa, Última Calibração, separador) + "fluxo de descarte parou" + Fix scroll centralizado na área livre abaixo dos grupos 1 e 2 + pulso de destaque + Fix links calibrável Grupo 6/Firmeware (normalização de espaços) + Nova ordem abas 3. Manutenção (Firmeware, EOL, Testes, Utilidades, Calibração) + Visibilidade/Bloqueio Local vs Remoto (modo=teste vs demais modos) + Taxa de Aquecimento (s/°C) substituindo Pr+Et+c_agua + Diâmetro Interno das Mangueiras (mm) e Comprimentos dos 3 trechos (cm) com volumes derivados informativos + Aba Calibração com rótulo fixo "Configuração: Com Serpentina" em amarelo (igual à EOL) + EOL Config em amarelo após Última Calibração + Zn Bomba & Torneira juntos na EOL + Fix separador Firmeware + Tips apenas por clique + Defaults (calibrável) com links + Fix estabilidade das tips (ignora auto-scroll de logs/cliques sintéticos; tip permanece aberto com mouse parado) + Aba Firmeware (10 físicas editáveis + 24 informativas) + Fix ordem abas Dev + Tips detalhadas e disparo por clique + Sem cabeçalho ESPHome + Estado fixo no topo + Calibração por Fonte/Serpentina + (opaco + separador) + Grupo Dev com abas horizontais + largura dos títulos sincronizada com o corpo + grupos recolhíveis empilhados + bloqueio remoto (ESPHome Web Server v3)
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
  let lastDomFlagsRaw = '';
  let activeSseInstance = null;
  let sseOpenCount = 0;
  let sseWatchdogBusy = false;
  let tabHiddenSinceMs = 0;
  let lastUserInteractionMs = Date.now();
  const pageBootMs = Date.now();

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

  function resetTransientUiCaches() {
    calCancelPendingTs = 0;
    calDonePendingTs = 0;
    calDonePendingKey = '';
    selMaskPending.eol.ts = 0;
    selMaskPending.cal.ts = 0;
    calRemState.eol.active = false;
    calRemState.cal.active = false;
    opTimerStartMs = null;
    opLastLabel = '';
    ['fw', 'eol', 'cal'].forEach(k => {
      if (apagarBtnState[k] && apagarBtnState[k].phase !== 'idle') {
        apagarBtnState[k].phase = 'idle';
      }
    });
  }

  async function probeServerFlags(timeoutMs) {
    const ac = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const tmr = ac ? setTimeout(() => ac.abort(), timeoutMs || 3500) : null;
    try {
      let res = await nativeFetch(`/text_sensor/cal_ui_flags?_=${Date.now()}`, {
        method: 'GET',
        cache: 'no-store',
        credentials: 'same-origin',
        signal: ac ? ac.signal : undefined
      });
      if (res && res.status === 401) {
        // Renegocia nonce Digest fresco e tenta novamente o GET somente leitura
        await nativeFetch(`/?bchope_auth=${Date.now()}`, {
          method: 'GET',
          cache: 'no-store',
          credentials: 'same-origin',
          signal: ac ? ac.signal : undefined
        }).catch(() => {});
        res = await nativeFetch(`/text_sensor/cal_ui_flags?_=${Date.now()}`, {
          method: 'GET',
          cache: 'no-store',
          credentials: 'same-origin',
          signal: ac ? ac.signal : undefined
        });
      }
      if (!res || !res.ok) return { ok: false, state: '' };
      let st = '';
      try {
        const j = await res.json();
        st = (j && typeof j.state === 'string') ? j.state.trim() : '';
      } catch (e) {}
      return { ok: true, state: st };
    } catch (e) {
      return { ok: false, state: '' };
    } finally {
      if (tmr) clearTimeout(tmr);
    }
  }

  function triggerSafeSseRecovery(onlyIfDiverged) {
    if (sseWatchdogBusy || document.hidden) return;
    const now = Date.now();
    try {
      const lastReload = parseInt(sessionStorage.getItem(SSE_RELOAD_GUARD_KEY) || '0', 10);
      if (now - lastReload < 20000) return; // evita loop de reload
    } catch (e) {}
    sseWatchdogBusy = true;

    probeServerFlags(3500).then(({ ok, state }) => {
      if (!ok) {
        sseWatchdogBusy = false;
        return;
      }
      if (onlyIfDiverged && state && lastDomFlagsRaw && state === lastDomFlagsRaw && activeSseInstance && activeSseInstance.readyState === 1) {
        // Servidor e página continuam em perfeita sincronia; apenas renova o timestamp
        lastSseActivityMs = Date.now();
        sseWatchdogBusy = false;
        return;
      }
      saveUiState();
      try { sessionStorage.setItem(SSE_RELOAD_GUARD_KEY, String(Date.now())); } catch (e) {}
      window.location.reload();
    }).catch(() => {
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
        es.addEventListener('open', () => {
          lastSseActivityMs = Date.now();
          sseOpenCount += 1;
          if (sseOpenCount > 1) {
            // Reconectou após queda de rede/stand-by/reboot: limpa caches locais e revalida sincronia
            resetTransientUiCaches();
            setTimeout(() => {
              if (!document.hidden) triggerSafeSseRecovery(true);
            }, 1200);
          }
        });
        ['message', 'ping', 'state', 'log'].forEach(ev => {
          es.addEventListener(ev, markAlive);
        });
        es.addEventListener('state', () => {
          if (!document.hidden) scheduleFastApply();
        });
        es.addEventListener('error', () => {
          if (es.readyState === 2) {
            setTimeout(() => triggerSafeSseRecovery(false), 1500);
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

  // 2) Interceptor resiliente de POST (renegocia Digest 401 sem duplicar comandos já enviados)
  if (!window.fetch._bchopeWrapped) {
    const CMD_PATH_RE = /^\/(switch|button|number|select|light|fan|text)\//i;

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

      lastUserInteractionMs = Date.now();
      const baseInit = Object.assign({}, init || {}, {
        cache: 'no-store',
        credentials: (init && init.credentials) || 'same-origin'
      });
      const sseBeforeCmd = lastSseActivityMs;

      let res = await fetchWithTimeout(input, baseInit, 6000);
      if (res && res.status === 401) {
        // 401 garante que o servidor rejeitou antes de executar: renegocia nonce Digest e reenvia 1 única vez
        try {
          await fetchWithTimeout(`/text_sensor/cal_ui_flags?_auth=${Date.now()}`, {
            method: 'GET', cache: 'no-store', credentials: 'same-origin'
          }, 3000);
        } catch (e) {}
        res = await fetchWithTimeout(input, baseInit, 6000);
      }

      if (res && res.ok) {
        // Se o SSE já estava silencioso (>20s) e não respondeu ao comando em 1500ms, valida/recupera a tela
        if (activeSseInstance && (Date.now() - sseBeforeCmd > 20000)) {
          setTimeout(() => {
            if (lastSseActivityMs <= sseBeforeCmd) triggerSafeSseRecovery(false);
          }, 1500);
        }
      }
      return res;
    }

    resilientFetch._bchopeWrapped = true;
    window.fetch = resilientFetch;
  }

  // Watchdog periódico do SSE (ESPHome envia ping a cada 10s; >35s sem sinal = verifica/recupera sincronia)
  setInterval(() => {
    if (document.hidden || !activeSseInstance) return;
    if (activeSseInstance.readyState === 2) {
      triggerSafeSseRecovery(false);
    } else if ((Date.now() - lastSseActivityMs) > 35000) {
      triggerSafeSseRecovery(false);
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
    'Tempo de Descarga': COLOR_CAL_AUTO,
    'Vazão Efetiva na Serpentina ( Bomba )': COLOR_CAL_AUTO,
    'Vazão Efetiva na Serpentina ( Torneira )': COLOR_CAL_AUTO,
    'Redução de Vazão por Atrito ( Bomba )': COLOR_CAL_AUTO,
    'Redução de Vazão por Atrito ( Torneira )': COLOR_CAL_AUTO,
    'Volume da Serpentina': COLOR_CAL_AUTO,
    'Comprimento da Serpentina ( Default )': COLOR_CAL_AUTO,
    'Diâmetro Interno da Serpentina ( Default )': COLOR_CAL_AUTO,
    'Pulsos de Diluição': COLOR_CAL_AUTO,
    'Espera Pós-Boia na Descarga': COLOR_CHK1,
    'Tempo Esvaziar Serpentina ( Bomba )': COLOR_CHK1,
    'Taxa de Aquecimento': COLOR_CAL_AUTO,
    'Histerese Térmica SW': COLOR_CAL_AUTO,
    'Tempo Expulsão Balde': COLOR_CHK1,
    'Tempo Secagem Tanque': COLOR_CHK1,
    'Tempo Expulsão Serpentina': COLOR_CHK1,
    'Tempo Sopro Final Serpentina': COLOR_CHK1,
    'Velocidade Máxima PWM Misturador': COLOR_CHK3,
    'Degrau Rampa PWM Misturador': COLOR_CHK3
  };

  // Mapeamento bidirecional de navegação: Firmeware / Grupos 6..10 <-> Grupo 3 (EOL ou Calibração)
  const PARAM_TO_CAL_TARGET = {
    'Tempo Válvula Bomba': { tab: 'EOL', key: '↳ Tempo Válvula Bomba' },
    'Tempo Válvula Retorno': { tab: 'EOL', key: '↳ Tempo Válvula Retorno' },
    'Tempo Válvula Torneira': { tab: 'EOL', key: '↳ Tempo Válvula Torneira' },
    'Tempo Válvula Ar': { tab: 'EOL', key: '↳ Tempo Válvula Ar' },
    'Vazão Real sem Serpentina ( Bomba )': { tab: 'EOL', key: '↳ Vazão Real sem Serpentina — Bomba' },
    'Vazão Real sem Serpentina ( Torneira )': { tab: 'EOL', key: '↳ Vazão Real sem Serpentina — Torneira' },
    'Tempo de Carga ( Bomba )': { tab: 'Calibração', key: '↳ Tempo de Carga — Bomba' },
    'Tempo de Carga ( Torneira )': { tab: 'Calibração', key: '↳ Tempo de Carga — Torneira' },
    'Tempo de Descarga': { tab: 'Calibração', key: '↳ Tempo de Descarga' },
    'Vazão Efetiva na Serpentina ( Bomba )': { tab: 'Calibração', key: '↳ Tempo de Carga — Bomba' },
    'Vazão Efetiva na Serpentina ( Torneira )': { tab: 'Calibração', key: '↳ Tempo de Carga — Torneira' },
    'Redução de Vazão por Atrito ( Bomba )': { tab: 'Calibração', key: '↳ Tempo de Carga — Bomba' },
    'Redução de Vazão por Atrito ( Torneira )': { tab: 'Calibração', key: '↳ Tempo de Carga — Torneira' },
    'Volume da Serpentina': { tab: 'Calibração', key: '↳ Tempo de Carga — Bomba' },
    'Comprimento da Serpentina ( Default )': { tab: 'Calibração', key: '↳ Tempo de Carga — Bomba' },
    'Diâmetro Interno da Serpentina ( Default )': { tab: 'Calibração', key: '↳ Tempo de Carga — Bomba' },
    'Pulsos de Diluição': { tab: 'EOL', key: '↳ Vazão Real sem Serpentina — Bomba' },
    'Espera Pós-Boia na Descarga': { tab: 'EOL', key: '↳ Espera Pós-Boia na Descarga' },
    'Tempo Esvaziar Serpentina ( Bomba )': { tab: 'Calibração', key: '↳ Tempo Esvaziar Serpentina ( Bomba )' },
    'Taxa de Aquecimento': { tab: 'EOL', key: '↳ Taxa de Aquecimento' },
    'Histerese Térmica SW': { tab: 'EOL', key: '↳ Histerese Térmica SW' },
    'Tempo Expulsão Balde': { tab: 'EOL', key: '↳ Tempo Expulsão Balde' },
    'Tempo Secagem Tanque': { tab: 'EOL', key: '↳ Tempo Secagem Tanque' },
    'Tempo Expulsão Serpentina': { tab: 'Calibração', key: '↳ Tempo Expulsão Serpentina' },
    'Tempo Sopro Final Serpentina': { tab: 'Calibração', key: '↳ Tempo Sopro Final Serpentina' },
    'Velocidade Máxima PWM Misturador': { tab: 'EOL', key: '↳ Velocidade Máxima PWM Misturador' },
    'Degrau Rampa PWM Misturador': { tab: 'EOL', key: '↳ Degrau Rampa PWM Misturador' }
  };

  // Todos os itens de EOL (13/13 links) e Calibração (6/6 links, em ordem cronológica) -> Grupos 6 a 10
  const CAL_TO_PARAM_TARGET = [
    // --- EOL: Hidráulica (11) ---
    { calKey: 'Tempo Válvula Bomba', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Bomba' },
    { calKey: 'Tempo Válvula Retorno', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Retorno' },
    { calKey: 'Tempo Válvula Torneira', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Torneira' },
    { calKey: 'Tempo Válvula Ar', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo Válvula Ar' },
    { calKey: 'Vazão Real sem Serpentina — Bomba', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Vazão Real sem Serpentina ( Bomba )' },
    { calKey: 'Vazão Real sem Serpentina — Torneira', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Vazão Real sem Serpentina ( Torneira )' },
    { calKey: 'Velocidade Máxima PWM Misturador', group: '10. Params ( Flash ): Segurança', param: 'Velocidade Máxima PWM Misturador' },
    { calKey: 'Degrau Rampa PWM Misturador', group: '10. Params ( Flash ): Segurança', param: 'Degrau Rampa PWM Misturador' },
    { calKey: 'Taxa de Aquecimento', group: '8. Params ( Flash ): Térmicos', param: 'Taxa de Aquecimento' },
    { calKey: 'Histerese Térmica SW', group: '8. Params ( Flash ): Térmicos', param: 'Histerese Térmica SW' },
    { calKey: 'Espera Pós-Boia na Descarga', group: '7. Params ( Flash ): Limpeza e Enxágue', param: 'Espera Pós-Boia na Descarga' },
    // --- EOL: Pneumático (2) ---
    { calKey: 'Tempo Expulsão Balde', group: '9. Params ( Flash ): Pneumáticos ( Secagem )', param: 'Tempo Expulsão Balde' },
    { calKey: 'Tempo Secagem Tanque', group: '9. Params ( Flash ): Pneumáticos ( Secagem )', param: 'Tempo Secagem Tanque' },
    // --- Calibração: Pneumático (2) ---
    { calKey: 'Tempo Expulsão Serpentina', group: '9. Params ( Flash ): Pneumáticos ( Secagem )', param: 'Tempo Expulsão Serpentina' },
    { calKey: 'Tempo Sopro Final Serpentina', group: '9. Params ( Flash ): Pneumáticos ( Secagem )', param: 'Tempo Sopro Final Serpentina' },
    // --- Calibração: Hidráulica (4) ---
    { calKey: 'Tempo de Carga — Bomba', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo de Carga ( Bomba )' },
    { calKey: 'Tempo de Carga — Torneira', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo de Carga ( Torneira )' },
    { calKey: 'Tempo de Descarga', group: '6. Params ( Flash ): Válvulas e Hidráulica', param: 'Tempo de Descarga' },
    { calKey: 'Tempo Esvaziar Serpentina ( Bomba )', group: '7. Params ( Flash ): Limpeza e Enxágue', param: 'Tempo Esvaziar Serpentina ( Bomba )' }
  ];

  // Todos os 19 parâmetros primários exibidos em EOL (13) e Calibração (6) que recebem checkbox à esquerda no lugar de "↳"
  const ALL_CAL_PARAM_KEYS = [
    'Tempo Válvula Bomba',
    'Tempo Válvula Retorno',
    'Tempo Válvula Torneira',
    'Tempo Válvula Ar',
    'Vazão Real sem Serpentina — Bomba',
    'Vazão Real sem Serpentina — Torneira',
    'Velocidade Máxima PWM Misturador',
    'Degrau Rampa PWM Misturador',
    'Taxa de Aquecimento',
    'Histerese Térmica SW',
    'Espera Pós-Boia na Descarga',
    'Tempo Expulsão Balde',
    'Tempo Secagem Tanque',
    'Tempo Expulsão Serpentina',
    'Tempo Sopro Final Serpentina',
    'Tempo de Carga — Bomba',
    'Tempo de Carga — Torneira',
    'Tempo de Descarga',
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
  let calDonePendingKey = '';
  const calRemState = { eol: { active: false, baseSec: 0, syncMs: 0, sig: '' }, cal: { active: false, baseSec: 0, syncMs: 0, sig: '' } };
  const selMaskPending = {
    eol: { mask: 8191, ts: 0 },
    cal: { mask: 63, ts: 0 }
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
      '.bchope-apagar-btn[data-bchope-apagar-kind="fw"] { ' +
        'margin-left: calc(8px + 2ch) !important; ' +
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
      '.bchope-sec-chk { ' +
        'width: 14px !important; height: 14px !important; min-width: 14px !important; min-height: 14px !important; max-height: 14px !important; ' +
        'margin: 0 0 0 8px !important; padding: 0 !important; vertical-align: middle !important; ' +
        'cursor: pointer !important; flex: 0 0 auto !important; pointer-events: auto !important; accent-color: #ffd54f !important; ' +
      '} ' +
      '.bchope-sec-chk:disabled { cursor: not-allowed !important; opacity: 0.48 !important; } ' +
      '.bchope-param-ok { ' +
        'display: inline !important; white-space: pre !important; font-weight: 700 !important; ' +
        'color: #81c784 !important; user-select: none !important; pointer-events: none !important; ' +
      '} ' +
      '.bchope-cal-new { ' +
        'display: inline !important; margin-left: auto !important; margin-right: 2ch !important; ' +
        'padding-left: 8px !important; padding-right: 0 !important; flex: 0 0 auto !important; ' +
        'white-space: nowrap !important; text-align: right !important; color: #81c784 !important; ' +
        'font-weight: 600 !important; text-decoration: none !important; ' +
        'user-select: none !important; pointer-events: none !important; ' +
      '} ' +
      '.bchope-cal-new[data-mode="live"] { ' +
        'color: #ffffff !important; ' +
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
    clone.querySelectorAll('.bchope-calibravel-tag, .bchope-cal-date, .bchope-apagar-btn, .bchope-apagar-tag, .bchope-param-ok, .bchope-param-chk, .bchope-sec-chk').forEach(el => el.remove());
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
      btnEl.textContent = (kind === 'fw') ? 'Resetando ... ' : 'Apagando ... ';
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
    if (wt === 1 || wt === 8) {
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
      const ml = valCell.querySelector('.bchope-more-block-link');
      const rl = valCell.querySelector('.bchope-restart-link');
      const cl = valCell.querySelector('.bchope-cancel-link');
      if (dl) dl.remove();
      if (ml) ml.remove();
      if (rl) rl.remove();
      if (cl) {
        cl.textContent = '( Cancelando ... )';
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

  function sendCalSelMaskBatch(kind, targetBits, isChecked) {
    if (isRemoteAccess || !targetBits) return;
    const isEol = (kind === 'eol');
    const maxMask = isEol ? 8191 : 63;
    const locked = isEol ? (window._bchopeEolLockedMask || 0) : (window._bchopeCalLockedMask || 0);
    const mutable = targetBits & ~locked & maxMask;
    if (!mutable) return;

    const pend = selMaskPending[kind];
    const baseMask = (pend && pend.ts > 0 && (Date.now() - pend.ts) < 2500)
      ? pend.mask
      : (isEol ? (window._bchopeEolSelMask ?? 8191) : (window._bchopeCalSelMask ?? 63));

    const nextMask = isChecked
      ? ((baseMask | mutable) & maxMask)
      : ((baseMask & ~mutable) & maxMask);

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

  function sendCalSelMask(kind, bit, isChecked) {
    sendCalSelMaskBatch(kind, (1 << bit), isChecked);
  }

  // Delegação global em fase de captura: imune à reciclagem de nós DOM pelo Lit e à degradação com o tempo
  function handleDelegatedNavAction(e) {
    const path = (typeof e.composedPath === 'function') ? e.composedPath() : [];
    for (const node of path) {
      if (!node || node.nodeType !== 1) continue;
      if (node.classList && (node.classList.contains('bchope-param-chk') || node.classList.contains('bchope-sec-chk'))) {
        // NÃO chama stopPropagation em fase de captura (permite o evento chegar ao <input> dentro do Shadow DOM)
        // Retornar aqui já impede o acionamento do link cal-to-param da célula pai
        hideTooltip();
        return;
      }
      if (node.classList && node.classList.contains('bchope-more-block-link')) {
        if (isRemoteAccess) return;
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
        hideTooltip();
        node.style.setProperty('opacity', '0.55', 'important');
        node.style.setProperty('pointer-events', 'none', 'important');
        node.style.setProperty('cursor', 'wait', 'important');
        pressHiddenButton(window._bchopeContinueBtnRow, 'cal_continuar_teste');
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
        const pTxt = node.parentElement ? (node.parentElement.textContent || '') : '';
        calDonePendingKey = pTxt.replace(/\s*\([^)]*\)/g, '').replace(/\d+/g, '').trim();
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
        if (window._bchopeAnyCalRunning && ((wt >= 1 && wt <= 4) || wt === 8)) {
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

  const paramTip = (desc, obt, util) => ({ desc, obt, util });

  const TIP_VALV_BOMBA = paramTip(
    'Tempo de espera necessário para a válvula motorizada seletora da bomba (Balde x Tanque) concluir completamente seu curso mecânico.',
    'Calibração EOL (Hidráulica): tempo cronometrado desde o acionamento do relé até o operador confirmar a parada do motor.\n\nFórmula: teto(tempo medido em segundos) + 1 s de folga mecânica. Antes da EOL, usa o valor conservador de fábrica (30 s).',
    'Usado na preparação inteligente de válvulas antes de ligar a bomba ou o compressor em todos os Ciclos (Enxágue, Lavagem, Secagem e Completo), nas Utilidades (Encher, Esvaziar e Circulações), na inicialização das Calibrações e na previsão de duração dos ciclos.'
  );
  const TIP_VALV_RETORNO = paramTip(
    'Tempo de espera necessário para a válvula motorizada de retorno (Descarte x Tanque) concluir completamente seu curso mecânico.',
    'Calibração EOL (Hidráulica): tempo cronometrado desde o acionamento do relé até o operador confirmar a parada do motor.\n\nFórmula: teto(tempo medido em segundos) + 1 s de folga mecânica. Antes da EOL, usa o valor conservador de fábrica (30 s).',
    'Usado na preparação de válvulas em todos os Ciclos, Utilidades e Calibrações, além de compor diretamente o tempo de comutação nas etapas de Secagem do Tanque, Sopro Final da Serpentina e na previsão total dos ciclos de Lavagem, Secagem e Completo.'
  );
  const TIP_VALV_TORNEIRA = paramTip(
    'Tempo de espera necessário para a válvula motorizada da entrada da torneira abrir ou fechar de forma estanque.',
    'Calibração EOL (Hidráulica): tempo cronometrado desde o acionamento do relé até o operador confirmar a parada do motor.\n\nFórmula: teto(tempo medido em segundos) + 1 s de folga mecânica. Antes da EOL, usa o valor conservador de fábrica (30 s).',
    'Usado para aguardar o fechamento completo após cargas e enxágues pela torneira, somar margem de segurança no timeout de carga pela torneira e ajustar a duração do Enxágue e do enchimento pré-purga em Ciclos, Utilidades (Encher Tanque) e Calibrações.'
  );
  const TIP_VALV_AR = paramTip(
    'Tempo de espera necessário para a válvula pneumática motorizada (Torneira x Balde) concluir completamente a comutação da linha de ar.',
    'Calibração EOL (Hidráulica): tempo cronometrado desde o acionamento do relé até o operador confirmar a parada do motor.\n\nFórmula: teto(tempo medido em segundos) + 1 s de folga mecânica. Antes da EOL, usa o valor conservador de fábrica (30 s).',
    'Usado para garantir vedação da linha de ar antes da sucção pelo balde (em Enxágue, Lavagem, Utilidades e Calibrações) e somado ao tempo de sopro do trecho do balde durante o ciclo de Secagem (e Completo) e na sua previsão de tempo.'
  );
  const TIP_PWM_MAX = paramTip(
    'Potência máxima (duty cycle PWM de 30% a 100%) suportada pelo misturador magnético sem perder o acoplamento com o peixinho.',
    'Calibração EOL (Hidráulica): varredura automática de 30% a 100% em degraus de 10% (5 s por patamar), gravando o maior patamar estável antes de o operador sinalizar desacoplamento.\n\nCritério de gravação: se desacoplar no patamar atual, grava o patamar imediatamente anterior estável (mínimo de 30%); antes da EOL, usa o valor conservador de fábrica (50%).',
    'Define a velocidade final de agitação na etapa de Diluição do Percarbonato (ciclos Enxágue | Lavagem e Completo) e no acionamento manual da guia Testes, entrando também na validação do Timeout Misturador SW.'
  );
  const TIP_PWM_STEP = paramTip(
    'Intervalo de tempo entre cada incremento de 10% na partida suave do misturador magnético até atingir a velocidade máxima.',
    'Calibração EOL (Hidráulica): testa degraus decrescentes (1000 → 700 → 500 → 350 → 200 ms, com fallback para 1500/2000 ms) e grava o menor intervalo estável sem desacoplamento do peixinho.\n\nTempo total da rampa: teto(((Velocidade Máxima PWM ÷ 10) − 1) × Degrau Rampa PWM ÷ 1000) em segundos.',
    'Controla a rampa de aceleração do misturador durante a Diluição do Percarbonato (ciclos Enxágue | Lavagem e Completo) e na guia Testes, compondo a previsão de tempo da Lavagem e a validação do Timeout Misturador SW.'
  );
  const TIP_ZN_BOMBA = paramTip(
    'Vazão real livre da bomba (sucção pelo Balde) operando sem a restrição hidráulica da serpentina, com a máquina montada em by-pass.',
    'Calibração EOL (Hidráulica — Balde): medida com a máquina em by-pass, cronometrando o enchimento do tanque da boia baixa até a boia alta após o fluxostato confirmar escorva.\n\nFórmula: (Volume Útil do Tanque ÷ tempo real de enchimento em segundos) × 60 (em L/min). Antes da EOL, usa o valor conservador de fábrica (2,50 L/min).',
    'Usada para calcular a quantidade de Pulsos de Diluição do percarbonato (ciclos Enxágue | Lavagem e Completo), o tempo de enchimento pré-purga do trecho do balde na EOL, a estimativa de duração da EOL e o diagnóstico de Redução de Vazão por Atrito no Grupo 6.'
  );
  const TIP_ZN_TORNEIRA = paramTip(
    'Vazão real livre da rede hidráulica (entrada Torneira) operando sem a restrição da serpentina, com a máquina montada em by-pass.',
    'Calibração EOL (Hidráulica — Torneira): medida com a máquina em by-pass, cronometrando o enchimento do tanque da boia baixa até a boia alta pela pressão da torneira.\n\nFórmula: (Volume Útil do Tanque ÷ tempo real de enchimento em segundos) × 60 (em L/min). Antes da EOL, usa o valor conservador de fábrica (2,50 L/min).',
    'Serve de referência da rede hidráulica para calcular o diagnóstico de Redução de Vazão por Atrito pela torneira (Grupo 6), limitar o valor padrão de Vazão Efetiva na Serpentina e estimar o tempo da calibração EOL pela torneira.'
  );
  const TIP_TC_BOMBA = paramTip(
    'Tempo real necessário para encher o tanque (da boia baixa até a boia alta) usando a bomba com a serpentina acoplada e previamente cheia.',
    'Calibração Doméstica (Hidráulica — Balde): cronometrado diretamente na Carga 2 (descontando a escorva pelo fluxostato) e refinado automaticamente nas cargas do ciclo Enxágue | Lavagem.\n\nFallback teórico pré-calibração: teto((Volume Útil do Tanque ÷ Vazão Efetiva padrão da bomba) × 60), onde a vazão padrão é o menor valor entre 1,40 L/min e a Vazão Real sem Serpentina (Bomba).',
    'Origina automaticamente a Vazão Efetiva na Serpentina (Bomba), a Redução de Vazão por Atrito e, junto da Purga, o Volume da Serpentina; define o timeout de segurança de Carga e compõe a previsão de duração dos ciclos Enxágue | Lavagem, Completo e da utilidade Encher Tanque.'
  );
  const TIP_TC_TORNEIRA = paramTip(
    'Tempo real necessário para encher o tanque (da boia baixa até a boia alta) pela pressão da torneira com a serpentina acoplada e previamente cheia.',
    'Calibração Doméstica (Hidráulica — Torneira): cronometrado diretamente na Carga 2 e refinado automaticamente nas cargas do ciclo Enxágue | Lavagem.\n\nFallback teórico pré-calibração: teto((Volume Útil do Tanque ÷ Vazão Efetiva padrão da torneira) × 60), onde a vazão padrão é o menor valor entre 1,60 L/min e a Vazão Real sem Serpentina (Torneira).',
    'Origina automaticamente a Vazão Efetiva na Serpentina (Torneira) e a Redução de Vazão por Atrito; define o timeout de segurança de Carga pela torneira e compõe a previsão de duração dos ciclos Enxágue | Lavagem, Completo e da utilidade Encher Tanque.'
  );
  const TIP_TD = paramTip(
    'Tempo total de esvaziamento completo do tanque com a serpentina acoplada, somando a drenagem até a boia baixa e a espera final sobre a resistência.',
    'Calibração Doméstica (Hidráulica — Balde): drenagem cronometrada até a boia baixa atuar (Passo 3/5) e refinada automaticamente durante as descargas do ciclo Enxágue | Lavagem.\n\nFórmula: tempo base de drenagem até a boia baixa (ou Tempo de Carga teórico da bomba, antes da calibração) + Espera Pós-Boia na Descarga.',
    'Usado para calcular o timeout de segurança de Descarga (aplicado em Ciclos, Utilidades de esvaziamento e Calibrações) e para compor a previsão de duração dos ciclos Enxágue | Lavagem e Completo.'
  );
  const TIP_TD_EXTRA = paramTip(
    'Tempo adicional em que a bomba permanece ligada após o acionamento da boia de nível baixo para esgotar totalmente a água que cobre a resistência no fundo do tanque.',
    'Calibração EOL (Hidráulica — Balde): cronometrado em tiro único após a boia baixa atuar até o operador confirmar em Status que o tanque esvaziou.\n\nRestrição física: o valor gravado é limitado ao teto seguro contra funcionamento a seco (Delay Bloqueio Bomba HW − 2 s), garantindo drenagem completa sem acionar o bloqueio físico da bomba.',
    'Executado ao final de toda drenagem completa do tanque nos ciclos Enxágue | Lavagem e Completo, na utilidade Esvaziar Tanque e nas preparações de EOL e Calibração, além de somar-se ao Tempo de Descarga total.'
  );
  const TIP_TAXA_AQUEC = paramTip(
    'Tempo real necessário para a resistência elevar a temperatura da água do tanque em 1 °C (expresso em s/°C).',
    'Calibração EOL (Hidráulica — Balde): medida durante um aquecimento controlado de +2,0 °C no tanque e refinada automaticamente durante o aquecimento real no ciclo Enxágue | Lavagem.\n\nFórmula: tempo total com a resistência ligada (em segundos) ÷ elevação de temperatura medida (em °C). Antes da calibração, usa o valor conservador de fábrica (60,0 s/°C).',
    'Usada para calcular o tempo estimado e o timeout de segurança do Aquecimento (multiplicado pelo Fator Margem Aquecimento) e para compor a previsão de duração dos ciclos Enxágue | Lavagem e Completo.'
  );
  const TIP_HISTERESE = paramTip(
    'Faixa de queda de temperatura abaixo da Temperatura Alvo necessária para religar a resistência durante a manutenção térmica.',
    'Calibração EOL (Hidráulica — Balde): obtida observando o sobreaquecimento residual (inércia térmica) nos 15 s seguintes ao desligamento da resistência.\n\nFórmula: (temperatura máxima medida 15 s após o corte − temperatura no instante do corte) + 0,5 °C, limitado entre 0,5 °C e 3,0 °C.',
    'Controla o termostato por software durante as etapas de Aquecimento, Diluição e Limpeza nos ciclos Enxágue | Lavagem e Completo, evitando chaveamento excessivo do relé e sobreaquecimento próximo ao bloqueio térmico.'
  );
  const TIP_ESVAZIAR_SERP = paramTip(
    'Tempo contínuo em que a bomba empurra a água restante da serpentina para o descarte após o fluxostato detectar ausência de fluxo.',
    'Calibração Doméstica (Hidráulica — Balde): cronometrado em tiro único com o tanque vazio e a serpentina cheia até o operador confirmar o fim do fluxo no descarte.\n\nRestrição física: o valor gravado é limitado ao intervalo entre 2 s e o teto seguro contra funcionamento a seco (Delay Bloqueio Bomba HW − 2 s).',
    'Usado diretamente na utilidade Esvaziar Tanque & Serpentina para remover a água da serpentina usando apenas a bomba, sem precisar acionar o compressor de ar.'
  );
  const TIP_TEB = paramTip(
    'Tempo real de sopro do compressor necessário para expulsar toda a água do trecho hidráulico do balde/by-pass até cessar o jato no descarte.',
    'Calibração EOL (Pneumático — Balde): medido em tiro único com o compressor após preencher a linha do balde até o operador confirmar em Status que o jato cessou.\n\nFórmula: teto(tempo medido em segundos) + 2 s de margem de segurança, limitado entre 1 s e 120 s.',
    'Somado à Margem Pós-Expulsão Trechos e ao Tempo Válvula Ar para definir a duração exata do Passo 2/4 (Fluxo Balde) do ciclo de Secagem (e Completo), além de compor a previsão de tempo e a validação do Timeout Compressor SW.'
  );
  const TIP_TSQ = paramTip(
    'Tempo total de sopro pneumático necessário para secar completamente o tanque e o dispenser, subdividido em pulsos periódicos de drenagem.',
    'Calibração EOL (Pneumático — Balde): obtido por blocos acumulativos (sem precisar re-molhar); após cada bloco o compressor pausa para inspeção visual até o operador confirmar em Status ou acionar "( +1 Bloco )".\n\nFórmula: número de blocos executados × Período Pulso Secagem Tanque (limitado entre Pulso Dispenser Secagem e 480 s).',
    'Define a duração total e a quantidade de pulsos periódicos de Bomba + Dispenser no Passo 3/4 (Bomba, Dispenser e Tanque) do ciclo de Secagem (e Completo), entrando na previsão de tempo e na validação do Timeout Compressor SW.'
  );
  const TIP_TES = paramTip(
    'Tempo real de sopro do compressor necessário para expulsar toda a coluna de água líquida da serpentina até cessar o jato contínuo no descarte.',
    'Calibração Doméstica (Pneumático — Balde): registrado no 1º clique da passada única contínua de purga com a serpentina cheia.\n\nFórmula: teto(tempo medido até cessar o jato contínuo) + 1 s de margem de segurança, limitado entre 2 s e 180 s.',
    'Somado à Margem Pós-Expulsão Trechos para executar o Passo 1/4 (Fluxo Torneira e Serpentina) do ciclo de Secagem (e Completo), além de habilitar o cálculo indireto do Volume da Serpentina na Calibração e validar o Timeout Compressor SW.'
  );
  const TIP_TFS_AR = paramTip(
    'Tempo adicional de sopro contínuo do compressor após a expulsão da água líquida para eliminar névoa e respingos residuais no interior da serpentina.',
    'Calibração Doméstica (Pneumático — Balde): registrado no 2º clique contínuo na mesma passada da purga (sem desligar o compressor), usando papel toalha na saída do descarte até cessar a névoa.\n\nFórmula: teto(intervalo entre o 1º clique e o 2º clique) + 1 s de margem de segurança, limitado entre 2 s e 180 s.',
    'Somado ao Tempo Válvula Retorno para executar o Passo 4/4 (Sopro Final Serpentina) do ciclo de Secagem (e Completo), compondo a previsão de tempo e a validação do Timeout Compressor SW.'
  );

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

    // 3. Manutenção > EOL & Calibração (controles e parâmetros)
    { match: 'Última Calibração', tip: 'Data e hora da última calibração doméstica concluída para a fonte selecionada (Balde ou Torneira).' },
    { match: '↳ fluxo no descarte parou', tip: 'Nos testes assistidos (Espera Pós-Boia, Expulsão Balde e Secagem do Tanque na EOL; Purga, Sopro Final e Esvaziar Serpentina na Calibração), clique no aviso piscante em Status para confirmar o fim do fluxo/névoa ou que o tanque está seco.' },
    { match: '↳ válvula parou', tip: 'No teste EOL das 4 válvulas motorizadas, clique no aviso piscante em Status assim que o motor de cada válvula parar.' },
    { match: '↳ misturador desacoplou', tip: 'Na rampa PWM EOL do misturador magnético, clique no aviso piscante em Status caso o peixinho perca o acoplamento.' },
    { match: 'Auto-Calibrar', tip: 'Inicia a rotina de medição empírica dos parâmetros com serpentina acoplada, com tempo estimado ao lado.' },
    { match: '↳ Tempo Válvula Bomba', tip: TIP_VALV_BOMBA },
    { match: '↳ Tempo Válvula Retorno', tip: TIP_VALV_RETORNO },
    { match: '↳ Tempo Válvula Torneira', tip: TIP_VALV_TORNEIRA },
    { match: '↳ Tempo Válvula Ar', tip: TIP_VALV_AR },
    { match: '↳ Velocidade Máxima PWM Misturador', tip: TIP_PWM_MAX },
    { match: '↳ Degrau Rampa PWM Misturador', tip: TIP_PWM_STEP },
    { match: '↳ Vazão Real sem Serpentina — Bomba', tip: TIP_ZN_BOMBA },
    { match: '↳ Vazão Real sem Serpentina — Torneira', tip: TIP_ZN_TORNEIRA },
    { match: '↳ Tempo de Carga — Bomba', tip: TIP_TC_BOMBA },
    { match: '↳ Tempo de Carga — Torneira', tip: TIP_TC_TORNEIRA },
    { match: '↳ Tempo de Descarga', tip: TIP_TD },
    { match: '↳ Espera Pós-Boia na Descarga', tip: TIP_TD_EXTRA },
    { match: '↳ Taxa de Aquecimento', tip: TIP_TAXA_AQUEC },
    { match: '↳ Histerese Térmica SW', tip: TIP_HISTERESE },
    { match: '↳ Tempo Esvaziar Serpentina ( Bomba )', tip: TIP_ESVAZIAR_SERP },
    { match: '↳ Tempo Expulsão Balde', tip: TIP_TEB },
    { match: '↳ Tempo Secagem Tanque', tip: TIP_TSQ },
    { match: '↳ Tempo Expulsão Serpentina', tip: TIP_TES },
    { match: '↳ Tempo Sopro Final Serpentina', tip: TIP_TFS_AR },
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
    { match: 'Enxágue | Lavagem', tip: 'Ciclo completo de limpeza química: carga, aquecimento, enxágue inicial, diluição, limpeza com molhos e enxágue final.\nTempo previsto: soma do Tempo de Carga, do maior tempo entre Aquecimento e Enxágue, dos Pulsos de Diluição, das 3 circulações + 3 molhos e das rodadas de enxágue final com descargas.' },
    { match: 'Enxágue', exactPrefix: true, tip: 'Executa apenas o enxágue da serpentina com água limpa, descartando no ralo.\nTempo previsto: (Volume da Serpentina × Fator de Renovação de Água) dividido pela Vazão Efetiva na Serpentina, multiplicado por 60 (arredondado para cima em segundos).' },
    { match: 'Secagem', exactPrefix: true, tip: 'Sopro pneumático sequencial usando os tempos reais calibrados do compressor.\nTempo previsto: soma da Expulsão da Serpentina + Margem, Expulsão do Balde + Margem + Tempo Válvula Ar, Secagem do Tanque + Tempo Válvula Retorno e Sopro Final + Tempo Válvula Retorno.' },
    { match: 'Completo', exactPrefix: true, tip: 'Executa a Lavagem completa seguida automaticamente pelo ciclo de Secagem.\nTempo previsto: soma do tempo previsto de Lavagem com o tempo previsto de Secagem.' },

    // 5. Params ( Flash )
    { match: 'Restaurar TODOS os Parâmetros', tip: 'Restaura APENAS os parâmetros dos Grupos 6 a 10 (editáveis e calibráveis), as medições empíricas e os históricos de EOL/Calibração para o padrão de fábrica.\nPRESERVA intactas as dimensões estruturais do tanque e as constantes internas da guia Firmeware.\nPara zerar e regravar TODA a memória Flash (incluindo a guia Firmeware após recompilar), use o botão "Resetar Flash" na guia Firmeware.' },

    // 3. Manutenção > Firmeware — Parâmetros Estruturais e Internos (todos em 3 seções + 2º parágrafo detalhado em Obtenção)
    { match: 'Volume Total do Tanque', tip: paramTip(
      'Capacidade física total do reservatório em aço inox 304 até a borda superior.',
      'Medição construtiva direta do tanque (padrão de fábrica: 3,0 L), ajustável na guia Firmeware apenas em caso de troca do reservatório.\n\nForma de obtenção: capacidade nominal especificada do recipiente (ou medida em bancada enchendo com jarra graduada até a borda superior), mantida acima do Volume Máximo do Tanque.',
      'Usado exclusivamente como referência estrutural na validação de consistência dos volumes do tanque (Volume Útil < Volume Máximo < Volume Total); não altera cálculos nem execução de ciclos.'
    ) },
    { match: 'Volume Máximo do Tanque', tip: paramTip(
      'Volume físico de segurança do reservatório acima da boia de nível alto antes do transbordamento.',
      'Medição construtiva na bancada (padrão de fábrica: 1,70 L), ajustável na guia Firmeware em caso de alteração física do tanque.\n\nForma de obtenção: medido com jarra graduada enchendo o tanque acima da boia de nível alto até o limite seguro abaixo da tampa e das conexões superiores, preservando folga contra respingos do retorno e do misturador.',
      'Usado apenas na validação estrutural dos volumes do tanque (Volume Útil < Volume Máximo < Volume Total) para impedir configurações inválidas de Volume Útil.'
    ) },
    { match: 'Pulso Bomba na Diluição', tip: paramTip(
      'Duração fixa de cada pulso contínuo da bomba ao injetar água quente através do dispenser durante a diluição do percarbonato.',
      'Constante teórica de processo definida no firmware (13 s em Produção; 10 s em Teste).\n\nComo é dimensionada: como o dispenser trabalha por arraste contínuo, escolhe-se um pulso (entre 10 s e 15 s) que, dividido sobre o tempo total de bombeamento (Volume Útil × Fator de Renovação ÷ Vazão Real sem Serpentina Bomba × 60 ≈ 97 s), gere cerca de 7 a 8 pulsos intercalados com pausas de 5 s (~2 min no total) — janela ideal para dissolver o percarbonato sem resfriar a água nem exceder o Timeout Misturador SW.',
      'Define o tempo de bomba ligada por pulso e o cálculo do número de Pulsos de Diluição na etapa de Diluição dos ciclos Enxágue | Lavagem e Completo, além da validação do Timeout Misturador SW.'
    ) },
    { match: 'Diâmetro Interno das Mangueiras', tip: paramTip(
      'Diâmetro interno físico das mangueiras hidráulicas internas da máquina (em mm).',
      'Especificação física das mangueiras instaladas (padrão: 6,5 mm para mangueira 3/8"), editável no Grupo 6 caso a tubulação seja trocada.\n\nForma de obtenção: medido diretamente no furo interno da mangueira com paquímetro ou obtido na ficha técnica do fabricante (ex.: mangueira DMfit 3/8" externa possui 6,5 mm de diâmetro interno).',
      'Base do cálculo automático dos volumes internos dos 3 trechos hidráulicos (Torneira, Bomba | Bypass e Retorno-Descarte), usados no tempo de enchimento pré-purga das Calibrações.'
    ) },
    { match: 'Comprimento Trecho Torneira', tip: paramTip(
      'Comprimento físico total (em cm) das mangueiras e conexões entre a válvula da torneira e a entrada da serpentina.',
      'Medição física direta feita na montagem da máquina (padrão: 47 cm), editável no Grupo 6 se o trecho for alterado.\n\nForma de obtenção: medido com trena ao longo de toda a extensão das mangueiras e conexões internas entre a saída da válvula da torneira e o engate de entrada da serpentina.',
      'Calcula automaticamente o Volume Trecho Torneira, utilizado para dimensionar o tempo de enchimento pré-purga pela torneira durante a Calibração Doméstica.'
    ) },
    { match: 'Comprimento Trecho Bomba | Bypass', tip: paramTip(
      'Comprimento físico total (em cm) das mangueiras e conexões no trajeto entre a sucção do balde, a bomba e o by-pass.',
      'Medição física direta feita na montagem da máquina (padrão: 100 cm), editável no Grupo 6 se o trecho for alterado.\n\nForma de obtenção: medido com trena somando a mangueira de sucção do balde, a linha interna até a bomba e o laço de by-pass até o retorno.',
      'Calcula automaticamente o Volume Trecho Bomba | Bypass, utilizado para dimensionar o tempo de enchimento pré-purga na EOL (Expulsão Balde) e na Calibração Doméstica.'
    ) },
    { match: 'Comprimento Trecho Retorno-Descarte', tip: paramTip(
      'Comprimento físico total (em cm) das mangueiras e conexões entre a válvula de retorno e a saída de descarte.',
      'Medição física direta feita na montagem da máquina (padrão: 26 cm), editável no Grupo 6 se o trecho for alterado.\n\nForma de obtenção: medido com trena desde a porta de descarte da válvula de retorno até a ponta livre da mangueira de descarte.',
      'Calcula automaticamente o Volume Trecho Retorno-Descarte, somado aos trechos de entrada no cálculo do enchimento pré-purga em EOL e Calibração.'
    ) },
    { match: 'Temperatura Máxima Bloqueio HW', tip: paramTip(
      'Temperatura física de abertura do termostato de segurança em hardware (W1209/bimetálico) que corta diretamente a resistência.',
      'Configuração física definida no dispositivo de hardware instalado (padrão: 60 °C), editável no Grupo 8 quando o termostato é trocado ou reajustado.\n\nForma de obtenção: lida diretamente no setpoint do termostato físico instalado no tanque (mantida abaixo do limite térmico das mangueiras e conexões hidráulicas).',
      'Atua como teto térmico absoluto de validação e sincroniza automaticamente a Temperatura Máxima Bloqueio SW para 2 °C abaixo do hardware, garantindo corte prévio por software nos ciclos Enxágue | Lavagem, Completo, EOL e Testes.'
    ) },
    { match: 'Delay Bloqueio Bomba HW', tip: paramTip(
      'Temporização física do relé temporizador de hardware que desliga a bomba em caso de operação a seco sem sinal de fluxo.',
      'Ajuste físico do relé temporizador instalado (padrão: 30 s), editável no Grupo 10 quando o dispositivo de proteção é trocado ou regulado.\n\nForma de obtenção: cronometrada em bancada simulando bomba sem fluxo até o corte físico do relé (ou lida diretamente no ajuste do módulo temporizador).',
      'Sincroniza automaticamente o Timeout Bomba Seco SW (2 s abaixo do hardware) e define o teto máximo seguro para Espera Pós-Boia na Descarga e Tempo Esvaziar Serpentina em todos os Ciclos, Utilidades, Testes e Calibrações.'
    ) },
    { match: 'Delay Bloqueio Compressor HW', tip: paramTip(
      'Temporização máxima física do relé temporizador de hardware que protege o compressor contra funcionamento contínuo excessivo.',
      'Ajuste físico do relé temporizador instalado (padrão: 600 s), editável no Grupo 10 quando o dispositivo de proteção é trocado ou regulado.\n\nForma de obtenção: lida no ajuste do temporizador de proteção física do compressor, dimensionado abaixo do limite contínuo de aquecimento recomendado pelo fabricante do motor.',
      'Sincroniza automaticamente o Timeout Compressor SW (~90% do valor do hardware) e serve de limite superior na validação da duração total do ciclo de Secagem e das purgas de EOL e Calibração.'
    ) },
    { match: 'Volume Trecho Torneira', tip: paramTip(
      'Volume interno de água contido na tubulação entre a válvula da torneira e a entrada da serpentina.',
      'Calculado automaticamente pelo firmware sempre que o diâmetro das mangueiras ou o comprimento do trecho é alterado.\n\nFórmula: π × (Diâmetro Interno das Mangueiras ÷ 20)² × Comprimento Trecho Torneira ÷ 1000 (em litros). Com 6,5 mm e 47 cm, resulta em ~0,016 L.',
      'Somado ao Volume da Serpentina e ao Volume Trecho Retorno-Descarte para calcular o tempo exato de enchimento pré-purga pela torneira na Calibração Doméstica.'
    ) },
    { match: 'Volume Trecho Bomba | Bypass', tip: paramTip(
      'Volume interno de água contido no trecho entre a sucção do balde, a bomba e o by-pass.',
      'Calculado automaticamente pelo firmware sempre que o diâmetro das mangueiras ou o comprimento do trecho é alterado.\n\nFórmula: π × (Diâmetro Interno das Mangueiras ÷ 20)² × Comprimento Trecho Bomba | Bypass ÷ 1000 (em litros). Com 6,5 mm e 100 cm, resulta em ~0,033 L.',
      'Usado no cálculo do tempo de enchimento pré-purga antes da Expulsão Balde (EOL) e da Purga da Serpentina (Calibração Doméstica).'
    ) },
    { match: 'Volume Trecho Retorno-Descarte', tip: paramTip(
      'Volume interno de água contido na tubulação entre a válvula de retorno e a saída de descarte.',
      'Calculado automaticamente pelo firmware sempre que o diâmetro das mangueiras ou o comprimento do trecho é alterado.\n\nFórmula: π × (Diâmetro Interno das Mangueiras ÷ 20)² × Comprimento Trecho Retorno-Descarte ÷ 1000 (em litros). Com 6,5 mm e 26 cm, resulta em ~0,009 L.',
      'Somado aos volumes de entrada para garantir que o enchimento pré-purga (EOL e Calibração) preencha toda a linha até a ponta do descarte.'
    ) },
    { match: 'Fator de Renovação de Água', tip: paramTip(
      'Número de trocas completas de volume de água aplicadas nos enxágues e na diluição para garantir remoção química eficaz.',
      'Constante teórica de processo definida no código do firmware (3× em Produção; 1× em Teste).\n\nCritério teórico: pela lei de diluição contínua em mistura perfeita (resíduo restante = 1 ÷ eⁿ, sendo n o número de trocas), cada troca completa reduz o resíduo para ~36,8%; com 3 trocas (1 ÷ e³ ≈ 4,98%), os resíduos caem abaixo de 5% equilibrando eficiência de lavagem e economia de água.',
      'Multiplica o Volume da Serpentina no cálculo da duração do ciclo Enxágue, multiplica o Volume Útil nos Pulsos de Diluição e define a quantidade de rodadas do Enxágue Final nos ciclos Enxágue | Lavagem e Completo.'
    ) },
    { match: 'Pausa Bomba na Diluição', tip: paramTip(
      'Tempo de descanso da bomba entre pulsos consecutivos durante a dissolução do percarbonato no dispenser.',
      'Constante empírica de processo definida no código do firmware (5 s em Produção; 2 s em Teste).\n\nComo é obtida: estimada em testes de bancada como o intervalo mínimo para o misturador magnético manter o vórtice estável e dissolver os grânulos no copo do dispenser antes do pulso seguinte, evitando arrastar pó não dissolvido para a bomba.',
      'Executada entre os pulsos de bomba na etapa de Diluição dos ciclos Enxágue | Lavagem e Completo, compondo também a previsão de tempo e a validação do Timeout Misturador SW.'
    ) },
    { match: 'Limpeza: Circulação Inicial', tip: paramTip(
      'Duração da primeira circulação contínua da solução quente de percarbonato pela serpentina.',
      'Constante de processo CIP definida no código do firmware (180 s = 3 min em Produção; 20 s em Teste).\n\nComo é dimensionada: calculada para promover múltiplas trocas completas do volume da serpentina com solução quente recém-ativada (acima de 3× o tempo de passagem pelo tubo), aquecer o metal e desprender sujeira inicial, mantendo folga abaixo do Timeout Bomba Contínuo SW (240 s).',
      'Define o tempo da 1ª iteração de limpeza nos ciclos Enxágue | Lavagem e Completo, compondo sua previsão de duração e a validação do Timeout Bomba Contínuo SW.'
    ) },
    { match: 'Limpeza: Tempo de Molho', tip: paramTip(
      'Tempo de repouso com a bomba desligada entre circulações para ação química do oxigênio ativo.',
      'Constante de processo químico definida no código do firmware (120 s = 2 min por molho em Produção; 30 s em Teste).\n\nCritério de processo: 3 molhos de 2 min intercalados com circulações totalizam ~10 min de contato químico ativo a ~50 °C — janela suficiente para o oxigênio ativo do percarbonato quebrar proteínas e pedra cervejeira antes que a solução esfrie demais na serpentina.',
      'Executado nos 3 intervalos de molho do Passo 4/5 nos ciclos Enxágue | Lavagem e Completo, integrando o cálculo de tempo previsto.'
    ) },
    { match: 'Limpeza: Circulação Curta', tip: paramTip(
      'Duração das circulações intermediárias de renovação da solução quente entre os molhos.',
      'Constante de processo CIP definida no código do firmware (30 s em Produção; 10 s em Teste).\n\nComo é dimensionada: estimada em função do volume interno da serpentina (~1,3 L) e da vazão efetiva da bomba para deslocar a parcela de solução já reagida dentro do tubo e repor solução quente oxigenada vinda do tanque para o molho seguinte.',
      'Define o tempo da 2ª e da 3ª iterações de limpeza nos ciclos Enxágue | Lavagem e Completo e compõe sua previsão de duração.'
    ) },
    { match: 'Enxágue Final: Duração Total', tip: paramTip(
      'Duração total de circulação com água limpa em cada rodada do enxágue final pós-limpeza.',
      'Constante de processo definida no código do firmware (60 s por rodada em Produção; 30 s em Teste).\n\nComo é dimensionada: tempo suficiente para circular integralmente a carga de água limpa do tanque pela serpentina e pelas paredes internas em cada rodada (repetidas conforme o Fator de Renovação de Água), removendo completamente traços alcalinos do percarbonato.',
      'Executada em cada rodada do Passo 5/5 (repetida conforme o Fator de Renovação de Água) nos ciclos Enxágue | Lavagem e Completo, compondo o tempo previsto.'
    ) },
    { match: 'Enxágue Final: Dispenser ON', tip: paramTip(
      'Tempo inicial de cada rodada do enxágue final em que a válvula do dispenser permanece aberta para lavagem interna do copo.',
      'Constante de processo definida no código do firmware (10 s iniciais de cada rodada em Produção; 5 s em Teste).\n\nComo é dimensionada: na vazão livre da bomba (~2,5 L/min ≈ 42 mL/s), 10 s injetam ~420 mL de água limpa pelo copo do dispenser em cada rodada — múltiplas vezes seu volume interno — mantendo os 50 s restantes dedicados à serpentina (sempre menor que Enxágue Final: Duração Total).',
      'Controla a abertura da válvula do dispenser no início de cada rodada do Passo 5/5 nos ciclos Enxágue | Lavagem e Completo.'
    ) },
    { match: 'Período Pulso Secagem Tanque', tip: paramTip(
      'Intervalo total de cada ciclo periódico de drenagem assistida durante a secagem pneumática do tanque.',
      'Constante empírica de processo definida no código do firmware (75 s em Produção; 15 s em Teste), também usada como duração de cada bloco acumulativo na EOL.\n\nComo é dimensionada: soma de 20 s de fluxo desviado pelo dispenser (com 10 s iniciais de bomba drenando o fundo) mais 55 s de sopro direto no tanque — intervalo prático para que gotículas escorram das paredes até o fundo antes da próxima drenagem.',
      'Divide o Tempo Secagem Tanque em ciclos regulares de pulsos de drenagem no Passo 3/4 do ciclo de Secagem (e Completo) e define a duração de cada bloco na calibração EOL.'
    ) },
    { match: 'Pulso Dispenser Secagem', tip: paramTip(
      'Duração de abertura da válvula do dispenser em cada pulso periódico de secagem do tanque.',
      'Constante empírica de processo definida no código do firmware (20 s em Produção; 6 s em Teste).\n\nCritério de dimensionamento: definida acima do Pulso Bomba Secagem (10 s) e abaixo do Período Pulso Secagem Tanque (75 s), dando tempo suficiente para o ar comprimido atravessar e secar o copo do dispenser sem derrubar a pressão de secagem no tanque principal.',
      'Aciona a válvula do dispenser em cada ciclo periódico do Passo 3/4 do ciclo de Secagem (e Completo) e durante os blocos da calibração EOL de Secagem do Tanque.'
    ) },
    { match: 'Pulso Bomba Secagem', tip: paramTip(
      'Tempo breve de acionamento da bomba no início de cada pulso de secagem do tanque para drenar gotículas acumuladas no fundo.',
      'Constante empírica de processo e segurança definida no código do firmware (10 s em Produção; 3 s em Teste).\n\nCritério de dimensionamento: tempo curto suficiente para expulsar o pequeno acúmulo de água no fundo do tanque, mantido propositalmente bem abaixo do Timeout Bomba Seco SW (28 s) e limitado a no máximo a duração do Pulso Dispenser Secagem (20 s).',
      'Aciona a bomba junto ao dispenser no início de cada período do Passo 3/4 do ciclo de Secagem (e Completo) e nos blocos da calibração EOL.'
    ) },
    { match: 'Temperatura Máxima Bloqueio SW', tip: paramTip(
      'Limite térmico máximo monitorado por software que desliga imediatamente a resistência antes da atuação do termostato físico.',
      'Calculada automaticamente pelo firmware a partir da Temperatura Máxima Bloqueio HW (padrão: 58,0 °C para hardware de 60,0 °C), atualizada sempre que o valor de HW é editado no Grupo 8.\n\nFórmula: Temperatura Máxima Bloqueio HW − 2,0 °C (com piso mínimo de 45,0 °C). A folga de 2 °C compensa eventuais diferenças de leitura entre o sensor digital DS18B20 e o termostato físico, assegurando corte prévio por software.',
      'Supervisiona continuamente a resistência a cada 500 ms nos ciclos Enxágue | Lavagem, Completo, EOL e na guia Testes, além de limitar o teto da Temperatura Alvo.'
    ) },
    { match: 'Timeout Bomba Seco SW', tip: paramTip(
      'Tempo máximo contínuo em que a bomba pode permanecer ligada sem sinal de passagem de água no fluxostato antes do corte por software.',
      'Calculado automaticamente pelo firmware a partir do Delay Bloqueio Bomba HW (padrão: 28 s para hardware de 30 s), atualizado sempre que o valor de HW é editado no Grupo 10.\n\nFórmula: Delay Bloqueio Bomba HW − 2 s (com piso mínimo de 6 s). A margem de 2 s garante que a proteção por software corte antes do relé temporizador físico, mantendo o hardware como segunda barreira independente.',
      'Protege a bomba contra funcionamento a seco a cada 500 ms em todos os Ciclos, Utilidades, Calibrações e na guia Testes, além de limitar a escorva, a Espera Pós-Boia e o Tempo Esvaziar Serpentina.'
    ) },
    { match: 'Timeout Bomba Contínuo SW', tip: paramTip(
      'Tempo máximo contínuo permitido para a bomba operar ininterruptamente antes do corte de segurança por software.',
      'Constante teórica de segurança definida no código do firmware (240 s = 4 min).\n\nComo é dimensionada: calculada tomando a maior etapa contínua prevista da bomba (Limpeza: Circulação Inicial de 180 s ou ciclo Enxágue completo) acrescida de ~33% de margem (180 s × 1,33 ≈ 240 s), protegendo o motor da bomba contra operação contínua indefinida sem causar falsos cortes.',
      'Supervisiona continuamente a bomba em todos os Ciclos, Utilidades, Calibrações e Testes, limitando também o teto máximo dos timeouts de Carga, Descarga e enchimento pré-purga.'
    ) },
    { match: 'Timeout Compressor SW', tip: paramTip(
      'Tempo máximo contínuo permitido para o compressor de ar operar antes do desligamento de proteção por software.',
      'Calculado automaticamente pelo firmware a partir do Delay Bloqueio Compressor HW (padrão: 540 s = 9 min para hardware de 600 s), atualizado sempre que o valor de HW é editado no Grupo 10.\n\nFórmula: arredondamento de (Delay Bloqueio Compressor HW × 0,90), limitado a no máximo (Delay Bloqueio Compressor HW − 10 s) e piso mínimo de 30 s, garantindo corte por software antes do relé físico.',
      'Supervisiona o compressor a cada 500 ms no ciclo de Secagem (e Completo), nas purgas de EOL/Calibração e na guia Testes, além de validar a duração total da Secagem.'
    ) },
    { match: 'Timeout Misturador SW', tip: paramTip(
      'Tempo máximo contínuo permitido para o misturador magnético operar sem desligamento antes da proteção por software.',
      'Constante teórica de segurança definida no código do firmware (180 s = 3 min).\n\nComo é dimensionada: calculada acima do tempo total da etapa de Diluição — rampa PWM + (Pulsos de Diluição × Pulso Bomba na Diluição) + ((Pulsos − 1) × Pausa Bomba na Diluição), típica de ~120 a 140 s — somada a ~30% a 40% de folga de segurança.',
      'Supervisiona continuamente o misturador durante a Diluição (ciclos Enxágue | Lavagem e Completo), na calibração EOL e no teste manual da guia Testes.'
    ) },
    { match: 'Timeout Feedback Dispositivos HW', tip: paramTip(
      'Janela máxima de espera pelo retorno físico de 12 V (optoacopladores) confirmando a energização efetiva de Bomba, Resistência, Compressor ou Torneira.',
      'Constante técnica de segurança definida no código do firmware (1500 ms).\n\nComo é dimensionada: soma do tempo de atracamento mecânico do relé (~15–30 ms), do atraso do optoacoplador e do filtro debounce de entrada com 2 a 3 ciclos do loop de supervisão (500 ms cada), evitando falsos alarmes sem retardar a detecção de falhas elétricas reais.',
      'Usado a cada 500 ms pela supervisão de segurança em todos os Ciclos, Utilidades, Calibrações e Testes para detectar falhas elétricas ou bloqueios físicos de hardware.'
    ) },
    { match: 'Fator Margem Aquecimento', tip: paramTip(
      'Multiplicador de segurança aplicado ao tempo teórico de aquecimento para calcular o timeout térmico.',
      'Constante teórica de segurança definida no código do firmware (1,55× em Produção; 2,00× em Teste).\n\nFórmula e critério: entra em Timeout Aquecimento = teto(Taxa de Aquecimento × (Temperatura Alvo − Temperatura Ambiente) × Fator Margem Aquecimento). A folga de +55% compensa variações de tensão da rede/fonte, perda térmica ambiente e água inicial mais fria.',
      'Multiplica o tempo estimado de aquecimento (Taxa de Aquecimento × variação térmica) para gerar o timeout de segurança na etapa de Aquecimento dos ciclos Enxágue | Lavagem, Completo e da EOL.'
    ) },
    { match: 'Fator Margem Carga | Descarga', tip: paramTip(
      'Multiplicador de segurança aplicado aos tempos estimados de carga, descarga e testes assistidos para gerar seus respectivos timeouts.',
      'Constante teórica de segurança definida no código do firmware (2,50×).\n\nFórmula e critério: entra em Timeout = teto(Tempo Estimado de Carga ou Descarga × 2,50), limitado entre piso de 90 s e teto de (Timeout Bomba Contínuo SW − 5 s). O fator 2,5× absorve baixa pressão da torneira, escorva lenta ou obstrução parcial nas mangueiras.',
      'Calcula os timeouts de segurança de Carga e Descarga (Ciclos e Utilidades) e os limites máximos das contagens regressivas de válvulas e purgas pneumáticas na EOL e na Calibração.'
    ) },
    { match: 'Comprimento da Serpentina ( Default )', tip: paramTip(
      'Comprimento nominal de referência da serpentina (em m) utilizado apenas antes de existir uma medição empírica do Volume da Serpentina.',
      'Constante geométrica de fallback definida no código do firmware (26,0 m em Produção; 5,0 m em Teste), substituída automaticamente assim que o Volume da Serpentina é calibrado.\n\nFórmula teórica de volume: π × (Diâmetro Interno Default ÷ 2)² × (Comprimento Default × 100) ÷ 1000 (em litros). Com 26,0 m e 0,80 cm, estima ~1,31 L até a primeira Calibração Doméstica.',
      'Usado junto ao Diâmetro Interno da Serpentina (Default) para estimar o Volume da Serpentina teórico — e, a partir dele, a duração inicial do Enxágue e do enchimento pré-purga — antes da primeira Calibração Doméstica.'
    ) },
    { match: 'Diâmetro Interno da Serpentina ( Default )', tip: paramTip(
      'Diâmetro interno nominal do tubo da serpentina (em cm) utilizado apenas antes de existir uma medição empírica do Volume da Serpentina.',
      'Constante geométrica de fallback definida no código do firmware (0,80 cm, padrão interno de tubo 3/8"), substituída automaticamente assim que o Volume da Serpentina é calibrado.\n\nFórmula teórica de volume: π × (Diâmetro Interno Default ÷ 2)² × (Comprimento Default × 100) ÷ 1000 (em litros). Assim que a Calibração Doméstica mede o volume real da serpentina, o valor empírico prevalece.',
      'Usado junto ao Comprimento da Serpentina (Default) para calcular o Volume da Serpentina teórico antes da calibração, suportando o Enxágue inicial e as estimativas de tempo.'
    ) },

    // Grupos 6 a 10 (Parâmetros Editáveis e Calibráveis/Informativos — todos em 3 seções)
    { match: 'Tempo Válvula Bomba', tip: TIP_VALV_BOMBA },
    { match: 'Tempo Válvula Retorno', tip: TIP_VALV_RETORNO },
    { match: 'Tempo Válvula Torneira', tip: TIP_VALV_TORNEIRA },
    { match: 'Tempo Válvula Ar', tip: TIP_VALV_AR },
    { match: 'Volume Útil do Tanque', tip: paramTip(
      'Volume efetivo de água compreendido entre a boia de nível baixo e a boia de nível alto; é a régua mestra hidráulica de todo o sistema.',
      'Medição direta na bancada (padrão: 1,35 L), editável no Grupo 6 caso as boias sejam reposicionadas.\n\nForma de obtenção: enche-se o tanque até a boia alta atuar e mede-se em jarra graduada exatamente o volume drenado até o instante em que a boia de nível baixo atua.',
      'Base do cálculo das Vazões sem Serpentina (EOL), das Vazões Efetivas na Serpentina (Calibração), da quantidade de Pulsos de Diluição (Lavagem) e das estimativas de carga e descarga em todos os Ciclos e Utilidades.'
    ) },
    { match: 'Vazão Real sem Serpentina ( Bomba )', tip: TIP_ZN_BOMBA },
    { match: 'Vazão Real sem Serpentina ( Torneira )', tip: TIP_ZN_TORNEIRA },
    { match: 'Tempo de Carga ( Bomba )', tip: TIP_TC_BOMBA },
    { match: 'Tempo de Carga ( Torneira )', tip: TIP_TC_TORNEIRA },
    { match: 'Tempo de Descarga', tip: TIP_TD },
    { match: 'Vazão Efetiva na Serpentina ( Bomba )', tip: paramTip(
      'Vazão real de água atravessando a serpentina quando impulsionada pela bomba (sucção pelo Balde).',
      'Calculada automaticamente em tempo real pelo firmware a partir do Tempo de Carga (Bomba) calibrado ou refinado na Lavagem.\n\nFórmula: (Volume Útil do Tanque ÷ Tempo de Carga Bomba em segundos) × 60 (em L/min). Antes da primeira calibração, assume o menor valor entre o fallback de fábrica (1,40 L/min) e a Vazão Real sem Serpentina (Bomba).',
      'Define a duração exata do ciclo Enxágue (modo Balde), participa do cálculo do Volume da Serpentina na Calibração, dimensiona o enchimento pré-purga e alimenta o diagnóstico de Redução de Vazão por Atrito.'
    ) },
    { match: 'Vazão Efetiva na Serpentina ( Torneira )', tip: paramTip(
      'Vazão real de água atravessando a serpentina impulsionada pela pressão da rede hidráulica (Torneira).',
      'Calculada automaticamente em tempo real pelo firmware a partir do Tempo de Carga (Torneira) calibrado ou refinado na Lavagem.\n\nFórmula: (Volume Útil do Tanque ÷ Tempo de Carga Torneira em segundos) × 60 (em L/min). Antes da primeira calibração, assume o menor valor entre o fallback de fábrica (1,60 L/min) e a Vazão Real sem Serpentina (Torneira).',
      'Define a duração exata do ciclo Enxágue (modo Torneira), dimensiona o enchimento pré-purga pela torneira na Calibração e alimenta o diagnóstico de Redução de Vazão por Atrito.'
    ) },
    { match: 'Redução de Vazão por Atrito ( Bomba )', tip: paramTip(
      'Percentual de perda de vazão imposto pelo atrito e restrição hidráulica da serpentina no modo Bomba (Balde).',
      'Calculado automaticamente em tempo real pelo firmware como telemetria de diagnóstico (não é gravado na memória Flash).\n\nFórmula: (1 − (Vazão Efetiva na Serpentina Bomba ÷ Vazão Real sem Serpentina Bomba)) × 100%, limitado entre 0% e 99%.',
      'Uso exclusivamente diagnóstico e informativo no Grupo 6 (não altera execução de ciclos), ajudando a identificar obstruções, dobras ou incrustações internas na serpentina.'
    ) },
    { match: 'Redução de Vazão por Atrito ( Torneira )', tip: paramTip(
      'Percentual de perda de vazão imposto pelo atrito e restrição hidráulica da serpentina no modo Torneira.',
      'Calculado automaticamente em tempo real pelo firmware como telemetria de diagnóstico (não é gravado na memória Flash).\n\nFórmula: (1 − (Vazão Efetiva na Serpentina Torneira ÷ Vazão Real sem Serpentina Torneira)) × 100%, limitado entre 0% e 99%.',
      'Uso exclusivamente diagnóstico e informativo no Grupo 6 (não altera execução de ciclos), permitindo acompanhar perda de carga e eventuais entupimentos na serpentina.'
    ) },
    { match: 'Volume da Serpentina', tip: paramTip(
      'Capacidade volumétrica interna real da serpentina conectada à máquina (em litros).',
      'Calculado automaticamente na Calibração Doméstica (modo Balde) quando a Purga da Serpentina e o Tempo de Carga (Bomba) são executados juntos.\n\nFórmula empírica: (Vazão Efetiva na Serpentina Bomba ÷ 60) × (Tempo Carga 1 com serpentina vazia − Tempo Carga 2 com serpentina cheia). Antes da calibração, usa o volume cilíndrico teórico calculado pelos parâmetros Default de Comprimento e Diâmetro da Serpentina.',
      'Usado no cálculo da duração do ciclo Enxágue (e do enxágue inicial da Lavagem/Completo) e no tempo de enchimento pré-purga da serpentina na Calibração.'
    ) },
    { match: 'Espera Pós-Boia na Descarga', tip: TIP_TD_EXTRA },
    { match: 'Tempo Esvaziar Serpentina ( Bomba )', tip: TIP_ESVAZIAR_SERP },
    { match: 'Pulsos de Diluição', tip: paramTip(
      'Quantidade e duração de cada pulso da bomba usados para diluir e arrastar o percarbonato do dispenser para o tanque.',
      'Calculado automaticamente em tempo real pelo firmware sempre que um dos parâmetros hidráulicos ou de diluição muda.\n\nFórmula: teto(((Volume Útil do Tanque × Fator de Renovação de Água) ÷ Vazão Real sem Serpentina Bomba) × 60 ÷ Pulso Bomba na Diluição). Exemplo: com 1,35 L, fator 3×, 2,50 L/min e pulso de 13 s, resulta em teto(97,2 ÷ 13) = 8 pulsos de 0:13 min.',
      'Executa exatamente essa contagem de pulsos e pausas no Passo 3/5 (Diluição) dos ciclos Enxágue | Lavagem e Completo, compondo sua previsão de duração e a validação do Timeout Misturador SW.'
    ) },
    { match: 'Taxa de Aquecimento', tip: TIP_TAXA_AQUEC },
    { match: 'Temperatura Alvo', tip: paramTip(
      'Temperatura desejada da água no tanque para iniciar a diluição do percarbonato e a limpeza química da serpentina.',
      'Preferência operacional definida pelo usuário no Grupo 8 (padrão: 50,0 °C), limitada acima da Temperatura Ambiente e abaixo da Temperatura Máxima Bloqueio SW.\n\nCritério químico: entre 50 °C e 55 °C o percarbonato de sódio libera oxigênio ativo rapidamente com máxima eficácia de limpeza, mantendo folga térmica segura abaixo do bloqueio SW (58 °C).',
      'Define o ponto de corte do aquecimento e a referência do termostato nos ciclos Enxágue | Lavagem e Completo, além de recalcular o tempo previsto e o timeout de segurança do aquecimento.'
    ) },
    { match: 'Histerese Térmica SW', tip: TIP_HISTERESE },
    { match: 'Tempo Expulsão Balde', tip: TIP_TEB },
    { match: 'Tempo Secagem Tanque', tip: TIP_TSQ },
    { match: 'Tempo Expulsão Serpentina', tip: TIP_TES },
    { match: 'Tempo Sopro Final Serpentina', tip: TIP_TFS_AR },
    { match: 'Margem Pós-Expulsão Trechos', tip: paramTip(
      'Folga adicional de sopro de ar (em segundos) acrescentada após a expulsão da água líquida para completar a secagem das mangueiras internas.',
      'Preferência operacional definida pelo usuário no Grupo 9 (padrão: 6 s em Produção; 4 s em Teste).\n\nCritério prático: compensa pequenas variações de umidade residual e o tempo de escoamento das gotículas aderidas nas paredes internas dos trechos Torneira e Balde após cessar o jato principal.',
      'Somada ao Tempo Expulsão Serpentina (Passo 1/4) e ao Tempo Expulsão Balde (Passo 2/4) no ciclo de Secagem (e Completo), compondo a previsão de duração e a validação do Timeout Compressor SW.'
    ) },
    { match: 'Velocidade Máxima PWM Misturador', tip: TIP_PWM_MAX },
    { match: 'Degrau Rampa PWM Misturador', tip: TIP_PWM_STEP }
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
    tooltipEl.style.setProperty('max-width', '460px', 'important');
    tooltipEl.style.setProperty('padding', '10px 13px', 'important');
    tooltipEl.style.setProperty('border-radius', '7px', 'important');
    tooltipEl.style.setProperty('background', 'rgba(20, 24, 30, 0.98)', 'important');
    tooltipEl.style.setProperty('color', '#f1f5f9', 'important');
    tooltipEl.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.22)', 'important');
    tooltipEl.style.setProperty('box-shadow', '0 8px 26px rgba(0, 0, 0, 0.55)', 'important');
    tooltipEl.style.setProperty('font-size', '12.5px', 'important');
    tooltipEl.style.setProperty('line-height', '1.42', 'important');
    tooltipEl.style.setProperty('pointer-events', 'none', 'important');
    tooltipEl.style.setProperty('display', 'none', 'important');
    tooltipEl.style.setProperty('white-space', 'pre-line', 'important');
    document.body.appendChild(tooltipEl);
    return tooltipEl;
  }

  function renderTooltipContent(el, tipData) {
    el.textContent = '';
    if (tipData && typeof tipData === 'object' && (tipData.desc || tipData.obt || tipData.util)) {
      const sections = [
        { title: 'Descrição', body: tipData.desc },
        { title: 'Obtenção', body: tipData.obt },
        { title: 'Utilidade', body: tipData.util }
      ].filter(s => s.body);
      sections.forEach((sec, idx) => {
        const block = document.createElement('div');
        if (idx > 0) {
          block.style.setProperty('margin-top', '8px', 'important');
          block.style.setProperty('padding-top', '8px', 'important');
          block.style.setProperty('border-top', '1px solid rgba(255, 255, 255, 0.16)', 'important');
        }
        const titleEl = document.createElement('div');
        titleEl.textContent = sec.title;
        titleEl.style.setProperty('font-size', '12px', 'important');
        titleEl.style.setProperty('font-weight', '700', 'important');
        titleEl.style.setProperty('color', '#7dd3fc', 'important');
        titleEl.style.setProperty('margin-bottom', '3px', 'important');
        titleEl.style.setProperty('line-height', '1.25', 'important');

        const bodyEl = document.createElement('div');
        const paragraphs = String(sec.body).split('\n\n').map(p => p.trim()).filter(Boolean);
        if (paragraphs.length > 1) {
          paragraphs.forEach((pText, pIdx) => {
            const pEl = document.createElement('div');
            pEl.textContent = pText;
            pEl.style.setProperty('font-size', '12.5px', 'important');
            pEl.style.setProperty('font-weight', '400', 'important');
            pEl.style.setProperty('color', pIdx > 0 ? '#cbd5e1' : '#f1f5f9', 'important');
            pEl.style.setProperty('line-height', '1.42', 'important');
            if (pIdx > 0) {
              pEl.style.setProperty('margin-top', '6px', 'important');
            }
            bodyEl.appendChild(pEl);
          });
        } else {
          bodyEl.textContent = sec.body;
          bodyEl.style.setProperty('font-size', '12.5px', 'important');
          bodyEl.style.setProperty('font-weight', '400', 'important');
          bodyEl.style.setProperty('color', '#f1f5f9', 'important');
          bodyEl.style.setProperty('line-height', '1.42', 'important');
        }

        block.appendChild(titleEl);
        block.appendChild(bodyEl);
        el.appendChild(block);
      });
      return;
    }
    el.textContent = String(tipData || '');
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
    if (top + rect.height + pad > vh) top = Math.max(pad, vh - rect.height - pad);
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
    renderTooltipContent(el, row._bchopeTipText);
    el.style.setProperty('display', 'block', 'important');
    positionTooltip(x, y);
  }

  function resolveTooltipForRow(row, txt, rawText) {
    const normRaw = normalizeSpaces(rawText);
    if (row.dataset.bchopeFwUltima === '1' || normRaw.includes('Última Atualização') || normRaw.includes('Última Calibração [FW]')) {
      return 'Data e hora da última alteração gravada na memória Flash ("—" indica valores originais de fábrica).\nBotão "Resetar Flash" (Reset TOTAL de fábrica): regrava TODA a memória Flash com os valores iniciais do código (dimensões físicas e constantes da guia Firmeware + Grupos 6 a 10 + medições empíricas e históricos de EOL/Calibração) e apaga a data/hora da Última Atualização. Use após recompilar o firmware.\nDiferença: "Restaurar TODOS os Parâmetros" (Grupo 5) restaura apenas os Grupos 6 a 10 e calibrações, preservando a guia Firmeware.';
    }
    if (row.dataset.bchopeEolUltima === '1' || normRaw.includes('Última Calibração [EOL]')) {
      return 'Data e hora da última calibração de fábrica (EOL) concluída em modo bypass.';
    }
    if (row.dataset.bchopeEolFonte === '1' || normRaw.includes('Fonte Externa [EOL]')) {
      return 'Define a fonte de água na calibração EOL em bypass: OFF = Balde (principal: calibra parâmetros específicos de Balde + todos os parâmetros comuns; desabilita apenas Torneira); ON = Torneira (calibra somente os parâmetros específicos de Torneira).';
    }
    if (row.dataset.bchopeEolCfg === '1' || normRaw.includes('Configuração [EOL]') || (txt.startsWith('Configuração') && txt.includes('By-Pass'))) {
      return 'Montagem obrigatória da bancada EOL: conecte a mangueira em by-pass direto, sem serpentina acoplada.';
    }
    if (row.dataset.bchopeCalCfg === '1' || (txt.startsWith('Configuração') && txt.includes('Com Serpentina'))) {
      return 'Montagem obrigatória da Calibração: mantenha a serpentina da chopeira conectada à máquina.';
    }
    if (row.dataset.bchopeSecTitle === 'hidraulica' || /^HIDRÁULICA\b/i.test(txt)) {
      return 'Calibrações hidráulicas: marque ou desmarque o checkbox à direita para ativar/desativar rapidamente todos os itens hidráulicos aplicáveis à Fonte Externa selecionada (Balde ou Torneira).';
    }
    if (row.dataset.bchopeSecTitle === 'pneumatico' || /^PNEUMÁTICO\b/i.test(txt)) {
      return 'Calibrações pneumáticas (compressor): marque ou desmarque o checkbox à direita para ativar/desativar rapidamente todos os testes de secagem aplicáveis à Fonte Externa selecionada (disponíveis no modo Balde).';
    }
    if (txt === 'Informar' || normRaw.includes('Informar [Cal]')) {
      return 'Eventos assistidos obrigatórios durante a rotina: confirme cada etapa clicando no aviso piscante em destaque na barra Status.';
    }
    if (row.dataset.bchopeEolAutoCal === '1' || normRaw.includes('Auto-Calibrar [EOL]')) {
      return 'Inicia a calibração completa de fábrica (EOL) em modo bypass para todos os parâmetros da Camada 2 (com tempo estimado ao lado).';
    }
    if (row.dataset.bchopeCalFonte === '1' || normRaw.includes('Fonte Externa [Cal]')) {
      return 'Define a fonte de água na calibração com serpentina: OFF = Balde (principal: calibra Expulsão e Sopro Final da Serpentina, Tempo de Carga Bomba, Tempo de Descarga e Esvaziar Serpentina — derivando Vazão Efetiva, Redução por Atrito e Volume da Serpentina no Grupo 6); ON = Torneira (calibra Tempo de Carga Torneira — derivando Vazão Efetiva e Redução por Atrito).';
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
        node.classList.contains('bchope-sec-chk') ||
        node.classList.contains('bchope-more-block-link') ||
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
    lastUserInteractionMs = Date.now();
    applyAll();
  });
  document.addEventListener('click', () => { lastUserInteractionMs = Date.now(); }, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      tabHiddenSinceMs = Date.now();
      hideTooltip();
    } else {
      const hiddenForMs = tabHiddenSinceMs > 0 ? (Date.now() - tabHiddenSinceMs) : 0;
      tabHiddenSinceMs = 0;
      lastUserInteractionMs = Date.now();
      applyAll();
      if (activeSseInstance && activeSseInstance.readyState === 2) {
        triggerSafeSseRecovery(false);
      } else if (hiddenForMs > 25000) {
        // Após voltar de segundo plano: dá 1,2s para SSE acordar; se divergir ou não responder, recarrega limpo
        const tsWake = Date.now();
        setTimeout(() => {
          if (document.hidden) return;
          if (!activeSseInstance || activeSseInstance.readyState !== 1 || lastSseActivityMs < tsWake) {
            triggerSafeSseRecovery(true);
          }
        }, 1200);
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
        if (el.classList && (el.classList.contains('bchope-param-chk') || el.classList.contains('bchope-sec-chk'))) return;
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
        if (el.dataset && el.dataset.bchopeBigBtn === '1') return;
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
      if (el.classList && (el.classList.contains('bchope-cal-date') || el.classList.contains('bchope-caret') || el.classList.contains('bchope-calibravel-tag') || el.classList.contains('bchope-calibravel-word') || el.classList.contains('bchope-informar-u') || el.classList.contains('bchope-done-link') || el.classList.contains('bchope-restart-link') || el.classList.contains('bchope-cancel-link') || el.classList.contains('bchope-op-timer') || el.classList.contains('bchope-eol-cfg-hi') || el.classList.contains('bchope-apagar-tag') || el.classList.contains('bchope-apagar-link') || el.classList.contains('bchope-apagar-btn') || el.classList.contains('bchope-param-chk') || el.classList.contains('bchope-sec-chk') || el.classList.contains('bchope-more-block-link') || el.classList.contains('bchope-param-ok') || el.classList.contains('bchope-cal-rem') || el.classList.contains('bchope-cal-new'))) return;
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

  // Layout otimizado de "1. Estado": todas as informações alinhadas à direita,
  // liberando extensão livre até 4 caracteres de distância do título "Processo ou Ciclo" (sem cortes artificiais).
  function applyEstadoRowsLayout(allRows, hostScopeEl, isSharedTable) {
    if (!allRows || !allRows.length) return;
    const scopeEl = hostScopeEl || allRows[0].parentElement;
    if (!scopeEl) return;

    const procRow = allRows.find(r => getRowLabelOnlyText(r).startsWith('Processo ou Ciclo')) || allRows[0];
    const procCells = Array.from(procRow.children || []);
    const procLblCell = procCells.length >= 3 ? procCells[1] : (procCells[0] || procRow);

    // Captura a indentação esquerda nativa de "Processo ou Ciclo" uma única vez (antes do override)
    let textIndentPx = parseFloat(scopeEl.dataset.bchopeEstadoTextIndent || '');
    if (!(textIndentPx > 0)) {
      const rr = procRow.getBoundingClientRect();
      const tx = measureFirstTextLeftX(procLblCell);
      if (rr && rr.width > 50 && tx !== null && tx >= rr.left) {
        textIndentPx = Math.round(tx - rr.left);
        scopeEl.dataset.bchopeEstadoTextIndent = String(textIndentPx);
      } else {
        textIndentPx = 44;
      }
    }

    // Se "1. Estado" estiver dentro de uma <table> dedicada (container mode), converte table/tbody para block 100%
    // para impedir que <tr> em display:flex fique preso à largura estreita da 1ª coluna da tabela!
    const rowContainer = allRows[0].parentElement;
    if (!isSharedTable && rowContainer) {
      const parentTable = (rowContainer.tagName === 'TBODY' || rowContainer.tagName === 'THEAD')
        ? rowContainer.closest('table')
        : (rowContainer.tagName === 'TABLE' ? rowContainer : null);
      if (parentTable) {
        parentTable.style.setProperty('display', 'block', 'important');
        parentTable.style.setProperty('width', '100%', 'important');
        parentTable.style.setProperty('max-width', 'none', 'important');
        parentTable.style.setProperty('box-sizing', 'border-box', 'important');
      }
      if (rowContainer.tagName === 'TBODY' || rowContainer.tagName === 'THEAD') {
        rowContainer.style.setProperty('display', 'block', 'important');
        rowContainer.style.setProperty('width', '100%', 'important');
        rowContainer.style.setProperty('box-sizing', 'border-box', 'important');
      }
    }

    const chPx = Math.max(7, measureTextPx('0', procLblCell));
    const procTextW = Math.ceil(measureTextPx('Processo ou Ciclo', procLblCell)) + 2;
    const gap4ChPx = Math.ceil(4 * chPx);

    const expandValueDescendants = (node) => {
      if (!node) return;
      const kids = Array.from(node.children || []);
      kids.forEach(ch => {
        if (ch.nodeType !== 1) return;
        ch.style.setProperty('flex', '0 0 auto', 'important');
        ch.style.setProperty('min-width', '0', 'important');
        ch.style.setProperty('max-width', 'none', 'important');
        ch.style.setProperty('width', 'auto', 'important');
        ch.style.setProperty('white-space', 'nowrap', 'important');
        ch.style.setProperty('text-align', 'right', 'important');
        ch.style.setProperty('overflow', 'visible', 'important');
        ch.style.setProperty('text-overflow', 'clip', 'important');
        expandValueDescendants(ch);
        if (ch.shadowRoot) expandValueDescendants(ch.shadowRoot);
      });
    };

    allRows.forEach(row => {
      const cells = Array.from(row.children || []);
      if (cells.length < 2) return;
      const hasIconSlot = cells.length >= 3;
      const iconCell = hasIconSlot ? cells[0] : null;
      const labelCell = hasIconSlot ? cells[1] : cells[0];
      const valCell = cells[cells.length - 1];

      if (isSharedTable && row.tagName === 'TR') {
        // Aplica a mesma solução de Status (grid-template-columns: auto auto 1fr / auto 1fr + max-width: none + nowrap)
        const rDisp = getComputedStyle(row).display;
        if (rDisp.includes('grid')) {
          row.style.setProperty('grid-template-columns', cells.length >= 3 ? 'auto auto 1fr' : 'auto 1fr', 'important');
        }
        labelCell.style.setProperty('width', 'auto', 'important');
        labelCell.style.setProperty('max-width', 'none', 'important');
        labelCell.style.setProperty('padding-right', `${gap4ChPx}px`, 'important');
        labelCell.style.setProperty('text-align', 'left', 'important');
        labelCell.style.setProperty('white-space', 'nowrap', 'important');
        labelCell.style.setProperty('overflow', 'visible', 'important');
        if (valCell && valCell !== labelCell) {
          valCell.style.setProperty('width', 'auto', 'important');
          valCell.style.setProperty('max-width', 'none', 'important');
          valCell.style.setProperty('min-width', '0', 'important');
          valCell.style.setProperty('text-align', 'right', 'important');
          valCell.style.setProperty('justify-self', 'end', 'important');
          valCell.style.setProperty('white-space', 'nowrap', 'important');
          valCell.style.setProperty('overflow', 'visible', 'important');
          valCell.style.setProperty('text-overflow', 'clip', 'important');
          expandValueDescendants(valCell);
          if (valCell.shadowRoot) expandValueDescendants(valCell.shadowRoot);
        }
        return;
      }

      row.style.setProperty('display', 'flex', 'important');
      row.style.setProperty('flex-direction', 'row', 'important');
      row.style.setProperty('align-items', 'center', 'important');
      row.style.setProperty('justify-content', 'flex-start', 'important');
      row.style.setProperty('flex-wrap', 'nowrap', 'important');
      row.style.setProperty('column-gap', '0', 'important');
      row.style.setProperty('gap', '0', 'important');
      row.style.setProperty('width', '100%', 'important');
      row.style.setProperty('max-width', 'none', 'important');
      row.style.setProperty('min-width', '0', 'important');
      row.style.setProperty('box-sizing', 'border-box', 'important');
      row.style.setProperty('overflow', 'visible', 'important');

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
      // Oculta eventuais células intermediárias vazias para que nunca roubem largura do valor
      cells.forEach(c => {
        if (c !== iconCell && c !== labelCell && c !== valCell) {
          c.style.setProperty('display', 'none', 'important');
        }
      });

      row.style.setProperty('padding-left', `${padL}px`, 'important');
      row.style.setProperty('margin-left', '0', 'important');

      labelCell.style.setProperty('flex', `0 0 ${procTextW}px`, 'important');
      labelCell.style.setProperty('width', `${procTextW}px`, 'important');
      labelCell.style.setProperty('min-width', `${procTextW}px`, 'important');
      labelCell.style.setProperty('max-width', `${procTextW}px`, 'important');
      labelCell.style.setProperty('padding-left', '0', 'important');
      labelCell.style.setProperty('padding-right', '0', 'important');
      labelCell.style.setProperty('margin-left', '0', 'important');
      labelCell.style.setProperty('margin-right', `${gap4ChPx}px`, 'important');
      labelCell.style.setProperty('text-align', 'left', 'important');
      labelCell.style.setProperty('white-space', 'nowrap', 'important');
      labelCell.style.setProperty('overflow', 'visible', 'important');

      if (valCell && valCell !== labelCell) {
        valCell.style.setProperty('display', 'flex', 'important');
        valCell.style.setProperty('flex-direction', 'row', 'important');
        valCell.style.setProperty('flex-wrap', 'nowrap', 'important');
        valCell.style.setProperty('align-items', 'center', 'important');
        valCell.style.setProperty('justify-content', 'flex-end', 'important');
        valCell.style.setProperty('flex', '1 1 0%', 'important');
        valCell.style.setProperty('min-width', '0', 'important');
        valCell.style.setProperty('max-width', 'none', 'important');
        valCell.style.setProperty('width', 'auto', 'important');
        valCell.style.setProperty('margin-left', '0', 'important');
        valCell.style.setProperty('padding-left', '0', 'important');
        valCell.style.setProperty('text-align', 'right', 'important');
        valCell.style.setProperty('white-space', 'nowrap', 'important');
        valCell.style.setProperty('overflow', 'visible', 'important');
        valCell.style.setProperty('text-overflow', 'clip', 'important');
        expandValueDescendants(valCell);
        if (valCell.shadowRoot) expandValueDescendants(valCell.shadowRoot);
      }
    });
  }

  function applyEstadoLayout(info) {
    if (!info || !info.body) return;
    info.body.style.setProperty('width', '100%', 'important');
    info.body.style.setProperty('max-width', 'none', 'important');
    info.body.style.setProperty('box-sizing', 'border-box', 'important');
    const allRows = Array.from(info.body.querySelectorAll('tr, .entity-row'));
    applyEstadoRowsLayout(allRows, info.body, false);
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

        const groupRows = [];
        let next = info.header.nextElementSibling;
        while (next && !ALL_GROUPS.includes(cleanText(next)) && !next.classList.contains('bchope-dev-bar')) {
          allOrderedGroupRows.push(next);
          if (isOpen) {
            compactFixedRow(next);
            allFixedRows.push(next);
            groupRows.push(next);
          } else {
            next.classList.remove('bchope-top-sticky-row');
          }
          next = next.nextElementSibling;
        }
        if (name === '1. Estado' && groupRows.length) {
          applyEstadoRowsLayout(groupRows, info.header, true);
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
        btn.dataset.bchopeBigBtn = '1';
        btn.title = 'Restaura apenas os Grupos 6 a 10, medições empíricas e calibrações (EOL/Doméstica), preservando as dimensões físicas e constantes da guia Firmeware.';
        const lblFs = row ? (parseFloat(getComputedStyle(row).fontSize) || 14) : 14;
        const targetFs = Math.max(14.5, Math.round(lblFs * 10) / 10);
        btn.style.setProperty('font-size', `${targetFs}px`, 'important');
        btn.style.setProperty('font-weight', '500', 'important');
        btn.style.setProperty('height', '24px', 'important');
        btn.style.setProperty('min-height', '24px', 'important');
        btn.style.setProperty('max-height', '25px', 'important');
        btn.style.setProperty('line-height', '22px', 'important');
        btn.style.setProperty('padding', '0 8px', 'important');
        btn.querySelectorAll('span, div').forEach(ch => {
          ch.style.setProperty('font-size', `${targetFs}px`, 'important');
          ch.style.setProperty('font-weight', '500', 'important');
        });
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
      const EOL_INFO_SUBS = ['↳ fluxo no descarte parou', '↳ válvula parou', '↳ misturador desacoplou'];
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
      const isEolSecHidr = /HIDRÁULICA\s*\[EOL\]/i.test(rawText) || (row.dataset.bchopeSecKind === 'eol' && row.dataset.bchopeSecTitle === 'hidraulica' && /^HIDRÁULICA\b/i.test(txt));
      const isEolSecPneu = /PNEUMÁTICO\s*\[EOL\]/i.test(rawText) || (row.dataset.bchopeSecKind === 'eol' && row.dataset.bchopeSecTitle === 'pneumatico' && /^PNEUMÁTICO\b/i.test(txt));
      const isCalSecHidr = /HIDRÁULICA\s*\[Cal\]/i.test(rawText) || (row.dataset.bchopeSecKind === 'cal' && row.dataset.bchopeSecTitle === 'hidraulica' && /^HIDRÁULICA\b/i.test(txt));
      const isCalSecPneu = /PNEUMÁTICO\s*\[Cal\]/i.test(rawText) || (row.dataset.bchopeSecKind === 'cal' && row.dataset.bchopeSecTitle === 'pneumatico' && /^PNEUMÁTICO\b/i.test(txt));
      const isCalSectionHeader = isEolSecHidr || isEolSecPneu || isCalSecHidr || isCalSecPneu;
      if (isEolSecHidr) { row.dataset.bchopeSecKind = 'eol'; row.dataset.bchopeSecTitle = 'hidraulica'; stripTagFromRowText(row, '[EOL]'); }
      else if (isEolSecPneu) { row.dataset.bchopeSecKind = 'eol'; row.dataset.bchopeSecTitle = 'pneumatico'; stripTagFromRowText(row, '[EOL]'); }
      else if (isCalSecHidr) { row.dataset.bchopeSecKind = 'cal'; row.dataset.bchopeSecTitle = 'hidraulica'; stripTagFromRowText(row, '[Cal]'); }
      else if (isCalSecPneu) { row.dataset.bchopeSecKind = 'cal'; row.dataset.bchopeSecTitle = 'pneumatico'; stripTagFromRowText(row, '[Cal]'); }
      else if (row.dataset.bchopeSecKind) {
        delete row.dataset.bchopeSecKind;
        delete row.dataset.bchopeSecTitle;
        const oldSecChk = row.querySelector('.bchope-sec-chk');
        if (oldSecChk) oldSecChk.remove();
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
        const oldNew = row.querySelector('.bchope-cal-new');
        if (oldNew) oldNew.remove();
        Array.from(row.children || []).forEach(c => {
          delete c.dataset.bchopeFlashColW;
          c.style.removeProperty('text-decoration');
          c.style.removeProperty('text-decoration-thickness');
          c.style.removeProperty('opacity');
          c.style.removeProperty('min-width');
          c.style.removeProperty('margin-right');
        });
      }
      if (!isReset && row.dataset.bchopeResetRow === '1') {
        delete row.dataset.bchopeResetRow;
        row.style.removeProperty('display');
        row.style.removeProperty('justify-content');
        row.style.removeProperty('padding-left');
        row.style.removeProperty('gap');
        Array.from(row.children || []).forEach(c => {
          c.style.removeProperty('display');
          c.style.removeProperty('color');
          c.style.removeProperty('cursor');
          c.style.removeProperty('opacity');
        });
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
      const READONLY_START_NAMES = [
        'Volume Trecho Torneira',
        'Tempo Válvula Bomba',
        'Taxa de Aquecimento',
        'Tempo Expulsão Balde',
        'Velocidade Máxima PWM Misturador'
      ];
      const isParamReadonlyStart = !isStatusSub && !rawText.includes('↳') && READONLY_START_NAMES.some(k => txt === k || txt.startsWith(k + ' ('));

      // Aplica a mesma altura uniforme dos grupos 1 e 2 em todos os grupos,
      // com separação visual idêntica abaixo de "Desligar Tudo" (Testes), abaixo de "Última Atualização" / "Última Calibração" (Firmeware, EOL e Calibração),
      // acima de "Auto-Calibrar" (EOL e Calibração) e entre parâmetros editáveis (topo) e informativos/calibráveis em Firmeware e Grupos 6..10
      if (isAutoCalCmd || isAfterUltimaCal || isAfterDesligarTudo || isParamReadonlyStart) {
        applyUniformRowHeight(row, 8);
        row.style.setProperty('margin-top', '10px', 'important');
        row.style.setProperty('border-top', '1px solid rgba(255,255,255,0.12)', 'important');
        row.style.setProperty('padding-top', '8px', 'important');
      } else if (isCalSectionHeader) {
        applyUniformRowHeight(row, 6);
        row.style.setProperty('margin-top', '6px', 'important');
        row.style.setProperty('border-top', '1px solid rgba(255,255,255,0.09)', 'important');
        row.style.setProperty('padding-top', '6px', 'important');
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

        const cells = Array.from(row.children).filter(c => !(c.classList && c.classList.contains('bchope-cal-rem')));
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

      const isTopFixedRow = !!(row.closest && row.closest('.bchope-top-sticky')) || row.classList.contains('bchope-top-sticky-row') ||
        txt.startsWith('Processo ou Ciclo') || (txt.startsWith('Operação') && !txt.startsWith('Operações')) ||
        (txt === 'Passo' || txt.startsWith('Passo ')) || (txt.startsWith('Status') && !txt.startsWith('Status &')) ||
        SENSORS_COL_LEFT.some(k => txt.startsWith(k)) || SENSORS_COL_RIGHT.some(k => txt.startsWith(k));

      if (!isTopFixedRow && !isReset && !isTempo && !isEolInfoSub && !isStatusSub && !isCalSectionHeader && !isAutoCalCmd && !isEolInfoHeader) {
        // Expande o espaço da coluna de nomes para TODOS os parâmetros/itens (elimina cortes "..." aproveitando o espaço livre)
        const rowDisp = getComputedStyle(row).display;
        const cells = Array.from(row.children);
        if (cells.length >= 2) {
          if (rowDisp.includes('grid')) {
            if (cells.length >= 3) {
              row.style.setProperty('grid-template-columns', 'auto minmax(0, 1fr) auto', 'important');
            } else {
              row.style.setProperty('grid-template-columns', 'minmax(0, 1fr) auto', 'important');
            }
          }
          const labelIdx = cells.length >= 3 ? 1 : 0;
          const ctrlIdx = cells.length - 1;
          const labelCell = cells[labelIdx];
          const ctrlCell = cells[ctrlIdx];

          if (labelCell && labelCell !== ctrlCell) {
            labelCell.style.setProperty('flex', '1 1 auto', 'important');
            labelCell.style.setProperty('width', 'auto', 'important');
            labelCell.style.setProperty('min-width', isCycleRow ? '330px' : '0', 'important');
            labelCell.style.setProperty('max-width', 'none', 'important');
            labelCell.style.setProperty('overflow', 'visible', 'important');
            labelCell.style.setProperty('text-overflow', 'clip', 'important');
            labelCell.style.setProperty('white-space', 'nowrap', 'important');
            labelCell.style.setProperty('padding-right', '14px', 'important');
            const unclipLabelDeep = (node) => {
              if (!node) return;
              Array.from(node.children || []).forEach(ch => {
                if (ch.nodeType !== 1) return;
                if (ch.classList && ch.classList.contains('bchope-apagar-btn')) return;
                ch.style.setProperty('max-width', 'none', 'important');
                ch.style.setProperty('overflow', 'visible', 'important');
                ch.style.setProperty('text-overflow', 'clip', 'important');
                ch.style.setProperty('white-space', 'nowrap', 'important');
                unclipLabelDeep(ch);
                if (ch.shadowRoot) unclipLabelDeep(ch.shadowRoot);
              });
            };
            unclipLabelDeep(labelCell);
            if (labelCell.shadowRoot) unclipLabelDeep(labelCell.shadowRoot);
          }

          if (ctrlCell && ctrlCell !== labelCell) {
            ctrlCell.style.setProperty('flex', '0 0 auto', 'important');
            ctrlCell.style.setProperty('width', 'auto', 'important');
            ctrlCell.style.setProperty('min-width', '0', 'important');
            ctrlCell.style.setProperty('max-width', 'none', 'important');
            ctrlCell.style.setProperty('justify-self', 'end', 'important');
            ctrlCell.style.setProperty('text-align', 'right', 'important');
            ctrlCell.style.setProperty('white-space', 'nowrap', 'important');
          }
        }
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
        row.dataset.bchopeResetRow = '1';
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

          if (!labelCell.dataset.bchopeResetClickBound) {
            labelCell.dataset.bchopeResetClickBound = '1';
            labelCell.setAttribute('role', 'button');
            const triggerReset = (e) => {
              if (isRemoteAccess || isParamsLocked) return;
              e.preventDefault();
              e.stopPropagation();
              const curRow = labelCell.closest ? labelCell.closest('tr, .entity-row') : row;
              clickNativeSwitchInRow(curRow);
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
      } else if (isCalSectionHeader) {
        ensureBlinkStyle(row);
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'flex-start', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('margin-left', '0', 'important');
        row.style.setProperty('gap', '0', 'important');
        row.style.setProperty('column-gap', '0', 'important');
        if (!row.dataset.bchopeSecAlignedPad) {
          row.style.setProperty('padding-left', '16px', 'important');
        }
        row.style.setProperty('padding-right', '8px', 'important');
        const cells = Array.from(row.children);
        const labelIdx = cells.length >= 3 ? 1 : 0;
        cells.forEach((cell, idx) => {
          if (idx === labelIdx) {
            cell.style.setProperty('display', 'inline-flex', 'important');
            cell.style.setProperty('align-items', 'center', 'important');
            cell.style.setProperty('width', 'auto', 'important');
            cell.style.setProperty('padding-left', '0', 'important');
            cell.style.setProperty('margin-left', '0', 'important');
            cell.style.setProperty('font-weight', '600', 'important');
            cell.style.setProperty('color', COLOR_CAL_AUTO, 'important');
            cell.style.setProperty('white-space', 'nowrap', 'important');
            cell.style.setProperty('overflow', 'visible', 'important');
            cell.style.setProperty('text-align', 'left', 'important');
          } else {
            cell.style.setProperty('display', 'none', 'important');
          }
        });
      } else if (isStatusSub) {
        ensureBlinkStyle(row);
        row.style.setProperty('display', 'flex', 'important');
        row.style.setProperty('justify-content', 'space-between', 'important');
        row.style.setProperty('align-items', 'center', 'important');
        row.style.setProperty('margin-left', '0', 'important');
        row.style.setProperty('gap', '0', 'important');
        row.style.setProperty('column-gap', '0', 'important');
        if (!row.dataset.bchopeParamAlignedPad) {
          row.style.setProperty('padding-left', '44px', 'important');
        }
        row.style.setProperty('padding-right', '16px', 'important');
        const cells = Array.from(row.children).filter(c => !(c.classList && c.classList.contains('bchope-cal-new')));
        const hasNewPreview = !!row.querySelector('.bchope-cal-new');
        const paramKeyNorm = normalizeSpaces(row.dataset.bchopeCalParamKey || '');
        const calDef = CAL_TO_PARAM_BY_NORM[paramKeyNorm] || null;
        const labelIdx = cells.length >= 3 ? 1 : 0;
        cells.forEach((cell, idx) => {
          cell.style.setProperty('padding-left', '0', 'important');
          cell.style.setProperty('white-space', 'nowrap', 'important');
          if (idx === cells.length - 1) {
            cell.style.setProperty('display', 'inline-flex', 'important');
            cell.style.setProperty('align-items', 'center', 'important');
            cell.style.setProperty('justify-content', 'flex-end', 'important');
            cell.style.setProperty('margin-left', hasNewPreview ? '0' : 'auto', 'important');
            cell.style.setProperty('margin-right', '0', 'important');
            cell.style.setProperty('text-align', 'right', 'important');
            cell.style.setProperty('padding-left', '0', 'important');
            cell.style.setProperty('padding-right', '0', 'important');
            if (!cell.dataset.bchopeFlashColW) {
              cell.style.setProperty('width', 'auto', 'important');
            }
            Array.from(cell.children || []).forEach(ch => {
              if (ch.nodeType === 1) {
                ch.style.setProperty('margin-right', '0', 'important');
                ch.style.setProperty('padding-right', '0', 'important');
              }
            });
          } else if (idx === labelIdx) {
            cell.style.setProperty('width', 'auto', 'important');
            cell.style.setProperty('max-width', 'none', 'important');
            cell.style.setProperty('display', 'inline-flex', 'important');
            cell.style.setProperty('align-items', 'center', 'important');
            cell.style.setProperty('margin-left', '0', 'important');
            cell.style.setProperty('text-align', 'left', 'important');
            cell.style.setProperty('overflow', 'visible', 'important');
            cell.style.setProperty('text-overflow', 'clip', 'important');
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

  function updateCalRemainingBadge(row, kind, isRunning, remSec, sig) {
    if (!row) return;
    const st = calRemState[kind];
    let remEl = row.querySelector('.bchope-cal-rem');
    if (!isRunning) {
      if (st) {
        st.active = false;
        st.baseSec = 0;
        st.syncMs = 0;
        st.sig = '';
      }
      if (remEl) remEl.remove();
      return;
    }

    const now = Date.now();
    const safeRem = Math.max(0, Number(remSec) || 0);
    if (!st.active || st.sig !== sig) {
      st.active = true;
      st.baseSec = safeRem;
      st.syncMs = now;
      st.sig = sig;
    }

    const elapsed = Math.floor((now - st.syncMs) / 1000);
    const curSec = Math.max(0, st.baseSec - elapsed);
    const mm = Math.floor(curSec / 60);
    const ss = String(curSec % 60).padStart(2, '0');
    const labelText = `Restante: ${mm}:${ss} min`;

    if (!remEl) {
      remEl = document.createElement('span');
      remEl.className = 'bchope-cal-rem';
      remEl.title = 'Tempo restante estimado da calibração em andamento';
      row.appendChild(remEl);
    }
    remEl.style.setProperty('order', '3', 'important');
    remEl.style.setProperty('margin-left', 'auto', 'important');
    remEl.style.setProperty('padding-left', '12px', 'important');
    remEl.style.setProperty('padding-right', '0', 'important');
    remEl.style.setProperty('flex', '0 0 auto', 'important');
    remEl.style.setProperty('text-align', 'right', 'important');
    remEl.style.setProperty('white-space', 'nowrap', 'important');
    remEl.style.setProperty('color', COLOR_CAL_AUTO, 'important');
    remEl.style.setProperty('font-weight', '500', 'important');
    remEl.style.setProperty('opacity', '1', 'important');
    if (remEl.textContent !== labelText) remEl.textContent = labelText;
    if (row.lastElementChild !== remEl) row.appendChild(remEl);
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
    // - FW ("Resetar Flash"): confirma quando fwInitSeq > startSeq -> mostra "Resetada ✓" por 1.8s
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
          ? 'Reset TOTAL da Flash (pós-recompilação): restaura Firmeware + Grupos 6 a 10 + calibrações para os valores originais de fábrica e apaga a data/hora de Última Atualização.'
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
      btn.textContent = isFw ? 'Resetando ... ' : 'Apagando ... ';
      btn.disabled = true;
    } else if (st.phase === 'done') {
      btn.textContent = isFw ? 'Resetada ✓' : 'Apagado ✓';
      btn.disabled = true;
    } else {
      btn.textContent = isFw ? 'Resetar Flash' : 'Apagar';
      btn.disabled = isRemoteAccess || !canInteract;
    }
  }

  function applyCalibrationUIInRoot(root) {
    if (!root) return;
    const rows = Array.from(root.querySelectorAll('tr, .entity-row'));
    if (!rows.length) return;

    let calFlags = null;
    const calPreviewMap = {};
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
    let eolSecHidrRow = null;
    let eolSecPneuRow = null;
    let calSecHidrRow = null;
    let calSecPneuRow = null;
    let estadoProcRow = null;
    let estadoOpRow = null;
    let estadoPassoRow = null;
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
        const m = raw.match(/M:(\d)\|F:(\d)\|S:(\d)\|I1:(\d)\|EF:(\d)\|R:(\d)\|ER:(\d)\|W:(\d)(?:\|CA:(\d+))?(?:\|EC:(\d)\|CC:(\d))?(?:\|FI:(\d+))?(?:\|ES:(\d+)\|EL:(\d+)\|ED:(\d+)\|CS:(\d+)\|CL:(\d+)\|CD:(\d+))?(?:\|RM:(\d+))?\|ST:(\d{18,21})/);
        if (m) {
          lastDomFlagsRaw = m[0];
          isTestMode = (m[1] === '1');
          const caVal = (m[9] !== undefined) ? (parseInt(m[9], 10) || 0) : (m[6] === '1' ? 6 : (m[7] === '1' ? 7 : 0));
          const fwSeq = (m[12] !== undefined) ? (parseInt(m[12], 10) || 0) : 0;
          window._bchopeLastFwInitSeq = fwSeq;
          const srvEolSel = (m[13] !== undefined) ? (parseInt(m[13], 10) || 0) : 8191;
          const srvEolLock = (m[14] !== undefined) ? (parseInt(m[14], 10) || 0) : 0;
          const srvEolDone = (m[15] !== undefined) ? (parseInt(m[15], 10) || 0) : 0;
          const srvCalSel = (m[16] !== undefined) ? (parseInt(m[16], 10) || 0) : 63;
          const srvCalLock = (m[17] !== undefined) ? (parseInt(m[17], 10) || 0) : 0;
          const srvCalDone = (m[18] !== undefined) ? (parseInt(m[18], 10) || 0) : 0;
          const srvRemSec = (m[19] !== undefined) ? (parseInt(m[19], 10) || 0) : 0;
          const stStr = m[20] || '000000000000000000';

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
            remSec: srvRemSec,
            stStr: stStr,
            st: Array.from(stStr).map(ch => parseInt(ch, 10) || 0)
          };
        }
        row.style.setProperty('display', 'none', 'important');
      } else if (raw.startsWith('Cal UI Preview')) {
        const pCells = Array.from(row.children || []);
        const pValTxt = (pCells.length > 1 ? (pCells[pCells.length - 1].textContent || '') : raw.replace(/^Cal UI Preview\s*/, '')).trim();
        if (pValTxt && pValTxt !== '—' && pValTxt !== 'unknown') {
          pValTxt.split('|').forEach(pair => {
            const eq = pair.indexOf('=');
            const til = pair.indexOf('~');
            const sep = (eq > 0 && (til < 0 || eq < til)) ? eq : til;
            if (sep > 0) {
              const isLive = (pair[sep] === '~');
              const idxNum = parseInt(pair.slice(0, sep), 10);
              const valStr = pair.slice(sep + 1).trim();
              if (!Number.isNaN(idxNum) && valStr) {
                calPreviewMap[idxNum] = { val: valStr, live: isLive };
              }
            }
          });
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
      } else if (raw.includes('↳ fluxo no descarte parou')) {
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
      } else if (/HIDRÁULICA\s*\[EOL\]/i.test(raw) || (row.dataset.bchopeSecKind === 'eol' && row.dataset.bchopeSecTitle === 'hidraulica')) {
        row.dataset.bchopeSecKind = 'eol';
        row.dataset.bchopeSecTitle = 'hidraulica';
        stripTagFromRowText(row, '[EOL]');
        eolSecHidrRow = row;
      } else if (/PNEUMÁTICO\s*\[EOL\]/i.test(raw) || (row.dataset.bchopeSecKind === 'eol' && row.dataset.bchopeSecTitle === 'pneumatico')) {
        row.dataset.bchopeSecKind = 'eol';
        row.dataset.bchopeSecTitle = 'pneumatico';
        stripTagFromRowText(row, '[EOL]');
        eolSecPneuRow = row;
      } else if (/HIDRÁULICA\s*\[Cal\]/i.test(raw) || (row.dataset.bchopeSecKind === 'cal' && row.dataset.bchopeSecTitle === 'hidraulica')) {
        row.dataset.bchopeSecKind = 'cal';
        row.dataset.bchopeSecTitle = 'hidraulica';
        stripTagFromRowText(row, '[Cal]');
        calSecHidrRow = row;
      } else if (/PNEUMÁTICO\s*\[Cal\]/i.test(raw) || (row.dataset.bchopeSecKind === 'cal' && row.dataset.bchopeSecTitle === 'pneumatico')) {
        row.dataset.bchopeSecKind = 'cal';
        row.dataset.bchopeSecTitle = 'pneumatico';
        stripTagFromRowText(row, '[Cal]');
        calSecPneuRow = row;
      } else if (txt.startsWith('Processo ou Ciclo')) {
        estadoProcRow = row;
      } else if (txt.startsWith('Operação') && !txt.startsWith('Operações')) {
        estadoOpRow = row;
      } else if (txt === 'Passo' || txt.startsWith('Passo ') || getRowLabelOnlyText(row) === 'Passo') {
        if (!/^Passo\s+\d+\//.test(txt)) {
          estadoPassoRow = row;
        }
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

    if (!calFlags) {
      window._bchopeAnyCalRunning = false;
      window._bchopeCurWaitType = 0;
      window._bchopeCicloAtivo = 0;
      isParamsLocked = false;
      return;
    }

    const ca = calFlags.cicloAtivo || 0;
    window._bchopeCicloAtivo = ca;
    const opCoreRunning = (ca >= 2 && ca <= 7);      // Ciclos (2..5), Calibração (6), EOL (7)
    const utilRunning = (ca >= 10 && ca <= 14);      // Utilidades (10..14)
    const anyOpRunning = opCoreRunning || utilRunning;
    isParamsLocked = opCoreRunning;

    const anyRunning = calFlags.calRunning || calFlags.eolRunning;
    const COLOR_UPDATED = '#81c784';   // Verde claro (sucesso)
    const COLOR_CANCELLED = '#ef9a9a'; // Vermelho claro (cancelado / timeout)
    const COLOR_IGNORED = '#647d96';   // Azul suave (ignorado)

    // Push-button "Resetar Flash" em Firmeware (sempre visível) e condicional "Apagar" em EOL e Calibração
    updateApagarButtonInRow(fwUltimaRow, 'fw', calFlags.fwInitSeq || 0, !anyOpRunning);
    updateApagarButtonInRow(eolUltimaRow, 'eol', !!calFlags.eolHasCal, !anyOpRunning);
    updateApagarButtonInRow(calUltimaRow, 'cal', !!calFlags.calHasCal, !anyOpRunning);

    // Tempo restante em amarelo à direita do item "Auto-Calibrar" (visível exclusivamente durante calibração ativa)
    const eolRemSig = `${calFlags.remSec}|${calFlags.eolSelMask}|${calFlags.eolLockedMask}|${calFlags.waitType}|${calFlags.stStr}`;
    const calRemSig = `${calFlags.remSec}|${calFlags.calSelMask}|${calFlags.calLockedMask}|${calFlags.waitType}|${calFlags.stStr}`;
    updateCalRemainingBadge(eolAutoCalRow, 'eol', !!calFlags.eolRunning, calFlags.remSec, eolRemSig);
    updateCalRemainingBadge(calAutoCalRow, 'cal', !!calFlags.calRunning, calFlags.remSec, calRemSig);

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
    const calSel = calFlags.calSelMask ?? 63;
    paintInfoRow(eolInfo1Row, !calFlags.eolTorneira && ((eolSel & ((1 << 4) | (1 << 11) | (1 << 12))) !== 0), COLOR_CHK1);
    paintInfoRow(eolInfo2Row, !calFlags.eolTorneira && ((eolSel & 0x0F) !== 0), COLOR_CHK2);
    paintInfoRow(eolInfo3Row, !calFlags.eolTorneira && ((eolSel & ((1 << 7) | (1 << 8))) !== 0), COLOR_CHK3);
    paintInfoRow(calInfo1Row, !calFlags.torneira && ((calSel & ((1 << 3) | (1 << 4) | (1 << 5))) !== 0), COLOR_CHK1);

    // 2A. Aplica a mesma solução anti-corte do campo "Status" em TODOS os campos de "1. Estado" (Processo ou Ciclo, Operação, Passo e Status)
    const applyEstadoNoClipRow = (row) => {
      if (!row) return;
      const rCells = Array.from(row.children || []);
      const rLbl = rCells.length >= 3 ? rCells[1] : (rCells[0] || null);
      const rVal = rCells.length > 1 ? rCells[rCells.length - 1] : row;
      const rDisp = getComputedStyle(row).display;
      if (rDisp.includes('grid')) {
        row.style.setProperty('grid-template-columns', rCells.length >= 3 ? 'auto auto 1fr' : 'auto 1fr', 'important');
      }
      if (rLbl && rLbl !== rVal) {
        rLbl.style.setProperty('white-space', 'nowrap', 'important');
        rLbl.style.setProperty('max-width', 'none', 'important');
        rLbl.style.setProperty('overflow', 'visible', 'important');
      }
      if (rVal) {
        rVal.style.setProperty('max-width', 'none', 'important');
        rVal.style.setProperty('min-width', '0', 'important');
        rVal.style.setProperty('white-space', 'nowrap', 'important');
        rVal.style.setProperty('overflow', 'visible', 'important');
        rVal.style.setProperty('text-overflow', 'clip', 'important');
        rVal.style.setProperty('text-align', 'right', 'important');
        rVal.style.setProperty('justify-self', 'end', 'important');
        const unclipDeep = (node) => {
          if (!node) return;
          Array.from(node.children || []).forEach(ch => {
            if (ch.nodeType !== 1) return;
            ch.style.setProperty('max-width', 'none', 'important');
            ch.style.setProperty('width', 'auto', 'important');
            ch.style.setProperty('white-space', 'nowrap', 'important');
            ch.style.setProperty('overflow', 'visible', 'important');
            ch.style.setProperty('text-overflow', 'clip', 'important');
            unclipDeep(ch);
            if (ch.shadowRoot) unclipDeep(ch.shadowRoot);
          });
        };
        unclipDeep(rVal);
        if (rVal.shadowRoot) unclipDeep(rVal.shadowRoot);
      }
    };
    applyEstadoNoClipRow(estadoProcRow);
    applyEstadoNoClipRow(estadoOpRow);
    applyEstadoNoClipRow(estadoPassoRow);
    applyEstadoNoClipRow(calStatusRow);

    // 2. Destaque visual, texto clicável e links ( Feito ), ( Reiniciar ) e ( Cancelar ) no item "Status"
    const cancelJustClicked = (calCancelPendingTs > 0 && (Date.now() - calCancelPendingTs) < 4000);
    const isNonCalDoneWait = !anyRunning && ((calFlags.waitType || 0) === 7);
    if (!anyRunning) {
      calCancelPendingTs = 0;
    }
    if ((calFlags.waitType || 0) !== 7) {
      calDonePendingTs = 0;
      calDonePendingKey = '';
    }
    const effWt = (anyRunning && !cancelJustClicked) ? (calFlags.waitType || 0) : (isNonCalDoneWait ? 7 : 0);
    window._bchopeAnyCalRunning = anyRunning;
    window._bchopeCurWaitType = effWt;
    window._bchopeIsEolRunning = calFlags.eolRunning;

    if (calStatusRow) {
      const cells = Array.from(calStatusRow.children);
      const valCell = cells.length > 1 ? cells[cells.length - 1] : calStatusRow;
      valCell.dataset.bchopeStatusAction = '1';

      const stText = (valCell.textContent || '').replace(/\s*\(\s*(Feito|\+1\s*Bloco|Reiniciar|Cancelar|Cancelando\s*\.\.\.)\s*\)/g, '').trim();
      const curDoneKey = stText.replace(/\s*\([^)]*\)/g, '').replace(/\d+/g, '').trim();
      if (calDonePendingTs > 0 && calDonePendingKey && curDoneKey && curDoneKey !== calDonePendingKey) {
        calDonePendingTs = 0;
        calDonePendingKey = '';
      }
      const doneJustClicked = (calDonePendingTs > 0 && (Date.now() - calDonePendingTs) < 2500);
      const isActionWait = anyRunning && ((effWt >= 1 && effWt <= 4) || effWt === 8);
      const showDone = !cancelJustClicked && (effWt === 7) && (anyRunning || isNonCalDoneWait);
      const showMoreBlock = anyRunning && !cancelJustClicked && (effWt === 8);
      const showRestart = anyRunning && !cancelJustClicked && (effWt === 1 || effWt === 2 || effWt === 3 || effWt === 6 || effWt === 8);
      const showCancel = anyRunning;

      ensureBlinkStyle(valCell);
      let doneLink = valCell.querySelector('.bchope-done-link');
      let moreBlockLink = valCell.querySelector('.bchope-more-block-link');
      let restartLink = valCell.querySelector('.bchope-restart-link');
      let cancelLink = valCell.querySelector('.bchope-cancel-link');

      if (anyRunning || isNonCalDoneWait) {
        const waitColor = (effWt === 1 || effWt === 8) ? COLOR_CHK1 : (effWt === 2 ? COLOR_CHK2 : ((effWt === 3 || effWt === 4) ? COLOR_CHK3 : '#81d4fa'));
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
            valCell.appendChild(doneLink);
          }
          doneLink.title = anyRunning
            ? 'Parâmetro de espera ainda não calibrado: clique para confirmar que a etapa (válvulas, pós-boia ou enchimento) já concluiu e avançar imediatamente'
            : 'Parâmetro de espera ainda não calibrado (valor original): clique para confirmar que a espera não é mais necessária e avançar imediatamente';
          doneLink.style.setProperty('color', COLOR_UPDATED, 'important');
          doneLink.style.setProperty('cursor', doneJustClicked ? 'wait' : 'pointer', 'important');
          doneLink.style.setProperty('opacity', doneJustClicked ? '0.55' : '1', 'important');
          doneLink.style.setProperty('pointer-events', doneJustClicked ? 'none' : 'auto', 'important');
        } else if (doneLink) {
          doneLink.remove();
          doneLink = null;
        }

        if (showMoreBlock && !isRemoteAccess) {
          if (!moreBlockLink) {
            moreBlockLink = document.createElement('span');
            moreBlockLink.className = 'bchope-more-block-link';
            moreBlockLink.textContent = '( +1 Bloco )';
            moreBlockLink.dataset.bchopeGroupBound = 'cal-more-block';
            moreBlockLink.style.setProperty('margin-left', '10px', 'important');
            moreBlockLink.style.setProperty('flex', '0 0 auto', 'important');
            moreBlockLink.style.setProperty('white-space', 'nowrap', 'important');
            moreBlockLink.style.setProperty('text-decoration', 'underline', 'important');
            moreBlockLink.style.setProperty('font-weight', '600', 'important');
            valCell.appendChild(moreBlockLink);
          }
          moreBlockLink.title = 'Ainda há umidade no tanque ou dispenser: clique para rodar mais 1 bloco acumulativo de secagem (sem precisar re-molhar)';
          moreBlockLink.style.setProperty('color', COLOR_CAL_AUTO, 'important');
          moreBlockLink.style.setProperty('cursor', 'pointer', 'important');
          moreBlockLink.style.setProperty('opacity', '1', 'important');
          moreBlockLink.style.setProperty('pointer-events', 'auto', 'important');
        } else if (moreBlockLink) {
          moreBlockLink.remove();
          moreBlockLink = null;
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
          cancelLink.textContent = cancelJustClicked ? '( Cancelando ... )' : '( Cancelar )';
          cancelLink.style.setProperty('color', COLOR_CANCELLED, 'important');
          cancelLink.style.setProperty('cursor', cancelJustClicked ? 'wait' : 'pointer', 'important');
          cancelLink.style.setProperty('opacity', cancelJustClicked ? '0.65' : '1', 'important');
          cancelLink.style.setProperty('pointer-events', cancelJustClicked ? 'none' : 'auto', 'important');
        } else if (cancelLink) {
          cancelLink.remove();
          cancelLink = null;
        }

        // Garante ordem estrita no DOM mesmo após re-renderizações do Lit: <texto> ( Feito ) ( +1 Bloco ) ( Reiniciar ) ( Cancelar )
        const orderedLinks = [doneLink, moreBlockLink, restartLink, cancelLink].filter(Boolean);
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
        if (moreBlockLink) moreBlockLink.remove();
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

    // Máscaras dos parâmetros aplicáveis à Fonte Externa selecionada em cada calibração
    const eolHidrApp = calFlags.eolTorneira ? (1 << 6) : ((1 << 0) | (1 << 1) | (1 << 2) | (1 << 3) | (1 << 5) | (1 << 7) | (1 << 8) | (1 << 9) | (1 << 10) | (1 << 11));
    const eolPneuApp = calFlags.eolTorneira ? 0 : ((1 << 4) | (1 << 12));
    const calHidrApp = calFlags.torneira ? (1 << 1) : ((1 << 0) | (1 << 2) | (1 << 3));
    const calPneuApp = calFlags.torneira ? 0 : ((1 << 4) | (1 << 5));
    const eolHasActiveParam = ((eolSel & (eolHidrApp | eolPneuApp)) !== 0);
    const calHasActiveParam = ((calSel & (calHidrApp | calPneuApp)) !== 0);

    // 3. Exclusividade entre EOL (7), Calibração (6), Ciclos (2..5) e Utilidades (10..14)
    //    + desativação automática da calibração quando nenhum parâmetro aplicável está ativo
    //    + proibição de alteração de parâmetros durante operações de Calibração, EOL e Ciclos (2..7)
    if (eolFonteRow) setControlInteractiveState(eolFonteRow, !anyOpRunning);
    if (calFonteRow) setControlInteractiveState(calFonteRow, !anyOpRunning);
    if (cicloFonteRow) setControlInteractiveState(cicloFonteRow, !anyOpRunning);

    if (eolAutoCalRow) setControlInteractiveState(eolAutoCalRow, (ca === 7) || (!anyOpRunning && eolHasActiveParam));
    if (calAutoCalRow) setControlInteractiveState(calAutoCalRow, (ca === 6) || (!anyOpRunning && calHasActiveParam));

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

    // 4A. Checkboxes mestre nos títulos "Hidráulica" e "Pneumático" (EOL e Calibração Doméstica)
    //     Respeitam rigorosamente os itens aplicáveis à fonte externa escolhida (Balde vs Torneira) e travamento progressivo
    const updateSectionHeaderCheckbox = (row, kind, appBits) => {
      if (!row) return;
      const isEol = (kind === 'eol');
      const thisRunning = isEol ? calFlags.eolRunning : calFlags.calRunning;
      const otherOpRunning = anyOpRunning && !thisRunning;
      const selMask = isEol ? (calFlags.eolSelMask ?? 8191) : (calFlags.calSelMask ?? 63);
      const lockedMask = isEol ? (calFlags.eolLockedMask ?? 0) : (calFlags.calLockedMask ?? 0);
      const effLocked = thisRunning ? lockedMask : 0;
      const mutableBits = appBits & ~effLocked;

      const cells = Array.from(row.children);
      const labelCell = cells.length >= 3 ? cells[1] : (cells[0] || row);
      if (!labelCell) return;

      let chk = labelCell.querySelector('.bchope-sec-chk');
      if (!chk) {
        chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.className = 'bchope-sec-chk';
        labelCell.appendChild(chk);
      } else if (labelCell.lastChild !== chk) {
        labelCell.appendChild(chk);
      }
      if (!chk.dataset.bchopeSecChkBound) {
        chk.dataset.bchopeSecChkBound = '1';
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
          const k = chk.dataset.bchopeSecKind;
          const bits = parseInt(chk.dataset.bchopeSecBits || '0', 10);
          if ((k === 'eol' || k === 'cal') && bits > 0) {
            sendCalSelMaskBatch(k, bits, !!chk.checked);
          }
        });
      }
      chk.dataset.bchopeSecKind = kind;
      chk.dataset.bchopeSecBits = String(appBits);
      chk.style.setProperty('accent-color', COLOR_CAL_AUTO, 'important');

      const paintTitleYellow = (node) => {
        if (!node || node.nodeType !== 1) return;
        if (node.classList && node.classList.contains('bchope-sec-chk')) return;
        node.style.setProperty('color', COLOR_CAL_AUTO, 'important');
        Array.from(node.children || []).forEach(paintTitleYellow);
      };

      if (appBits === 0) {
        chk.checked = false;
        chk.indeterminate = false;
        chk.disabled = true;
        chk.title = 'Nenhum item desta seção se aplica à Fonte Externa selecionada';
        row.style.setProperty('opacity', '0.48', 'important');
        paintTitleYellow(labelCell);
      } else {
        const selectedApp = selMask & appBits;
        const allSelected = (selectedApp === appBits);
        const noneSelected = (selectedApp === 0);
        chk.checked = allSelected;
        chk.indeterminate = !allSelected && !noneSelected;
        chk.disabled = isRemoteAccess || otherOpRunning || (mutableBits === 0);
        chk.title = (mutableBits === 0)
          ? 'Todos os itens desta seção já estão em processamento ou concluídos'
          : 'Ativar ou desativar todos os itens aplicáveis desta seção';
        row.style.setProperty('opacity', noneSelected ? '0.68' : '1', 'important');
        paintTitleYellow(labelCell);
      }
    };

    updateSectionHeaderCheckbox(eolSecHidrRow, 'eol', eolHidrApp);
    updateSectionHeaderCheckbox(eolSecPneuRow, 'eol', eolPneuApp);
    updateSectionHeaderCheckbox(calSecHidrRow, 'cal', calHidrApp);
    updateSectionHeaderCheckbox(calSecPneuRow, 'cal', calPneuApp);

    // 4. Checkboxes, travamento progressivo, coloração em tempo real e símbolo "✓" dos parâmetros (EOL + Calibração)
    //    Regra: BALDE = calibração principal (específicos Balde + todos os comuns); TORNEIRA = somente específicos de Torneira.
    const PARAM_DEFS = [
      // --- EOL: Hidráulica (11 itens primários) ---
      { kind: 'eol', key: 'Tempo Válvula Bomba', idx: 0, bit: 0, okBit: 0, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK2 : null },
      { kind: 'eol', key: 'Tempo Válvula Retorno', idx: 1, bit: 1, okBit: 1, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK2 : null },
      { kind: 'eol', key: 'Tempo Válvula Torneira', idx: 2, bit: 2, okBit: 2, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK2 : null },
      { kind: 'eol', key: 'Tempo Válvula Ar', idx: 3, bit: 3, okBit: 3, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK2 : null },
      { kind: 'eol', key: 'Vazão Real sem Serpentina — Bomba', idx: 6, bit: 5, okBit: 5, ignored: calFlags.eolTorneira, assistedColor: null },
      { kind: 'eol', key: 'Vazão Real sem Serpentina — Torneira', idx: 7, bit: 6, okBit: 6, ignored: !calFlags.eolTorneira, assistedColor: null },
      { kind: 'eol', key: 'Velocidade Máxima PWM Misturador', idx: 4, bit: 7, okBit: 7, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK3 : null },
      { kind: 'eol', key: 'Degrau Rampa PWM Misturador', idx: 5, bit: 8, okBit: 8, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK3 : null },
      { kind: 'eol', key: 'Taxa de Aquecimento', idx: 8, bit: 9, okBit: 9, ignored: calFlags.eolTorneira, assistedColor: null },
      { kind: 'eol', key: 'Histerese Térmica SW', idx: 9, bit: 10, okBit: 10, ignored: calFlags.eolTorneira, assistedColor: null },
      { kind: 'eol', key: 'Espera Pós-Boia na Descarga', idx: 10, bit: 11, okBit: 11, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK1 : null },
      // --- EOL: Pneumático (2 itens primários) ---
      { kind: 'eol', key: 'Tempo Expulsão Balde', idx: 11, bit: 4, okBit: 4, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK1 : null },
      { kind: 'eol', key: 'Tempo Secagem Tanque', idx: 12, bit: 12, okBit: 12, ignored: calFlags.eolTorneira, assistedColor: !calFlags.eolTorneira ? COLOR_CHK1 : null },
      // --- Calibração: Pneumático (2 itens primários, bits exclusivos 4..5) ---
      { kind: 'cal', key: 'Tempo Expulsão Serpentina', idx: 16, bit: 4, okBit: 4, ignored: calFlags.torneira, assistedColor: !calFlags.torneira ? COLOR_CHK1 : null },
      { kind: 'cal', key: 'Tempo Sopro Final Serpentina', idx: 17, bit: 5, okBit: 5, ignored: calFlags.torneira, assistedColor: !calFlags.torneira ? COLOR_CHK1 : null },
      // --- Calibração: Hidráulica (4 itens primários, bits exclusivos 0..3) ---
      { kind: 'cal', key: 'Tempo de Carga — Bomba', idx: 13, bit: 0, okBit: 0, ignored: calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Tempo de Carga — Torneira', idx: 13, bit: 1, okBit: 1, ignored: !calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Tempo de Descarga', idx: 14, bit: 2, okBit: 2, ignored: calFlags.torneira, assistedColor: null },
      { kind: 'cal', key: 'Tempo Esvaziar Serpentina ( Bomba )', idx: 15, bit: 3, okBit: 3, ignored: calFlags.torneira, assistedColor: !calFlags.torneira ? COLOR_CHK1 : null }
    ];

    const paintDeepColor = (node, color) => {
      if (!node) return;
      if (node.nodeType === 1) {
        if (node.classList && (node.classList.contains('bchope-param-ok') || node.classList.contains('bchope-param-chk') || node.classList.contains('bchope-cal-new'))) return;
        if (color) node.style.setProperty('color', color, 'important');
        else node.style.removeProperty('color');
      }
      if (node.shadowRoot) paintDeepColor(node.shadowRoot, color);
      if (node.children) {
        Array.from(node.children).forEach(ch => paintDeepColor(ch, color));
      }
    };

    // Mede a maior largura entre os valores atuais da Flash por guia (EOL / Calibração)
    // para que TODOS os valores temporários/coletados fiquem rigorosamente alinhados à direita em coluna única (2ch à esquerda)
    const maxFlashValW = { eol: 0, cal: 0 };
    rows.forEach(row => {
      if (row.dataset.bchopeCalParamRow !== '1') return;
      const keyNorm = normalizeSpaces(row.dataset.bchopeCalParamKey || '');
      const def = PARAM_DEFS.find(d => normalizeSpaces(d.key) === keyNorm);
      if (!def) return;
      const cells = Array.from(row.children).filter(c => !(c.classList && c.classList.contains('bchope-cal-new')));
      const vc = cells.length >= 2 ? cells[cells.length - 1] : null;
      if (!vc) return;
      const vTxt = normalizeSpaces(vc.textContent || '');
      if (vTxt) {
        const w = Math.ceil(measureTextPx(vTxt, vc)) + 2;
        if (w > maxFlashValW[def.kind]) maxFlashValW[def.kind] = w;
      }
    });

    rows.forEach(row => {
      if (row.dataset.bchopeCalParamRow !== '1') return;
      const keyNorm = normalizeSpaces(row.dataset.bchopeCalParamKey || '');
      const def = PARAM_DEFS.find(d => normalizeSpaces(d.key) === keyNorm);
      if (!def) return;

      const isEol = (def.kind === 'eol');
      const thisRunning = isEol ? calFlags.eolRunning : calFlags.calRunning;
      const otherOpRunning = anyOpRunning && !thisRunning;
      const selMask = isEol ? (calFlags.eolSelMask ?? 8191) : (calFlags.calSelMask ?? 63);
      const lockedMask = isEol ? (calFlags.eolLockedMask ?? 0) : (calFlags.calLockedMask ?? 0);
      const calibratedMask = isEol ? (calFlags.eolLastChanged ?? 0) : (calFlags.calLastChanged ?? 0);

      const isSelected = !def.ignored && ((selMask & (1 << def.bit)) !== 0);
      const isLockedByProgress = thisRunning && ((lockedMask & (1 << def.bit)) !== 0);
      const stVal = calFlags.st ? (calFlags.st[def.idx] || 0) : 0;
      const showLastOk = ((calibratedMask & (1 << def.okBit)) !== 0);

      // 4A. Garante checkbox à esquerda do nome na célula de rótulo (substituindo "↳")
      const cells = Array.from(row.children).filter(c => !(c.classList && c.classList.contains('bchope-cal-new')));
      const labelCell = cells.length >= 3 ? cells[1] : (cells[0] || row);
      const valCell = cells.length >= 2 ? cells[cells.length - 1] : null;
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

        // 4B. Símbolo "✓" (2 espaços após o nome) sempre que o parâmetro já estiver calibrado (diferente do valor original default)
        let okSpan = labelCell.querySelector('.bchope-param-ok');
        if (showLastOk) {
          if (!okSpan) {
            okSpan = document.createElement('span');
            okSpan.className = 'bchope-param-ok';
            okSpan.textContent = '  ✓';
            okSpan.title = 'Parâmetro calibrado (valor diferente do padrão original)';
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

      // 4D. Pré-visualização imediata (branco = sendo coletado em tempo real; verde = coletado, riscando o valor ainda na Flash 2ch à direita)
      const prevEntry = (thisRunning && !def.ignored && Object.prototype.hasOwnProperty.call(calPreviewMap, def.idx))
        ? calPreviewMap[def.idx]
        : null;
      const showDonePrev = !!(prevEntry && !prevEntry.live && stVal === 1);
      const showLivePrev = !!(prevEntry && prevEntry.live && stVal === 0);
      if (valCell && (showDonePrev || showLivePrev)) {
        let newSpan = row.querySelector('.bchope-cal-new');
        if (!newSpan) {
          newSpan = document.createElement('span');
          newSpan.className = 'bchope-cal-new';
          row.insertBefore(newSpan, valCell);
        } else if (newSpan.nextElementSibling !== valCell) {
          row.insertBefore(newSpan, valCell);
        }
        newSpan.dataset.mode = showLivePrev ? 'live' : 'done';
        newSpan.title = showLivePrev
          ? 'Valor sendo coletado em tempo real'
          : 'Novo valor coletado (será gravado na Flash ao concluir a calibração)';
        if (newSpan.textContent !== prevEntry.val) newSpan.textContent = prevEntry.val;
        valCell.style.setProperty('margin-left', '0', 'important');
        valCell.style.setProperty('margin-right', '0', 'important');
        valCell.style.setProperty('padding-left', '0', 'important');
        valCell.style.setProperty('padding-right', '0', 'important');
        if (showDonePrev) {
          valCell.style.setProperty('text-decoration', 'line-through', 'important');
          valCell.style.setProperty('text-decoration-thickness', '1.5px', 'important');
          valCell.style.setProperty('color', '#b0bec5', 'important');
          valCell.style.setProperty('opacity', '0.78', 'important');
          valCell.querySelectorAll('*').forEach(ch => {
            ch.style.setProperty('text-decoration', 'line-through', 'important');
            ch.style.setProperty('text-decoration-thickness', '1.5px', 'important');
            ch.style.setProperty('color', '#b0bec5', 'important');
          });
        } else {
          valCell.style.removeProperty('text-decoration');
          valCell.style.removeProperty('text-decoration-thickness');
          valCell.style.removeProperty('opacity');
          valCell.querySelectorAll('*').forEach(ch => {
            ch.style.removeProperty('text-decoration');
            ch.style.removeProperty('text-decoration-thickness');
          });
        }
      } else {
        const oldNewSpan = row.querySelector('.bchope-cal-new');
        if (oldNewSpan) oldNewSpan.remove();
        if (valCell) {
          valCell.style.setProperty('margin-left', 'auto', 'important');
          valCell.style.setProperty('margin-right', '0', 'important');
          valCell.style.setProperty('padding-left', '0', 'important');
          valCell.style.setProperty('padding-right', '0', 'important');
          valCell.style.removeProperty('text-decoration');
          valCell.style.removeProperty('text-decoration-thickness');
          valCell.style.removeProperty('opacity');
          valCell.querySelectorAll('*').forEach(ch => {
            ch.style.removeProperty('text-decoration');
            ch.style.removeProperty('text-decoration-thickness');
          });
        }
      }
      if (valCell) {
        const colW = maxFlashValW[def.kind] || 0;
        if (colW > 0) {
          valCell.dataset.bchopeFlashColW = String(colW);
          valCell.style.setProperty('display', 'inline-flex', 'important');
          valCell.style.setProperty('align-items', 'center', 'important');
          valCell.style.setProperty('justify-content', 'flex-end', 'important');
          valCell.style.setProperty('flex', `0 0 ${colW}px`, 'important');
          valCell.style.setProperty('width', `${colW}px`, 'important');
          valCell.style.setProperty('min-width', `${colW}px`, 'important');
          valCell.style.setProperty('max-width', 'none', 'important');
          valCell.style.setProperty('text-align', 'right', 'important');
        }
      }
    });

    // 4D. Alinhamento pixel-exato nas guias de calibração (EOL e Doméstica):
    //     1) Títulos HIDRÁULICA e PNEUMÁTICO alinhados à esquerda com a borda visual pintada do switch de "Auto-Calibrar"
    //        (ignora wrappers transparentes do <esp-switch> / Shadow DOM que centralizam o switch com ~11 px de margem interna)
    //     2) Itens de parâmetros (checkboxes) alinhados à esquerda com os itens padrão dos Grupos 1 e 2
    const colorHasVisibleAlpha = (col) => {
      if (!col || col === 'transparent' || col === 'none') return false;
      const m = col.match(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*([\d.]+))?\s*\)/i);
      if (!m) return true;
      return (m[1] === undefined) ? true : (parseFloat(m[1]) > 0.05);
    };

    const parseTranslateX = (tf) => {
      if (!tf || tf === 'none') return 0;
      const m2d = tf.match(/^matrix\(([^)]+)\)$/);
      if (m2d) {
        const parts = m2d[1].split(',').map(v => parseFloat(v.trim()) || 0);
        return parts.length >= 5 ? parts[4] : 0;
      }
      const m3d = tf.match(/^matrix3d\(([^)]+)\)$/);
      if (m3d) {
        const parts = m3d[1].split(',').map(v => parseFloat(v.trim()) || 0);
        return parts.length >= 13 ? parts[12] : 0;
      }
      return 0;
    };

    const measureAutoCalControlLeftX = (autoCalRow, isSwitchOn) => {
      if (!autoCalRow) return null;
      const ar = autoCalRow.getBoundingClientRect();
      if (!ar || ar.height <= 0 || ar.width <= 0) return null;

      // Se já medimos o offset exato do knob em OFF, reutiliza quando ligado (evita deslocar ~2 px quando o knob desliza à direita)
      if (isSwitchOn && autoCalRow.dataset.bchopeKnobOffOffset) {
        const off = parseFloat(autoCalRow.dataset.bchopeKnobOffOffset);
        if (off > 0 && off < 100) return ar.left + off;
      }

      const cells = Array.from(autoCalRow.children || []).filter(c => !(c.classList && c.classList.contains('bchope-cal-rem')));
      const ctrlCell = cells.length >= 2 ? cells[cells.length - 1] : null;
      if (!ctrlCell) return null;

      const paintedLefts = [];
      const scanVisual = (node) => {
        if (!node || !node.querySelectorAll) return;
        node.querySelectorAll('*').forEach(el => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          const op = parseFloat(cs.opacity);
          if (r && r.width >= 8 && r.height >= 8 && !(op <= 0.05)) {
            const tag = (el.tagName || '').toLowerCase();
            const hasBg = colorHasVisibleAlpha(cs.backgroundColor);
            const hasBorder = (parseFloat(cs.borderLeftWidth) >= 1) && colorHasVisibleAlpha(cs.borderLeftColor);
            const hasShadow = !!(cs.boxShadow && cs.boxShadow !== 'none');
            if ((tag === 'svg' || hasBg || hasBorder || hasShadow) && r.width <= 50 && r.height <= 32 && r.left >= ar.left - 1) {
              paintedLefts.push(r.left);
            }
            // Inspeciona pseudo-elementos ::before e ::after (comuns no knob/slider de switches CSS/ESPHome)
            ['::before', '::after'].forEach(pseudo => {
              try {
                const pcs = getComputedStyle(el, pseudo);
                if (!pcs || !pcs.content || pcs.content === 'none' || pcs.content === 'normal') return;
                if (parseFloat(pcs.opacity) <= 0.05) return;
                const pBg = colorHasVisibleAlpha(pcs.backgroundColor);
                const pBrd = (parseFloat(pcs.borderLeftWidth) >= 1) && colorHasVisibleAlpha(pcs.borderLeftColor);
                const pShd = !!(pcs.boxShadow && pcs.boxShadow !== 'none');
                if (!pBg && !pBrd && !pShd) return;
                const pw = parseFloat(pcs.width) || 0;
                const ph = parseFloat(pcs.height) || 0;
                if (pw >= 8 && pw <= 50 && ph >= 8 && ph <= 32) {
                  const pLeftCss = (pcs.position === 'absolute' || pcs.position === 'fixed') ? (parseFloat(pcs.left) || 0) : 0;
                  const pMarL = parseFloat(pcs.marginLeft) || 0;
                  const pTx = parseTranslateX(pcs.transform);
                  const visualLeft = r.left + pLeftCss + pMarL + pTx;
                  if (visualLeft >= ar.left - 1 && visualLeft < ar.right) {
                    paintedLefts.push(visualLeft);
                  }
                }
              } catch (e) {}
            });
          }
          if (el.shadowRoot) scanVisual(el.shadowRoot);
        });
      };
      scanVisual(ctrlCell);

      let measured = null;
      if (paintedLefts.length) {
        measured = Math.min(...paintedLefts);
      } else {
        const cr = ctrlCell.getBoundingClientRect();
        if (cr && cr.width > 0) measured = cr.left;
      }
      if (measured !== null && !isSwitchOn) {
        const off = Math.round((measured - ar.left) * 10) / 10;
        if (off > 0 && off < 100) autoCalRow.dataset.bchopeKnobOffOffset = String(off);
      }
      return measured;
    };

    const alignSectionHeaderWithAutoCal = (secRow, autoCalRow, isSwitchOn) => {
      if (!secRow || !autoCalRow) return;
      const secRect = secRow.getBoundingClientRect();
      if (!secRect || secRect.height <= 0 || secRect.width <= 0) return;
      const targetLeft = measureAutoCalControlLeftX(autoCalRow, isSwitchOn);
      if (targetLeft === null) return;
      const cells = Array.from(secRow.children || []);
      const lblCell = cells.length >= 3 ? cells[1] : (cells[0] || secRow);
      const txtLeft = measureFirstTextLeftX(lblCell);
      if (txtLeft === null) return;
      const delta = targetLeft - txtLeft;
      if (Math.abs(delta) >= 0.5) {
        const curPad = parseFloat(getComputedStyle(secRow).paddingLeft) || 16;
        const newPad = Math.max(0, Math.round((curPad + delta) * 10) / 10);
        secRow.dataset.bchopeSecAlignedPad = String(newPad);
        secRow.style.setProperty('padding-left', `${newPad}px`, 'important');
      }
    };

    alignSectionHeaderWithAutoCal(eolSecHidrRow, eolAutoCalRow, !!calFlags.eolRunning);
    alignSectionHeaderWithAutoCal(eolSecPneuRow, eolAutoCalRow, !!calFlags.eolRunning);
    alignSectionHeaderWithAutoCal(calSecHidrRow, calAutoCalRow, !!calFlags.calRunning);
    alignSectionHeaderWithAutoCal(calSecPneuRow, calAutoCalRow, !!calFlags.calRunning);

    // Mede a coordenada X real dos rótulos padrão (Grupo 1 "Processo ou Ciclo", ou linhas padrão da própria aba)
    let stdItemLeftX = null;
    const refStdCandidates = [estadoProcRow, eolUltimaRow, calUltimaRow, eolFonteRow, calFonteRow];
    for (const refRow of refStdCandidates) {
      if (!refRow) continue;
      const rr = refRow.getBoundingClientRect();
      if (!rr || rr.height <= 0 || rr.width <= 0) continue;
      const rCells = Array.from(refRow.children || []);
      const rLbl = rCells.length >= 3 ? rCells[1] : (rCells[0] || refRow);
      const lx = measureFirstTextLeftX(rLbl);
      if (lx !== null && lx > rr.left + 8) {
        stdItemLeftX = lx;
        break;
      }
    }

    if (stdItemLeftX !== null) {
      rows.forEach(row => {
        if (row.dataset.bchopeCalParamRow !== '1') return;
        const rr = row.getBoundingClientRect();
        if (!rr || rr.height <= 0 || rr.width <= 0) return;
        const chk = row.querySelector('.bchope-param-chk');
        if (!chk) return;
        const cr = chk.getBoundingClientRect();
        if (!cr || cr.width <= 0) return;
        const delta = stdItemLeftX - cr.left;
        if (Math.abs(delta) >= 0.5) {
          const curPad = parseFloat(getComputedStyle(row).paddingLeft) || 44;
          const newPad = Math.max(0, Math.round((curPad + delta) * 10) / 10);
          row.dataset.bchopeParamAlignedPad = String(newPad);
          row.style.setProperty('padding-left', `${newPad}px`, 'important');
        }
      });
    }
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
    if (getComputedStyle(opRow).display.includes('grid')) {
      opRow.style.setProperty('grid-template-columns', cells.length >= 3 ? 'auto auto 1fr' : 'auto 1fr', 'important');
    }
    valCell.style.setProperty('max-width', 'none', 'important');
    valCell.style.setProperty('white-space', 'nowrap', 'important');
    valCell.style.setProperty('overflow', 'visible', 'important');
    valCell.style.setProperty('text-overflow', 'clip', 'important');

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

  let fastApplyTimer = null;
  function applyAll() {
    if (document.hidden) return;
    processRoot(document);
    updateOperacaoTimer(document);
  }

  function scheduleFastApply() {
    if (document.hidden || fastApplyTimer) return;
    fastApplyTimer = setTimeout(() => {
      fastApplyTimer = null;
      applyAll();
    }, 60);
  }

  window.addEventListener('resize', () => {
    lastKnownBodyMetrics = null;
    lastUserInteractionMs = Date.now();
    const clearAlignedPads = (r) => {
      if (!r || !r.querySelectorAll) return;
      r.querySelectorAll('[data-bchope-sec-aligned-pad], [data-bchope-param-aligned-pad], [data-bchope-knob-off-offset]').forEach(el => {
        delete el.dataset.bchopeSecAlignedPad;
        delete el.dataset.bchopeParamAlignedPad;
        delete el.dataset.bchopeKnobOffOffset;
      });
      r.querySelectorAll('*').forEach(el => { if (el.shadowRoot) clearAlignedPads(el.shadowRoot); });
    };
    clearAlignedPads(document);
    applyAll();
  });

  // Polling adaptativo: 300ms durante operações/boot/interações, 1200ms em stand-by, pausado se aba oculta
  (function adaptiveLoop() {
    if (!document.hidden) {
      applyAll();
    }
    const now = Date.now();
    const isBusy = !!(window._bchopeAnyCalRunning || (window._bchopeCicloAtivo || 0) !== 0 || opTimerStartMs !== null);
    const isWarmupOrRecentClick = ((now - pageBootMs) < 8000) || ((now - lastUserInteractionMs) < 4000);
    const nextDelay = (isBusy || isWarmupOrRecentClick) ? 300 : 1200;
    setTimeout(adaptiveLoop, nextDelay);
  })();
})();
