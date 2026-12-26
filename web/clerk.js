// The clerk's desk on the page: say something, or let the clerk search a room. You see every line before it is filed.
const el = (tag, o = {}, ...kids) => { const e = Object.assign(document.createElement(tag), o); e.append(...kids); return e; };
const css = `
#ask{margin-top:14px;min-height:44px;padding:4px 20px 0;border:2px solid #e0a03a;background:#1b0512;font-size:17px}#ask:hover{background:#b30f2e}
#desk{margin:auto;width:min(480px,92vw);border:0;padding:20px;background:#fff0d6;color:#1b0512;box-shadow:0 0 0 3px #1b0512,0 0 0 9px #e0a03a,0 0 0 12px #1b0512}#desk::backdrop{background:rgba(13,2,16,.72)}#desk h2{font:29px Lime;color:#ffd37a;background:#1b0512;margin:-20px -20px 14px;padding:13px 22px 9px}#note{font:16px/1.45 TCSans,"Noto Sans TC","Microsoft JhengHei",sans-serif;min-height:48px}
#desk textarea,#desk #lines textarea{width:100%;font:17px/1.4 TCSans,"Noto Sans TC","Microsoft JhengHei",sans-serif;color:#1b0512;background:#fffaf0;border:2px solid #7a3a4c;padding:10px;margin-top:10px;resize:vertical}#desk #lines{max-height:54vh;overflow:auto}#desk #lines textarea{display:block;resize:none;overflow:hidden}#desk .go{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}#desk .go button{flex:1;min-height:48px;padding:4px 14px 0;background:#1b0512;color:#ffd37a}#desk .go #file{background:#b30f2e;color:#fff3e0}#desk .go button:hover{filter:brightness(1.25)}#desk button:disabled{opacity:.5}#shut{position:absolute;right:8px;top:4px;width:44px;height:44px;font-size:26px}
`;
const note = el('p', { id: 'note', role: 'status' }), list = el('div', { id: 'lines', hidden: true });
const say = el('textarea', { id: 'say', rows: 2, maxLength: 200, ariaLabel: 'What happened', placeholder: 'I folded the laundry. 衣服摺好了。' });
const ask = el('button', { id: 'ask', hidden: true, textContent: 'Tell the clerk 跟書記官說一句' }), shut = el('button', { id: 'shut', ariaLabel: 'Close', textContent: '×' });
const search = el('button', { textContent: 'Search a room 搜索令' }), file = el('button', { id: 'file', textContent: 'File it 存成證據' });
const pick = el('input', { type: 'file', id: 'pick', accept: 'image/*,video/*', multiple: true, hidden: true });
const desk = el('dialog', { id: 'desk', ariaLabel: "The clerk's desk" }, el('h2', { textContent: "The clerk's desk" }), shut, note, say, list, el('div', { className: 'go' }, search, file), pick);
document.head.append(el('style', { textContent: css })); document.querySelector('#start').append(ask); document.body.append(desk);
const T = (en, zh) => { note.textContent = ''; note.append(en, document.createElement('br'), zh); };
let source = 'owner';
// Every line is as tall as its words, so nothing is cut off before it is filed.
const fit = i => { i.style.height = 'auto'; i.style.height = `${i.scrollHeight + 4}px`; }, fitAll = () => [...list.children].forEach(fit);
addEventListener('resize', fitAll);
const post = async (path, o) => {
  const r = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) }), a = await r.json();
  if (!r.ok) throw new Error(a.error);
  return a;
};
const busy = on => { for (const b of desk.querySelectorAll('button,input,textarea')) b.disabled = on; shut.disabled = false; };
const fresh = () => { source = 'owner'; list.replaceChildren(); list.hidden = true; say.hidden = false; say.value = ''; };

fetch('clerk').then(r => r.json()).then(o => { ask.hidden = !o.open; }).catch(() => {});
ask.onclick = () => { fresh(); T('Tell the clerk what happened. It goes to Box as evidence.', '跟書記官說一句，會存進 Box 當證據。'); desk.showModal(); };
shut.onclick = () => desk.close();
search.onclick = () => pick.click();

// Pictures are made small here first, which also drops the place and time hidden in them.
const small = (p, w, h) => {
  const k = Math.min(1, 1000 / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext('2d').drawImage(p, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .8).split(',')[1];
};
const until = (e, ok) => new Promise((yes, no) => { e.addEventListener(ok, yes, { once: true }); e.addEventListener('error', () => no(new Error('This film cannot be opened here. Try photos.')), { once: true }); setTimeout(() => no(new Error('This film takes too long to open. Try photos.')), 20000); });
// How sharp a picture is, so that a blurred still is never the one that gets sent.
const sharp = v => {
  const c = document.createElement('canvas'), w = c.width = 160, h = c.height = 90, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(v, 0, 0, w, h);
  const d = x.getImageData(0, 0, w, h).data; let sum = 0;
  for (let i = 4 * w; i + 4 < d.length; i += 4) sum += Math.abs(d[i + 1] - d[i + 5]) + Math.abs(d[i + 1] - d[i + 1 - 4 * w]);
  return sum;
};
// A film never leaves this page. It is cut in short parts, about a second and a half each, and the sharpest of
// three stills from every part is kept. Four stills go on one sheet, so the clerk sees everything in a few pictures.
const PICTURES = 8, PARTS = 24, TRIES = 3, W = 640;
const stills = async f => {
  const v = document.createElement('video'), out = [], go = async t => { const there = until(v, 'seeked'); v.currentTime = t; await there; };
  v.muted = true; v.playsInline = true; v.preload = 'auto'; const ready = until(v, 'loadeddata'); v.src = URL.createObjectURL(f);
  try {
    await ready;
    if (!Number.isFinite(v.duration)) await go(1e9);
    const d = v.duration; if (d > 61) throw new Error('One minute of film at most.');
    const n = Math.min(PARTS, Math.max(4, Math.ceil(d / 1.5 / 4) * 4)), k = W / Math.max(v.videoWidth, v.videoHeight), w = Math.round(v.videoWidth * k), h = Math.round(v.videoHeight * k);
    let sheet, x;
    for (let i = 0; i < n; i++) {
      if (i % 4 === 0) { sheet = document.createElement('canvas'); sheet.width = 2 * w; sheet.height = 2 * h; x = sheet.getContext('2d'); }
      let best = -1;
      for (let j = 0; j < TRIES; j++) { await go(d * (i + (j + .5) / TRIES) / n); const s = sharp(v); if (s > best) { best = s; x.drawImage(v, i % 2 * w, (i % 4 >> 1) * h, w, h); } }
      if (i % 4 === 3) out.push(sheet.toDataURL('image/jpeg', .8).split(',')[1]);
    }
    return out;
  } finally { URL.revokeObjectURL(v.src); }
};
pick.onchange = async e => {
  const all = [...e.target.files]; e.target.value = ''; if (!all.length) return;
  busy(true); T('The clerk is searching the room...', '書記官正在搜查現場……');
  try {
    const film = all.find(f => f.type.startsWith('video/')), pictures = film ? await stills(film) : await Promise.all(all.slice(0, PICTURES).map(async f => { const p = await createImageBitmap(f); return small(p, p.width, p.height); }));
    const a = await post('clerk/look', { pictures, zh: navigator.language.startsWith('zh') });
    if (a.problem || !a.lines.length) {
      const [en, zh] = { person: ['The court tries things, not people. Leave people out of the picture.', '本庭只審東西，不審人。請不要拍到人。'], private: ['The clerk looked away. That is private.', '這是私人資料，書記官沒有記下來。'] }[a.problem] || ['Too blurry to swear to. Try again.', '看不清楚，請再拍一張。'];
      T(en, zh);
    } else {
      source = 'photo'; say.hidden = true; list.hidden = false;
      list.replaceChildren(...a.lines.map(l => { const i = el('textarea', { value: l, rows: 1, maxLength: 200, ariaLabel: 'Evidence line' }); i.oninput = () => fit(i); return i; }));
      fitAll();
      T(`${a.lines.length} found. Fix a line, or empty it to leave it out.`, `找到 ${a.lines.length} 項。可以直接改，不要的就清空。`);
    }
  } catch (x) { T(x.message || 'That did not work.', '沒有成功，請再試一次。'); }
  busy(false);
};
file.onclick = async () => {
  const lines = (source === 'photo' ? [...list.children].map(i => i.value) : [say.value]).map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (!lines.length) return T('Nothing to write down yet.', '還沒有內容。');
  busy(true); T('Filing...', '存檔中……');
  try { await post('clerk/file', { lines, source }); fresh(); T('Filed to Box. The court will read it tonight.', '已存進 Box，今晚開庭會看。'); } catch (x) { T(x.message, '沒有成功，請再試一次。'); }
  busy(false);
};
// The courtroom listens to the arrow keys; typing must not turn the page.
desk.addEventListener('keydown', e => e.stopPropagation());
