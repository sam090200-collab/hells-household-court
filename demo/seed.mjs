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

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const box = new Box(await connectorUrl('box', process.env.BOX_GATEWAY)), zone = process.env.COURT_ZONE || 'Asia/Taipei';
  const evidence = await box.folder(await box.folder('0', process.env.COURT_FOLDER || "Hell's Household Court"), 'Evidence');
  for (const [name, text] of Object.entries(WEEK)) { await box.write(evidence, name, soFar(text, Date.now(), zone)); console.log('Box <-', name); }
}
