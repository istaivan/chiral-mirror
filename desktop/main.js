// desktop/main.js — Electron host for Chiral Mirror: Noether's Logic (v3.00)
// Serves live/ over privileged custom scheme chiral://app so ES modules, WASM fetch,
// polyasset decoders, MIDI fetch, and Opus audio work identically to HTTPS.
const { app, BrowserWindow, Menu, ipcMain, shell, dialog, net, protocol, session } = require('electron');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

const LIVE = path.join(__dirname, '..', 'live');
const SCHEME = 'chiral';
const ORIGIN = `${SCHEME}://app`;
const PARTITION = 'persist:chiralmirror';
const PROBE = process.env.CM_PROBE === '1';

if (PROBE) {
  const scratchAppData = path.join(os.tmpdir(), `cm-agent-appdata-${process.pid}`);
  try {
    fs.mkdirSync(scratchAppData, { recursive: true });
    app.setPath('appData', scratchAppData);
  } catch (_) {}
  app.setPath('userData', path.join(os.tmpdir(), `cm-agent-userdata-${process.pid}`));
}

const SAVE_DIR = path.join(app.getPath('userData'), 'saves');
const ERROR_LOG = path.join(SAVE_DIR, 'error.log');

function logError(kind, err, extra) {
  try {
    fs.mkdirSync(SAVE_DIR, { recursive: true });
    const body = err && err.stack ? err.stack : String((err && err.message) || err || '');
    const line = `[${new Date().toISOString()}] ${kind} (v${app.getVersion()})\n${String(body).slice(0, 4000)}${extra ? '\n' + String(extra).slice(0, 800) : ''}\n---\n`;
    fs.appendFileSync(ERROR_LOG, line, 'utf8');
  } catch (_) {}
}

process.on('uncaughtException', (err) => {
  logError('main-uncaught', err);
});
process.on('unhandledRejection', (err) => {
  logError('main-unhandled-rejection', err);
});

protocol.registerSchemesAsPrivileged([
  { scheme: SCHEME, privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } },
]);

const gotLock = PROBE ? true : app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else if (!PROBE) {
  app.on('second-instance', () => {
    const wins = BrowserWindow.getAllWindows();
    if (wins[0]) {
      if (wins[0].isMinimized()) wins[0].restore();
      wins[0].focus();
    }
  });
}

function ensureSaves() { fs.mkdirSync(SAVE_DIR, { recursive: true }); }
function safeName(name) { return String(name).replace(/[^a-z0-9._-]/gi, '_'); }

function atomicWrite(filePath, json) {
  ensureSaves();
  const tmp = filePath + '.tmp';
  const bak = filePath + '.bak';
  const fd = fs.openSync(tmp, 'w');
  try { fs.writeSync(fd, json, 'utf8'); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  if (fs.existsSync(filePath)) {
    try { fs.rmSync(bak, { force: true }); } catch (_) {}
    try { fs.renameSync(filePath, bak); } catch (_) {}
  }
  fs.renameSync(tmp, filePath);
}

function readWithBackup(filePath) {
  const tryRead = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch (_) { return null; } };
  const main = tryRead(filePath);
  if (main != null) { try { JSON.parse(main); return main; } catch (_) {} }
  const bak = tryRead(filePath + '.bak');
  if (bak != null) { try { JSON.parse(bak); return bak; } catch (_) { return null; } }
  return main;
}

ipcMain.handle('dps-save', (_e, name, json) => {
  const filePath = path.join(SAVE_DIR, safeName(name));
  atomicWrite(filePath, json);
  return { ok: true, path: filePath, bytes: Buffer.byteLength(json), at: Date.now() };
});
ipcMain.handle('dps-load', (_e, name) => readWithBackup(path.join(SAVE_DIR, safeName(name))));
ipcMain.handle('dps-list', () => {
  ensureSaves();
  try { return fs.readdirSync(SAVE_DIR).filter((n) => n.endsWith('.json') && !n.endsWith('.bak.json')); }
  catch (_) { return []; }
});
ipcMain.handle('dps-userdata', () => app.getPath('userData'));
ipcMain.handle('dps-packaged', () => app.isPackaged);

const LISTEN_HOST = new Set([
  'open.spotify.com', 'play.spotify.com', 'spotify.com', 'www.spotify.com',
  'soundcloud.com', 'www.soundcloud.com', 'm.soundcloud.com', 'on.soundcloud.com',
  'tidal.com', 'www.tidal.com', 'listen.tidal.com',
  'music.apple.com', 'geo.music.apple.com', 'itunes.apple.com',
  'music.amazon.com', 'www.amazon.com', 'amazon.com',
]);

function listenSafe(raw) {
  let u;
  try { u = new URL(String(raw || '')); } catch (_) { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  if (!LISTEN_HOST.has(u.hostname.toLowerCase())) return null;
  u.hash = '';
  return u.toString();
}

function steamSituation() {
  const env = process.env;
  const deck = env.SteamDeck === '1';
  const bigPicture = env.SteamTenfoot === '1';
  const underSteam = deck || bigPicture || env.SteamClientLaunch === '1' || !!env.SteamGameId;
  return { attached: false, deck, bigPicture, underSteam };
}
ipcMain.on('cm-steam-status', (ev) => { ev.returnValue = steamSituation(); });

let lastListenAt = 0;
ipcMain.handle('dps-open-listen', async (e, raw, label) => {
  if (steamSituation().underSteam) return { ok: false, reason: 'under-steam' };
  const url = listenSafe(raw);
  if (!url) return { ok: false, reason: 'not-a-listen-page' };
  const now = Date.now();
  if (now - lastListenAt < 1000) return { ok: false, reason: 'slow-down' };
  const win = BrowserWindow.fromWebContents(e.sender) || BrowserWindow.getAllWindows()[0];
  const name = String(label || 'service').replace(/[^\w ./-]/g, '').slice(0, 40) || 'service';
  const pick = await dialog.showMessageBox(win || undefined, {
    type: 'question',
    buttons: ['Open in browser', 'Stay here'],
    defaultId: 0,
    cancelId: 1,
    noLink: true,
    title: 'Listen on ' + name,
    message: 'Open this track page in your browser?',
    detail: 'Chiral Mirror keeps playing its own copy of the track. This opens a normal browser link.',
  });
  if (pick.response !== 0) return { ok: false, reason: 'cancelled' };
  lastListenAt = now;
  await shell.openExternal(url);
  return { ok: true, via: 'browser' };
});

let flushed = false;
ipcMain.handle('dps-flushed', () => { setImmediate(() => app.quit()); return true; });
ipcMain.handle('dps-quit', () => { app.quit(); return true; });
app.on('before-quit', (e) => {
  if (flushed || PROBE) return;
  const win = BrowserWindow.getAllWindows()[0];
  if (!win || win.isDestroyed()) return;
  e.preventDefault();
  flushed = true;
  win.webContents.send('dps-music-stop');
  win.webContents.send('dps-flush');
  setTimeout(() => app.quit(), 1200);
});

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.opus': 'audio/ogg',
  '.mid': 'audio/midi',
  '.midi': 'audio/midi',
  '.pax': 'application/octet-stream',
  '.bin': 'application/octet-stream',
};

function resolveLive(pathname) {
  const requested = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const filePath = path.join(LIVE, requested);
  const rel = path.relative(LIVE, filePath);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
  return filePath;
}

async function handleScheme(request) {
  const url = new URL(request.url);
  if (url.host !== 'app') return new Response('', { status: 403 });
  const filePath = resolveLive(decodeURIComponent(url.pathname || '/'));
  if (!filePath) return new Response('', { status: 403 });
  try {
    const stat = fs.statSync(filePath);
    const resolved = stat.isDirectory() ? path.join(filePath, 'index.html') : filePath;
    const res = await net.fetch(pathToFileURL(resolved).toString());
    const type = MIME[path.extname(resolved).toLowerCase()];
    if (!type) return res;
    const headers = new Headers(res.headers);
    headers.set('Content-Type', type);
    return new Response(res.body, { status: res.status, headers });
  } catch (_) {
    return new Response('', { status: 404 });
  }
}

function iconPath() {
  const desk = path.join(__dirname, 'icon.png');
  return fs.existsSync(desk) ? desk : undefined;
}

function createWindow() {
  const ses = session.fromPartition(PARTITION);
  ses.protocol.handle(SCHEME, handleScheme);
  const win = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 960,
    minHeight: 540,
    backgroundColor: '#020710',
    autoHideMenuBar: true,
    show: false,
    icon: iconPath(),
    title: "Chiral Mirror: Noether's Logic",
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      session: ses,
      backgroundThrottling: false,
    },
  });
  Menu.setApplicationMenu(null);
  win.once('ready-to-show', () => {
    if (PROBE) return;
    const where = steamSituation();
    if (where.deck || where.bigPicture) { try { win.setFullScreen(true); } catch (_) {} }
    win.show();
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    const safe = steamSituation().underSteam ? null : listenSafe(url);
    if (safe) shell.openExternal(safe);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (ev, url) => {
    if (!String(url).startsWith(ORIGIN)) ev.preventDefault();
  });
  win.webContents.on('before-input-event', (_e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') win.setFullScreen(!win.isFullScreen());
    if (input.key === 'F12' && !app.isPackaged) win.webContents.toggleDevTools();
  });

  if (PROBE) {
    win.webContents.on('did-finish-load', async () => {
      const report = await win.webContents.executeJavaScript(`
        new Promise((ok) => {
          const t0 = Date.now();
          (function wait() {
            const api = window.CHIRALGAME;
            if (api && api.version && api.kernel && api.ready) {
              ok(JSON.stringify({
                version: ${JSON.stringify(app.getVersion())},
                origin: location.origin,
                game: api.version,
                kernel: api.kernelSource,
                levels: api.totalLevels,
                tracks: api.trackCount,
                desk: !!(window.dpsDesktop),
              }));
            } else if (Date.now() - t0 > 15000) {
              ok(JSON.stringify({ error: 'boot timeout', hasApi: !!(window.CHIRALGAME) }));
            } else {
              setTimeout(wait, 60);
            }
          })();
        })`, true).catch((e) => JSON.stringify({ error: String(e) }));
      process.stdout.write('PROBE ' + report + '\n');
      app.exit(0);
    });
  }

  win.loadURL(`${ORIGIN}/`);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
