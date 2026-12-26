// Puts the made-up household into Box, so the real court has something to try. It never overwrites a docket.
import { Box } from '../src/box.mjs';
import { connectorUrl } from '../src/gateway.mjs';
import { NIGHT_2 } from './household.mjs';

const box = new Box(await connectorUrl('box', process.env.BOX_GATEWAY));
const evidence = await box.folder(await box.folder('0', process.env.COURT_FOLDER || "Hell's Household Court"), 'Evidence');
for (const [name, text] of Object.entries(NIGHT_2)) { await box.write(evidence, name, text); console.log('Box <-', name); }
