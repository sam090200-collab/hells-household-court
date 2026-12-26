// Builds the evening's script: the judge's lines about the evidence, framed by the cast's own lines.
import { LINES } from './lines.mjs';

const THINGS = ['milk', 'treadmill', 'phone'];
// Walks through each list hearing by hearing. The leads take turns in threes, so what belongs to a lead, and every list
// of three, moves on by turns as well: otherwise the same lead, or the same hour, would always get the same line.
const turn = n => Math.floor(n / 3), nth = (list, n) => list[(list.length === 3 ? n + turn(n) : n) % list.length], own = (list, n) => list[turn(n) % list.length];

export function script({ n, ruling, checks }) {
  const { accuser, says } = ruling, [second, third] = THINGS.slice(THINGS.indexOf(accuser) + 1).concat(THINGS).filter(t => t !== accuser), lines = [];
  const add = (who, [en, zh, mood = 'neutral'], more = {}) => lines.push({ who, en, zh, mood, move: 'none', word: '', word_zh: '', card: 'none', ...more });
  const told = (who, key, more) => add(who, [says[key].en, says[key].zh], more);

  add('narrator', own(LINES.open[accuser], n));
  add('shen', nth(LINES.rise, n));
  checks.forEach((c, i) => {
    add('seth', [`Earlier order: ${c.order.en}`, `先前的判決：${c.order.zh}`]);
    add('luci', nth(LINES[c.status], n + i), c.status === 'broken' && !checks.slice(0, i).some(x => x.status === 'broken') ? { move: 'eyes' } : {});
  });
  told(accuser, 'hope', { mood: 'hope' });
  told(accuser, 'hurt', { mood: 'cry', move: 'side', word: says.shout.en, word_zh: says.shout.zh });
  told('seth', 'exhibit_a', { card: 'exhibit_a' });
  told('kro', 'excuse', { mood: 'surprised' });
  add(second, own(LINES.heckle[second], n));
  told('seth', 'exhibit_b', { card: 'exhibit_b' });
  const [word, word_zh] = nth(LINES.gaspWord, n);
  add(third, own(LINES.gasp[third], n), { move: 'triple', word, word_zh });
  add('kro', nth(LINES.dodge, n));
  told(accuser, 'plea', { mood: 'sad', move: 'eyes' });
  add('luci', nth(LINES.angel, n), { mood: 'relaxed', move: 'split' });
  add('luci', nth(LINES.demon, n), { mood: 'angry' });
  add('luci', nth(LINES.guilty, n), { mood: 'angry', move: 'guilty' });
  told('luci', 'sentence', { mood: 'relaxed', card: 'verdict' });
  add('kro', nth(LINES.yield, n));
  add(accuser, own(LINES.forgive[accuser], n), { mood: 'hope' });
  add('narrator', nth(LINES.next, n));
  return { lines };
}
