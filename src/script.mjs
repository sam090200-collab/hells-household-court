// Builds the evening's script: the judge's lines about the evidence, framed by the cast's own lines.
import { LINES } from './lines.mjs';
import { beside } from './witnesses.mjs';

// Walks through each list hearing by hearing. Lists of three move on by one more every third hearing, or the same hour
// of the day would always get the same line. What belongs to a lead goes by how often it has led before.
const nth = (list, n) => list[(list.length === 3 ? n + Math.floor(n / 3) : n) % list.length];

// A long list of old orders would stall the episode, so at most four are read out, broken ones first. The verdict file lists them all.
const ORDER = ['broken', 'done', 'unknown'];
export const spoken = checks => [...checks].sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status)).slice(0, 4);

export function script({ n, ruling, checks: all, times = 0 }) {
  const checks = spoken(all);
  const { accuser, says } = ruling, [second, third] = beside(accuser, n), lines = [], own = list => list[times % list.length], half = Math.floor(n / 2);
  const add = (who, [en, zh, mood = 'neutral'], more = {}) => lines.push({ who, en, zh, mood, move: 'none', word: '', word_zh: '', card: 'none', ...more });
  const told = (who, key, more) => add(who, [says[key].en.replaceAll('Your Honour', 'Your Honor'), says[key].zh], more);

  add('narrator', own(LINES.open[accuser]));
  add('shen', nth(LINES.rise, n));
  checks.forEach((c, i) => {
    add('seth', [`Earlier order: ${c.order.en}`, `先前的判決：${c.order.zh}`]);
    add('luci', nth(LINES[c.status], n + i), c.status === 'broken' && !checks.slice(0, i).some(x => x.status === 'broken') ? { move: 'eyes' } : {});
  });
  told(accuser, 'hope', { mood: 'hope' });
  told(accuser, 'hurt', { mood: 'cry', move: 'side', word: says.shout.en, word_zh: says.shout.zh });
  told('seth', 'exhibit_a', { card: 'exhibit_a' });
  told('kro', 'excuse', { mood: 'surprised' });
  add(second, LINES.heckle[second][half % 3]);
  told('seth', 'exhibit_b', { card: 'exhibit_b' });
  const [word, word_zh] = nth(LINES.gaspWord, n);
  add(third, LINES.gasp[third][half % 2], { move: 'triple', word, word_zh });
  add('kro', nth(LINES.dodge, n));
  told(accuser, 'plea', { mood: 'sad', move: 'eyes' });
  add('luci', nth(LINES.angel, n), { mood: 'relaxed', move: 'split' });
  add('luci', nth(LINES.demon, n), { mood: 'angry' });
  add('luci', nth(LINES.guilty, n), { mood: 'angry', move: 'guilty' });
  told('luci', 'sentence', { mood: 'relaxed', card: 'verdict' });
  add('kro', nth(LINES.yield, n));
  add(accuser, own(LINES.forgive[accuser]), { mood: 'hope' });
  add('narrator', nth(LINES.next, n));
  return { lines };
}
