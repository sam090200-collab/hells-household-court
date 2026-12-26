// Shows the courtroom: the player in web/, the episodes the agent has made, and the clerk's desk.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { Box } from './box.mjs';
import { fileNotes, lookAt } from './clerk.mjs';
import { connectorUrl } from './gateway.mjs';
import { makeModel } from './model.mjs';

const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
const MAX_BODY = 3_000_000, DAY = 86_400_000;
const live = { box: async () => new Box(await connectorUrl('box', process.env.BOX_GATEWAY)), model: () => makeModel(), searches: +(process.env.COURT_SEARCHES_A_DAY || 20) };

// COURT_DESK=closed turns the clerk's desk off, for a page that strangers can open.
export const server = (web = 'web', data = process.env.COURT_DATA || 'data', desk = process.env.COURT_DESK === 'closed' ? null : live) => {
  let searches = 0, since = Date.now();
  return createServer(async (q, a) => {
    const say = (code, o) => { a.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); a.end(JSON.stringify(o)); };
    try {
      const path = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
      if (path === '/clerk' && q.method === 'GET') return say(200, { open: !!desk });
      if (desk && q.method === 'POST' && ['/clerk/look', '/clerk/file'].includes(path)) {
        // Only this page may write: another site cannot send this content type without asking first.
        if (q.headers['content-type'] !== 'application/json' || !['same-origin', undefined].includes(q.headers['sec-fetch-site'])) return say(403, { error: 'Not from this court.' });
        const chunks = []; let size = 0;
        for await (const c of q) { if ((size += c.length) > MAX_BODY) return say(413, { error: 'Those pictures are too big.' }); chunks.push(c); }
        const o = JSON.parse(Buffer.concat(chunks));
        if (path === '/clerk/file') return say(200, { filed: await fileNotes({ box: await desk.box(), root: process.env.COURT_FOLDER || "Hell's Household Court", lines: o.lines, source: o.source, now: Date.now(), zone: process.env.COURT_ZONE || 'Asia/Taipei' }) });
        if (Date.now() - since > DAY) { searches = 0; since = Date.now(); }
        if (searches >= desk.searches) return say(429, { error: 'The clerk has searched enough today.' });
        if (!Array.isArray(o.pictures) || !o.pictures.length || o.pictures.length > 8 || !o.pictures.every(p => typeof p === 'string' && p.startsWith('/9j/'))) return say(400, { error: 'The clerk takes one to eight JPEG pictures.' });
        searches++;
        return say(200, await lookAt(await desk.model(), o.pictures, o.zh ? 'Traditional Chinese as used in Taiwan' : 'English'));
      }
      if (path.includes('..') || path.includes('\0')) throw 0;
      const file = path.startsWith('/episodes/') ? join(data, path) : join(web, path === '/' ? 'index.html' : path);
      const body = await readFile(file);
      a.writeHead(200, { 'content-type': TYPE[extname(file)] || 'application/octet-stream', 'cache-control': path.startsWith('/episodes/') || path === '/' ? 'no-store' : 'max-age=600' });
      a.end(body);
    } catch (e) {
      if (q.method === 'POST') { console.error('Clerk:', e.message); return say(500, { error: 'The clerk dropped the file. Try again.' }); }
      a.writeHead(404); a.end('Not in this court.');
    }
  });
};
if (import.meta.filename === process.argv[1]) server().listen(process.env.PORT || 8080, () => console.log('Court is open'));
