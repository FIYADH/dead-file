'use strict';
/*
  DEAD FILE, the desktop game.
  The window runs the game from ./web, which talks to the table server in the cloud.
  This process is the only part of the game that touches the disk, and it can only ever touch one file:
  the one the player chose in this app's own file dialog (or dropped on the window) and then loaded with consent.
  The page can not name any other path, and the server can not either. Any file can be bet, system files included:
  the player is warned, and plays at their own risk.
*/
const { app, BrowserWindow, ipcMain, dialog, shell, Menu, session } = require('electron');
const path = require('path');
const fs = require('fs');

const CONFIG = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8')); } catch { return {}; } })();
const SERVER = process.env.DEADFILE_SERVER || CONFIG.server || 'http://127.0.0.1:8787';
const TEST = !app.isPackaged && process.env.DEADFILE_TEST === '1';
const INDEX = path.join(__dirname, 'web', 'index.html');

let win = null;
let staged = null;   // chosen, not loaded yet
let armed = null;    // in the gun: the only file this app may delete
let pendingCode = null;

/* ---------------- the one file ---------------- */

// files that belong to Windows or to programs: allowed, but the player is warned first
function systemFile(full) {
  const n = full.toLowerCase();
  const roots = [process.env.SystemRoot || 'C:\\Windows', process.env.ProgramFiles, process.env['ProgramFiles(x86)'],
    process.env.ProgramData, path.dirname(app.getPath('exe')), app.getPath('userData')]
    .filter(Boolean).map(r => path.resolve(r).toLowerCase() + path.sep);
  if (roots.some(r => n.startsWith(r))) return true;
  const base = path.basename(n);
  return /^ntuser\./.test(base) || /^(pagefile|hiberfil|swapfile)\.sys$/.test(base) || base === 'desktop.ini';
}

const describe = f => (f ? { name: f.name, size: f.size, modified: f.modified, system: f.system } : null);

function stage(p) {
  if (typeof p !== 'string' || !p) throw new Error('That is not a file on this computer.');
  const full = path.resolve(p);
  const st = fs.lstatSync(full);
  if (!st.isFile()) throw new Error('Bet a single file, not a folder or a shortcut.');
  staged = { path: full, name: path.basename(full), size: st.size, modified: Math.round(st.mtimeMs), system: systemFile(full) };
  return describe(staged);
}

// a file that can never be deleted would make its owner impossible to kill: no cheating
function assertFree(full) {
  let fd;
  try { fd = fs.openSync(full, 'r+'); }
  catch (e) {
    if (e.code === 'EBUSY') throw new Error('That file is open in another program. Close it, then load it.');
    if (e.code === 'ENOENT') throw new Error('That file is gone. Choose it again.');
    if (e.code !== 'EPERM' && e.code !== 'EACCES') throw e;
    // only the read-only flag is fine: it comes off before the shot. Anything else is Windows locking it for good.
    const readOnlyFlag = (fs.statSync(full).mode & 0o222) === 0;
    if (!readOnlyFlag) throw new Error('Windows will not let any program delete this file, so it would make you impossible to kill. Choose another.');
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
}

const wait = ms => new Promise(r => setTimeout(r, ms));

async function destroy() {
  if (!armed) return { result: 'failed', detail: 'no file was loaded' };
  const target = armed.path;
  let last = '';
  for (let i = 0; i < 5; i++) {
    try {
      try { fs.chmodSync(target, 0o666); } catch { /* take the read-only flag off if there is one */ }
      await fs.promises.unlink(target);
      armed = null;
      return { result: 'deleted' };
    } catch (e) {
      if (e.code === 'ENOENT') { armed = null; return { result: 'failed', detail: 'the file was moved or renamed before the shot' }; }
      last = e.code || e.message;
    }
    await wait(2500); // open in another program? give it a moment
  }
  try {
    await fs.promises.truncate(target, 0);
    armed = null;
    return { result: 'wiped', detail: 'emptied to 0 bytes' };
  } catch (e) { last = e.code || last; }
  return { result: 'failed', detail: /EBUSY|EPERM|EACCES/.test(last) ? 'the file is open in another program' : String(last) };
}

/* ---------------- messages from the page ---------------- */

// only our own window, showing our own page, may ask
function fromGame(e) {
  return !!win && e.sender === win.webContents && !!e.senderFrame && e.senderFrame.url.startsWith('file://');
}
function handle(name, fn) {
  ipcMain.handle(name, (e, ...args) => {
    if (!fromGame(e)) throw new Error('not allowed');
    return fn(...args);
  });
}

ipcMain.on('df:config', e => { e.returnValue = { server: SERVER, version: app.getVersion(), test: TEST }; });
handle('df:pick', async () => {
  if (TEST && process.env.DEADFILE_TEST_FILE) return stage(process.env.DEADFILE_TEST_FILE); // dev runs only, never the installed game
  const r = await dialog.showOpenDialog(win, { title: 'Choose the file you will bet', properties: ['openFile', 'dontAddToRecent'] });
  if (r.canceled || !r.filePaths.length) return null;
  return stage(r.filePaths[0]);
});
handle('df:take-path', p => stage(p));
handle('df:arm', () => {
  if (!staged) return null;
  assertFree(staged.path);
  armed = staged;
  staged = null;
  return describe(armed);
});
handle('df:disarm', () => { armed = null; staged = null; });
handle('df:current', () => describe(armed));
handle('df:destroy', () => destroy());
if (TEST) handle('df:test-stage', p => stage(p));

/* ---------------- the window ---------------- */

function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1100, minHeight: 720,
    backgroundColor: '#070606', show: false, title: 'DEAD FILE',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true,
      spellcheck: false, devTools: !app.isPackaged
    }
  });
  win.loadFile(INDEX);
  win.once('ready-to-show', () => { if (!TEST) win.maximize(); win.show(); });

  // the game never opens other pages inside itself
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith('file://')) return;
    e.preventDefault();
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
  });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    if (input.key === 'F5' || (input.control && input.key.toLowerCase() === 'r')) e.preventDefault(); // no accidental reloads mid-game
  });
  win.webContents.on('did-finish-load', () => {
    if (pendingCode) { win.webContents.send('df:join', pendingCode); pendingCode = null; }
  });
  win.on('closed', () => { win = null; });
}

// deadfile://join/K7QX opens that table
function codeFrom(argv) {
  const u = (argv || []).find(a => /^deadfile:\/\//i.test(a));
  const m = u && u.match(/^deadfile:\/\/(?:join\/)?([a-z0-9]{4})/i);
  return m ? m[1].toUpperCase() : null;
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', (_e, argv) => {
    const code = codeFrom(argv);
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
    if (code) win.webContents.send('df:join', code);
  });
  pendingCode = codeFrom(process.argv);
  app.whenReady().then(() => {
    if (app.isPackaged) app.setAsDefaultProtocolClient('deadfile');
    Menu.setApplicationMenu(null);
    session.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(['clipboard-sanitized-write', 'fullscreen'].includes(perm)));
    createWindow();
  });
  app.on('window-all-closed', () => app.quit());
}
