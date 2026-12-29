const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const STATE_FILE = path.join(DATA_DIR, 'state.json');
const ERRORS_MD_FILE = path.join(DATA_DIR, 'erros_do_dia.md');

const DEFAULT_STATE = {
  version: 4,
  updatedAt: null,
  activeExam: 'tce',
  sharedTopics: {},
  days: {},
  routineDate: null,
  routineChecks: {},
  errors: [],
  deletedErrorIds: [],
  errorsRawNotes: '',
  errorsRawNotesUpdatedAt: null,
  simulados: {},
  estudosCaso: {},
  worstSubjects: ['', '', ''],
  worstSubjectsUpdatedAt: null,
  bacen: {
    days: {},
    routineChecks: {},
    errors: [],
    deletedErrorIds: [],
    errorsRawNotes: '',
    errorsRawNotesUpdatedAt: null,
    simulados: {},
    estudosCaso: {},
    worstSubjects: ['', '', ''],
    worstSubjectsUpdatedAt: null
  }
};

function tsVal(iso) {
  if (!iso) return 0;
  const n = Date.parse(iso);
  return Number.isNaN(n) ? 0 : n;
}

function runGit(args, options = {}) {
  try {
    const out = execFileSync('git', args, {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: options.timeout || 25000
    });
    return { ok: true, stdout: (out || '').trim(), stderr: '' };
  } catch (err) {
    return {
      ok: false,
      stdout: (err.stdout || '').toString().trim(),
      stderr: (err.stderr || err.message || '').toString().trim()
    };
  }
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STATE_FILE)) {
    fs.writeFileSync(STATE_FILE, JSON.stringify(DEFAULT_STATE, null, 2), 'utf8');
  }
}

function readState() {
  ensureDataDir();
  try {
    const raw = fs.readFileSync(STATE_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return normalizeState(parsed);
  } catch (err) {
    console.error('Erro ao ler state.json, retornando estado padrão:', err);
    return normalizeState(DEFAULT_STATE);
  }
}

function normalizeExamStore(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  return {
    days: s.days && typeof s.days === 'object' ? s.days : {},
    routineChecks: s.routineChecks && typeof s.routineChecks === 'object' ? s.routineChecks : {},
    errors: Array.isArray(s.errors) ? s.errors : [],
    deletedErrorIds: Array.isArray(s.deletedErrorIds) ? s.deletedErrorIds : [],
    errorsRawNotes: typeof s.errorsRawNotes === 'string' ? s.errorsRawNotes : '',
    errorsRawNotesUpdatedAt: s.errorsRawNotesUpdatedAt || null,
    simulados: s.simulados && typeof s.simulados === 'object' ? s.simulados : {},
    estudosCaso: s.estudosCaso && typeof s.estudosCaso === 'object' ? s.estudosCaso : {},
    worstSubjects: Array.isArray(s.worstSubjects) && s.worstSubjects.length >= 3 ? s.worstSubjects.slice(0, 3) : ['', '', ''],
    worstSubjectsUpdatedAt: s.worstSubjectsUpdatedAt || null
  };
}

function normalizeState(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const tce = normalizeExamStore(s);
  const bacen = normalizeExamStore(s.bacen);
  return {
    version: 4,
    updatedAt: s.updatedAt || null,
    activeExam: s.activeExam || 'tce',
    sharedTopics: s.sharedTopics && typeof s.sharedTopics === 'object' ? s.sharedTopics : {},
    routineDate: s.routineDate || null,
    ...tce,
    bacen
  };
}

function generateErrorsMarkdown(state) {
  const lines = [
    '# erros_do_dia.md — Caderno de Erros (TCE-GO & BACEN TI)',
    '',
    `> Atualizado automaticamente em: ${new Date().toLocaleString('pt-BR')}`,
    ''
  ];

  const appendSection = (heading, errors, rawNotes) => {
    lines.push(`## ${heading}`, '');
    const list = Array.isArray(errors) ? errors : [];
    if (list.length === 0 && !(rawNotes && rawNotes.trim())) {
      lines.push('_Nenhum erro anotado ainda._', '');
      return;
    }
    if (list.length > 0) {
      for (const item of list) {
        const mark = item.reviewed ? 'x' : ' ';
        const meta = [item.dayId, item.subject].filter(Boolean).join(' · ');
        lines.push(`- [${mark}] ${meta ? `**[${meta}]** ` : ''}${item.text}`);
      }
      lines.push('');
    }
    if (rawNotes && rawNotes.trim()) {
      lines.push('### Anotações Livres', '', rawNotes.trim(), '');
    }
  };

  appendSection('TCE-GO 2026/2027 (FCC)', state.errors, state.errorsRawNotes);
  const bacen = state.bacen || {};
  appendSection('BACEN 2026/2027 (FGV) — Auditor: Perfil 3 (Inteligência de Dados)', bacen.errors, bacen.errorsRawNotes);

  return lines.join('\n');
}

function writeState(newState, options = {}) {
  ensureDataDir();
  const payload = normalizeState(newState);
  if (!options.preserveUpdatedAt) {
    payload.updatedAt = new Date().toISOString();
  }

  const tempFile = `${STATE_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(payload, null, 2), 'utf8');
  fs.renameSync(tempFile, STATE_FILE);

  const mdTemp = `${ERRORS_MD_FILE}.tmp`;
  fs.writeFileSync(mdTemp, generateErrorsMarkdown(payload), 'utf8');
  fs.renameSync(mdTemp, ERRORS_MD_FILE);

  return payload;
}

// ===== MERGE INTELIGENTE POR CARD / SUB-ITEM (ZERO CONFLITO DE JSON) =====
function normalizeCardRecord(card) {
  if (!card || typeof card !== 'object') return card;
  const items = card.items && typeof card.items === 'object' ? card.items : {};
  const keys = Object.keys(items);
  if (keys.length === 0) return card;
  const workKeys = keys.filter(k => k.startsWith('w'));
  const homeKeys = keys.filter(k => k.startsWith('h'));
  return {
    ...card,
    workDone: workKeys.length > 0 && workKeys.every(k => !!items[k]),
    homeDone: homeKeys.length > 0 && homeKeys.every(k => !!items[k]),
    done: keys.every(k => !!items[k])
  };
}

function mergeCardRecord(localCard, remoteCard) {
  if (!localCard) return normalizeCardRecord(remoteCard);
  if (!remoteCard) return normalizeCardRecord(localCard);

  const lTs = tsVal(localCard.updatedAt);
  const rTs = tsVal(remoteCard.updatedAt);
  const newerCard = lTs >= rTs ? localCard : remoteCard;
  const olderCard = lTs >= rTs ? remoteCard : localCard;

  const lItems = localCard.items && typeof localCard.items === 'object' ? localCard.items : {};
  const rItems = remoteCard.items && typeof remoteCard.items === 'object' ? remoteCard.items : {};
  const lItemTs = localCard.itemUpdatedAt && typeof localCard.itemUpdatedAt === 'object' ? localCard.itemUpdatedAt : {};
  const rItemTs = remoteCard.itemUpdatedAt && typeof remoteCard.itemUpdatedAt === 'object' ? remoteCard.itemUpdatedAt : {};

  const allKeys = new Set([...Object.keys(lItems), ...Object.keys(rItems)]);
  const mergedItems = {};
  const mergedItemTs = {};

  for (const k of allKeys) {
    const lt = tsVal(lItemTs[k]) || lTs;
    const rt = tsVal(rItemTs[k]) || rTs;
    if (lt > rt) {
      mergedItems[k] = !!lItems[k];
      if (lItemTs[k]) mergedItemTs[k] = lItemTs[k];
    } else if (rt > lt) {
      mergedItems[k] = !!rItems[k];
      if (rItemTs[k]) mergedItemTs[k] = rItemTs[k];
    } else {
      // Mesmo timestamp (ex: dados antigos sem timestamp por item): preserva true se algum marcou
      mergedItems[k] = !!(lItems[k] || rItems[k]);
      if (lItemTs[k] || rItemTs[k]) mergedItemTs[k] = lItemTs[k] || rItemTs[k];
    }
  }

  const workKeys = [...allKeys].filter(k => k.startsWith('w'));
  const homeKeys = [...allKeys].filter(k => k.startsWith('h'));
  const hasItems = allKeys.size > 0;

  const workDone = hasItems
    ? workKeys.length > 0 && workKeys.every(k => !!mergedItems[k])
    : !!(newerCard.workDone);
  const homeDone = hasItems
    ? homeKeys.length > 0 && homeKeys.every(k => !!mergedItems[k])
    : !!(newerCard.homeDone);
  const done = hasItems
    ? [...allKeys].every(k => !!mergedItems[k])
    : !!(newerCard.done);

  return {
    ...olderCard,
    ...newerCard,
    items: mergedItems,
    itemUpdatedAt: mergedItemTs,
    workDone,
    homeDone,
    done,
    questionsDone: newerCard.questionsDone !== '' ? newerCard.questionsDone : olderCard.questionsDone || '',
    questionsCorrect: newerCard.questionsCorrect !== '' ? newerCard.questionsCorrect : olderCard.questionsCorrect || '',
    studiedOn: newerCard.studiedOn ? newerCard.studiedOn : olderCard.studiedOn || '',
    notes: newerCard.notes ? newerCard.notes : olderCard.notes || '',
    updatedAt: lTs >= rTs ? (localCard.updatedAt || remoteCard.updatedAt || null) : (remoteCard.updatedAt || localCard.updatedAt || null)
  };
}

function mergeSimpleMapByTimestamp(localMap, remoteMap) {
  const out = {};
  const keys = new Set([...Object.keys(localMap || {}), ...Object.keys(remoteMap || {})]);
  for (const k of keys) {
    const l = localMap && localMap[k];
    const r = remoteMap && remoteMap[k];
    if (!l) { out[k] = r; continue; }
    if (!r) { out[k] = l; continue; }
    out[k] = tsVal(l.updatedAt) >= tsVal(r.updatedAt) ? l : r;
  }
  return out;
}

function mergeExamStores(localStore, remoteStore) {
  const mergedDays = {};
  const dayKeys = new Set([...Object.keys(localStore.days || {}), ...Object.keys(remoteStore.days || {})]);
  for (const id of dayKeys) {
    mergedDays[id] = mergeCardRecord(localStore.days[id], remoteStore.days[id]);
  }

  // Merge erros por ID, respeitando exclusões
  const deletedSet = new Set([...(localStore.deletedErrorIds || []), ...(remoteStore.deletedErrorIds || [])]);
  const errMap = new Map();
  for (const e of [...(remoteStore.errors || []), ...(localStore.errors || [])]) {
    if (!e || !e.id || deletedSet.has(e.id)) continue;
    const prev = errMap.get(e.id);
    if (!prev) {
      errMap.set(e.id, e);
    } else {
      const prevTs = tsVal(prev.updatedAt || prev.createdAt);
      const curTs = tsVal(e.updatedAt || e.createdAt);
      errMap.set(e.id, curTs >= prevTs ? e : prev);
    }
  }
  const mergedErrors = [...errMap.values()].sort(
    (a, b) => tsVal(b.createdAt) - tsVal(a.createdAt)
  );

  const rawLocalNewer = tsVal(localStore.errorsRawNotesUpdatedAt) >= tsVal(remoteStore.errorsRawNotesUpdatedAt);
  const worstLocalNewer = tsVal(localStore.worstSubjectsUpdatedAt) >= tsVal(remoteStore.worstSubjectsUpdatedAt);

  return {
    days: mergedDays,
    routineChecks: { ...(remoteStore.routineChecks || {}), ...(localStore.routineChecks || {}) },
    errors: mergedErrors,
    deletedErrorIds: [...deletedSet],
    errorsRawNotes: rawLocalNewer
      ? (localStore.errorsRawNotes || remoteStore.errorsRawNotes || '')
      : (remoteStore.errorsRawNotes || localStore.errorsRawNotes || ''),
    errorsRawNotesUpdatedAt: rawLocalNewer
      ? (localStore.errorsRawNotesUpdatedAt || remoteStore.errorsRawNotesUpdatedAt)
      : (remoteStore.errorsRawNotesUpdatedAt || localStore.errorsRawNotesUpdatedAt),
    simulados: mergeSimpleMapByTimestamp(localStore.simulados, remoteStore.simulados),
    estudosCaso: mergeSimpleMapByTimestamp(localStore.estudosCaso, remoteStore.estudosCaso),
    worstSubjects: worstLocalNewer ? localStore.worstSubjects : remoteStore.worstSubjects,
    worstSubjectsUpdatedAt: worstLocalNewer
      ? (localStore.worstSubjectsUpdatedAt || remoteStore.worstSubjectsUpdatedAt)
      : (remoteStore.worstSubjectsUpdatedAt || localStore.worstSubjectsUpdatedAt)
  };
}

function mergeStates(localRaw, remoteRaw) {
  const local = normalizeState(localRaw);
  const remote = normalizeState(remoteRaw);

  const sharedTopics = mergeSimpleMapByTimestamp(local.sharedTopics, remote.sharedTopics);
  const tceMerged = mergeExamStores(local, remote);
  const bacenMerged = mergeExamStores(local.bacen, remote.bacen);

  const latestUpdatedAt =
    tsVal(local.updatedAt) >= tsVal(remote.updatedAt)
      ? (local.updatedAt || remote.updatedAt || new Date().toISOString())
      : (remote.updatedAt || local.updatedAt || new Date().toISOString());

  return {
    version: 4,
    updatedAt: latestUpdatedAt,
    activeExam: local.activeExam || remote.activeExam || 'tce',
    sharedTopics,
    routineDate: local.routineDate || remote.routineDate || null,
    ...tceMerged,
    bacen: bacenMerged
  };
}

// ===== INSPEÇÃO E SINCRONIZAÇÃO GIT =====
function getRepoInfo() {
  if (!fs.existsSync(path.join(ROOT_DIR, '.git'))) {
    return { enabled: false, reason: 'no-repo', branch: null, remote: null };
  }
  const remoteRes = runGit(['remote', 'get-url', 'origin']);
  if (!remoteRes.ok || !remoteRes.stdout) {
    return { enabled: false, reason: 'no-remote', branch: null, remote: null };
  }
  const branchRes = runGit(['branch', '--show-current']);
  const branch = (branchRes.ok && branchRes.stdout) ? branchRes.stdout : 'main';
  return { enabled: true, reason: null, branch, remote: remoteRes.stdout };
}

function readRemoteState(branch) {
  const showRes = runGit(['show', `origin/${branch}:data/state.json`]);
  if (!showRes.ok || !showRes.stdout) return null;
  try {
    return JSON.parse(showRes.stdout);
  } catch (_) {
    return null;
  }
}

function hasAnyChangesToCommit() {
  const statusRes = runGit(['status', '--porcelain']);
  return statusRes.ok && statusRes.stdout.length > 0;
}

function getHeadHash() {
  const res = runGit(['rev-parse', 'HEAD']);
  return res.ok ? res.stdout : null;
}

function getNonDataChanges() {
  const statusRes = runGit(['status', '--porcelain']);
  if (!statusRes.ok || !statusRes.stdout) return [];
  return statusRes.stdout
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(Boolean)
    .filter(line => {
      const filePath = line.slice(3).replace(/^"|"$/g, '');
      return filePath !== 'data/state.json' && filePath !== 'data/erros_do_dia.md' && !filePath.endsWith('.tmp');
    });
}

function didCodeChangeBetween(hashA, hashB) {
  if (!hashA || !hashB || hashA === hashB) return false;
  const diffRes = runGit(['diff', '--name-only', hashA, hashB]);
  if (!diffRes.ok || !diffRes.stdout) return false;
  return diffRes.stdout
    .split(/\r?\n/)
    .map(s => s.trim())
    .filter(Boolean)
    .some(f => f !== 'data/state.json' && f !== 'data/erros_do_dia.md');
}

function pullAndMerge({ pushIfMerged = false } = {}) {
  const info = getRepoInfo();
  if (!info.enabled) {
    return {
      ok: true,
      skipped: true,
      reason: info.reason,
      codeUpdated: false,
      message: info.reason === 'no-repo'
        ? 'Pasta ainda não conectada ao GitHub (modo local)'
        : 'Remote "origin" não configurado (modo local)'
    };
  }

  const branch = info.branch;
  const headBefore = getHeadHash();
  const localStateBefore = readState();

  const fetchRes = runGit(['fetch', 'origin', branch]);
  if (!fetchRes.ok) {
    // Pode ser primeiro push em branch remota vazia
    const remoteEmpty = /couldn't find remote ref/i.test(fetchRes.stderr);
    if (remoteEmpty) {
      return {
        ok: true,
        skipped: false,
        branch,
        remote: info.remote,
        pulled: false,
        codeUpdated: false,
        message: 'Branch remota nova — pronto para o primeiro push'
      };
    }
    return {
      ok: false,
      branch,
      remote: info.remote,
      codeUpdated: false,
      error: `Falha no git fetch: ${fetchRes.stderr}`
    };
  }

  const remoteState = readRemoteState(branch);
  const aheadBehind = runGit(['rev-list', '--left-right', '--count', `HEAD...origin/${branch}`]);
  let behindCount = 0;
  let aheadCount = 0;
  if (aheadBehind.ok && aheadBehind.stdout) {
    const parts = aheadBehind.stdout.split(/\s+/);
    aheadCount = parseInt(parts[0], 10) || 0;
    behindCount = parseInt(parts[1], 10) || 0;
  }

  let pulled = false;
  let stashedBackupNote = '';

  if (behindCount > 0) {
    // Limpa alterações locais só em data/ (já temos localStateBefore salvo em memória!)
    runGit(['checkout', '--', 'data/state.json', 'data/erros_do_dia.md']);

    // Se houver alterações locais de código não commitadas, guarda em stash antes de puxar
    const localCodeChanges = getNonDataChanges();
    let createdStash = false;
    if (localCodeChanges.length > 0) {
      const stashName = `auto-sync-backup-${new Date().toISOString().replace(/[:.]/g, '-')}`;
      const stashRes = runGit(['stash', 'push', '-u', '-m', stashName]);
      if (stashRes.ok && !/no local changes to save/i.test(stashRes.stdout)) {
        createdStash = true;
      }
    }

    let pullRes = runGit(['pull', '--rebase', 'origin', branch]);
    if (!pullRes.ok) {
      // Se o rebase deu conflito, aborta e mescla priorizando a versão mais recente do GitHub
      runGit(['rebase', '--abort']);
      pullRes = runGit(['pull', '--no-rebase', '-X', 'theirs', '--no-edit', 'origin', branch]);
      if (!pullRes.ok) {
        runGit(['merge', '--abort']);
        // Último recurso seguro: alinha código com origin/branch (o estado do usuário será mesclado em seguida)
        const resetRes = runGit(['reset', '--hard', `origin/${branch}`]);
        if (!resetRes.ok) {
          writeState(localStateBefore, { preserveUpdatedAt: true });
          return {
            ok: false,
            branch,
            remote: info.remote,
            codeUpdated: false,
            error: `Falha no git pull: ${pullRes.stderr}`
          };
        }
      }
    }

    // Reaplica edições locais de código se existiam no stash
    if (createdStash) {
      const popRes = runGit(['stash', 'pop']);
      if (!popRes.ok) {
        // Se deu conflito entre edição local antiga e versão nova do GitHub, mantém a do GitHub limpa
        // e preserva as edições locais no git stash como backup seguro!
        runGit(['reset', '--hard', 'HEAD']);
        runGit(['clean', '-fd']);
        stashedBackupNote = ' (versão do GitHub aplicada; conflito local salvo no git stash)';
      }
    }

    pulled = true;
  }

  // Aplica merge inteligente por card/item se existe estado remoto (nunca perde progresso de nenhum PC!)
  let finalState = localStateBefore;
  if (remoteState) {
    finalState = mergeStates(localStateBefore, remoteState);
    const currentDiskStr = JSON.stringify(readState());
    const finalStr = JSON.stringify(finalState);
    if (currentDiskStr !== finalStr) {
      writeState(finalState, { preserveUpdatedAt: true });
    }
  } else if (pulled) {
    writeState(localStateBefore, { preserveUpdatedAt: true });
  }

  const headAfter = getHeadHash();
  const codeUpdated = didCodeChangeBetween(headBefore, headAfter);

  let pushed = false;
  if (pushIfMerged && (hasAnyChangesToCommit() || aheadCount > 0)) {
    const pushOut = commitAndPush('sync automático (código e dados)');
    if (pushOut.ok && pushOut.pushed) pushed = true;
  }

  const msgParts = [];
  if (pulled) {
    msgParts.push(codeUpdated ? 'Código e dados atualizados do GitHub!' : 'Progresso recebido do GitHub e mesclado!');
  }
  if (pushed) {
    msgParts.push('Alterações locais enviadas ao GitHub!');
  }
  if (msgParts.length === 0) {
    msgParts.push('Código e dados já estavam sincronizados com o GitHub');
  }

  return {
    ok: true,
    skipped: false,
    branch,
    remote: info.remote,
    pulled,
    pushed,
    codeUpdated,
    state: readState(),
    message: msgParts.join(' ') + stashedBackupNote
  };
}

function commitAndPush(actionSummary = 'progresso de estudos') {
  const info = getRepoInfo();
  if (!info.enabled) {
    return {
      ok: true,
      skipped: true,
      reason: info.reason,
      pushed: false,
      message: info.reason === 'no-repo'
        ? 'Git não configurado (salvo apenas no disco local)'
        : 'Remote origin não configurado (salvo apenas no disco local)'
    };
  }

  const branch = info.branch;

  // Primeiro garante pull + merge inteligente se o outro PC enviou algo recentemente
  const pullRes = pullAndMerge({ pushIfMerged: false });
  if (!pullRes.ok) {
    return {
      ok: false,
      branch,
      remote: info.remote,
      pushed: false,
      error: pullRes.error
    };
  }

  const hasChanges = hasAnyChangesToCommit();
  if (hasChanges) {
    const addRes = runGit(['add', '-A']);
    if (!addRes.ok) {
      return { ok: false, branch, remote: info.remote, pushed: false, error: addRes.stderr };
    }

    const host = os.hostname();
    const safeSummary = String(actionSummary || 'atualização de card').replace(/[\r\n"]+/g, ' ').slice(0, 72);
    const msg = `sync: ${safeSummary} [${host}]`;

    const commitRes = runGit(['commit', '-m', msg]);
    if (!commitRes.ok && !/nothing to commit/i.test(commitRes.stdout + commitRes.stderr)) {
      return { ok: false, branch, remote: info.remote, pushed: false, error: commitRes.stderr || commitRes.stdout };
    }
  }

  // Verifica se há commits locais pendentes de push
  const aheadRes = runGit(['rev-list', '--count', `origin/${branch}..HEAD`]);
  const needsPush = !aheadRes.ok || (parseInt(aheadRes.stdout, 10) || 0) > 0;

  if (!needsPush) {
    return {
      ok: true,
      skipped: false,
      branch,
      remote: info.remote,
      pushed: false,
      codeUpdated: !!pullRes.codeUpdated,
      state: readState(),
      message: pullRes.codeUpdated
        ? 'Código e dados atualizados do GitHub!'
        : 'GitHub já está sincronizado'
    };
  }

  let pushRes = runGit(['push', '-u', 'origin', branch]);
  if (!pushRes.ok) {
    // Tenta 1 retry automático caso o GitHub retorne erro transitório
    pushRes = runGit(['push', '-u', 'origin', branch]);
  }
  if (!pushRes.ok) {
    return {
      ok: false,
      branch,
      remote: info.remote,
      pushed: false,
      codeUpdated: !!pullRes.codeUpdated,
      error: `Falha no git push: ${pushRes.stderr}`
    };
  }

  return {
    ok: true,
    skipped: false,
    branch,
    remote: info.remote,
    pushed: true,
    codeUpdated: !!pullRes.codeUpdated,
    state: readState(),
    message: pullRes.codeUpdated
      ? `Código atualizado e alterações enviadas ao GitHub (${branch})`
      : `Enviado ao GitHub (${branch})`
  };
}

module.exports = {
  DEFAULT_STATE,
  DATA_DIR,
  STATE_FILE,
  ERRORS_MD_FILE,
  ensureDataDir,
  readState,
  writeState,
  generateErrorsMarkdown,
  mergeStates,
  getRepoInfo,
  hasAnyChangesToCommit,
  pullAndMerge,
  commitAndPush
};

// Execução direta via CLI (usado pelo iniciar.bat)
if (require.main === module) {
  const cmd = process.argv[2] || 'pull';
  if (cmd === 'pull') {
    console.log('[Git Sync] Verificando atualizacoes no GitHub...');
    const res = pullAndMerge({ pushIfMerged: true });
    if (res.skipped) {
      console.log(`[Git Sync] ${res.message}`);
    } else if (res.ok) {
      console.log(`[Git Sync] OK: ${res.message}`);
    } else {
      console.log(`[Git Sync] Aviso (continuando offline): ${res.error}`);
    }
  } else if (cmd === 'push' || cmd === 'sync') {
    const summary = process.argv.slice(3).join(' ') || 'sync manual';
    console.log('[Git Sync] Sincronizando com GitHub...');
    const res = commitAndPush(summary);
    if (res.skipped) {
      console.log(`[Git Sync] ${res.message}`);
    } else if (res.ok) {
      console.log(`[Git Sync] OK: ${res.message}`);
    } else {
      console.error(`[Git Sync] Erro: ${res.error}`);
      process.exitCode = 1;
    }
  }
}
