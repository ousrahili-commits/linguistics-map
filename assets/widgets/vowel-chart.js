import { vowels, describeVowel, diphthongs } from '../ipa-data.js';

const css = `
.vc svg{display:block;width:100%;max-width:520px;margin:0 auto;height:auto}
.vc .v{cursor:pointer}
.vc .v circle{fill:rgba(255,255,255,.08);stroke:rgba(255,255,255,.35);transition:fill .2s}
.vc .v text{fill:#fff;font:22px var(--serif);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.vc .v.on circle,.vc .v:hover circle{fill:var(--gold);stroke:var(--gold)}
.vc .v.on text,.vc .v:hover text{fill:var(--ink)}
.vc .lab{fill:#c9ceff;font:700 11px var(--sans);letter-spacing:.08em;text-transform:uppercase}
.vc .tabs{display:flex;gap:8px;justify-content:center;margin:10px 0 0;flex-wrap:wrap}
.vc .tabs button{all:unset;cursor:pointer;padding:8px 14px;border-radius:999px;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.3);font:600 14px var(--sans)}
.vc .tabs button[aria-pressed=true]{background:var(--gold);color:var(--ink);box-shadow:none}
.vc .glide{stroke:var(--gold);stroke-width:3;fill:none;marker-end:url(#vc-arrow);stroke-dasharray:240;stroke-dashoffset:240;animation:vcdraw .9s forwards}
@keyframes vcdraw{to{stroke-dashoffset:0}}
.vc-card{margin-top:12px;background:var(--paper);color:var(--ink);border-radius:14px;padding:14px 16px;min-height:70px}
.vc-card .s{font:34px/1 var(--serif);color:var(--blue);float:left;margin-right:14px}
.vc-card b{display:block;font-size:17px}.vc-card span{color:var(--muted);font-size:15px}`;

// Position on a trapezoid chart: x by backness, y by height (with small offsets so symbols don't collide).
const X = { front: 110, central: 255, back: 400 }, Y = { high: 70, mid: 165, low: 255 };
const nudge = { 'ɪ': [40, 18], 'iː': [-6, 0], 'ʊ': [-40, 18], 'uː': [6, 0], 'ə': [0, -22], 'ɜː': [0, 22], 'ɒ': [-10, 0], 'ɑː': [30, -30], 'ʌ': [0, -10], 'æ': [20, 0], 'e': [16, 0], 'ɔː': [0, 0] };
const pos = v => { const [dx, dy] = nudge[v.sym] || [0, 0]; const y = Y[v.height] + dy; return [X[v.backness] + dx + (v.backness === 'front' ? (y - 70) * 0.35 : 0), y]; };

export function mount(el) {
  if (!document.getElementById('vc-css')) document.head.insertAdjacentHTML('beforeend', `<style id="vc-css">${css}</style>`);
  const P = Object.fromEntries(vowels.map(v => [v.sym, pos(v)]));
  P.a = [175, 255]; P['ɔː'] = P['ɔː'];
  el.insertAdjacentHTML('beforeend', `<div class="vc">
<svg viewBox="0 0 470 300" role="img" aria-label="Vowel chart">
<defs><marker id="vc-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f2b33d"/></marker></defs>
<path d="M80 50 L430 50 L430 275 L175 275 Z" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="1.5"/>
<line x1="127" y1="165" x2="430" y2="165" stroke="rgba(255,255,255,.12)"/><line x1="255" y1="50" x2="255" y2="275" stroke="rgba(255,255,255,.12)"/>
<text class="lab" x="80" y="38">Front</text><text class="lab" x="235" y="38">Central</text><text class="lab" x="398" y="38">Back</text>
<text class="lab" x="8" y="74">High</text><text class="lab" x="8" y="169">Mid</text><text class="lab" x="8" y="262">Low</text>
<g class="glides"></g>
${vowels.map(v => `<g class="v" data-s="${v.sym}" tabindex="0" role="button" aria-label="${v.sym}: ${describeVowel(v.sym)}"><circle cx="${P[v.sym][0]}" cy="${P[v.sym][1]}" r="21"/><text x="${P[v.sym][0]}" y="${P[v.sym][1]}">${v.sym}</text></g>`).join('')}
</svg>
<div class="tabs"><button type="button" aria-pressed="true" data-mode="pure">Pure vowels</button><button type="button" aria-pressed="false" data-mode="closing">Closing diphthongs</button><button type="button" aria-pressed="false" data-mode="centring">Centring diphthongs</button></div>
<div class="vc-card" aria-live="polite"><b>Tap a vowel</b><span>Height, front/back, lips and length.</span></div></div>`);
  const card = el.querySelector('.vc-card'), g = el.querySelector('.glides');
  const pick = sym => {
    el.querySelectorAll('.v').forEach(x => x.classList.toggle('on', x.dataset.s === sym));
    const v = vowels.find(x => x.sym === sym);
    card.innerHTML = `<div class="s">[${sym}]</div><b>${describeVowel(sym)}</b><span>as in <i>${v.example}</i>${sym === 'ə' ? ' · schwa: never stressed' : ''}</span>`;
  };
  el.addEventListener('click', e => { const v = e.target.closest('.v'); if (v) pick(v.dataset.s); });
  el.addEventListener('keydown', e => { const v = e.target.closest('.v'); if (v && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(v.dataset.s); } });
  el.querySelector('.tabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    el.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    g.innerHTML = '';
    if (b.dataset.mode === 'pure') { card.innerHTML = '<b>Tap a vowel</b><span>Height, front/back, lips and length.</span>'; return; }
    const ds = diphthongs.filter(d => d.type === b.dataset.mode);
    g.innerHTML = ds.map(d => { const [x1, y1] = P[d.from], [x2, y2] = P[d.to]; return `<path class="glide" d="M${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 30} ${x2} ${y2}"/>`; }).join('');
    card.innerHTML = `<b>${b.dataset.mode === 'closing' ? 'Closing: the tongue glides up to [ɪ] or [ʊ]' : 'Centring: the tongue glides to the middle, [ə]'}</b><span>${ds.map(d => `[${d.sym}] ${d.example}`).join(' · ')}</span>`;
  });
}
