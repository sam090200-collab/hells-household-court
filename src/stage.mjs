// Turns a script into shots, cuts and cues for the courtroom player.
import { STAND, WITNESSES } from './witnesses.mjs';

const SHOT = { luci: 'judge', seth: 'seth', kro: 'kro', shen: 'shen', phone: 'phone', treadmill: 'treadmill', ...Object.fromEntries(STAND.map(k => [k, k])) };
const TONE = { luci: 'red', seth: 'teal', kro: 'violet', shen: 'dark', milk: 'pink', pot: 'teal', snack: 'violet', leftovers: 'pink', wine: 'gold', phone: 'violet', treadmill: 'teal' };
const THING = Object.keys(WITNESSES);
// people have no crying or gasping face, things have no smile
const mood = (who, m) => THING.includes(who) ? { happy: 'hope', relaxed: 'hope', surprised: 'shock', neutral: 'sad' }[m] || m : { cry: 'sad', shock: 'surprised', hope: 'happy' }[m] || m;

export function stage({ n, ruling, script }) {
  const { accuser } = ruling;
  const lines = [], first = script.lines[0], standing = script.lines.map(l => l.who).find(w => STAND.includes(w)) || 'milk';
  lines.push({ who: 'narrator', shot: 'fly', en: first.en, zh: first.zh, music: 'fly', min: 13, vt: 2.2, s: [['glint', 12.05]] });
  lines.push({ who: 'card', shot: 'wide', en: ruling.title_en, zh: ruling.title_zh, fx: 'title', music: 'title', vt: .75, min: 4 });
  let judged = false, seen = '';
  script.lines.slice(1).forEach((l, i, rest) => {
    const last = i === rest.length - 1, m = mood(l.who, l.mood), o = { who: l.who, shot: SHOT[l.who] || (last ? accuser : 'wide'), en: l.en, zh: l.zh };
    const c = (lay, who, d, more = {}) => ({ at: .05, lay, who, d, ...(l.word && { word: l.word.toUpperCase(), zh: l.word_zh, wordAt: .25 }), ...more });
    const face = [l.who, m, TONE[l.who]];
    if (l.who !== 'narrator' && m !== 'neutral') o.mood = { [l.who]: m };
    if (i === 0) o.music = 'trial';
    if (l.who === 'luci' && (judged || seen === 'luci')) o.shot = 'judgeClose';
    switch (l.move) {
      case 'eyes': o.cuts = [c('eyes', [[...face, 'eyes']], 1.3)]; o.s = [['whoosh', 0], ['hit1', .2]]; break;
      case 'side': o.cuts = [c('side', [face], 1.7, { mouth: 1 })]; o.s = [['whoosh', 0], ['hit2', .25]]; break;
      case 'split': o.cuts = [c('split', [['luci', 'relaxed', 'gold'], ['luci', 'angry', 'red']], 2.1, { at: 'w-.25', gap: .22 })]; o.s = [['whoosh', 'w-.3'], ['hit2', 'w0']]; break;
      case 'triple': {
        const others = [[standing, 'shock', TONE[standing]], ['kro', 'surprised', 'violet'], ['luci', 'surprised', 'red'], ['seth', 'surprised', 'teal']].filter(x => x[0] !== l.who).slice(0, 2);
        o.cuts = [c('tri', [[l.who, THING.includes(l.who) ? 'shock' : 'surprised', TONE[l.who]], ...others], 3, { at: 'e.1', gap: .75, mouth: 1, ...(l.word && { wordAt: 1.55 }) })];
        o.s = [['triple', 'e.1'], ['whoosh', 'e.05'], ['whoosh', 'e.8'], ['whoosh', 'e1.55']];
        break;
      }
      case 'guilty':
        judged = true; o.shot = 'judgeClose'; o.mood = { luci: 'angry' }; o.vt = .4;
        o.cuts = [{ at: 'w-1.15', lay: 'eyes', who: [['luci', 'angry', 'red', 'eyes']], d: .98 }, { at: 'w-.05', lay: 'full', who: [['luci', 'angry', 'red', 'bust']], d: 1.75, word: 'GUILTY!', zh: '有罪！', wordAt: .05, tail: .5, flash: 1 }];
        o.s = [['ult', 'w-1.2'], ['whoosh', 'w-1.15'], ['slash', 'w-.12'], ['gavel', 'w0']]; o.slice = 'w-.06'; o.gavel = 'w.05';
        break;
    }
    if (l.card === 'exhibit_a' || l.card === 'exhibit_b') {
      const cutEnd = o.cuts ? 1.4 : .3;
      o.shot = 'seth'; o.fx = l.card === 'exhibit_a' ? 'receipt' : 'calendar'; o.show = cutEnd; o.min = cutEnd + 4;
      o.s = [...(o.s || []), ['receipt', cutEnd]];
    }
    if (l.card === 'verdict') Object.assign(o, { shot: 'verdict', fx: 'verdict', music: 'verdict', min: 5 + 1.6 * ruling.orders.length, gavel: .4, s: [['stamp', .55]], cuts: undefined });
    if (last) Object.assign(o, { music: 'next', min: 9.5, cuts: [{ at: 'w.1', lay: 'eyes', who: [[accuser, 'hope', TONE[accuser], 'eyes']], d: 1.4 }], s: [['whoosh', 'w.05'], ['glint', 'w.4']] });
    seen = l.who;
    lines.push(o);
  });
  const card = (heading, x) => ({ heading, sub: x.heading_zh, rows: x.rows.map(({ left, right, right_zh, damning }) => ({ left, right, zh: right_zh, hot: damning })), stamp: 'From Box' });
  return {
    number: n, title: { en: ruling.title_en, zh: ruling.title_zh }, lines,
    cards: {
      receipt: card('Exhibit A', ruling.exhibits[0]), calendar: card('Exhibit B', ruling.exhibits[1]),
      verdict: { heading: 'Guilty, with a hug', sub: '有罪，附贈一個擁抱', items: ruling.orders.map(({ en, zh }) => ({ en, zh })), stamp: 'Filed to Box' },
    },
  };
}

// A quiet night: no trial, no jokes, nothing to do.
export const adjourned = ({ n, ruling }) => ({
  number: n, title: { en: 'Court Adjourned', zh: '今晚休庭' }, cards: {},
  lines: [
    { who: 'narrator', shot: 'fly', en: 'Tonight, the court stays closed.', zh: '今晚，法院不開庭。', music: 'fly', min: 13, vt: 2.2 },
    { who: 'luci', shot: 'judgeClose', mood: { luci: 'relaxed' }, en: ruling.note_en, zh: ruling.note_zh, music: 'next', min: 9 },
  ],
});
