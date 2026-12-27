// One night at court: pull evidence from Box, check yesterday's orders, hold the trial, file the verdict back to Box.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { Box } from './box.mjs';
import { connectorUrl } from './gateway.mjs';
import { makeModel } from './model.mjs';
import { CLERK, JUDGE } from './prompts.mjs';
import { checkRuling, nextHearing, when } from './rules.mjs';
import { script } from './script.mjs';
import { adjourned, stage } from './stage.mjs';

const TEXT = /\.(txt|csv|md|json|ics|log|tsv)$/i, MAX_FILE = 200_000;
const pad = n => String(n).padStart(3, '0');

async function ask(model, { system, schema }, prompt, check, log) {
  let problems = [], last;
  for (let i = 0; i < 3; i++) {
    const again = problems.length ? `\n\nYour last answer was turned down:\n${JSON.stringify(last)}\n\nKeep it as it is, change only what is needed to fix these, and answer again in full:\n- ${problems.join('\n- ')}` : '';
    const answer = last = await model({ system, schema, prompt: prompt + again });
    problems = check(answer);
    if (!problems.length) return answer;
    log(`  sent back: ${problems.join('; ')}`);
  }
  throw new Error(`No usable answer after three tries: ${problems.join('; ')}`);
}

export async function holdCourt({ box, model, now = Date.now(), zone = 'Asia/Taipei', hours = [20], root = "Hell's Household Court", out = 'data/episodes', log = console.log }) {
  const home = await box.folder('0', root), evidence = await box.folder(home, 'Evidence'), records = await box.folder(home, 'Court records');
  const local = new Intl.DateTimeFormat('sv-SE', { timeZone: zone, dateStyle: 'short', timeStyle: 'short' }).format(now);

  const kept = await box.find(records, 'docket.json', 'file');
  const docket = kept ? JSON.parse(await box.read(kept.id)) : { episodes: [], orders: [] };
  const open = docket.orders.filter(o => o.status === 'open'), due = open.filter(o => when(o.due, zone) <= now), n = docket.episodes.length + 1, next = nextHearing(now, hours, zone);
  // The same lead never comes back before four others have had their turn.
  const resting = [...new Set(docket.episodes.slice(-4).map(e => e.accuser).filter(Boolean))];
  log(`Hearing ${n}, ${local}. Next: ${next}. Orders to check: ${due.length}.`);

  const items = (await box.list(evidence)).filter(i => i.type === 'file' && TEXT.test(i.name) && i.size <= MAX_FILE);
  if (!items.length) throw new Error(`There is no evidence yet. Put some text files in "${root}/Evidence" in Box.`);
  const byName = new Map(items.map(i => [i.name, i]));
  const context = `Hearing: ${local} (${zone})\nNext hearing: ${next}\nMay not accuse this time: ${resting.join(', ') || 'none'}\nOpen orders:\n${JSON.stringify(open.map(({ id, en, due, proof }) => ({ id, en, due, proof })))}\nRecent cases:\n${JSON.stringify(docket.episodes.slice(-9))}`;

  const pull = await ask(model, CLERK, `${context}\n\nFiles in Box:\n${items.map(i => `${i.name} (${i.size} bytes, changed ${i.modified_at})`).join('\n')}`,
    a => [...(a.files.length ? [] : ['files: choose at least one']), ...a.files.filter(f => !byName.has(f)).map(f => `files: there is no ${f}`)], log);
  const files = {};
  for (const f of new Set(pull.files)) files[f] = await box.read(byName.get(f).id);
  log(`Pulled from Box: ${Object.keys(files).join(', ')}`);

  const shown = Object.entries(files).map(([f, t]) => `<evidence file=${JSON.stringify(f)}>\n${t.replaceAll('</evidence', '<\\/evidence')}\n</evidence>`).join('\n');
  const ruling = fullWidth(await ask(model, JUDGE, `${context}\nOrders whose deadline has passed: ${due.map(o => o.id).join(', ') || 'none'}\n\n${shown}`,
    a => checkRuling(a, { files, due, now, zone, next, resting }), log));
  const checks = ruling.checks.map(c => ({ ...c, order: due.find(o => o.id === c.order_id) }));
  for (const c of checks) log(`  ${c.order_id} ${c.status}: ${c.order.en}${c.quote ? `  <- ${c.file}: "${c.quote}"` : ''}`);

  let episode;
  if (ruling.adjourn) episode = adjourned({ n, ruling });
  else {
    episode = stage({ n, ruling, script: script({ n, ruling, checks, times: docket.episodes.filter(e => e.accuser === ruling.accuser).length }) });
  }

  for (const c of checks) Object.assign(c.order, { status: c.status, checked: local, file: c.file, quote: c.quote });
  ruling.orders.forEach((o, i) => docket.orders.push({ id: `${n}-${i + 1}`, ...o, status: 'open' }));
  docket.episodes.push({ n, held: local, title: episode.title.en, accuser: ruling.adjourn ? null : ruling.accuser, exhibits: ruling.exhibits.flatMap(x => x.rows.map(w => w.source.quote)) });

  // The docket goes last: if anything before it fails, this hearing can simply be run again.
  await box.write(records, `episode-${pad(n)}.json`, JSON.stringify(episode, null, 1));
  await box.write(records, `verdict-${pad(n)}.md`, verdict({ n, local, ruling, checks }));
  await mkdir(out, { recursive: true });
  await writeFile(`${out}/${n}.json`, JSON.stringify(episode));
  await box.write(records, 'docket.json', JSON.stringify(docket, null, 1));
  const past = await readFile(`${out}/index.json`, 'utf8').then(JSON.parse, () => []);
  await writeFile(`${out}/index.json`, JSON.stringify([...past.filter(e => e.number !== n), { number: n, title: episode.title }].sort((a, b) => a.number - b.number)));
  log(`"${episode.title.en}" is filed to Box, with ${ruling.orders.length} order(s) before the next hearing.`);
  return { episode, ruling, docket };
}

// Chinese text gets Chinese punctuation, whichever kind the model typed.
const WIDE = { ',': '，', '!': '！', '?': '？', ':': '：', ';': '；' };
const fullWidth = (x, zh) => typeof x === 'string' ? (zh ? x.replace(/(?<=[\u4e00-\u9fff」）])[,!?:;]/g, c => WIDE[c]) : x) : Array.isArray(x) ? x.map(v => fullWidth(v, zh)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, fullWidth(v, zh || k.endsWith('zh'))])) : x;

function verdict({ n, local, ruling: r, checks }) {
  const out = [`# Episode ${n}: ${r.adjourn ? 'Court adjourned' : r.title_en}`, `Held ${local}`];
  if (checks.length) out.push('## Earlier orders', ...checks.map(c => `- ${{ done: 'Done', broken: 'Not done', unknown: 'No proof either way' }[c.status]}: ${c.order.en}${c.quote ? `\n  - ${c.file}: "${c.quote}"` : ''}`));
  if (r.adjourn) out.push(r.note_en, r.note_zh);
  else out.push('## Charge', r.charge_en, r.charge_zh, '## Exhibits', ...r.exhibits.flatMap(x => x.rows.map(w => `- ${w.source.file}: "${w.source.quote}"`)), '## Before the next hearing', ...r.orders.map(o => `- [ ] ${o.en} (${o.zh}), by ${o.due.replace('T', ' ')}`));
  return out.join('\n\n').replace(/\n\n- /g, '\n- ') + '\n';
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const box = new Box(await connectorUrl('box', process.env.BOX_GATEWAY));
  const hours = (process.env.COURT_HOURS || '20').split(',').map(Number).sort((a, b) => a - b);
  await holdCourt({ box, model: await makeModel(), hours, zone: process.env.COURT_ZONE, root: process.env.COURT_FOLDER });
}
