'use strict';
/*
  DEAD FILE: a local server for development and tests only.
  The real game runs on Cloudflare (cloud/worker.js); both use the same rules in game.js.
  It listens on this computer only (127.0.0.1) and opens nothing to the internet.
*/
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');
const { createHub } = require('./game');

const PORT = Number(process.env.PORT) || 8730;
const HOST = '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const STATS_FILE = process.env.STATS_FILE || path.join(__dirname, 'stats.json');

let stats;
try { stats = JSON.parse(fs.readFileSync(STATS_FILE, 'utf8')); } catch { /* first run */ }

const hub = createHub({
  scale: Number(process.env.TIME_SCALE) || 1,
  stats,
  saveStats: s => fs.writeFile(STATS_FILE, JSON.stringify(s), () => {}),
  log: (...a) => console.log(`[${new Date().toISOString().slice(11, 19)}]`, ...a)
});

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end(); }
  if (p === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }
  if (p === '/status') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(hub.status())); }
  if (p === '/') p = '/index.html';
  const file = path.normalize(path.join(PUBLIC_DIR, p));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('not found'); }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 4096 });
wss.on('connection', ws => {
  ws.isAlive = true;
  const conn = hub.connect({ send: s => ws.send(s), close: (c, r) => ws.close(c, r), isOpen: () => ws.readyState === 1 });
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', raw => conn.message(String(raw)));
  ws.on('close', () => conn.close());
  ws.on('error', () => {});
});
setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) { ws.terminate(); continue; }
    ws.isAlive = false;
    try { ws.ping(); } catch { /* closing */ }
  }
}, 25000).unref();

server.listen(PORT, HOST, () => console.log(`DEAD FILE (local test server): http://localhost:${PORT}`));
