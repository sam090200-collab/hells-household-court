// The few Box calls the court needs, made through the Sprites gateway.
export class Box {
  constructor(base) { this.base = base; }

  // After a quiet hour the gateway can need up to a minute to reach Box again, so a refusal of its own is asked again.
  static waits = [3, 7, 15, 30, 45];

  async #call(path, init = {}) {
    for (let i = 0; ; i++) {
      const r = await fetch(`${this.base}/${path}`, { signal: AbortSignal.timeout(60_000), ...init });
      if (r.ok) return r;
      const said = (await r.text()).slice(0, 200), again = said.includes('gateway error') || (!init.method && (r.status === 429 || r.status >= 500));
      if (!again || i >= Box.waits.length) throw Object.assign(new Error(`Box ${init.method || 'GET'} ${path.split('?')[0]}: HTTP ${r.status} ${said}`), { status: r.status });
      await new Promise(go => setTimeout(go, Box.waits[i] * 1000));
    }
  }

  async list(folder) {
    const all = [];
    for (let offset = 0; ;) {
      const page = await (await this.#call(`2.0/folders/${folder}/items?fields=id,type,name,size,modified_at&limit=1000&offset=${offset}`)).json();
      all.push(...page.entries);
      offset += page.entries.length;
      if (!page.entries.length || offset >= page.total_count) return all;
    }
  }

  // Box compares names without case, so we do too.
  async find(folder, name, type) {
    return (await this.list(folder)).find(i => i.type === type && i.name.toLowerCase() === name.toLowerCase());
  }

  async folder(parent, name) {
    const have = await this.find(parent, name, 'folder');
    if (have) return have.id;
    const r = await this.#call('2.0/folders', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name, parent: { id: parent } }),
    });
    return (await r.json()).id;
  }

  async read(id) { return (await this.#call(`2.0/files/${id}/content`)).text(); }

  // Writes a file. If one with that name exists, it becomes a new version, so nothing is ever lost.
  async write(folder, name, text) {
    const have = await this.find(folder, name, 'file');
    const form = new FormData(); // Box wants "attributes" before "file"
    form.append('attributes', JSON.stringify({ name, parent: { id: folder } }));
    form.append('file', new Blob([text]), name);
    const r = await this.#call(have ? `upload/files/${have.id}/content` : 'upload/files/content', { method: 'POST', body: form });
    return (await r.json()).entries[0].id;
  }
}
