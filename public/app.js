(function () {
  const EXAMS = {
    tce: window.SCHEDULE_DATA,
    bacen: window.BACEN_SCHEDULE_DATA
  };
  const SHARED_TOPICS = window.SHARED_TOPICS || [];
  const LOCAL_BACKUP_KEY = 'cronograma_tce_bacen_backup_v3';

  let state = {
    version: 3,
    updatedAt: null,
    activeExam: 'tce',
    sharedTopics: {},
    days: {},
    routineChecks: {},
    errors: [],
    errorsRawNotes: '',
    simulados: {},
    estudosCaso: {},
    worstSubjects: ['', '', ''],
    bacen: {
      days: {},
      routineChecks: {},
      errors: [],
      errorsRawNotes: '',
      simulados: {},
      estudosCaso: {},
      worstSubjects: ['', '', '']
    }
  };

  let activeExam = 'tce'; // 'tce' | 'bacen' | 'sync'
  let activeTab = 'cronograma';
  let activePhaseFilter = 'all';
  let statusFilter = 'all';
  let searchQuery = '';
  let syncSearchQuery = '';
  let raioxDisciplineFilter = 'all';
  let raioxCurvaFilter = 'all';
  let raioxSearchQuery = '';
  let openDrawers = new Set();
  let saveTimer = null;
  let toastTimer = null;
  let gitPollTimer = null;
  let pendingSyncAction = 'atualização de card';

  function nowIso() {
    return new Date().toISOString();
  }

  function formatShortDateTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function ensureExamStore(examId) {
    if (examId === 'tce') {
      if (!state.days || typeof state.days !== 'object') state.days = {};
      if (!state.routineChecks || typeof state.routineChecks !== 'object') state.routineChecks = {};
      if (!Array.isArray(state.errors)) state.errors = [];
      if (typeof state.errorsRawNotes !== 'string') state.errorsRawNotes = '';
      if (!state.simulados || typeof state.simulados !== 'object') state.simulados = {};
      if (!state.estudosCaso || typeof state.estudosCaso !== 'object') state.estudosCaso = {};
      if (!Array.isArray(state.worstSubjects) || state.worstSubjects.length < 3) state.worstSubjects = ['', '', ''];
      return state;
    }
    if (!state.bacen || typeof state.bacen !== 'object') {
      state.bacen = {};
    }
    const b = state.bacen;
    if (!b.days || typeof b.days !== 'object') b.days = {};
    if (!b.routineChecks || typeof b.routineChecks !== 'object') b.routineChecks = {};
    if (!Array.isArray(b.errors)) b.errors = [];
    if (typeof b.errorsRawNotes !== 'string') b.errorsRawNotes = '';
    if (!b.simulados || typeof b.simulados !== 'object') b.simulados = {};
    if (!b.estudosCaso || typeof b.estudosCaso !== 'object') b.estudosCaso = {};
    if (!Array.isArray(b.worstSubjects) || b.worstSubjects.length < 3) b.worstSubjects = ['', '', ''];
    return b;
  }

  function getExamData(examId) {
    return EXAMS[examId] || EXAMS.tce;
  }

  function getAllBlocks(examId) {
    return getExamData(examId).phases.flatMap(p => p.days);
  }

  function getBlockById(examId, blockId) {
    return getAllBlocks(examId).find(b => b.id === blockId);
  }

  function getBlockItems(block) {
    return [...(block.workItems || []), ...(block.homeItems || [])];
  }

  function getBlockState(examId, blockId) {
    const store = ensureExamStore(examId);
    const block = getBlockById(examId, blockId);
    if (!store.days[blockId]) {
      store.days[blockId] = {
        done: false,
        workDone: false,
        homeDone: false,
        items: {},
        itemUpdatedAt: {},
        questionsDone: '',
        questionsCorrect: '',
        studiedOn: '',
        notes: '',
        updatedAt: null
      };
    }
    const ds = store.days[blockId];
    if (!ds.itemUpdatedAt || typeof ds.itemUpdatedAt !== 'object') {
      ds.itemUpdatedAt = {};
    }
    if (!ds.items || typeof ds.items !== 'object') {
      ds.items = {};
      if (block) {
        for (const it of block.workItems || []) ds.items[it.id] = !!(ds.done || ds.workDone);
        for (const it of block.homeItems || []) ds.items[it.id] = !!(ds.done || ds.homeDone);
      }
    } else if (block) {
      for (const it of block.workItems || []) {
        if (typeof ds.items[it.id] !== 'boolean') ds.items[it.id] = !!(ds.done || ds.workDone);
      }
      for (const it of block.homeItems || []) {
        if (typeof ds.items[it.id] !== 'boolean') ds.items[it.id] = !!(ds.done || ds.homeDone);
      }
    }
    if (typeof ds.studiedOn !== 'string') ds.studiedOn = '';
    return ds;
  }

  function syncBlockFlags(examId, blockId) {
    const block = getBlockById(examId, blockId);
    if (!block) return;
    const ds = getBlockState(examId, blockId);
    const workItems = block.workItems || [];
    const homeItems = block.homeItems || [];
    const allItems = [...workItems, ...homeItems];

    ds.workDone = workItems.length > 0 && workItems.every(it => !!ds.items[it.id]);
    ds.homeDone = homeItems.length > 0 && homeItems.every(it => !!ds.items[it.id]);
    ds.done = allItems.length > 0 && allItems.every(it => !!ds.items[it.id]);
  }

  function getBlockProgress(examId, block) {
    const ds = getBlockState(examId, block.id);
    const allItems = getBlockItems(block);
    const checkedCount = allItems.filter(it => !!ds.items[it.id]).length;
    const totalCount = allItems.length;
    const status =
      ds.done || (totalCount > 0 && checkedCount === totalCount)
        ? 'done'
        : checkedCount > 0
          ? 'in_progress'
          : 'pending';
    return { checkedCount, totalCount, status };
  }

  function getNextBlockId(examId) {
    const next = getAllBlocks(examId).find(b => getBlockProgress(examId, b).status !== 'done');
    return next ? next.id : null;
  }

  // ===== MOTOR DE SINCRONIZAÇÃO BIDIRECIONAL TCE-GO ⇄ BACEN =====
  function findItemRefsBySyncKey(syncKey) {
    const refs = [];
    for (const examId of ['tce', 'bacen']) {
      for (const block of getAllBlocks(examId)) {
        for (const it of getBlockItems(block)) {
          if (it.syncKey === syncKey) {
            refs.push({ examId, block, item: it });
          }
        }
      }
    }
    return refs;
  }

  function isSharedTopicDone(syncKey) {
    return !!(state.sharedTopics && state.sharedTopics[syncKey] && state.sharedTopics[syncKey].done);
  }

  function setSharedTopic(syncKey, done, sourceExam) {
    if (!state.sharedTopics || typeof state.sharedTopics !== 'object') {
      state.sharedTopics = {};
    }
    state.sharedTopics[syncKey] = {
      done: !!done,
      source: sourceExam,
      updatedAt: new Date().toISOString()
    };

    const refs = findItemRefsBySyncKey(syncKey);
    const stamp = nowIso();
    for (const ref of refs) {
      const ds = getBlockState(ref.examId, ref.block.id);
      ds.items[ref.item.id] = !!done;
      ds.itemUpdatedAt[ref.item.id] = stamp;
      ds.updatedAt = stamp;
      syncBlockFlags(ref.examId, ref.block.id);
    }
  }

  // Na carga inicial, garante que tudo que já foi estudado no TCE-GO (ou BACEN) sincronize nos dois
  function reconcileAllSharedTopics() {
    if (!state.sharedTopics || typeof state.sharedTopics !== 'object') {
      state.sharedTopics = {};
    }
    for (const examId of ['tce', 'bacen']) {
      for (const b of getAllBlocks(examId)) {
        getBlockState(examId, b.id);
        syncBlockFlags(examId, b.id);
      }
    }

    let changed = false;
    for (const topic of SHARED_TOPICS) {
      const refs = findItemRefsBySyncKey(topic.key);
      const existing = state.sharedTopics[topic.key];

      if (existing && typeof existing.done === 'boolean') {
        for (const ref of refs) {
          const ds = getBlockState(ref.examId, ref.block.id);
          if (!!ds.items[ref.item.id] !== existing.done) {
            ds.items[ref.item.id] = existing.done;
            syncBlockFlags(ref.examId, ref.block.id);
            changed = true;
          }
        }
      } else {
        // Primeira vez: se algum dos dois concursos já marcou o tópico, sincroniza para o outro!
        const checkedRef = refs.find(r => !!getBlockState(r.examId, r.block.id).items[r.item.id]);
        if (checkedRef) {
          setSharedTopic(topic.key, true, checkedRef.examId);
          changed = true;
        }
      }
    }
    return changed;
  }

  function showToast(msg) {
    const el = document.getElementById('sync-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function setSaveStatus(mode, text) {
    const el = document.getElementById('save-status');
    const txt = document.getElementById('save-status-text');
    if (!el || !txt) return;
    el.className = `save-status ${mode}`;
    txt.textContent = text;
  }

  function renderGitStatus(gs) {
    const pill = document.getElementById('git-status-pill');
    const txt = document.getElementById('git-status-text');
    const btn = document.getElementById('btn-git-sync');
    if (!pill || !txt || !gs) return;

    const st = gs.status || 'idle';
    pill.className = `save-status git-pill ${st}`;

    if (st === 'no-repo') {
      txt.textContent = '☁️ GitHub não conectado';
      pill.title = 'Conecte esta pasta a um repositório privado no GitHub (instruções no README.md) para ativar o auto-push.';
      if (btn) btn.style.display = 'none';
    } else {
      if (btn) btn.style.display = 'inline-flex';
      if (st === 'syncing') {
        txt.textContent = '☁️ Sincronizando GitHub...';
        pill.title = gs.lastMessage || 'Enviando para o GitHub...';
      } else if (st === 'pending') {
        txt.textContent = '☁️ Envio agendado (5s)...';
        pill.title = 'Alteração será enviada automaticamente ao GitHub em instantes.';
      } else if (st === 'synced') {
        const hora = gs.lastSyncAt
          ? new Date(gs.lastSyncAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
          : '';
        txt.textContent = `☁️ GitHub OK${hora ? ` (${hora})` : ''}`;
        pill.title = `${gs.lastMessage || 'Sincronizado'} · Branch: ${gs.branch || 'main'}`;
      } else if (st === 'error') {
        txt.textContent = '☁️ Erro no GitHub';
        pill.title = gs.lastError || 'Falha ao sincronizar com GitHub (seus dados continuam salvos no disco).';
      } else {
        txt.textContent = `☁️ GitHub pronto (${gs.branch || 'main'})`;
        pill.title = gs.remote || 'Auto-push ativo';
      }
    }
  }

  async function refreshGitStatus() {
    try {
      const res = await fetch('/api/git-status', { cache: 'no-store' });
      if (!res.ok) return null;
      const gs = await res.json();
      renderGitStatus(gs);
      return gs;
    } catch (_) {
      return null;
    }
  }

  function scheduleGitStatusPoll() {
    if (gitPollTimer) clearInterval(gitPollTimer);
    let ticks = 0;
    gitPollTimer = setInterval(async () => {
      ticks++;
      const gs = await refreshGitStatus();
      if (!gs || !gs.enabled || (gs.status !== 'pending' && gs.status !== 'syncing') || ticks > 18) {
        clearInterval(gitPollTimer);
        gitPollTimer = null;
      }
    }, 1500);
  }

  async function triggerManualGitSync() {
    const btn = document.getElementById('btn-git-sync');
    if (btn) {
      btn.disabled = true;
      btn.textContent = '🔄 Sincronizando...';
    }
    renderGitStatus({ enabled: true, status: 'syncing', lastMessage: 'Puxando e enviando...' });
    try {
      const res = await fetch('/api/git-sync', { method: 'POST' });
      const data = await res.json();
      if (data.gitStatus) renderGitStatus(data.gitStatus);
      if (data.ok && data.state) {
        if (data.codeUpdated) {
          showToast('☁️ Nova versão do site recebida do GitHub! Recarregando...');
          setTimeout(() => window.location.reload(), 900);
          return;
        }
        state = { ...state, ...data.state };
        ensureExamStore('tce');
        ensureExamStore('bacen');
        reconcileAllSharedTopics();
        renderAll();
        showToast(`☁️ ${data.gitStatus?.lastMessage || 'Sincronizado com o GitHub!'}`);
      } else {
        showToast(`⚠️ Erro no GitHub: ${data.gitStatus?.lastError || 'verifique o terminal'}`);
      }
    } catch (err) {
      showToast('⚠️ Não foi possível contatar o servidor para sincronizar.');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = '🔄 Sincronizar';
      }
    }
  }

  async function persistState(immediate = false, actionLabel = null) {
    if (actionLabel) pendingSyncAction = actionLabel;
    state.activeExam = activeExam;
    try {
      localStorage.setItem(LOCAL_BACKUP_KEY, JSON.stringify(state));
    } catch (_) {}

    const doSave = async () => {
      setSaveStatus('saving', 'Salvando em disco...');
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Sync-Action': encodeURIComponent(pendingSyncAction || 'atualização de card')
          },
          body: JSON.stringify(state)
        });
        if (!res.ok) throw new Error('Falha HTTP ' + res.status);
        const json = await res.json();
        state.updatedAt = json.updatedAt;
        if (json.gitStatus) {
          renderGitStatus(json.gitStatus);
          if (json.gitStatus.enabled) scheduleGitStatusPoll();
        }
        const hora = new Date().toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
        setSaveStatus('saved', `Salvo no disco (${hora})`);
      } catch (err) {
        console.error(err);
        setSaveStatus('error', 'Servidor offline (salvo só no navegador)');
      }
    };

    if (saveTimer) clearTimeout(saveTimer);
    if (immediate) {
      await doSave();
    } else {
      setSaveStatus('saving', 'Alterações pendentes...');
      saveTimer = setTimeout(doSave, 450);
    }
  }

  async function loadState() {
    try {
      const res = await fetch('/api/state', { cache: 'no-store' });
      if (!res.ok) throw new Error('Falha ao carregar estado');
      const diskState = await res.json();
      state = { ...state, ...diskState };
      ensureExamStore('tce');
      ensureExamStore('bacen');
      if (diskState.activeExam && ['tce', 'bacen', 'sync'].includes(diskState.activeExam)) {
        activeExam = diskState.activeExam;
      }
      const syncedOnBoot = reconcileAllSharedTopics();
      const label = state.updatedAt
        ? `Carregado do disco (${new Date(state.updatedAt).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
          })})`
        : 'Salvo no disco ✓';
      setSaveStatus('saved', label);
      if (syncedOnBoot) {
        persistState(true);
      }
    } catch (err) {
      console.error(err);
      try {
        const cached = localStorage.getItem(LOCAL_BACKUP_KEY);
        if (cached) state = { ...state, ...JSON.parse(cached) };
      } catch (_) {}
      ensureExamStore('tce');
      ensureExamStore('bacen');
      reconcileAllSharedTopics();
      setSaveStatus('error', 'Sem conexão com server.js (usando cache local)');
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getExamSummary(examId) {
    const blocks = getAllBlocks(examId);
    const store = ensureExamStore(examId);
    let doneBlocks = 0;
    let totalSub = 0;
    let doneSub = 0;
    let totalQ = 0;
    let totalCorrect = 0;

    for (const b of blocks) {
      const prog = getBlockProgress(examId, b);
      if (prog.status === 'done') doneBlocks++;
      totalSub += prog.totalCount;
      doneSub += prog.checkedCount;

      const ds = store.days[b.id];
      if (ds) {
        const q = parseInt(ds.questionsDone, 10);
        const c = parseInt(ds.questionsCorrect, 10);
        if (!isNaN(q) && q > 0) totalQ += q;
        if (!isNaN(c) && c >= 0) totalCorrect += c;
      }
    }

    const simMeta = getExamData(examId).simuladosMeta;
    const simDone = simMeta.filter(s => store.simulados[s.id]?.done).length;

    return {
      totalBlocks: blocks.length,
      doneBlocks,
      totalSub,
      doneSub,
      pct: totalSub > 0 ? Math.round((doneSub / totalSub) * 100) : 0,
      totalQ,
      totalCorrect,
      simDone,
      totalSim: simMeta.length,
      errCount: (store.errors || []).length
    };
  }

  function getSharedTopicsSummary() {
    const done = SHARED_TOPICS.filter(t => isSharedTopicDone(t.key)).length;
    return {
      done,
      total: SHARED_TOPICS.length,
      pct: SHARED_TOPICS.length > 0 ? Math.round((done / SHARED_TOPICS.length) * 100) : 0
    };
  }

  function renderSwitcher() {
    const tceSum = getExamSummary('tce');
    const bacenSum = getExamSummary('bacen');
    const syncSum = getSharedTopicsSummary();

    document.getElementById('switch-tce-meta').textContent = `${tceSum.doneBlocks}/${tceSum.totalBlocks} blocos · ${tceSum.pct}%`;
    document.getElementById('switch-bacen-meta').textContent = `${bacenSum.doneBlocks}/${bacenSum.totalBlocks} blocos · ${bacenSum.pct}%`;
    document.getElementById('switch-sync-meta').textContent = `${syncSum.done}/${syncSum.total} em comum`;

    document.querySelectorAll('.exam-switch-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.exam === activeExam);
    });

    document.body.classList.toggle('theme-tce', activeExam === 'tce');
    document.body.classList.toggle('theme-bacen', activeExam === 'bacen');
    document.body.classList.toggle('theme-sync', activeExam === 'sync');

    const examWs = document.getElementById('exam-workspace');
    const syncWs = document.getElementById('sync-workspace');
    const printBtn = document.getElementById('btn-print-pdf');
    const raioxBtn = document.getElementById('tab-btn-raiox');

    if (raioxBtn) {
      raioxBtn.style.display = activeExam === 'bacen' && window.BACEN_RAIOX_DATA ? 'inline-flex' : 'none';
    }
    if (activeExam !== 'bacen' && activeTab === 'raiox') {
      switchTab('cronograma');
    }

    if (activeExam === 'sync') {
      examWs.style.display = 'none';
      syncWs.style.display = 'block';
      printBtn.href = '/print.html?exam=bacen';
      printBtn.textContent = '📄 PDF BACEN (WhatsApp)';
    } else {
      examWs.style.display = 'block';
      syncWs.style.display = 'none';
      printBtn.href = `/print.html?exam=${activeExam}`;
      printBtn.textContent = activeExam === 'bacen' ? '📄 PDF BACEN (WhatsApp)' : '📄 PDF TCE-GO (WhatsApp)';
    }
  }

  function renderHeaderAndStats() {
    if (activeExam === 'sync') {
      document.getElementById('footer-note').textContent =
        'Central Unificada TCE-GO (FCC) + BACEN (FGV) · Todos os dados são salvos automaticamente em D:\\Workspace\\cronograma-tce-go\\data\\state.json.';
      return;
    }

    const data = getExamData(activeExam);
    const sum = getExamSummary(activeExam);
    const syncSum = getSharedTopicsSummary();

    document.getElementById('hero-title').textContent = data.meta.title;
    document.getElementById('hero-subtitle').textContent = data.meta.subtitle;
    document.getElementById('footer-note').textContent = data.meta.footerNote;
    document.getElementById('errors-exam-title').textContent = data.shortName;

    document.getElementById('hero-badges').innerHTML = data.meta.badges
      .map(b => `<span class="hero-badge">${escapeHtml(b)}</span>`)
      .join('');

    const remaining = sum.totalBlocks - sum.doneBlocks;
    const nextId = getNextBlockId(activeExam);
    const nextBlock = nextId ? getBlockById(activeExam, nextId) : null;
    const pill = document.getElementById('countdown-pill');
    if (nextBlock) {
      pill.textContent = `▶ Próximo: ${nextBlock.blockLabel} · Faltam ${remaining} bloco${remaining === 1 ? '' : 's'}`;
    } else {
      pill.textContent = '★ Todos os blocos concluídos! Pronto para a Prova!';
    }

    const otherName = activeExam === 'tce' ? 'BACEN (FGV)' : 'TCE-GO (FCC)';
    document.getElementById('sync-banner-pill').textContent =
      `🔗 ${syncSum.done}/${syncSum.total} tópicos sincronizados com ${otherName}`;

    document.getElementById('progress-title-label').textContent = `Progresso — ${data.shortName}`;
    document.getElementById('progress-blocks-text').textContent =
      `${sum.doneBlocks} / ${sum.totalBlocks} blocos concluídos · ${sum.doneSub}/${sum.totalSub} sub-blocos (${sum.pct}%)`;
    document.getElementById('progress-bar-fill').style.width = `${sum.pct}%`;

    document.getElementById('stat-subitems').textContent = `${sum.doneSub}/${sum.totalSub}`;
    document.getElementById('stat-questions').textContent = sum.totalQ.toLocaleString('pt-BR');
    document.getElementById('stat-accuracy').textContent =
      sum.totalQ > 0 ? `${Math.round((sum.totalCorrect / sum.totalQ) * 100)}%` : '—';
    document.getElementById('stat-simulados').textContent = `${sum.simDone} / ${sum.totalSim}`;
    document.getElementById('stat-errors').textContent = sum.errCount;
    document.getElementById('tab-errors-count').textContent = sum.errCount;
  }

  function renderPhaseFilterButtons() {
    if (activeExam === 'sync') return;
    const data = getExamData(activeExam);
    const container = document.getElementById('phase-filters');
    const btns = [
      `<button class="pill-btn ${activePhaseFilter === 'all' ? 'active' : ''}" data-phase="all">Todas as Fases</button>`,
      ...data.phases.map(
        (p, idx) =>
          `<button class="pill-btn ${activePhaseFilter === p.id ? 'active' : ''}" data-phase="${p.id}">Fase ${idx + 1}</button>`
      )
    ];
    container.innerHTML = btns.join('');
  }

  function renderSubItems(examId, blockId, items, ds) {
    const otherShort = examId === 'tce' ? 'BACEN' : 'TCE-GO';
    const currentBank = examId === 'tce' ? 'FCC' : 'FGV';
    const driveUrl = window.DRIVE_FOLDER_URL || 'https://drive.google.com/drive/folders/1tK_KkyENu5S_0tM6EYRbMvS2wURqYvz3';

    return items
      .map(it => {
        const checked = !!ds.items[it.id];
        const badges = [];

        if (it.curva) {
          const c = String(it.curva).toUpperCase();
          const qSuffix = typeof it.qCount === 'number' ? ` · ${it.qCount}q` : '';
          let cLabel = '';
          let cClass = 'curva-c';
          let cTitle = 'Frequência real auditada em 1.158 questões FGV (2022–2026)';
          if (c === 'A') {
            cLabel = `🔥 Curva A${qSuffix}`;
            cClass = 'curva-a';
            cTitle = 'Alta incidência real comprovada nas 1.158 questões FGV';
          } else if (c === 'B') {
            cLabel = `⚡ Curva B${qSuffix}`;
            cClass = 'curva-b';
            cTitle = 'Incidência média real comprovada nas 1.158 questões FGV';
          } else if (c === 'C') {
            cLabel = `📌 Curva C${qSuffix}`;
            cClass = 'curva-c';
            cTitle = 'Baixa incidência real comprovada nas 1.158 questões FGV';
          } else if (c === 'E') {
            cLabel = `✨ Emergente${qSuffix}`;
            cClass = 'curva-e';
            cTitle = 'Tópico recente / em alta nas provas 2024–2026 (ainda poucas questões históricas)';
          } else if (c === 'N') {
            cLabel = `🆕 Novo no Edital (0q)`;
            cClass = 'curva-n';
            cTitle = 'Explicitamente no Edital 01/2026, mas com 0 questões na amostra FGV (não é Curva A estatística)';
          }
          if (cLabel) {
            badges.push(`<span class="curva-tag ${cClass}" title="${cTitle}">${cLabel}</span>`);
          }
        }

        if (it.driveRef) {
          badges.push(
            `<a class="drive-tag" href="${driveUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="Abrir pasta Domine TI no Google Drive">📁 Drive: ${escapeHtml(it.driveRef)}</a>`
          );
        } else if (it.noDrivePdf) {
          badges.push(
            `<span class="drive-tag missing" title="Sem PDF na pasta do Drive — estudar via resumo ou QConcursos">⚡ Sem PDF no Drive (resumo/questões)</span>`
          );
        }

        if (it.syncKey) {
          if (checked) {
            const meta = state.sharedTopics[it.syncKey];
            const fromOther = meta && meta.source && meta.source !== examId && meta.source !== 'sync';
            const txt = fromOther
              ? `🔗 Aproveitado do ${otherShort} (sincronizado)`
              : `🔗 Sincronizado com ${otherShort}`;
            badges.push(`<span class="sync-tag synced-done">${txt}</span>`);
          } else {
            badges.push(`<span class="sync-tag synced-shared">🔗 Comum TCE ⇄ BACEN (marca nos 2)</span>`);
          }
        } else if (it.relatedSyncKey && !checked && isSharedTopicDone(it.relatedSyncKey)) {
          badges.push(`<span class="sync-tag theory-ready">✓ Teoria já vista — foco direto nas questões ${currentBank}!</span>`);
        }

        const fgvTipHtml = it.fgvTip
          ? `<span class="fgv-tip-line">🎯 <strong>Raio-X FGV:</strong> ${escapeHtml(it.fgvTip)}</span>`
          : '';

        return `
          <label class="subitem-row ${checked ? 'checked' : ''}">
            <input
              type="checkbox"
              class="subitem-checkbox"
              data-action="toggle-subitem"
              data-day="${blockId}"
              data-item-id="${it.id}"
              ${checked ? 'checked' : ''}
            />
            <span class="subitem-body">
              <span class="subitem-text">${it.html}</span>
              ${badges.length ? `<span class="subitem-badges">${badges.join('')}</span>` : ''}
              ${fgvTipHtml}
            </span>
          </label>
        `;
      })
      .join('');
  }

  function renderBacenLegend() {
    const box = document.getElementById('bacen-legend-box');
    if (!box) return;
    if (activeExam !== 'bacen') {
      box.style.display = 'none';
      box.innerHTML = '';
      return;
    }
    box.style.display = 'block';
    box.innerHTML = `
      <details class="bacen-legend-card">
        <summary>ℹ️ Legenda rápida — Siglas (G1–G4 · D1–D8) e Selos de Frequência FGV (1.158q)</summary>
        <div class="bacen-legend-body">
          <div class="legend-col">
            <strong>Selos nos cards (sem misturar estatística com palpite!):</strong>
            <div class="legend-pills">
              <span class="curva-tag curva-a">🔥 Curva A · Nq</span> <span>Alta incidência <strong>real</strong> na FGV (~70–80% da matéria)</span>
              <span class="curva-tag curva-b">⚡ Curva B · Nq</span> <span>Incidência <strong>média real</strong> na FGV</span>
              <span class="curva-tag curva-c">📌 Curva C · Nq</span> <span>Baixa incidência real na FGV</span>
              <span class="curva-tag curva-e">✨ Emergente · Nq</span> <span>Poucas questões (2024–26), mas em forte alta (ex.: RAG, LLMs, PromQL)</span>
              <span class="curva-tag curva-n">🆕 Novo no Edital (0q)</span> <span><strong>0 questões</strong> na amostra FGV — explícito no Edital 01/2026 (foco conceitual/discursiva)</span>
            </div>
          </div>
          <div class="legend-col">
            <strong>Siglas das 12 Disciplinas (peso na prova · meta acumulada nos 4 meses):</strong>
            <div class="legend-codes">
              <span><b>G1</b> Português (10 pts · 36h)</span>
              <span><b>G2</b> Inglês (8 pts · 24h)</span>
              <span><b>G3</b> RLM (6 pts · 21h)</span>
              <span><b>G4</b> Legislação/Ética (6 pts · 18h)</span>
              <span><b>D1</b> BD &amp; SQL (10 pts · 38h)</span>
              <span><b>D2</b> Prog. Python/R/K8s (6 pts · 18h)</span>
              <span><b>D3</b> Eng. de Dados (8 pts · 36h)</span>
              <span><b>D4</b> Estatística/Econ. (10 pts · 72h)</span>
              <span><b>D5</b> BI, EDA &amp; DAX (6 pts · 22h)</span>
              <span><b>D6</b> ML, DL, PLN &amp; IA (8 pts · 56h)</span>
              <span><b>D7</b> Gov, LGPD &amp; Seg. (6 pts · 26h)</span>
              <span><b>D8</b> Decisão, Projetos &amp; Púb. (6 pts · 38h)</span>
            </div>
          </div>
        </div>
      </details>
    `;
  }

  function renderSchedule() {
    if (activeExam === 'sync') return;
    renderBacenLegend();
    const data = getExamData(activeExam);
    const container = document.getElementById('phases-container');
    const nextBlockId = getNextBlockId(activeExam);
    const query = searchQuery.trim().toLowerCase();

    const htmlParts = [];

    for (const phase of data.phases) {
      if (activePhaseFilter !== 'all' && phase.id !== activePhaseFilter) continue;

      const phaseDone = phase.days.filter(b => getBlockProgress(activeExam, b).status === 'done').length;

      const visibleBlocks = phase.days.filter(block => {
        const prog = getBlockProgress(activeExam, block);
        const ds = getBlockState(activeExam, block.id);

        if (statusFilter === 'done' && prog.status !== 'done') return false;
        if (statusFilter === 'pending' && prog.status === 'done') return false;
        if (statusFilter === 'in_progress' && prog.status !== 'in_progress') return false;
        if (statusFilter === 'synced') {
          const hasSync = getBlockItems(block).some(it => !!it.syncKey);
          if (!hasSync) return false;
        }

        if (query) {
          const hay = [
            block.blockLabel,
            block.topicTitle,
            ...(block.workItems || []).map(i => `${i.html} ${i.fgvTip || ''}`),
            ...(block.homeItems || []).map(i => `${i.html} ${i.fgvTip || ''}`),
            ds.notes,
            ds.studiedOn
          ]
            .join(' ')
            .replace(/<[^>]+>/g, ' ')
            .toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      });

      if (visibleBlocks.length === 0) continue;

      const cardsHtml = visibleBlocks
        .map(block => {
          const ds = getBlockState(activeExam, block.id);
          const prog = getBlockProgress(activeExam, block);
          const isNext = block.id === nextBlockId;
          const isDrawerOpen = openDrawers.has(block.id);

          const cardClasses = [
            'content-block-card',
            `type-${block.type}`,
            prog.status === 'done' ? 'is-done' : '',
            isNext ? 'is-next' : ''
          ]
            .filter(Boolean)
            .join(' ');

          const chipClass =
            prog.status === 'done'
              ? 'complete'
              : prog.status === 'in_progress'
                ? 'partial'
                : '';
          const chipLabel =
            prog.status === 'done'
              ? `Concluído (${prog.checkedCount}/${prog.totalCount}) ✓`
              : `${prog.checkedCount}/${prog.totalCount} itens`;

          const qDone = parseInt(ds.questionsDone, 10);
          const qCorr = parseInt(ds.questionsCorrect, 10);
          let statChip = '';
          if (!isNaN(qDone) && qDone > 0) {
            const acc = !isNaN(qCorr) ? ` · ${Math.round((qCorr / qDone) * 100)}%` : '';
            statChip = `<span class="day-stat-chip">${qDone}q${acc}</span>`;
          }

          const studiedChip =
            ds.studiedOn && ds.studiedOn.trim()
              ? `<span class="studied-on-chip">Estudado: ${escapeHtml(ds.studiedOn.trim())}</span>`
              : '';

          const updatedChip = ds.updatedAt
            ? `<span class="card-updated-chip" title="Última atualização deste card">🕒 ${escapeHtml(formatShortDateTime(ds.updatedAt))}</span>`
            : '';

          const hasNote = ds.notes && ds.notes.trim().length > 0;

          const workItems = block.workItems || [];
          const homeItems = block.homeItems || [];
          const allWorkDone = workItems.length > 0 && workItems.every(it => !!ds.items[it.id]);
          const allHomeDone = homeItems.length > 0 && homeItems.every(it => !!ds.items[it.id]);

          const workColLabel = block.type === 'exam' ? 'Etapas 1 a 3 — Prova Objetiva' : phase.workColTitle;
          const homeColLabel = block.type === 'exam' ? 'Etapas 4 e 5 — Discursiva & Gabarito' : phase.homeColTitle;

          let drawerHtml = '';
          if (isDrawerOpen) {
            const pctText =
              !isNaN(qDone) && qDone > 0 && !isNaN(qCorr)
                ? `Aproveitamento: <strong>${Math.round((qCorr / qDone) * 100)}%</strong>`
                : 'Informe questões feitas e acertos para calcular o %.';

            drawerHtml = `
              <div class="block-drawer">
                <div class="day-drawer-grid">
                  <div class="drawer-stats-box">
                    <div class="drawer-input-group">
                      <label>
                        Questões feitas
                        <input
                          type="number"
                          min="0"
                          class="input-text"
                          data-action="day-questions"
                          data-day="${block.id}"
                          value="${escapeHtml(ds.questionsDone)}"
                          placeholder="ex: 40"
                        />
                      </label>
                      <label>
                        Acertos
                        <input
                          type="number"
                          min="0"
                          class="input-text"
                          data-action="day-correct"
                          data-day="${block.id}"
                          value="${escapeHtml(ds.questionsCorrect)}"
                          placeholder="ex: 32"
                        />
                      </label>
                    </div>
                    <div class="drawer-input-group">
                      <label>
                        Estudado em (opcional)
                        <input
                          type="text"
                          class="input-text"
                          data-action="day-studied-on"
                          data-day="${block.id}"
                          value="${escapeHtml(ds.studiedOn)}"
                          placeholder="ex: hoje, ontem..."
                        />
                      </label>
                    </div>
                    <div class="muted-small">${pctText}</div>
                    <button class="btn-secondary btn-small" data-action="quick-error-from-day" data-day="${block.id}">
                      + Adicionar erro deste bloco no erros_do_dia.md
                    </button>
                  </div>
                  <div class="drawer-notes-box">
                    <label>Anotações / Lacunas — ${escapeHtml(block.blockLabel)} (${escapeHtml(block.topicTitle)})</label>
                    <textarea
                      class="textarea-notes"
                      rows="4"
                      data-action="day-notes"
                      data-day="${block.id}"
                      placeholder="Anote tópicos pendentes, revisões ou observações deste conteúdo..."
                    >${escapeHtml(ds.notes)}</textarea>
                  </div>
                </div>
              </div>
            `;
          }

          return `
            <article id="row-${block.id}" class="${cardClasses}">
              <div class="block-card-header">
                <div class="block-header-left">
                  <input
                    type="checkbox"
                    class="day-checkbox"
                    data-action="toggle-day"
                    data-day="${block.id}"
                    ${prog.status === 'done' ? 'checked' : ''}
                    title="Marcar todo o ${block.blockLabel} como concluído"
                  />
                  <span class="block-code-badge">${escapeHtml(block.blockLabel)}</span>
                  <h3 class="block-topic-title">${escapeHtml(block.topicTitle)}</h3>
                  ${isNext ? '<span class="next-badge">▶ PRÓXIMO A ESTUDAR</span>' : ''}
                </div>
                <div class="block-header-right">
                  ${updatedChip}
                  ${studiedChip}
                  ${statChip}
                  <span class="block-progress-chip ${chipClass}">${chipLabel}</span>
                  <button class="btn-day-drawer" data-action="toggle-drawer" data-day="${block.id}">
                    ${isDrawerOpen ? '▲ Fechar' : hasNote ? '📝 Notas' : '📊 Registrar'}
                  </button>
                </div>
              </div>

              <div class="block-columns">
                <div class="block-col block-col-work">
                  <div class="block-col-header">
                    <span class="col-kicker work">🏢 ${escapeHtml(workColLabel)}</span>
                    <button
                      type="button"
                      class="col-toggle-btn ${allWorkDone ? 'all-checked' : ''}"
                      data-action="toggle-work-all"
                      data-day="${block.id}"
                    >
                      ${allWorkDone ? '✓ Trabalho feito' : 'Marcar Trabalho'}
                    </button>
                  </div>
                  <div class="subitems-list">
                    ${renderSubItems(activeExam, block.id, workItems, ds)}
                  </div>
                </div>

                <div class="block-col block-col-home">
                  <div class="block-col-header">
                    <span class="col-kicker home">🏠 ${escapeHtml(homeColLabel)}</span>
                    <button
                      type="button"
                      class="col-toggle-btn ${allHomeDone ? 'all-checked' : ''}"
                      data-action="toggle-home-all"
                      data-day="${block.id}"
                    >
                      ${allHomeDone ? '✓ Casa feito' : 'Marcar Casa'}
                    </button>
                  </div>
                  <div class="subitems-list">
                    ${renderSubItems(activeExam, block.id, homeItems, ds)}
                  </div>
                </div>
              </div>

              ${drawerHtml}
            </article>
          `;
        })
        .join('');

      htmlParts.push(`
        <section class="phase-block">
          <div class="phase-header">
            <h2>${escapeHtml(phase.title)}</h2>
            <div class="phase-header-meta">
              <span>${escapeHtml(phase.range)}</span>
              <span class="phase-pill-progress">${phaseDone}/${phase.days.length} blocos concluídos</span>
            </div>
          </div>
          <div class="blocks-list">${cardsHtml}</div>
        </section>
      `);
    }

    container.innerHTML =
      htmlParts.length > 0
        ? htmlParts.join('')
        : '<div class="empty-state">Nenhum bloco encontrado com os filtros atuais.</div>';
  }

  function renderRoutineTab() {
    if (activeExam === 'sync') return;
    const data = getExamData(activeExam);
    const store = ensureExamStore(activeExam);

    document.getElementById('kpi-grid').innerHTML = data.kpis
      .map(
        k => `
        <div class="kpi-card">
          <div class="kpi-value">${escapeHtml(k.value)}</div>
          <div class="kpi-label">${escapeHtml(k.label)}</div>
        </div>
      `
      )
      .join('');

    document.getElementById('routine-tbody').innerHTML = data.dailyRoutine
      .map(item => {
        const checked = !!(store.routineChecks && store.routineChecks[item.id]);
        return `
          <tr class="${checked ? 'routine-row-done' : ''}">
            <td class="col-check">
              <input
                type="checkbox"
                class="day-checkbox"
                data-action="toggle-routine"
                data-routine="${item.id}"
                ${checked ? 'checked' : ''}
              />
            </td>
            <td class="col-time">${escapeHtml(item.time)}</td>
            <td class="col-block">
              <span class="block-tag ${item.tagType}">${escapeHtml(item.block)}</span>
              ${item.blockSub ? `<span class="block-sub">${escapeHtml(item.blockSub)}</span>` : ''}
            </td>
            <td>${item.detailHtml}</td>
          </tr>
        `;
      })
      .join('');

    const sat = data.weekendRoutine.saturday;
    document.getElementById('saturday-card').innerHTML = `
      <h3>${escapeHtml(sat.title)}</h3>
      <ul class="clean-list">${sat.items.map(i => `<li>${i}</li>`).join('')}</ul>
    `;

    const sun = data.weekendRoutine.sunday;
    document.getElementById('sunday-card').innerHTML = `
      <h3>${escapeHtml(sun.title)}</h3>
      <ul class="clean-list">${sun.items.map(i => `<li>${i}</li>`).join('')}</ul>
    `;

    document.getElementById('golden-rules-box').innerHTML = data.weekendRoutine.goldenRulesHtml;

    document.getElementById('qconcursos-list').innerHTML = data.qconcursosNotebooks
      .map(n => `<li><strong>${escapeHtml(n.title)}</strong> ${escapeHtml(n.text)}</li>`)
      .join('');

    document.getElementById('double-coverage-list').innerHTML = data.doubleCoverage
      .map(d => `<li><strong>${escapeHtml(d.title)}</strong> ${escapeHtml(d.text)}</li>`)
      .join('');
  }

  function populateErrorSelectors() {
    if (activeExam === 'sync') return;
    const data = getExamData(activeExam);
    const daySel = document.getElementById('error-day');
    const nextId = getNextBlockId(activeExam);
    const allBlocks = getAllBlocks(activeExam);
    daySel.innerHTML = allBlocks
      .map(b => {
        const selected = b.id === nextId ? 'selected' : '';
        const label = `${b.blockLabel} — ${b.topicTitle}`;
        return `<option value="${escapeHtml(b.blockLabel)}" ${selected}>${escapeHtml(label)}</option>`;
      })
      .join('');

    const subSel = document.getElementById('error-subject');
    const filterSel = document.getElementById('error-filter-subject');
    subSel.innerHTML = data.subjects
      .map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`)
      .join('');
    filterSel.innerHTML =
      '<option value="all">Todas as matérias</option>' +
      data.subjects.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
  }

  function renderErrorsTab() {
    if (activeExam === 'sync') return;
    const store = ensureExamStore(activeExam);
    const filterSub = document.getElementById('error-filter-subject').value;
    const query = document.getElementById('error-search').value.trim().toLowerCase();
    const showReviewed = document.getElementById('error-show-reviewed').checked;

    const listEl = document.getElementById('errors-list');
    const items = (store.errors || []).filter(err => {
      if (filterSub !== 'all' && err.subject !== filterSub) return false;
      if (!showReviewed && err.reviewed) return false;
      if (query) {
        const hay = `${err.text} ${err.subject} ${err.dayId}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const total = (store.errors || []).length;
    const reviewed = (store.errors || []).filter(e => e.reviewed).length;
    document.getElementById('errors-summary-text').textContent =
      `${items.length} exibido(s) · ${total} total · ${reviewed} revisado(s)`;

    if (items.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state">Nenhuma frase-chave anotada para este filtro ainda. Adicione acima usando a Regra dos 60s!</div>';
    } else {
      listEl.innerHTML = items
        .map(err => `
          <div class="error-item ${err.reviewed ? 'reviewed' : ''}">
            <div class="error-item-left">
              <input
                type="checkbox"
                class="day-checkbox"
                data-action="toggle-error-reviewed"
                data-error-id="${err.id}"
                ${err.reviewed ? 'checked' : ''}
                title="Marcar como revisado"
              />
              <div>
                <div class="error-item-meta">
                  <span class="meta-chip subject">${escapeHtml(err.subject)}</span>
                  ${err.dayId ? `<span class="meta-chip">${escapeHtml(err.dayId)}</span>` : ''}
                </div>
                <div class="error-item-text">${escapeHtml(err.text)}</div>
              </div>
            </div>
            <button class="btn-delete" data-action="delete-error" data-error-id="${err.id}" title="Remover">✕</button>
          </div>
        `)
        .join('');
    }

    const rawTextarea = document.getElementById('errors-raw-notes');
    if (document.activeElement !== rawTextarea) {
      rawTextarea.value = store.errorsRawNotes || '';
    }
  }

  function renderSimuladosTab() {
    if (activeExam === 'sync') return;
    const data = getExamData(activeExam);
    const store = ensureExamStore(activeExam);

    document.querySelectorAll('.worst-input').forEach(inp => {
      const idx = parseInt(inp.dataset.index, 10);
      if (document.activeElement !== inp) {
        inp.value = store.worstSubjects[idx] || '';
      }
    });

    const simHead = document.getElementById('simulados-heading');
    if (simHead) {
      simHead.textContent =
        activeExam === 'bacen'
          ? `${data.simuladosMeta.length} Simulados FGV + 8 Apostas Discursivas Auditadas`
          : `${data.simuladosMeta.length} Simulados + 4 Estudos de Caso (+ Inédito Final)`;
    }
    const worstHead = document.getElementById('worst-heading');
    if (worstHead) {
      worstHead.textContent =
        activeExam === 'bacen'
          ? '🎯 Diagnóstico do Simulado 5 Completo — Suas 3 Piores Matérias (<65%) para Ataque Cirúrgico (Bloco 72)'
          : '🎯 Diagnóstico Simulado 4 — Suas 3 Piores Matérias (<65%) para Ataque Cirúrgico (Bloco 34)';
    }

    const container = document.getElementById('simulados-container');
    container.innerHTML = data.simuladosMeta
      .map(sim => {
        const s = store.simulados[sim.id] || {
          done: false,
          scoreCg: '',
          scoreCe: '',
          timeSpent: '',
          notes: ''
        };
        const ec = store.estudosCaso[sim.caseStudy.id] || {
          done: false,
          score: '',
          notes: ''
        };

        const cgNum = parseInt(s.scoreCg, 10) || 0;
        const ceNum = parseInt(s.scoreCe, 10) || 0;
        const hasScores = s.scoreCg !== '' || s.scoreCe !== '';
        const totalHit = cgNum + ceNum;
        const pct = hasScores ? `${Math.round((totalHit / sim.totalQuestions) * 100)}%` : '—';

        return `
          <article class="simulado-card ${s.done ? 'done' : ''}">
            <div class="simulado-top">
              <div>
                <h3>${escapeHtml(sim.title)}</h3>
                <span class="muted-small">${escapeHtml(sim.stageLabel)} · ${escapeHtml(sim.duration)}</span>
              </div>
              <label class="inline-check">
                <input
                  type="checkbox"
                  class="day-checkbox"
                  data-action="sim-done"
                  data-sim-id="${sim.id}"
                  ${s.done ? 'checked' : ''}
                />
                Feito
              </label>
            </div>
            <p class="simulado-scope">${escapeHtml(sim.scope)}</p>

            <div class="sim-inputs-grid">
              <label>
                Acertos Básicos
                <input type="number" min="0" class="input-text" data-action="sim-field" data-sim-id="${sim.id}" data-field="scoreCg" value="${escapeHtml(s.scoreCg)}" placeholder="0" />
              </label>
              <label>
                Acertos Específicos
                <input type="number" min="0" class="input-text" data-action="sim-field" data-sim-id="${sim.id}" data-field="scoreCe" value="${escapeHtml(s.scoreCe)}" placeholder="0" />
              </label>
              <label>
                Aproveit. (${sim.totalQuestions}q)
                <input type="text" class="input-text" value="${hasScores ? `${totalHit}/${sim.totalQuestions} (${pct})` : '—'}" readonly />
              </label>
              <label>
                Tempo gasto
                <input type="text" class="input-text" data-action="sim-field" data-sim-id="${sim.id}" data-field="timeSpent" value="${escapeHtml(s.timeSpent)}" placeholder="ex: 2h15" />
              </label>
            </div>

            <textarea
              class="textarea-notes"
              rows="2"
              data-action="sim-field"
              data-sim-id="${sim.id}"
              data-field="notes"
              placeholder="Diagnóstico / erros principais deste simulado..."
            >${escapeHtml(s.notes)}</textarea>

            <div class="ec-box">
              <div class="ec-box-header">
                <strong>${escapeHtml(sim.caseStudy.title)}</strong>
                <label class="inline-check">
                  <input
                    type="checkbox"
                    data-action="ec-done"
                    data-ec-id="${sim.caseStudy.id}"
                    ${ec.done ? 'checked' : ''}
                  />
                  Escrito à mão
                </label>
              </div>
              <p class="simulado-scope" style="margin-bottom:8px;">${escapeHtml(sim.caseStudy.desc)}</p>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <label style="width:120px;">
                  Autoavaliação
                  <input type="text" class="input-text" data-action="ec-field" data-ec-id="${sim.caseStudy.id}" data-field="score" value="${escapeHtml(ec.score)}" placeholder="ex: 8,5/10" />
                </label>
                <label style="flex:1;">
                  Pontos de melhoria na Discursiva
                  <input type="text" class="input-text" data-action="ec-field" data-ec-id="${sim.caseStudy.id}" data-field="notes" value="${escapeHtml(ec.notes)}" placeholder="Estrutura, normas citadas, limite de linhas..." />
                </label>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderRaioXTab() {
    const root = document.getElementById('raiox-root');
    if (!root) return;
    const rx = window.BACEN_RAIOX_DATA;
    if (activeExam !== 'bacen' || !rx) {
      root.innerHTML = '';
      return;
    }

    const meta = rx.metadata || {};
    const dist = rx.distribuicao_tempo_sugerida || {};
    const discs = [...(rx.disciplinas || [])].sort((a, b) => a.prioridade_geral - b.prioridade_geral);
    const totalSubtopicos = discs.reduce((acc, d) => acc + (d.subtopicos || []).length, 0);
    const semHistCount = discs.reduce(
      (acc, d) => acc + (d.subtopicos || []).filter(s => s.origem_dado === 'SEM_HISTORICO_FGV').length,
      0
    );

    const discOptions = [
      '<option value="all">Todas as 12 disciplinas</option>',
      ...discs.map(
        d =>
          `<option value="${escapeHtml(d.codigo)}" ${raioxDisciplineFilter === d.codigo ? 'selected' : ''}>#${d.prioridade_geral} ${escapeHtml(d.codigo)} · ${escapeHtml(d.nome)} (${d.total_questoes_auditadas}q · ${d.horas_sugeridas_4_meses}h)</option>`
      )
    ].join('');

    const rankingRows = discs
      .map(d => {
        const isSelected = raioxDisciplineFilter === d.codigo;
        const pctHoras = Math.round((d.horas_sugeridas_4_meses / (dist.total_horas_disponiveis_estimadas || 450)) * 100);
        return `
          <tr class="raiox-rank-row ${isSelected ? 'is-selected' : ''}" data-action="raiox-pick-disc" data-disc="${escapeHtml(d.codigo)}" title="Clique para filtrar os subtópicos de ${escapeHtml(d.codigo)}">
            <td class="raiox-num"><strong>#${d.prioridade_geral}</strong></td>
            <td><strong>${escapeHtml(d.codigo)}</strong> · ${escapeHtml(d.nome)}</td>
            <td class="raiox-num">${d.peso_edital} pts</td>
            <td class="raiox-num"><strong>${d.total_questoes_auditadas}q</strong></td>
            <td class="raiox-num"><strong>${d.horas_sugeridas_4_meses}h</strong> <span class="muted-small">(${pctHoras}%)</span></td>
          </tr>
        `;
      })
      .join('');

    const getHonestBucket = s => {
      if (s.origem_dado === 'SEM_HISTORICO_FGV' || Number(s.questoes_auditadas) === 0) return 'N';
      if (s.topico_emergente_edital) return 'E';
      return String(s.curva || 'C').toUpperCase();
    };

    const q = raioxSearchQuery.trim().toLowerCase();
    const filteredDiscs = discs
      .filter(d => raioxDisciplineFilter === 'all' || d.codigo === raioxDisciplineFilter)
      .map(d => {
        const subs = (d.subtopicos || []).filter(s => {
          const b = getHonestBucket(s);
          if (raioxCurvaFilter === 'A' && b !== 'A') return false;
          if (raioxCurvaFilter === 'B' && b !== 'B') return false;
          if (raioxCurvaFilter === 'C' && b !== 'C') return false;
          if (raioxCurvaFilter === 'emergente' && b !== 'E') return false;
          if (raioxCurvaFilter === 'sem_historico' && b !== 'N') return false;
          if (q) {
            const hay = `${d.codigo} ${d.nome} ${s.nome} ${s.como_fgv_cobra}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        return { ...d, subtopicos: subs };
      })
      .filter(d => d.subtopicos.length > 0);

    const visibleSubCount = filteredDiscs.reduce((acc, d) => acc + d.subtopicos.length, 0);

    const discCardsHtml =
      filteredDiscs.length === 0
        ? '<div class="empty-state">Nenhum subtópico encontrado com os filtros atuais.</div>'
        : filteredDiscs
            .map(d => {
              const rows = d.subtopicos
                .map(s => {
                  const b = getHonestBucket(s);
                  const cLabel =
                    b === 'A'
                      ? '🔥 Curva A (FGV)'
                      : b === 'B'
                        ? '⚡ Curva B (FGV)'
                        : b === 'C'
                          ? '📌 Curva C (FGV)'
                          : b === 'E'
                            ? '✨ Emergente (FGV)'
                            : '🆕 Novo no Edital (0q)';
                  const barClass = b === 'A' ? 'curva-a' : b === 'B' ? 'curva-b' : b === 'E' ? 'curva-e' : b === 'N' ? 'curva-n' : 'curva-c';
                  const pctBar = Math.min(100, Math.round(Number(s.pct_disciplina) || 0));

                  return `
                    <div class="raiox-sub-row">
                      <div class="raiox-sub-top">
                        <div class="raiox-sub-title">
                          <span class="curva-tag ${barClass}">${cLabel}</span>
                          <strong>${escapeHtml(s.nome)}</strong>
                        </div>
                        <div class="raiox-sub-stats">
                          <span class="raiox-q-chip">${s.questoes_auditadas}q</span>
                          <span class="raiox-pct-chip">${Number(s.pct_disciplina || 0).toFixed(1)}%</span>
                        </div>
                      </div>
                      <div class="raiox-bar-track"><div class="raiox-bar-fill ${barClass}" style="width:${pctBar}%"></div></div>
                      <div class="raiox-fgv-how">🎯 <strong>Como a FGV cobra:</strong> ${escapeHtml(s.como_fgv_cobra)}</div>
                    </div>
                  `;
                })
                .join('');

              return `
                <article class="raiox-disc-card">
                  <div class="raiox-disc-header">
                    <div>
                      <span class="raiox-prio-pill">Prioridade #${d.prioridade_geral}</span>
                      <strong>${escapeHtml(d.codigo)} · ${escapeHtml(d.nome)}</strong>
                    </div>
                    <div class="raiox-disc-meta">
                      <span>Peso ${d.peso_edital} pts</span>
                      <span>${d.total_questoes_auditadas}q auditadas</span>
                      <span><strong>${d.horas_sugeridas_4_meses}h</strong> sugeridas</span>
                    </div>
                  </div>
                  <div class="raiox-sub-list">${rows}</div>
                </article>
              `;
            })
            .join('');

    const apostasHtml = (rx.apostas_discursiva || [])
      .map(
        a => `
        <article class="raiox-bet-card">
          <div class="raiox-bet-top">
            <span class="raiox-bet-rank">Aposta #${a.rank}</span>
            <div class="raiox-bet-discs">
              ${(a.disciplinas || []).map(c => `<span class="meta-chip subject">${escapeHtml(c)}</span>`).join('')}
            </div>
          </div>
          <h4>${escapeHtml(a.tema)}</h4>
          <p>${escapeHtml(a.justificativa)}</p>
        </article>
      `
      )
      .join('');

    const provasRows = (meta.provas || [])
      .map(
        (p, idx) => `
        <tr>
          <td class="raiox-num">${idx + 1}</td>
          <td><strong>${escapeHtml(p.orgao)}</strong></td>
          <td class="raiox-num">${p.ano}</td>
          <td>${escapeHtml(p.cargo)}</td>
          <td class="raiox-num"><strong>${p.questoes}q</strong></td>
        </tr>
      `
      )
      .join('');

    root.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-value">${(meta.total_questoes_auditadas || 1158).toLocaleString('pt-BR')}q</div>
          <div class="kpi-label">Questões reais FGV auditadas</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">${meta.total_provas_auditadas || 27} provas</div>
          <div class="kpi-label">Cadernos oficiais (${escapeHtml(meta.periodo_base || '2022–2026')})</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">${dist.total_horas_disponiveis_estimadas || 450}h</div>
          <div class="kpi-label">${dist.percentual_especificas || 68}% Esp · ${dist.percentual_gerais || 22}% Ger · ${dist.percentual_discursiva_simulados || 10}% Disc</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">${totalSubtopicos} tópicos</div>
          <div class="kpi-label">Classificados em Curva A / B / C</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">${semHistCount} inéditos</div>
          <div class="kpi-label">Sem histórico FGV (Edital 2026)</div>
        </div>
      </div>

      <h2 class="section-heading">1. Onde Concentrar as 450h — Ranking de Prioridade (Base Dev descontada)</h2>
      <p class="muted-small" style="margin-bottom:10px;">
        Clique em qualquer disciplina para filtrar seus subtópicos e pegadinhas FGV logo abaixo. Os 45h restantes (10%) são dedicados à Prova Discursiva e Simulados.
      </p>
      <div class="table-card">
        <table class="schedule-table raiox-table">
          <thead>
            <tr>
              <th style="width:76px;">Prior.</th>
              <th>Disciplina</th>
              <th style="width:90px;">Peso</th>
              <th style="width:120px;">Auditadas</th>
              <th style="width:130px;">Horas (4 meses)</th>
            </tr>
          </thead>
          <tbody>${rankingRows}</tbody>
        </table>
      </div>

      <div class="section-heading-row">
        <div>
          <h2 class="section-heading">2. Raio-X por Subtópico (${visibleSubCount} de ${totalSubtopicos} exibidos)</h2>
          <p class="muted-small">Percentuais valem dentro de cada disciplina. Tópicos emergentes seguem estimativa editorial do Edital 01/2026.</p>
        </div>
      </div>

      <div class="toolbar raiox-toolbar">
        <div class="phase-filters">
          <button type="button" class="pill-btn ${raioxCurvaFilter === 'all' ? 'active' : ''}" data-action="raiox-curva" data-curva="all">Todas</button>
          <button type="button" class="pill-btn ${raioxCurvaFilter === 'A' ? 'active' : ''}" data-action="raiox-curva" data-curva="A">🔥 Curva A</button>
          <button type="button" class="pill-btn ${raioxCurvaFilter === 'B' ? 'active' : ''}" data-action="raiox-curva" data-curva="B">⚡ Curva B</button>
          <button type="button" class="pill-btn ${raioxCurvaFilter === 'C' ? 'active' : ''}" data-action="raiox-curva" data-curva="C">📌 Curva C</button>
          <button type="button" class="pill-btn ${raioxCurvaFilter === 'emergente' ? 'active' : ''}" data-action="raiox-curva" data-curva="emergente">✨ Emergentes</button>
          <button type="button" class="pill-btn ${raioxCurvaFilter === 'sem_historico' ? 'active' : ''}" data-action="raiox-curva" data-curva="sem_historico">🆕 Sem Histórico FGV</button>
        </div>
        <div class="toolbar-right">
          <select id="raiox-disc-select" class="input-select" aria-label="Filtrar disciplina">${discOptions}</select>
          <input type="search" id="raiox-search-input" class="input-text" value="${escapeHtml(raioxSearchQuery)}" placeholder="Buscar subtópico ou pegadinha FGV..." />
        </div>
      </div>

      <div class="raiox-discs-list">${discCardsHtml}</div>

      <h2 class="section-heading" style="margin-top:24px;">3. Top 8 Apostas Auditadas para a Prova Discursiva (2 × 20 pts = 40 pts)</h2>
      <p class="muted-small" style="margin-bottom:12px;">
        Todas as 8 apostas estão distribuídas nos Simulados 1 a 4 do cronograma para treino manuscrito de 30 linhas. Reserva: Gestão de Projetos (EAP/Caminho Crítico · MPES 2026) e BSC/OKR/KPI (TCE-PE).
      </p>
      <div class="raiox-bets-grid">${apostasHtml}</div>

      <details class="raiox-cadernos-details">
        <summary>📚 Ver os ${meta.total_provas_auditadas || 27} cadernos oficiais FGV auditados (${meta.total_questoes_auditadas || 1158} questões reais)</summary>
        <div class="table-card" style="margin-top:10px; margin-bottom:0;">
          <table class="schedule-table raiox-table">
            <thead>
              <tr>
                <th style="width:48px;">#</th>
                <th style="width:120px;">Órgão</th>
                <th style="width:70px;">Ano</th>
                <th>Cargo / Caderno FGV</th>
                <th style="width:95px;">Questões</th>
              </tr>
            </thead>
            <tbody>${provasRows}</tbody>
          </table>
        </div>
      </details>
    `;

    const selEl = document.getElementById('raiox-disc-select');
    if (selEl) {
      selEl.addEventListener('change', e => {
        raioxDisciplineFilter = e.target.value;
        renderRaioXTab();
      });
    }
    const inpEl = document.getElementById('raiox-search-input');
    if (inpEl) {
      inpEl.addEventListener('input', e => {
        raioxSearchQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderRaioXTab();
        const nextInp = document.getElementById('raiox-search-input');
        if (nextInp) {
          nextInp.focus();
          try {
            nextInp.setSelectionRange(pos, pos);
          } catch (_) {}
        }
      });
    }
  }

  function renderSyncView() {
    if (activeExam !== 'sync') return;
    const tceSum = getExamSummary('tce');
    const bacenSum = getExamSummary('bacen');
    const syncSum = getSharedTopicsSummary();

    document.getElementById('sync-hero-pill').textContent =
      `🔗 ${syncSum.done} / ${syncSum.total} tópicos em comum concluídos (${syncSum.pct}%)`;

    document.getElementById('sync-overview-cards').innerHTML = `
      <div class="sync-stat-card">
        <h3>🏛️ TCE-GO (FCC)</h3>
        <div class="sync-stat-big">${tceSum.pct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${tceSum.pct}%"></div></div>
        <p class="muted-small">${tceSum.doneBlocks}/${tceSum.totalBlocks} blocos · ${tceSum.doneSub}/${tceSum.totalSub} sub-blocos</p>
      </div>
      <div class="sync-stat-card">
        <h3>🔗 Núcleo Compartilhado (TCE ⇄ BACEN)</h3>
        <div class="sync-stat-big">${syncSum.done} / ${syncSum.total}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${syncSum.pct}%"></div></div>
        <p class="muted-small">${syncSum.pct}% das disciplinas em comum já aproveitadas nos 2 editais</p>
      </div>
      <div class="sync-stat-card">
        <h3>🏦 BACEN (FGV)</h3>
        <div class="sync-stat-big">${bacenSum.pct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${bacenSum.pct}%"></div></div>
        <p class="muted-small">${bacenSum.doneBlocks}/${bacenSum.totalBlocks} blocos · ${bacenSum.doneSub}/${bacenSum.totalSub} sub-blocos</p>
      </div>
    `;

    const query = syncSearchQuery.trim().toLowerCase();
    const groups = new Map();
    for (const topic of SHARED_TOPICS) {
      if (query && !`${topic.group} ${topic.label}`.toLowerCase().includes(query)) continue;
      if (!groups.has(topic.group)) groups.set(topic.group, []);
      groups.get(topic.group).push(topic);
    }

    const container = document.getElementById('sync-topics-container');
    if (groups.size === 0) {
      container.innerHTML = '<div class="empty-state">Nenhum tópico encontrado com esse filtro.</div>';
      return;
    }

    const parts = [];
    for (const [groupName, topics] of groups.entries()) {
      const doneInGroup = topics.filter(t => isSharedTopicDone(t.key)).length;
      const rows = topics
        .map(t => {
          const done = isSharedTopicDone(t.key);
          const refs = findItemRefsBySyncKey(t.key);
          const tceRef = refs.find(r => r.examId === 'tce');
          const bacenRef = refs.find(r => r.examId === 'bacen');

          return `
            <div class="sync-topic-row ${done ? 'is-done' : ''}">
              <label class="sync-topic-left">
                <input
                  type="checkbox"
                  class="day-checkbox"
                  data-action="toggle-shared-topic"
                  data-sync-key="${t.key}"
                  ${done ? 'checked' : ''}
                />
                <span>
                  ${escapeHtml(t.label)}
                  ${t.driveRef ? `<br><span class="drive-tag" style="margin-top:3px;">📁 Drive: ${escapeHtml(t.driveRef)}</span>` : ''}
                </span>
              </label>
              <div class="sync-topic-links">
                ${
                  tceRef
                    ? `<button type="button" class="sync-ref-chip tce" data-action="jump-to-ref" data-target-exam="tce" data-target-block="${tceRef.block.id}">🏛️ TCE: ${escapeHtml(tceRef.block.blockLabel)}</button>`
                    : ''
                }
                ${
                  bacenRef
                    ? `<button type="button" class="sync-ref-chip bacen" data-action="jump-to-ref" data-target-exam="bacen" data-target-block="${bacenRef.block.id}">🏦 BACEN: ${escapeHtml(bacenRef.block.blockLabel)}</button>`
                    : ''
                }
              </div>
            </div>
          `;
        })
        .join('');

      parts.push(`
        <div class="sync-group-card">
          <div class="sync-group-header">
            <span>${escapeHtml(groupName)}</span>
            <span>${doneInGroup}/${topics.length} estudados</span>
          </div>
          ${rows}
        </div>
      `);
    }

    container.innerHTML = parts.join('');
  }

  function switchExam(examId) {
    activeExam = examId;
    activePhaseFilter = 'all';
    statusFilter = 'all';
    searchQuery = '';
    const statusEl = document.getElementById('status-filter');
    const searchEl = document.getElementById('schedule-search');
    if (statusEl) statusEl.value = 'all';
    if (searchEl) searchEl.value = '';
    renderAll();
    persistState(false);
  }

  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
  }

  function bindEvents() {
    // Alternador TCE-GO / BACEN / Sincronização
    document.querySelectorAll('.exam-switch-btn').forEach(btn => {
      btn.addEventListener('click', () => switchExam(btn.dataset.exam));
    });

    document.getElementById('btn-git-sync').addEventListener('click', triggerManualGitSync);

    document.getElementById('sync-banner-pill').addEventListener('click', () => {
      switchExam('sync');
    });

    // Tabs internas
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Filtros de fase
    document.getElementById('phase-filters').addEventListener('click', e => {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      activePhaseFilter = btn.dataset.phase;
      renderPhaseFilterButtons();
      renderSchedule();
    });

    document.getElementById('status-filter').addEventListener('change', e => {
      statusFilter = e.target.value;
      renderSchedule();
    });

    document.getElementById('schedule-search').addEventListener('input', e => {
      searchQuery = e.target.value;
      renderSchedule();
    });

    document.getElementById('btn-jump-next').addEventListener('click', () => {
      activePhaseFilter = 'all';
      statusFilter = 'all';
      searchQuery = '';
      document.getElementById('status-filter').value = 'all';
      document.getElementById('schedule-search').value = '';
      renderPhaseFilterButtons();
      renderSchedule();

      const nextId = getNextBlockId(activeExam) || getAllBlocks(activeExam)[0].id;
      const card = document.getElementById(`row-${nextId}`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // Interações nos Blocos do Cronograma
    const phasesEl = document.getElementById('phases-container');

    phasesEl.addEventListener('change', e => {
      const el = e.target;
      const action = el.dataset.action;
      const blockId = el.dataset.day;
      if (!action || !blockId) return;

      const block = getBlockById(activeExam, blockId);
      const ds = getBlockState(activeExam, blockId);
      const otherName = activeExam === 'tce' ? 'BACEN (FGV)' : 'TCE-GO (FCC)';

      if (action === 'toggle-day' && block) {
        const checked = el.checked;
        const stamp = nowIso();
        let syncedCount = 0;
        for (const it of getBlockItems(block)) {
          ds.items[it.id] = checked;
          ds.itemUpdatedAt[it.id] = stamp;
          if (it.syncKey) {
            setSharedTopic(it.syncKey, checked, activeExam);
            syncedCount++;
          }
        }
        ds.updatedAt = stamp;
        syncBlockFlags(activeExam, blockId);
        renderAll();
        persistState(true, `${block.blockLabel} (${activeExam.toUpperCase()})`);
        if (syncedCount > 0) {
          showToast(
            `🔗 ${syncedCount} tópico(s) ${checked ? 'sincronizado(s)' : 'desmarcado(s)'} automaticamente no ${otherName}!`
          );
        }
      } else if (action === 'toggle-subitem' && block) {
        const itemId = el.dataset.itemId;
        const checked = el.checked;
        const stamp = nowIso();
        ds.items[itemId] = checked;
        ds.itemUpdatedAt[itemId] = stamp;
        ds.updatedAt = stamp;
        const itemObj = getBlockItems(block).find(i => i.id === itemId);
        if (itemObj && itemObj.syncKey) {
          setSharedTopic(itemObj.syncKey, checked, activeExam);
          const topicMeta = SHARED_TOPICS.find(t => t.key === itemObj.syncKey);
          showToast(
            `🔗 ${checked ? 'Sincronizado' : 'Desmarcado'} no ${otherName}: ${topicMeta ? topicMeta.label : itemObj.syncKey}`
          );
        }
        syncBlockFlags(activeExam, blockId);
        renderAll();
        persistState(true, `${block.blockLabel}/${itemId} (${activeExam.toUpperCase()})`);
      }
    });

    phasesEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const blockId = btn.dataset.day;
      const block = getBlockById(activeExam, blockId);
      const otherName = activeExam === 'tce' ? 'BACEN (FGV)' : 'TCE-GO (FCC)';

      if (action === 'toggle-drawer') {
        if (openDrawers.has(blockId)) openDrawers.delete(blockId);
        else openDrawers.add(blockId);
        renderSchedule();
      } else if ((action === 'toggle-work-all' || action === 'toggle-home-all') && block) {
        const ds = getBlockState(activeExam, blockId);
        const list = action === 'toggle-work-all' ? block.workItems || [] : block.homeItems || [];
        const target = !list.every(it => !!ds.items[it.id]);
        const stamp = nowIso();
        let syncedCount = 0;
        for (const it of list) {
          ds.items[it.id] = target;
          ds.itemUpdatedAt[it.id] = stamp;
          if (it.syncKey) {
            setSharedTopic(it.syncKey, target, activeExam);
            syncedCount++;
          }
        }
        ds.updatedAt = stamp;
        syncBlockFlags(activeExam, blockId);
        renderAll();
        persistState(true, `${block.blockLabel} (${activeExam.toUpperCase()})`);
        if (syncedCount > 0) {
          showToast(
            `🔗 ${syncedCount} tópico(s) ${target ? 'sincronizado(s)' : 'desmarcado(s)'} automaticamente no ${otherName}!`
          );
        }
      } else if (action === 'quick-error-from-day' && block) {
        document.getElementById('error-day').value = block.blockLabel;
        switchTab('erros');
        document.getElementById('error-text').focus();
      }
    });

    phasesEl.addEventListener('input', e => {
      const el = e.target;
      const action = el.dataset.action;
      const blockId = el.dataset.day;
      if (!action || !blockId) return;

      const ds = getBlockState(activeExam, blockId);
      const block = getBlockById(activeExam, blockId);
      ds.updatedAt = nowIso();
      if (action === 'day-questions') {
        ds.questionsDone = el.value;
        renderHeaderAndStats();
        persistState(false, `questões ${block ? block.blockLabel : blockId} (${activeExam.toUpperCase()})`);
      } else if (action === 'day-correct') {
        ds.questionsCorrect = el.value;
        renderHeaderAndStats();
        persistState(false, `acertos ${block ? block.blockLabel : blockId} (${activeExam.toUpperCase()})`);
      } else if (action === 'day-studied-on') {
        ds.studiedOn = el.value;
        persistState(false, `registro ${block ? block.blockLabel : blockId} (${activeExam.toUpperCase()})`);
      } else if (action === 'day-notes') {
        ds.notes = el.value;
        persistState(false, `notas ${block ? block.blockLabel : blockId} (${activeExam.toUpperCase()})`);
      }
    });

    // Mapa de Sincronização
    document.getElementById('sync-search').addEventListener('input', e => {
      syncSearchQuery = e.target.value;
      renderSyncView();
    });

    const syncContainer = document.getElementById('sync-topics-container');
    syncContainer.addEventListener('change', e => {
      const el = e.target;
      if (el.dataset.action === 'toggle-shared-topic') {
        const key = el.dataset.syncKey;
        setSharedTopic(key, el.checked, 'sync');
        renderAll();
        persistState(true, `tópico sincronizado ${key}`);
        const topicMeta = SHARED_TOPICS.find(t => t.key === key);
        showToast(
          `🔗 Atualizado em TCE-GO e BACEN: ${topicMeta ? topicMeta.label : key}`
        );
      }
    });

    syncContainer.addEventListener('click', e => {
      const btn = e.target.closest('[data-action="jump-to-ref"]');
      if (!btn) return;
      const targetExam = btn.dataset.targetExam;
      const targetBlock = btn.dataset.targetBlock;
      switchExam(targetExam);
      switchTab('cronograma');
      setTimeout(() => {
        const card = document.getElementById(`row-${targetBlock}`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    });

    // Checklist Rotina
    document.getElementById('routine-tbody').addEventListener('change', e => {
      const el = e.target;
      if (el.dataset.action === 'toggle-routine') {
        const store = ensureExamStore(activeExam);
        store.routineChecks[el.dataset.routine] = el.checked;
        renderRoutineTab();
        persistState(true);
      }
    });

    document.getElementById('btn-reset-routine').addEventListener('click', () => {
      const store = ensureExamStore(activeExam);
      store.routineChecks = {};
      renderRoutineTab();
      persistState(true);
    });

    // Caderno de Erros
    document.getElementById('error-form').addEventListener('submit', e => {
      e.preventDefault();
      const textInput = document.getElementById('error-text');
      const text = textInput.value.trim();
      if (!text) return;

      const store = ensureExamStore(activeExam);
      const stamp = nowIso();
      store.errors.unshift({
        id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        dayId: document.getElementById('error-day').value,
        subject: document.getElementById('error-subject').value,
        text,
        reviewed: false,
        createdAt: stamp,
        updatedAt: stamp
      });
      textInput.value = '';
      renderErrorsTab();
      renderHeaderAndStats();
      persistState(true, `caderno de erros (${activeExam.toUpperCase()})`);
    });

    document.getElementById('error-filter-subject').addEventListener('change', renderErrorsTab);
    document.getElementById('error-search').addEventListener('input', renderErrorsTab);
    document.getElementById('error-show-reviewed').addEventListener('change', renderErrorsTab);

    document.getElementById('errors-list').addEventListener('change', e => {
      const el = e.target;
      if (el.dataset.action === 'toggle-error-reviewed') {
        const store = ensureExamStore(activeExam);
        const item = store.errors.find(err => err.id === el.dataset.errorId);
        if (item) {
          item.reviewed = el.checked;
          item.updatedAt = nowIso();
          renderErrorsTab();
          persistState(true, `revisão erro (${activeExam.toUpperCase()})`);
        }
      }
    });

    document.getElementById('errors-list').addEventListener('click', e => {
      const btn = e.target.closest('[data-action="delete-error"]');
      if (!btn) return;
      const store = ensureExamStore(activeExam);
      const delId = btn.dataset.errorId;
      if (!Array.isArray(store.deletedErrorIds)) store.deletedErrorIds = [];
      if (!store.deletedErrorIds.includes(delId)) store.deletedErrorIds.push(delId);
      store.errors = store.errors.filter(err => err.id !== delId);
      renderErrorsTab();
      renderHeaderAndStats();
      persistState(true, `remover erro (${activeExam.toUpperCase()})`);
    });

    document.getElementById('errors-raw-notes').addEventListener('input', e => {
      const store = ensureExamStore(activeExam);
      store.errorsRawNotes = e.target.value;
      store.errorsRawNotesUpdatedAt = nowIso();
      persistState(false, `anotações livres (${activeExam.toUpperCase()})`);
    });

    // Simulados & 3 Piores Matérias
    document.querySelectorAll('.worst-input').forEach(inp => {
      inp.addEventListener('input', e => {
        const store = ensureExamStore(activeExam);
        const idx = parseInt(e.target.dataset.index, 10);
        store.worstSubjects[idx] = e.target.value;
        store.worstSubjectsUpdatedAt = nowIso();
        persistState(false, `3 piores matérias (${activeExam.toUpperCase()})`);
      });
    });

    const simContainer = document.getElementById('simulados-container');
    simContainer.addEventListener('change', e => {
      const el = e.target;
      const store = ensureExamStore(activeExam);
      if (el.dataset.action === 'sim-done') {
        const id = el.dataset.simId;
        store.simulados[id] = { ...(store.simulados[id] || {}), done: el.checked, updatedAt: nowIso() };
        renderSimuladosTab();
        renderHeaderAndStats();
        persistState(true, `simulado ${id} (${activeExam.toUpperCase()})`);
      } else if (el.dataset.action === 'ec-done') {
        const id = el.dataset.ecId;
        store.estudosCaso[id] = { ...(store.estudosCaso[id] || {}), done: el.checked, updatedAt: nowIso() };
        renderSimuladosTab();
        persistState(true, `estudo de caso ${id} (${activeExam.toUpperCase()})`);
      }
    });

    simContainer.addEventListener('input', e => {
      const el = e.target;
      const store = ensureExamStore(activeExam);
      if (el.dataset.action === 'sim-field') {
        const id = el.dataset.simId;
        const field = el.dataset.field;
        store.simulados[id] = { ...(store.simulados[id] || {}), [field]: el.value, updatedAt: nowIso() };
        if (field === 'scoreCg' || field === 'scoreCe') {
          const card = el.closest('.simulado-card');
          const simMeta = getExamData(activeExam).simuladosMeta.find(m => m.id === id);
          if (card && simMeta) {
            const s = store.simulados[id];
            const cg = parseInt(s.scoreCg, 10) || 0;
            const ce = parseInt(s.scoreCe, 10) || 0;
            const has = (s.scoreCg || '') !== '' || (s.scoreCe || '') !== '';
            const readonlyInput = card.querySelector('input[readonly]');
            if (readonlyInput) {
              readonlyInput.value = has
                ? `${cg + ce}/${simMeta.totalQuestions} (${Math.round(((cg + ce) / simMeta.totalQuestions) * 100)}%)`
                : '—';
            }
          }
        }
        persistState(false);
      } else if (el.dataset.action === 'ec-field') {
        const id = el.dataset.ecId;
        const field = el.dataset.field;
        store.estudosCaso[id] = { ...(store.estudosCaso[id] || {}), [field]: el.value, updatedAt: nowIso() };
        persistState(false, `estudo de caso ${id} (${activeExam.toUpperCase()})`);
      }
    });

    // Interações na Aba Raio-X FGV
    const raioxRoot = document.getElementById('raiox-root');
    if (raioxRoot) {
      raioxRoot.addEventListener('click', e => {
        const curvaBtn = e.target.closest('[data-action="raiox-curva"]');
        if (curvaBtn) {
          raioxCurvaFilter = curvaBtn.dataset.curva;
          renderRaioXTab();
          return;
        }
        const rankRow = e.target.closest('[data-action="raiox-pick-disc"]');
        if (rankRow) {
          const code = rankRow.dataset.disc;
          raioxDisciplineFilter = raioxDisciplineFilter === code ? 'all' : code;
          renderRaioXTab();
          const listEl = raioxRoot.querySelector('.raiox-toolbar');
          if (listEl) listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    // Export / Import Backup
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'backup-cronograma-tce-bacen.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('input-import-json').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...state, ...parsed };
          ensureExamStore('tce');
          ensureExamStore('bacen');
          reconcileAllSharedTopics();
          renderAll();
          await persistState(true);
          alert('Backup restaurado e salvo no disco com sucesso!');
        } catch (err) {
          alert('Arquivo JSON inválido.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
  }

  function renderAll() {
    renderSwitcher();
    renderHeaderAndStats();
    if (activeExam === 'sync') {
      renderSyncView();
    } else {
      renderPhaseFilterButtons();
      populateErrorSelectors();
      renderSchedule();
      renderRoutineTab();
      renderErrorsTab();
      renderSimuladosTab();
      renderRaioXTab();
    }
  }

  async function init() {
    bindEvents();
    await loadState();
    renderAll();
    await refreshGitStatus();
  }

  init();
})();
