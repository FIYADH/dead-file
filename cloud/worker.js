/*
  DEAD FILE on Cloudflare.
  The Worker serves the game's pages and sends every game connection to a single Durable Object,
  "Tables", which runs the same rules as the local server (../game.js). Nobody's computer is a server.
*/
import { DurableObject } from 'cloudflare:workers';
import game from '../game.js';

export class Tables extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.hub = null;
    ctx.blockConcurrencyWhile(async () => {
      const stats = (await ctx.storage.get('stats')) || undefined;
      this.hub = game.createHub({
        scale: Number(env.TIME_SCALE) || 1,
        stats,
        downloadUrl: env.DOWNLOAD_URL || null,
        saveStats: s => ctx.storage.put('stats', s),
        log: (...a) => console.log(...a)
      });
    });
  }

  async fetch(request) {
    const url = new URL(request.url);
    this.hub.setPublicUrl(url.origin);
    if (url.pathname === '/status') return Response.json(this.hub.status());
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('expected a websocket', { status: 426 });

    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    const conn = this.hub.connect({
      send: s => server.send(s),
      close: (code, reason) => server.close(code, reason),
      isOpen: () => server.readyState === 1
    });
    server.addEventListener('message', ev => conn.message(typeof ev.data === 'string' ? ev.data : ''));
    server.addEventListener('close', ev => {
      conn.close();
      try { server.close(ev.code || 1000, 'bye'); } catch { /* already closed */ }
    });
    server.addEventListener('error', () => conn.close());
    return new Response(null, { status: 101, webSocket: client });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/ws' || url.pathname === '/status') {
      return env.TABLES.get(env.TABLES.idFromName('main')).fetch(request);
    }
    if (url.pathname === '/download') {
      if (env.DOWNLOAD_URL) return Response.redirect(env.DOWNLOAD_URL, 302);
      return new Response('The desktop game is not published yet.', { status: 404 });
    }
    return env.ASSETS.fetch(request);
  }
};
