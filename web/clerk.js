// The clerk's desk on the page: say something, or let the clerk search a room. You see every line before it is filed.
const $ = s => document.querySelector(s), desk = $('#desk'), list = $('#lines'), note = $('#note'), say = $('#say');
const T = (en, zh) => { note.textContent = ''; note.append(en, document.createElement('br'), zh); };
let source = 'owner';
const post = async (path, o) => {
  const r = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o) }), a = await r.json();
  if (!r.ok) throw new Error(a.error);
  return a;
};
const busy = on => { for (const b of desk.querySelectorAll('button,input,textarea')) b.disabled = on; $('#shut').disabled = false; };
const fresh = () => { source = 'owner'; list.replaceChildren(); list.hidden = true; say.hidden = false; say.value = ''; };

fetch('clerk').then(r => r.json()).then(o => { $('#ask').hidden = !o.open; }).catch(() => {});
$('#ask').onclick = () => { fresh(); T('Tell the clerk what happened. It goes to Box as evidence.', '跟書記官說一句，會存進 Box 當證據。'); desk.showModal(); };
$('#shut').onclick = () => desk.close();
$('#photo').onclick = () => $('#pick').click();

// Pictures are made small here first, which also drops the place and time hidden in them.
const small = (p, w, h) => {
  const k = Math.min(1, 1100 / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext('2d').drawImage(p, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .8).split(',')[1];
};
const until = (e, ok) => new Promise((yes, no) => { e.addEventListener(ok, yes, { once: true }); e.addEventListener('error', () => no(new Error('This film cannot be opened here. Try photos.')), { once: true }); setTimeout(() => no(new Error('This film takes too long to open. Try photos.')), 20000); });
// A film never leaves this page: six stills are taken from it.
const stills = async f => {
  const v = document.createElement('video'), out = []; v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(f);
  try {
    await until(v, 'loadeddata');
    if (!Number.isFinite(v.duration)) { v.currentTime = 1e9; await until(v, 'seeked'); }
    const d = v.duration; if (d > 61) throw new Error('One minute of film at most.');
    for (let i = 0; i < 6; i++) { v.currentTime = d * (i + .5) / 6; await until(v, 'seeked'); out.push(small(v, v.videoWidth, v.videoHeight)); }
    return out;
  } finally { URL.revokeObjectURL(v.src); }
};
$('#pick').onchange = async e => {
  const all = [...e.target.files]; e.target.value = ''; if (!all.length) return;
  busy(true); T('The clerk is searching the room...', '書記官正在搜查現場……');
  try {
    const film = all.find(f => f.type.startsWith('video/')), pictures = film ? await stills(film) : await Promise.all(all.slice(0, 6).map(async f => { const p = await createImageBitmap(f); return small(p, p.width, p.height); }));
    const a = await post('clerk/look', { pictures, zh: navigator.language.startsWith('zh') });
    if (a.problem || !a.lines.length) {
      const [en, zh] = { person: ['The court tries things, not people. Leave people out of the picture.', '本庭只審東西，不審人。請不要拍到人。'], private: ['The clerk looked away. That is private.', '這是私人資料，書記官沒有記下來。'] }[a.problem] || ['Too blurry to swear to. Try again.', '看不清楚，請再拍一張。'];
      T(en, zh);
    } else {
      source = 'photo'; say.hidden = true; list.hidden = false;
      list.replaceChildren(...a.lines.map(l => { const i = document.createElement('input'); i.value = l; i.maxLength = 200; i.setAttribute('aria-label', 'Evidence line'); return i; }));
      T(`${a.lines.length} found. Fix a line, or empty it to leave it out.`, `找到 ${a.lines.length} 項。可以直接改，不要的就清空。`);
    }
  } catch (x) { T(x.message || 'That did not work.', '沒有成功，請再試一次。'); }
  busy(false);
};
$('#file').onclick = async () => {
  const lines = (source === 'photo' ? [...list.children].map(i => i.value) : [say.value]).map(s => s.trim()).filter(Boolean);
  if (!lines.length) return T('Nothing to write down yet.', '還沒有內容。');
  busy(true); T('Filing...', '存檔中……');
  try { await post('clerk/file', { lines, source }); fresh(); T('Filed to Box. The court will read it tonight.', '已存進 Box，今晚開庭會看。'); } catch (x) { T(x.message, '沒有成功，請再試一次。'); }
  busy(false);
};
// The courtroom listens to the arrow keys; typing must not turn the page.
desk.addEventListener('keydown', e => e.stopPropagation());
