import { consonants, describe } from '../ipa-data.js';

// A stylized cut-away of the head (lips on the left). Tap a sound: lips, tongue, velum and vocal folds move.
const css = `
.m2{display:grid;gap:14px}
.m2 svg{width:100%;max-width:460px;margin:0 auto;display:block}
.m2 .organ{transition:stroke .3s,fill .3s,opacity .3s}
.m2 .hl{stroke:#f5b335!important;stroke-width:4!important}
.m2 .fillhl{fill:rgba(245,179,53,.28)!important}
.m2 .lab{font:700 10.5px var(--sans);fill:#f3efe6;opacity:0;transition:opacity .3s;pointer-events:none}
.m2.labels .lab{opacity:1}
.m2 .air{fill:none;stroke:#7fd1ff;stroke-width:3;stroke-linecap:round;stroke-dasharray:4 9;opacity:0;transition:opacity .3s}
.m2 .air.on{opacity:.95;animation:m2air .9s linear infinite}
@keyframes m2air{to{stroke-dashoffset:-26}}
.m2 .folds.vib{animation:m2vib .09s linear infinite}
@keyframes m2vib{50%{transform:translateY(1.5px)}}
.m2 .row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.m2 .row button{all:unset;cursor:pointer;min-width:34px;text-align:center;padding:7px 9px;border-radius:10px;background:rgba(255,255,255,.07);color:#fff;font:20px/1 var(--ipa)}
.m2 .row button.org{font:700 13px var(--sans);padding:8px 12px;border-radius:999px}
.m2 .row button[aria-pressed=true]{background:#f5b335;color:#0e0d1f}
.m2 .row button.ar{color:#ffd88a}
.m2 .tog{all:unset;cursor:pointer;justify-self:center;font:700 13px var(--sans);color:#b9b6d3;padding:6px 12px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
.m2 .card2{background:var(--paper);color:var(--text);border-radius:14px;padding:14px 16px;min-height:70px}
.m2 .card2 .s{font:34px/1 var(--ipa);color:var(--blue);float:left;margin-right:14px}
.m2 .card2 b{display:block;font-size:17px}.m2 .card2 span{color:var(--muted);font-size:15px}
@media (prefers-reduced-motion:reduce){.m2 .air.on,.m2 .folds.vib{animation:none}}`;

// Catmull-Rom spline through points -> closed smooth path.
const smooth = pts => {
  const n = pts.length, P = i => pts[(i + n) % n];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + 'Z';
};
const REST = { tip: [66, 172], blade: [84, 166], front: [112, 160], back: [150, 164], root: [176, 198] };
const FIXED = [[178, 234], [150, 242], [92, 216], [70, 186]];
const STOP = {
  interdental: { tip: [50, 156], blade: [70, 158] },
  alveolar: { tip: [70, 124], blade: [88, 136], front: [112, 150] },
  'post-alveolar': { tip: [72, 140], blade: [88, 122], front: [112, 138] },
  palatal: { tip: [70, 164], blade: [88, 132], front: [112, 110], back: [148, 150] },
  velar: { front: [116, 148], back: [152, 108] },
  'labio-velar': { front: [116, 150], back: [152, 108] },
  uvular: { front: [118, 156], back: [176, 124] },
  pharyngeal: { back: [156, 176], root: [196, 196] },
};
const LIPS = { bilabial: -17, labiodental: -11 };

export function pose(sym) {
  const c = consonants.find(x => x.sym === sym);
  const t = { ...REST }; let lip = 0, lipX = 0;
  if (!c) return { tongue: t, lip, lipX, nasal: false, voiced: false, manner: 'rest' };
  const gap = c.manner === 'stop' || c.manner === 'affricate' ? 0 : c.manner === 'fricative' ? 5 : 11;
  const tp = STOP[c.place];
  if (tp) for (const [k, [x, y]] of Object.entries(tp)) t[k] = [x, k === 'root' ? y : y + (k === 'tip' && c.place === 'interdental' ? 0 : gap)];
  if (c.place === 'interdental' && gap) t.tip = [50, 160];
  if (LIPS[c.place] !== undefined) { lip = LIPS[c.place] + (c.manner === 'stop' ? 0 : 4); lipX = c.place === 'labiodental' ? 9 : 0; }
  if (c.place === 'labio-velar') lip = -9;
  return { tongue: t, lip, lipX, nasal: c.nasal, voiced: c.voice === 'voiced', manner: c.manner };
}

const ORGANS = [
  ['lips', 'Lips', 'active'], ['teeth', 'Teeth', 'passive'], ['ridge', 'Alveolar ridge', 'passive'], ['palate', 'Hard palate', 'passive'],
  ['velum', 'Velum (soft palate)', 'passive'], ['uvula', 'Uvula', 'passive'], ['tongue', 'Tongue', 'active'], ['pharynx', 'Pharynx', 'passive'],
  ['epiglottis', 'Epiglottis', 'active'], ['larynx', 'Larynx · vocal folds · glottis', 'active'], ['nasal', 'Nasal cavity', ''], ['oral', 'Oral cavity', ''],
];

export function mount(el, cfg = {}) {
  if (!document.getElementById('m2-css')) document.head.insertAdjacentHTML('beforeend', `<style id="m2-css">${css}</style>`);
  const list = consonants.filter(c => !cfg.sounds || cfg.sounds.includes(c.sym));
  const organMode = cfg.mode === 'organs';
  el.insertAdjacentHTML('beforeend', `<div class="m2${organMode ? ' labels' : ''}">
<svg viewBox="8 70 266 212" role="img" aria-label="Cut-away diagram of the mouth and throat">
<path d="M34 112 Q58 92 104 90 L186 96 Q202 102 200 120 L176 112 L150 104 Q120 100 78 116 Q60 120 52 130 L40 124 Z" class="organ" data-o="nasal" fill="rgba(255,255,255,.06)" stroke="none"/>
<path d="M60 128 C80 160 140 150 176 126 L198 128 L200 236 L180 240 Q120 230 70 196 Z" class="organ" data-o="oral" fill="rgba(255,255,255,0)" stroke="none"/>
<path d="M22 70 L22 96 Q18 104 28 110 L36 112" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
<path d="M32 196 Q30 214 48 222 Q80 232 96 250 L100 280" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
<path class="organ" data-o="ridge" d="M52 131 C58 126 64 117 76 116" fill="none" stroke="#e9a58a" stroke-width="3"/>
<path class="organ" data-o="palate" d="M76 116 S122 100 150 104" fill="none" stroke="#e9a58a" stroke-width="3"/>
<path class="organ velum" data-o="velum" d="M150 104 Q178 106 196 122" fill="none" stroke="#e9a58a" stroke-width="5" stroke-linecap="round"/>
<circle class="organ uvula" data-o="uvula" cx="194" cy="124" r="4" fill="#e9a58a"/>
<path class="organ" data-o="pharynx" d="M201 100 L207 252" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3"/>
<path class="organ" data-o="epiglottis" d="M176 222 Q184 202 196 206" fill="none" stroke="#e9a58a" stroke-width="3"/>
<g class="organ folds" data-o="larynx"><path d="M184 262 L198 262 M184 268 L198 268" stroke="#e9a58a" stroke-width="3"/></g>
<path class="organ" data-o="teeth" d="M50 132 L60 132 L58 150 L52 150 Z M52 164 L60 164 L60 180 L54 180 Z" fill="#f3efe6" stroke="rgba(0,0,0,.2)"/>
<path class="organ" data-o="lips" d="M44 126 Q24 130 26 142 Q30 150 48 148 Z" fill="#d9776a" stroke="#d9776a"/>
<g class="lower"><path class="organ" data-o="lips" d="M48 164 Q28 164 28 178 Q32 190 50 186 Z" fill="#d9776a" stroke="#d9776a"/></g>
<path class="organ tongue" data-o="tongue" d="" fill="#e98f86" stroke="#c76a62" stroke-width="1.5"/>
<path class="air oral" d="M191 258 L197 142 Q176 120 140 119 Q92 122 62 140 L18 140"/>
<path class="air nas" d="M191 258 L195 140 L190 104 Q140 94 80 100 L22 104"/>
<text class="lab" x="10" y="138">lips</text><text class="lab" x="62" y="158">teeth</text><text class="lab" x="40" y="122">ridge</text>
<text class="lab" x="86" y="132">hard palate</text><text class="lab" x="150" y="96">velum</text><text class="lab" x="170" y="142">uvula</text>
<text class="lab" x="104" y="190">tongue</text><text class="lab" x="212" y="160">pharynx</text><text class="lab" x="212" y="214">epiglottis</text>
<text class="lab" x="140" y="276">larynx · folds</text><text class="lab" x="64" y="88">nasal cavity</text>
</svg>
${organMode
  ? `<div class="row">${ORGANS.map(([k, n, t]) => `<button type="button" class="org" data-org="${k}" aria-pressed="false">${n}</button>`).join('')}</div>`
  : `<div class="row">${list.map(c => `<button type="button" data-s="${c.sym}" class="${c.english ? '' : 'ar'}" aria-pressed="false" aria-label="${c.sym}: ${describe(c.sym)}">${c.sym}</button>`).join('')}</div>`}
<button type="button" class="tog">${organMode ? 'Hide names' : 'Show names of the organs'}</button>
<div class="card2" aria-live="polite"><b>${organMode ? 'Tap an organ' : 'Tap a sound'}</b><span>${organMode ? 'It lights up in the diagram. Active = it moves; passive = it stays still.' : 'Watch the lips, tongue, velum and vocal folds.'}</span></div>
</div>`);
  const root = el.querySelector('.m2'), svg = root.querySelector('svg');
  const tongue = svg.querySelector('.tongue'), lower = svg.querySelector('.lower');
  const velum = svg.querySelector('.velum'), uvula = svg.querySelector('.uvula'), folds = svg.querySelector('.folds');
  const airO = svg.querySelector('.air.oral'), airN = svg.querySelector('.air.nas');
  const card = root.querySelector('.card2');
  let cur = { ...REST }, raf = 0;
  const draw = t => tongue.setAttribute('d', smooth([t.root, t.back, t.front, t.blade, t.tip, FIXED[3], FIXED[2], FIXED[1], FIXED[0]]));
  draw(cur);
  const animateTo = target => {
    cancelAnimationFrame(raf);
    const from = JSON.parse(JSON.stringify(cur)), t0 = performance.now(), dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 420;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      for (const key of Object.keys(target)) cur[key] = [from[key][0] + (target[key][0] - from[key][0]) * e, from[key][1] + (target[key][1] - from[key][1]) * e];
      draw(cur);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const setSound = sym => {
    const p = pose(sym);
    animateTo(p.tongue);
    lower.style.transition = 'transform .42s cubic-bezier(.2,.75,.2,1)';
    lower.style.transform = `translate(${p.lipX}px,${p.lip}px)`;
    velum.setAttribute('d', p.nasal ? 'M150 104 Q170 118 172 146' : 'M150 104 Q178 106 196 122');
    uvula.setAttribute('cx', p.nasal ? 172 : 194); uvula.setAttribute('cy', p.nasal ? 150 : 124);
    folds.classList.toggle('vib', p.voiced);
    const blocked = p.manner === 'stop' || p.manner === 'affricate';
    airN.classList.toggle('on', p.nasal);
    airO.classList.toggle('on', !p.nasal && !(blocked && sym !== 'ʔ'));
    if (blocked && !p.nasal) { airO.classList.remove('on'); setTimeout(() => airO.classList.add('on'), 650); setTimeout(() => airO.classList.remove('on'), 1250); }
    const c = consonants.find(x => x.sym === sym);
    card.innerHTML = `<div class="s">[${sym}]</div><b>${describe(sym)}</b><span>as in <i>${c.example}</i> · ${p.voiced ? 'vocal folds vibrate' : 'vocal folds apart, no buzz'} · ${p.nasal ? 'velum down: air through the nose' : 'velum up: air through the mouth'}</span>`;
  };
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.classList.contains('tog')) { root.classList.toggle('labels'); b.textContent = root.classList.contains('labels') ? 'Hide names' : 'Show names of the organs'; return; }
    root.querySelectorAll('.row button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (b.dataset.s) setSound(b.dataset.s);
    if (b.dataset.org) {
      const o = ORGANS.find(x => x[0] === b.dataset.org);
      svg.querySelectorAll('.organ').forEach(n => { n.classList.remove('hl', 'fillhl'); });
      svg.querySelectorAll(`[data-o="${o[0]}"]`).forEach(n => n.classList.add(o[0] === 'nasal' || o[0] === 'oral' ? 'fillhl' : 'hl'));
      card.innerHTML = `<b>${o[1]}</b><span>${o[2] ? `${o[2] === 'active' ? 'Active articulator: it moves' : 'Passive articulator: it stays still, the active ones move towards it'}` : 'A cavity: the space the air passes through'}</span>`;
    }
  });
  el.setSound = setSound;
}
