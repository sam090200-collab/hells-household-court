// Shows the courtroom: the player in web/ and the episodes the agent has made.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.mp3': 'audio/mpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
export const server = (web = 'web', data = 'data') => createServer(async (q, a) => {
  try {
    const path = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (path.includes('..') || path.includes('\0')) throw 0;
    const file = path.startsWith('/episodes/') ? join(data, path) : join(web, path === '/' ? 'index.html' : path);
    const body = await readFile(file);
    a.writeHead(200, { 'content-type': TYPE[extname(file)] || 'application/octet-stream', 'cache-control': path.startsWith('/episodes/') ? 'no-store' : 'max-age=600' });
    a.end(body);
  } catch { a.writeHead(404); a.end('Not in this court.'); }
});
if (import.meta.filename === process.argv[1]) server().listen(process.env.PORT || 8080, () => console.log('Court is open'));
