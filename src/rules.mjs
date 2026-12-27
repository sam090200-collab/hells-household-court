import { SAYS } from './prompts.mjs';

// The model proposes, these rules decide. Each returns a list of problems to send back.
const flat = s => s.replace(/\s+/g, ' ').trim();
const holds = (files, { file, quote }) => !!flat(quote) && Object.hasOwn(files, file) && flat(files[file]).includes(flat(quote));

// Deadlines without a zone are read in the household's own zone.
export function when(due, zone) {
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(due)) return NaN;
  if (/(Z|[+-]\d\d:?\d\d)$/.test(due)) return Date.parse(due);
  const guess = Date.parse(due + 'Z');
  const at = new Intl.DateTimeFormat('sv-SE', { timeZone: zone, dateStyle: 'short', timeStyle: 'medium' }).format(guess);
  return guess - (Date.parse(at.replace(' ', 'T') + 'Z') - guess);
}

// The next time the court sits. A hearing less than two hours away is too close to give anyone something to do.
export function nextHearing(now, hours, zone) {
  const day = t => new Intl.DateTimeFormat('sv-SE', { timeZone: zone, dateStyle: 'short' }).format(t);
  for (const d of [0, 1, 2]) for (const h of hours) { const due = `${day(now + d * 864e5)}T${String(h).padStart(2, '0')}:00`; if (when(due, zone) >= now + 2 * 3600e3) return due; }
}

// A log line dated after the hearing is a plan, not something that happened.
const future = ({ quote }, now, zone) => when((quote.trim().match(/^\d{4}-\d\d-\d\d[ T]\d\d:\d\d/) || [''])[0].replace(' ', 'T'), zone) > now;

// "Yesterday" has to be yesterday: the exhibits must hold a line from that day.
const DAYS = [[-1, /\byesterday\b|\blast night\b|昨天|昨晚/i], [0, /\btoday\b|\bthis (morning|afternoon|evening)\b|今天|今早/i], [1, /\btomorrow\b|明天|明早/i]];

export function checkRuling(r, { files, due, now, zone, next = nextHearing(now, [20], zone), resting = [] }) {
  const bad = [];
  const ids = r.checks.map(c => c.order_id);
  for (const o of due) if (ids.filter(i => i === o.id).length !== 1) bad.push(`checks: order ${o.id} must appear exactly once`);
  for (const c of r.checks) {
    if (!due.some(o => o.id === c.order_id)) bad.push(`checks: ${c.order_id} is not an order whose deadline has passed`);
    if (c.status !== 'unknown' && !holds(files, c)) bad.push(`checks: the quote for ${c.order_id} is not in ${c.file || 'any file'}, word for word`);
    else if (c.status !== 'unknown' && future(c, now, zone)) bad.push(`checks: the quote for ${c.order_id} is dated after this hearing, so it proves nothing yet`);
  }
  if (r.adjourn) {
    if (!r.note_en || !r.note_zh) bad.push('note: an adjourned court still says one kind sentence in both languages');
    if (r.orders.length || r.exhibits.length) bad.push('orders: an adjourned court gives no orders and shows no exhibits');
    return bad;
  }
  if (resting.includes(r.accuser)) bad.push(`accuser: ${r.accuser} was the lead in one of the last hearings, choose another and build the case around it`);
  if (r.exhibits.length !== 2) bad.push('exhibits: there must be exactly two');
  r.exhibits.forEach((x, i) => {
    if (x.rows.length < 2 || x.rows.length > 4) bad.push(`exhibits[${i}]: 2 to 4 rows`);
    if (!x.rows.some(w => w.damning)) bad.push(`exhibits[${i}]: at least one row must be damning`);
    x.rows.forEach((w, j) => {
      if (!holds(files, w.source)) bad.push(`exhibits[${i}].rows[${j}]: the source line is not in ${w.source.file || 'any file'}, word for word`);
      if (w.left.length > 32 || w.right.length > 44) bad.push(`exhibits[${i}].rows[${j}]: left takes 30 characters at most, right 40`);
      if (/\p{Script=Han}/u.test(w.left + w.right)) bad.push(`exhibits[${i}].rows[${j}]: left and right are in English, Chinese goes in right_zh`);
    });
  });
  if (r.orders.length < 1 || r.orders.length > 3) bad.push('orders: give one to three');
  r.orders.forEach((o, i) => {
    const t = when(o.due, zone);
    if (!(t > now && t <= when(next, zone) - 30 * 60e3)) bad.push(`orders[${i}].due: use YYYY-MM-DDTHH:MM, after this hearing and at least 30 minutes before the next one, ${next}`);
    if (o.en.length > 80) bad.push(`orders[${i}].en: 80 characters at most`);
  });
  for (const k of SAYS) {
    const { en, zh } = r.says[k], words = en.trim().split(/\s+/).length, most = k === 'sentence' ? 24 : 16;
    for (const [d, said] of k === 'sentence' ? [] : DAYS) {
      const date = new Intl.DateTimeFormat('sv-SE', { timeZone: zone, dateStyle: 'short' }).format(now + d * 864e5);
      if (said.test(en + zh) && !r.exhibits.some(x => x.rows.some(w => w.source.quote.includes(date)))) bad.push(`says.${k}: no exhibit is from ${date}, so do not call it ${(en + zh).match(said)[0]}; say the date or leave the day out`);
    }
    if (!en.trim() || !zh.trim()) bad.push(`says.${k}: both languages are needed`);
    else if (k === 'shout' ? en.length > 16 : words > most) bad.push(`says.${k}: too long, ${k === 'shout' ? '14 letters' : `${most - 2} words`} at most`);
  }
  return bad;
}

export function checkScript(s, ruling) {
  const bad = [], L = s.lines, only = f => L.filter(f).length;
  if (L.length < 12 || L.length > 26) bad.push(`lines: ${L.length} lines, wanted 14 to 24`);
  L.forEach((l, i) => {
    const words = l.en.trim().split(/\s+/).length;
    if (!l.en.trim() || !l.zh.trim()) bad.push(`lines[${i}]: both languages are needed`);
    if (words > 24) bad.push(`lines[${i}].en: ${words} words, 20 at most`);
    if (l.word.length > 16) bad.push(`lines[${i}].word: 14 letters at most`);
    if (l.move === 'split' && l.who !== 'luci') bad.push(`lines[${i}]: split is for luci only`);
    if (l.move !== 'none' && l.who === 'narrator') bad.push(`lines[${i}]: the narrator has no face to cut to`);
    if (/^exhibit/.test(l.card) && l.who !== 'seth') bad.push(`lines[${i}]: seth presents the exhibits`);
  });
  for (const c of ['exhibit_a', 'exhibit_b', 'verdict']) if (only(l => l.card === c) !== 1) bad.push(`card ${c}: must appear exactly once`);
  if (only(l => l.move === 'guilty') !== 1) bad.push('move guilty: must appear exactly once');
  if (only(l => l.move === 'triple') > 1) bad.push('move triple: once at most');
  if (only(l => l.move !== 'none') > 8) bad.push('move: six at most');
  const at = f => L.findIndex(f), g = at(l => l.move === 'guilty'), v = at(l => l.card === 'verdict');
  if (g >= 0 && (L[g].who !== 'luci' || !/guilty/i.test(L[g].en))) bad.push('move guilty: it belongs on the line where luci says guilty');
  if (v >= 0 && (L[v].who !== 'luci' || v < g)) bad.push('card verdict: on a line of luci, after guilty');
  if (L[0]?.who !== 'narrator' || L.at(-1)?.who !== 'narrator') bad.push('lines: the narrator opens and closes');
  if (!only(l => l.who === ruling.accuser)) bad.push(`lines: ${ruling.accuser} is the accuser and must speak`);
  return bad;
}
