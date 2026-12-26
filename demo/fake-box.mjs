// A stand-in for Box behind the Sprites gateway, for trying the court without an account.
// It follows the same paths and refuses what the real one refuses.
import { createServer } from 'node:http';

export async function fakeBox() {
  const items = new Map([['0', { type: 'folder', id: '0', name: 'All files' }]]);
  let next = 100;
  const add = o => { o.id = String(next++); o.modified_at = new Date().toISOString(); items.set(o.id, o); return o; };
  const kids = id => [...items.values()].filter(i => i.parent === id);
  const view = ({ id, type, name, versions, modified_at }) => ({ id, type, name, modified_at, ...(versions && { size: Buffer.byteLength(versions.at(-1)) }) });
  const srv = createServer(async (q, a) => {
    const send = (code, o) => { a.writeHead(code, { 'content-type': 'application/json' }); a.end(JSON.stringify(o)); };
    if (q.headers.authorization) return send(400, { message: 'the gateway adds the credential, not you' });
    const chunks = []; for await (const c of q) chunks.push(c);
    const url = new URL(q.url, 'http://x'), body = Buffer.concat(chunks), go = `${q.method} ${url.pathname}`;
    let m;
    if (m = go.match(/^GET \/2\.0\/folders\/(\d+)\/items$/)) {
      const off = +url.searchParams.get('offset') || 0, lim = Math.min(+url.searchParams.get('limit') || 100, 1000), all = kids(m[1]);
      return items.has(m[1]) ? send(200, { total_count: all.length, entries: all.slice(off, off + lim).map(view) }) : send(404, { code: 'not_found' });
    }
    if (m = go.match(/^GET \/2\.0\/files\/(\d+)\/content$/)) {
      const f = items.get(m[1]); if (!f?.versions) return send(404, { code: 'not_found' });
      a.writeHead(200); return a.end(f.versions.at(-1));
    }
    const taken = (parent, name) => kids(parent).some(i => i.name.toLowerCase() === name.toLowerCase());
    if (go === 'POST /2.0/folders') {
      const { name, parent } = JSON.parse(body);
      return taken(parent.id, name) ? send(409, { code: 'item_name_in_use' }) : send(201, view(add({ type: 'folder', name, parent: parent.id })));
    }
    if (m = go.match(/^POST \/upload\/files\/(?:(\d+)\/)?content$/)) {
      const form = await new Response(body, { headers: { 'content-type': q.headers['content-type'] } }).formData();
      if ([...form.keys()][0] !== 'attributes') return send(400, { code: 'metadata_after_file_contents' });
      const { name, parent } = JSON.parse(form.get('attributes')), text = await form.get('file').text();
      if (m[1]) { const f = items.get(m[1]); f.versions.push(text); return send(201, { total_count: 1, entries: [view(f)] }); }
      return taken(parent.id, name) ? send(409, { code: 'item_name_in_use' }) : send(201, { total_count: 1, entries: [view(add({ type: 'file', name, parent: parent.id, versions: [text] }))] });
    }
    send(403, { error: 'endpoint is not supported by the Box connector' });
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  return { url: `http://127.0.0.1:${srv.address().port}`, items, close: () => srv.close() };
}
