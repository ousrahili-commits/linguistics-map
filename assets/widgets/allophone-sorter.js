import { environments, segments } from '../core.js';

// Guided data problem: minimal pairs → two boxes → verdict. config: { a, b, words: [[ipa, gloss]], phonemes: 1|2, conclusion }
const css = `
.as{display:grid;gap:14px}
.as .data{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}
.as .w{background:rgba(255,255,255,.06);border-radius:10px;padding:8px 10px}
.as .w b{font:400 20px/1.2 var(--ipa);color:#fff;display:block}
.as .w span{font-size:13px;color:#b9b6d3}
.as mark{background:none;color:#f5b335;font-weight:700}
.as mark.b2{color:#7fd1ff}
.as .stepbtn{all:unset;cursor:pointer;display:block;text-align:center;padding:12px;border-radius:14px;background:#f5b335;color:#0e0d1f;font:800 15px var(--sans)}
.as .stepbtn[disabled]{opacity:.35;pointer-events:none}
.as .out{background:var(--paper);color:var(--text);border-radius:14px;padding:14px 16px}
.as .boxes{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.as .box{border-radius:12px;padding:10px;background:#f4f1ea}
.as .box h5{margin:0 0 6px;font:400 26px var(--ipa)}
.as .box p{margin:2px 0;font-size:14.5px}
.as .verdict{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.as .verdict button{all:unset;cursor:pointer;padding:11px 16px;border-radius:999px;font:800 14.5px var(--sans);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35);color:#fff}
.as .verdict button.right{background:#13804e;box-shadow:none}.as .verdict button.wrong{background:#c23b2a;box-shadow:none}`;

export function mount(el, cfg) {
  if (!document.getElementById('as-css')) document.head.insertAdjacentHTML('beforeend', `<style id="as-css">${css}</style>`);
  const { a, b, words } = cfg;
  const mark = w => segments(w).map(s => s === a ? `<mark>${s}</mark>` : s === b ? `<mark class="b2">${s}</mark>` : s).join('');
  const r = environments(words.map(w => w[0]), a, b);
  const list = s => [...s].map(x => `[${x}]`).join(' ') || '–';
  el.insertAdjacentHTML('beforeend', `<div class="as">
<div class="data">${words.map(([w, g]) => `<div class="w"><b>[${mark(w)}]</b><span>${g}</span></div>`).join('')}</div>
<button type="button" class="stepbtn" data-step="1">Step 1 · Look for a minimal pair</button>
<div class="out" data-out="1" hidden></div>
<button type="button" class="stepbtn" data-step="2" disabled>Step 2 · Fill the two boxes</button>
<div class="out" data-out="2" hidden></div>
<div class="verdict" hidden><button type="button" data-v="1">One phoneme</button><button type="button" data-v="2">Two phonemes</button></div>
<div class="out" data-out="3" hidden></div></div>`);
  const $ = s => el.querySelector(s);
  el.addEventListener('click', e => {
    const s = e.target.closest('[data-step]'), v = e.target.closest('[data-v]');
    if (s?.dataset.step === '1') {
      $('[data-out="1"]').hidden = false;
      $('[data-out="1"]').innerHTML = r.minimalPairs.length
        ? `<b>Found: ${r.minimalPairs.map(([x, y]) => `[${x}] / [${y}]`).join(', ')}</b><br>Same place, different meaning: the two sounds contrast. That already proves two phonemes.`
        : `<b>No minimal pair.</b> No two words differ only in [${a}] vs [${b}]. So look at where each sound appears.`;
      s.disabled = true; $('[data-step="2"]').disabled = false;
    }
    if (s?.dataset.step === '2') {
      $('[data-out="2"]').hidden = false;
      $('[data-out="2"]').innerHTML = `<div class="boxes"><div class="box"><h5>[${a}]</h5><p><b>before:</b> ${list(r.a.before)}</p><p><b>after:</b> ${list(r.a.after)}</p></div><div class="box"><h5>[${b}]</h5><p><b>before:</b> ${list(r.b.before)}</p><p><b>after:</b> ${list(r.b.after)}</p></div></div><p style="margin:10px 0 0">Compare the boxes. Do the two sounds ever appear in the same place? (# = edge of the word)</p>`;
      s.disabled = true; $('.verdict').hidden = false;
    }
    if (v) {
      const ok = Number(v.dataset.v) === cfg.phonemes;
      v.classList.add(ok ? 'right' : 'wrong');
      $('[data-out="3"]').hidden = false;
      $('[data-out="3"]').innerHTML = `<b>${ok ? '✓ Right.' : '✗ Not this time.'}</b> ${cfg.conclusion}`;
    }
  });
}
