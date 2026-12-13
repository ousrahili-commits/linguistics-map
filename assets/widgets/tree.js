import { parseBrackets } from '../core.js';

// Draws labelled-bracket trees (words or sentences) and grows them level by level.
// config: { trees: [{ b: '[A un [A [V lock] able]]', title?, cap? }], prompt? }
const css = `
.tr{display:grid;gap:12px}
.tr .tabs{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
.tr .tabs button{all:unset;cursor:pointer;padding:8px 14px;border-radius:999px;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.3);font:700 13.5px var(--sans)}
.tr .tabs button[aria-pressed=true]{background:#f5b335;color:#0e0d1f;box-shadow:none}
.tr .svgwrap{overflow-x:auto;-webkit-overflow-scrolling:touch}
.tr svg{display:block;margin:0 auto}
.tr .lab{font:800 14px var(--sans);fill:#f5b335}
.tr .word{font:400 18px var(--ipa);fill:#fff}
.tr line{stroke:rgba(255,255,255,.45);stroke-width:1.6}
.tr .g{opacity:0;animation:trin .5s cubic-bezier(.2,.75,.2,1) forwards}
@keyframes trin{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
.tr .cap{background:var(--paper);color:var(--text);border-radius:14px;padding:12px 16px;font-size:15.5px}
.tr .br{font:15px/1.5 var(--ipa);color:#dcd9ee;text-align:center;word-break:break-word}
.tr .again{all:unset;cursor:pointer;justify-self:center;font:700 13px var(--sans);color:#b9b6d3}
@media (prefers-reduced-motion:reduce){.tr .g{animation:none;opacity:1}}`;

function layout(t) {
  const leaves = [], nodes = [], edges = [];
  const depthOf = n => typeof n === 'string' ? 0 : 1 + Math.max(...n.children.map(depthOf));
  const D = depthOf(t);
  const walk = (n, d) => {
    if (typeof n === 'string') { const x = leaves.reduce((s, l) => s + l.w, 0); const w = Math.max(54, n.length * 11 + 22); const leaf = { word: n, x: x + w / 2, y: D, w, d }; leaves.push(leaf); return leaf; }
    const kids = n.children.map(c => walk(c, d + 1));
    const me = { label: n.label, x: kids.reduce((s, k) => s + k.x, 0) / kids.length, y: d, d };
    kids.forEach(k => edges.push({ a: me, b: k }));
    nodes.push(me); return me;
  };
  walk(t, 0);
  return { leaves, nodes, edges, D, W: leaves.reduce((s, l) => s + l.w, 0) };
}

function svgFor(b) {
  const t = parseBrackets(b), L = layout(t), dy = 58, pad = 18;
  const Y = y => pad + 14 + y * dy, delay = d => `animation-delay:${(d * 0.18).toFixed(2)}s`;
  const lines = L.edges.map(e => `<g class="g" style="${delay(e.b.d)}"><line x1="${e.a.x}" y1="${Y(e.a.y) + 8}" x2="${e.b.x}" y2="${Y(e.b.y) - (e.b.word ? 16 : 14)}"/></g>`).join('');
  const labs = L.nodes.map(n => `<g class="g" style="${delay(n.d)}"><text class="lab" x="${n.x}" y="${Y(n.y)}" text-anchor="middle">${n.label}</text></g>`).join('');
  const words = L.leaves.map(l => `<g class="g" style="${delay(l.d)}"><text class="word" x="${l.x}" y="${Y(l.y) + 2}" text-anchor="middle">${l.word}</text></g>`).join('');
  return `<svg width="${L.W}" height="${Y(L.D) + pad}" viewBox="0 0 ${L.W} ${Y(L.D) + pad}" role="img" aria-label="Tree diagram: ${b}">${lines}${labs}${words}</svg>`;
}

export function mount(el, cfg) {
  if (!document.getElementById('tr-css')) document.head.insertAdjacentHTML('beforeend', `<style id="tr-css">${css}</style>`);
  const box = document.createElement('div'); box.className = 'tr'; el.append(box);
  let cur = 0;
  const show = i => {
    cur = i; const t = cfg.trees[i];
    box.innerHTML = `${cfg.trees.length > 1 ? `<div class="tabs">${cfg.trees.map((x, j) => `<button type="button" data-i="${j}" aria-pressed="${j === i}">${x.title || `Tree ${j + 1}`}</button>`).join('')}</div>` : ''}
<div class="svgwrap">${svgFor(t.b)}</div>
<div class="br">${t.b}</div>
${t.cap ? `<div class="cap">${t.cap}</div>` : ''}
<button type="button" class="again">↻ Grow it again</button>`;
  };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; show(b.dataset.i !== undefined ? Number(b.dataset.i) : cur); });
  show(0);
}
