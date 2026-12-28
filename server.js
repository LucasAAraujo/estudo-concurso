const http = require('http');
const fs = require('fs');
const path = require('path');
const {
  STATE_FILE,
  ERRORS_MD_FILE,
  ensureDataDir,
  readState,
  writeState,
  generateErrorsMarkdown,
  getRepoInfo,
  hasAnyChangesToCommit,
  commitAndPush
} = require('./sync-git');

const PORT = process.env.PORT || 3456;
const HOST = '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const AUTO_PUSH_DELAY_MS = 5000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8'
};

let autoPushTimer = null;
let pendingSummary = 'atualização de progresso';
let syncInFlight = false;
let needsAnotherSync = false;

const gitStatus = {
  enabled: false,
  branch: null,
  remote: null,
  status: 'idle', // 'idle' | 'pending' | 'syncing' | 'synced' | 'error' | 'no-repo'
  lastSyncAt: null,
  lastMessage: '',
  lastError: null
};

function refreshRepoInfo() {
  const info = getRepoInfo();
  gitStatus.enabled = info.enabled;
  gitStatus.branch = info.branch;
  gitStatus.remote = info.remote;
  if (!info.enabled) {
    gitStatus.status = 'no-repo';
    gitStatus.lastMessage =
      info.reason === 'no-repo'
        ? 'GitHub não conectado (só local)'
        : 'Remote origin não configurado';
    gitStatus.lastError = null;
  } else if (gitStatus.status === 'no-repo') {
    gitStatus.status = 'idle';
    gitStatus.lastMessage = `Conectado (${info.branch})`;
  }
  return info;
}

function runGitSyncNow(summary) {
  const info = refreshRepoInfo();
  if (!info.enabled) {
    return { ok: true, skipped: true, gitStatus: { ...gitStatus }, state: readState() };
  }

  if (syncInFlight) {
    needsAnotherSync = true;
    pendingSummary = summary || pendingSummary;
    return { ok: true, queued: true, gitStatus: { ...gitStatus }, state: readState() };
  }

  syncInFlight = true;
  gitStatus.status = 'syncing';
  gitStatus.lastMessage = 'Sincronizando com GitHub...';
  gitStatus.lastError = null;

  let result;
  try {
    result = commitAndPush(summary || pendingSummary);
    if (result.ok) {
      gitStatus.status = 'synced';
      gitStatus.lastSyncAt = new Date().toISOString();
      gitStatus.lastMessage = result.message || 'Sincronizado com GitHub';
      gitStatus.lastError = null;
      console.log(`[Git Sync] ${gitStatus.lastMessage} (${summary || pendingSummary})`);
    } else {
      gitStatus.status = 'error';
      gitStatus.lastError = result.error || 'Erro desconhecido no Git';
      gitStatus.lastMessage = 'Erro ao sincronizar GitHub';
      console.error(`[Git Sync] Erro: ${gitStatus.lastError}`);
    }
  } catch (err) {
    gitStatus.status = 'error';
    gitStatus.lastError = err.message;
    gitStatus.lastMessage = 'Erro ao sincronizar GitHub';
    result = { ok: false, error: err.message };
  } finally {
    syncInFlight = false;
  }

  if (needsAnotherSync) {
    needsAnotherSync = false;
    setTimeout(() => runGitSyncNow(pendingSummary), 500);
  }

  return {
    ok: !!result.ok,
    pushed: !!result.pushed,
    codeUpdated: !!result.codeUpdated,
    gitStatus: { ...gitStatus },
    state: readState()
  };
}

function scheduleAutoGitPush(summary) {
  const info = refreshRepoInfo();
  if (!info.enabled) return;

  if (summary) pendingSummary = summary;
  gitStatus.status = 'pending';
  gitStatus.lastMessage = 'Aguardando para enviar ao GitHub...';

  if (autoPushTimer) clearTimeout(autoPushTimer);
  autoPushTimer = setTimeout(() => {
    autoPushTimer = null;
    runGitSyncNow(pendingSummary);
  }, AUTO_PUSH_DELAY_MS);
}

function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function serveStatic(reqPath, res) {
  let cleanPath = reqPath === '/' ? '/index.html' : reqPath;
  cleanPath = decodeURIComponent(cleanPath.split('?')[0]);
  const fullPath = path.normalize(path.join(PUBLIC_DIR, cleanPath));

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Arquivo não encontrado');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (url === '/api/state' && req.method === 'GET') {
    sendJson(res, 200, readState());
    return;
  }

  if (url === '/api/state' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 10 * 1024 * 1024) {
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const saved = writeState(parsed);
        const rawAction = req.headers['x-sync-action'];
        let actionLabel = 'atualização de card';
        if (rawAction) {
          try {
            actionLabel = decodeURIComponent(String(rawAction));
          } catch (_) {
            actionLabel = String(rawAction);
          }
        }
        scheduleAutoGitPush(actionLabel);
        sendJson(res, 200, {
          ok: true,
          updatedAt: saved.updatedAt,
          gitStatus: { ...gitStatus }
        });
      } catch (err) {
        console.error('Erro ao salvar estado:', err);
        sendJson(res, 400, { ok: false, error: 'JSON inválido' });
      }
    });
    return;
  }

  if (url === '/api/git-status' && req.method === 'GET') {
    refreshRepoInfo();
    sendJson(res, 200, { ...gitStatus });
    return;
  }

  if (url === '/api/git-sync' && req.method === 'POST') {
    if (autoPushTimer) {
      clearTimeout(autoPushTimer);
      autoPushTimer = null;
    }
    const result = runGitSyncNow('sincronização manual');
    sendJson(res, result.ok ? 200 : 500, result);
    return;
  }

  if (url === '/api/erros-md' && req.method === 'GET') {
    const state = readState();
    const md = generateErrorsMarkdown(state);
    res.writeHead(200, {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': 'attachment; filename="erros_do_dia.md"'
    });
    res.end(md);
    return;
  }

  if (url === '/api/health' && req.method === 'GET') {
    refreshRepoInfo();
    sendJson(res, 200, { ok: true, dataFile: STATE_FILE, gitEnabled: gitStatus.enabled });
    return;
  }

  serveStatic(req.url || '/', res);
});

ensureDataDir();
refreshRepoInfo();

function flushBeforeExit() {
  if (autoPushTimer) {
    clearTimeout(autoPushTimer);
    autoPushTimer = null;
    console.log('\n[Git Sync] Enviando alterações pendentes antes de encerrar...');
    runGitSyncNow(pendingSummary);
  } else if (gitStatus.enabled && hasAnyChangesToCommit()) {
    console.log('\n[Git Sync] Enviando arquivos locais pendentes antes de encerrar...');
    runGitSyncNow('alterações locais ao encerrar');
  }
  process.exit(0);
}

function startCodeAutoWatcher() {
  if (!gitStatus.enabled) return;
  const watchTargets = [
    PUBLIC_DIR,
    path.join(__dirname, 'server.js'),
    path.join(__dirname, 'sync-git.js'),
    path.join(__dirname, 'iniciar.bat')
  ];
  let watchDebounce = null;
  const onFileEvent = (label, filename) => {
    if (filename && (filename.endsWith('.tmp') || filename.startsWith('.git'))) return;
    if (syncInFlight) return;
    if (watchDebounce) clearTimeout(watchDebounce);
    watchDebounce = setTimeout(() => {
      watchDebounce = null;
      if (syncInFlight) return;
      if (hasAnyChangesToCommit()) {
        console.log(`[Auto-Watch] Alteração detectada em ${filename || label} — agendando sync com GitHub...`);
        scheduleAutoGitPush(`código atualizado (${filename || label})`);
      }
    }, 1200);
  };

  for (const target of watchTargets) {
    try {
      if (fs.existsSync(target)) {
        fs.watch(target, { persistent: false }, (_evt, fname) => onFileEvent(path.basename(target), fname));
      }
    } catch (_) {}
  }
}

process.on('SIGINT', flushBeforeExit);
process.on('SIGTERM', flushBeforeExit);

server.listen(PORT, HOST, () => {
  console.log('');
  console.log('==============================================================');
  console.log('  Central de Estudos TI (TCE-GO & BACEN) — Servidor Local');
  console.log(`  Acesse: http://localhost:${PORT}`);
  console.log(`  Dados salvos em: ${STATE_FILE}`);
  console.log(`  Caderno de erros: ${ERRORS_MD_FILE}`);
  console.log(
    gitStatus.enabled
      ? `  GitHub Auto-Sync: ATIVO (branch ${gitStatus.branch} -> ${gitStatus.remote})`
      : '  GitHub Auto-Sync: Aguardando conectar repositorio Git (veja README.md)'
  );
  console.log('==============================================================');
  console.log('  Pressione Ctrl+C para encerrar (alterações pendentes são enviadas antes de fechar).');
  console.log('');

  if (gitStatus.enabled && hasAnyChangesToCommit()) {
    console.log('[Git Sync] Alteracoes locais detectadas ao iniciar — enviando ao GitHub...');
    setTimeout(() => runGitSyncNow('arquivos locais atualizados'), 1500);
  }
  startCodeAutoWatcher();
});
