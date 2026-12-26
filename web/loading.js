// Something to look at while the courtroom loads: the court's seal, a sleeping eye that opens as the loading bar fills.
const NS = 'http://www.w3.org/2000/svg', INK = '#14020a', GOLD = '#e0a03a';
const s = (tag, o = {}, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in o) e.setAttribute(k, o[k]); e.append(...kids); return e; };
const css = `
#seal{position:fixed;left:0;right:0;top:0;bottom:calc(250px + min(5.6vw,80px) + min(3.6vw,51px));transition:opacity .9s}#seal.gone{opacity:0;pointer-events:none}#seal svg{width:100%;height:100%;overflow:visible}
#seal .rays{animation:turn 90s linear infinite;transform-origin:400px 330px}#seal .glow{animation:breathe 3.2s ease-in-out infinite alternate}#seal .halo{animation:float 3.2s ease-in-out infinite alternate}
#seal .spark{opacity:0;animation:rise 5s linear infinite}#wait{margin-top:20px;font-size:17px;color:#ffd37a}#wait+#load{margin-top:8px}
@keyframes turn{to{transform:rotate(360deg)}}@keyframes breathe{from{opacity:.65}}@keyframes float{from{transform:translateY(-9px)}}@keyframes rise{0%{opacity:0}15%{opacity:1}100%{opacity:0;transform:translate(26px,-330px)}}
`;
const X = 400, Y = 330, WAIT = [['Heating the lava', '岩漿加熱中'], ['Seating the witnesses', '證人入座中'], ['Waking the judge', '正在叫醒法官']];
const both = (d, o) => s('g', o, s('path', { d }), s('path', { d, transform: `matrix(-1 0 0 1 ${2 * X} 0)` }));
const lid = open => `M${X - 150} ${Y}Q${X} ${Y - 150 * open} ${X + 150} ${Y}Q${X} ${Y + 150 * open} ${X - 150} ${Y}Z`;
const stop = (offset, color, op = 1) => s('stop', { offset, 'stop-color': color, 'stop-opacity': op });
const rays = Array.from({ length: 16 }, (_, i) => { const p = a => `${X + 2600 * Math.cos(a)} ${Y + 2600 * Math.sin(a)}`, a = i * Math.PI / 8; return `M${X} ${Y}L${p(a)}L${p(a + Math.PI / 16)}Z`; }).join('');
const shape = s('path', { d: lid(.03) }), edge = s('path', { d: lid(.03), fill: 'none', stroke: GOLD, 'stroke-width': 9, 'stroke-linejoin': 'round' });
const wait = document.createElement('p'); wait.id = 'wait';
const art = s('svg', { viewBox: '0 0 800 525', preserveAspectRatio: 'xMidYMid meet' },
  s('defs', {}, s('radialGradient', { id: 'heat' }, stop(0, '#ff6a2a'), stop(.35, '#c2142c', .85), stop(1, '#4a0716', 0)), s('radialGradient', { id: 'iris' }, stop(.2, '#ff8a3a'), stop(1, '#d4102f')), s('clipPath', { id: 'lids' }, shape)),
  s('g', { class: 'rays' }, s('path', { d: rays, fill: '#7d0d2a', opacity: .34 })),
  s('circle', { class: 'glow', cx: X, cy: Y, r: 330, fill: 'url(#heat)' }),
  // Broken rock on both sides, then the horns, then the seal itself.
  both('M-700 900V420L-560 250-470 400-350 190-250 380-150 280-60 440 20 340 90 480 170 430 250 620V900Z', { fill: '#2a0512' }),
  both('M-700 900V560L-420 450-250 560-90 470 40 590 130 540 230 680V900Z', { fill: INK }),
  both('M352 236C270 226 190 170 196 34 214 116 268 156 372 168Z', { fill: INK, stroke: GOLD, 'stroke-width': 8, 'stroke-linejoin': 'round' }),
  both('M236 118L262 100M262 146L284 126M294 168L312 144', { stroke: GOLD, 'stroke-width': 6, 'stroke-linecap': 'round' }),
  s('circle', { cx: X, cy: Y, r: 178, fill: INK, stroke: GOLD, 'stroke-width': 10 }), s('circle', { cx: X, cy: Y, r: 160, fill: 'none', stroke: '#7a0a14', 'stroke-width': 5 }),
  s('g', { class: 'halo' }, s('ellipse', { cx: X, cy: 112, rx: 92, ry: 21, fill: 'none', stroke: '#ffd37a', 'stroke-width': 24, opacity: .22 }), s('ellipse', { cx: X, cy: 112, rx: 92, ry: 21, fill: 'none', stroke: '#fff0c0', 'stroke-width': 9 })),
  s('g', { 'clip-path': 'url(#lids)' }, s('rect', { x: X - 160, y: Y - 90, width: 320, height: 180, fill: '#fff0d6' }), s('circle', { cx: X, cy: Y, r: 62, fill: 'url(#iris)', stroke: INK, 'stroke-width': 8 }), s('ellipse', { cx: X, cy: Y, rx: 13, ry: 50, fill: INK }), s('circle', { cx: X + 24, cy: Y - 25, r: 10, fill: '#fff' })),
  edge, both(`M${X - 142} ${Y + 14}L${X - 158} ${Y + 40}M${X - 104} ${Y + 40}L${X - 114} ${Y + 68}M${X - 56} ${Y + 62}L${X - 60} ${Y + 92}`, { stroke: GOLD, 'stroke-width': 7, 'stroke-linecap': 'round' }),
  ...Array.from({ length: 14 }, (_, i) => s('circle', { class: 'spark', cx: 40 + i * 197 % 740, cy: 430 + i * 53 % 130, r: 2 + i % 3, fill: i % 2 ? '#ffb347' : '#ff6a2a', style: `animation-delay:${-i * .7}s` })));
const seal = document.createElement('div'); seal.id = 'seal'; seal.setAttribute('aria-hidden', 'true'); seal.append(art);
const style = document.createElement('style'); style.textContent = css; document.head.append(style); document.querySelector('#stage').after(seal);

const load = document.querySelector('#load'), bar = load.querySelector('i'); load.before(wait); let open = .03, busy = false;
const move = () => {
  const to = load.hidden ? 1 : .03 + (parseFloat(bar.style.width) || 0) / 100 * .85; open += (to - open) * .08;
  shape.setAttribute('d', lid(open)); edge.setAttribute('d', lid(open)); busy = Math.abs(to - open) > .004 && seal.isConnected; if (busy) requestAnimationFrame(move);
};
const look = () => {
  wait.textContent = WAIT[Math.min(2, Math.floor((parseFloat(bar.style.width) || 0) / 34))].join(' ');
  if (!busy) { busy = true; requestAnimationFrame(move); }
  if (load.hidden) { watch.disconnect(); wait.remove(); seal.classList.add('gone'); setTimeout(() => seal.remove(), 1000); }
};
const watch = new MutationObserver(look); watch.observe(load, { attributes: true, subtree: true }); look();
