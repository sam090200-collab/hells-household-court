// Runs nights 2 and 3 for a made-up household, with a stand-in for Box and answers written in advance.
import { Box } from '../src/box.mjs';
import { holdCourt } from '../src/court.mjs';
import { NIGHTS } from './answers.mjs';
import { fakeBox } from './fake-box.mjs';
import { DOCKET, NIGHT_2, NIGHT_3 } from './household.mjs';

export async function twoNights({ out = 'data/episodes', log = console.log } = {}) {
  const fake = await fakeBox(), box = new Box(fake.url), root = await box.folder('0', "Hell's Household Court");
  const evidence = await box.folder(root, 'Evidence'), records = await box.folder(root, 'Court records'), nights = [];
  try {
    await box.write(records, 'docket.json', JSON.stringify(DOCKET));
    for (const [i, [files, now]] of [[NIGHT_2, '2026-12-27T20:00+08:00'], [NIGHT_3, '2026-12-28T20:00+08:00']].entries()) {
      for (const [name, text] of Object.entries(files)) await box.write(evidence, name, text);
      const answers = [...NIGHTS[i]];
      nights.push(await holdCourt({ box, model: async () => answers.shift(), now: Date.parse(now), out, log }));
      log('');
    }
    return { nights, stored: await Promise.all((await box.list(records)).map(async f => [f.name, await box.read(f.id)])).then(Object.fromEntries), items: fake.items };
  } finally { fake.close(); }
}
if (import.meta.filename === process.argv[1]) console.log((await twoNights()).stored['verdict-002.md']);
