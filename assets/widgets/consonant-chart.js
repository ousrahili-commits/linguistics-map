import { consonants, describe } from '../ipa-data.js';

const css = `
.cc-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 -6px;padding:0 6px 6px}
.cc{border-collapse:separate;border-spacing:4px;min-width:640px;background:none;font-size:13px}
.cc th{background:none;color:#c9ceff;font:700 11px/1.2 var(--sans);letter-spacing:.06em;text-transform:uppercase;padding:4px;text-align:center;border:0}
.cc th[scope=row]{text-align:right;white-space:nowrap}
.cc td{padding:0;border:0;background:rgba(255,255,255,.05);border-radius:10px;text-align:center;min-width:64px;white-space:nowrap}
.cc button{all:unset;cursor:pointer;font:20px/1 var(--serif);color:#fff;padding:9px 6px;border-radius:9px;min-width:22px;display:inline-block}
.cc button:hover,.cc button[aria-pressed=true]{background:var(--gold);color:var(--ink)}
.cc button:focus-visible{outline:2px solid var(--gold)}
.cc button.ar{color:#ffd88a}
.cc-card{margin-top:14px;background:var(--paper);color:var(--ink);border-radius:14px;padding:14px 16px;min-height:74px}
.cc-card .s{font:34px/1 var(--serif);color:var(--blue);float:left;margin-right:14px}
.cc-card b{display:block;font-size:17px}
.cc-card span{color:var(--muted);font-size:15px}
.cc-legend{margin-top:8px;font-size:13px;color:#c9ceff;text-align:center}`;

const cols = ['bilabial', 'labiodental', 'interdental', 'alveolar', 'post-alveolar', 'palatal', 'velar', 'uvular', 'pharyngeal', 'glottal'];
const rows = [['stop', false, 'Stop (oral)'], ['stop', true, 'Stop (nasal)'], ['fricative', false, 'Fricative'], ['affricate', false, 'Affricate'], ['liquid', false, 'Liquid'], ['glide', false, 'Glide']];

export function mount(el, cfg = {}) {
  if (!document.getElementById('cc-css')) document.head.insertAdjacentHTML('beforeend', `<style id="cc-css">${css}</style>`);
  const list = consonants.filter(c => cfg.withArabic !== false || c.english);
  const cell = (manner, nasal, place) => list
    .filter(c => c.manner === manner && c.nasal === nasal && (c.place === place || (place === 'velar' && c.place === 'labio-velar')))
    .sort((a, b) => (a.voice === 'voiceless' ? -1 : 1) - (b.voice === 'voiceless' ? -1 : 1))
    .map(c => `<button type="button" data-s="${c.sym}" class="${c.english ? '' : 'ar'}" aria-pressed="false" aria-label="${c.sym}: ${describe(c.sym)}">${c.sym}</button>`).join('');
  el.insertAdjacentHTML('beforeend', `
<div class="cc-wrap"><table class="cc"><thead><tr><th></th>${cols.map(p => `<th scope="col">${p.replace('-', '-<br>')}</th>`).join('')}</tr></thead>
<tbody>${rows.map(([m, n, label]) => `<tr><th scope="row">${label}</th>${cols.map(p => `<td>${cell(m, n, p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<div class="cc-legend">In each box: voiceless first, voiced second · gold = Arabic or extra sounds · [w] is labio-velar (lips + velum) · swipe the chart sideways</div>
<div class="cc-card" aria-live="polite"><b>Tap a sound</b><span>You get its full description, the way your professor writes it.</span></div>`);
  const card = el.querySelector('.cc-card');
  el.querySelector('.cc').addEventListener('click', e => {
    const b = e.target.closest('button[data-s]'); if (!b) return;
    el.querySelectorAll('.cc button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const c = consonants.find(x => x.sym === b.dataset.s);
    card.innerHTML = `<div class="s">[${c.sym}]</div><b>${describe(c.sym)}</b><span>as in <i>${c.example}</i>${c.note ? ` · ${c.note}` : ''}${c.place === 'labio-velar' ? ' · two places: lips round + back of tongue to velum' : ''}</span>`;
    el.dispatchEvent(new CustomEvent('sound', { detail: c.sym, bubbles: true }));
  });
}
