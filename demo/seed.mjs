// Puts the made-up household into Box, so the real court has something to try. It leaves the court records alone.
// Log lines dated later than now stay out: tomorrow has not happened yet, and the court must not see it.
import { pathToFileURL } from 'node:url';
import { Box } from '../src/box.mjs';
import { connectorUrl } from '../src/gateway.mjs';
import { when } from '../src/rules.mjs';
import { WEEK } from './household.mjs';

export const soFar = (text, now, zone) => text.split('\n').filter(line => {
  const stamp = line.match(/^(\d{4}-\d\d-\d\d) (\d\d:\d\d),/);
  return !stamp || when(`${stamp[1]}T${stamp[2]}`, zone) <= now;
}).join('\n');

// The made-up owner's to-do app. It answers the court's own orders, hearing by hearing, because the orders of one hearing
// often build on each other: all done, all done, only the first, none, and once the owner forgot to open the app at all,
// so the court has to say it does not know. What the house logs already follow is left to them, so the two never disagree.
const LOGGED = /milk|treadmill|laundry|\bpot\b|\bpan\b|crisps|noodles|lemon|hotpot|fern|parcel|\bmom\b|umbrella|\bbook\b|bulb/i;
const HABIT = [() => true, () => true, i => i < 1, () => false, null];
export const todoApp = (orders, zone) => 'when,task,what happened in the app\n' + orders.map(o => {
  const [n, i] = o.id.split('-').map(Number), does = HABIT[(n + 1) % HABIT.length], what = does && (does(i - 1) ? 'ticked off' : 'put off again, not done');
  const at = when(o.due, zone) + (what === 'ticked off' ? -5 : 10) * 60e3;
  return !what || LOGGED.test(o.en) ? '' : `${new Intl.DateTimeFormat('sv-SE', { timeZone: zone, dateStyle: 'short', timeStyle: 'short' }).format(at)},"${o.en.replaceAll('"', "'")}",${what}\n`;
}).join('');

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const box = new Box(await connectorUrl('box', process.env.BOX_GATEWAY)), zone = process.env.COURT_ZONE || 'Asia/Taipei';
  const home = await box.folder('0', process.env.COURT_FOLDER || "Hell's Household Court"), evidence = await box.folder(home, 'Evidence');
  const docket = await box.find(await box.folder(home, 'Court records'), 'docket.json', 'file'), orders = docket ? JSON.parse(await box.read(docket.id)).orders : [];
  for (const [name, text] of Object.entries({ ...WEEK, 'todo-app.csv': todoApp(orders, zone) })) { await box.write(evidence, name, soFar(text, Date.now(), zone)); console.log('Box <-', name); }
}
