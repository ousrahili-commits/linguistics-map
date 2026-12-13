// Build a rule A → B / C _ D from chips. config: { tasks: [{ say, slots: { in: [...], out: [...], env: [...] }, answer: { in, out, env }, why }] }
const css = `
.rb{display:grid;gap:12px}
.rb .say{background:var(--paper);color:var(--text);border-radius:14px;padding:14px 16px;font-size:16px}
.rb .rule{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font:400 24px var(--ipa);color:#fff;min-height:48px}
.rb .slot{min-width:64px;padding:6px 10px;border-radius:10px;border:1.5px dashed rgba(255,255,255,.4);text-align:center}
.rb .slot.f{border-style:solid;border-color:#f5b335}
.rb .lbl{font:800 11px var(--sans);letter-spacing:.12em;color:#b9b6d3;text-transform:uppercase;margin:4px 0}
.rb .chips{display:flex;flex-wrap:wrap;gap:6px}
.rb .chips button{all:unset;cursor:pointer;padding:7px 12px;border-radius:10px;background:rgba(255,255,255,.08);color:#fff;font:19px/1.2 var(--ipa)}
.rb .chips button[aria-pressed=true]{background:#f5b335;color:#0e0d1f}
.rb .go{all:unset;cursor:pointer;text-align:center;padding:12px;border-radius:14px;background:#f5b335;color:#0e0d1f;font:800 15px var(--sans)}
.rb .res{border-radius:14px;padding:12px 14px;font-size:15.5px}
.rb .res.ok{background:rgba(19,128,78,.35)}.rb .res.no{background:rgba(194,59,42,.35)}
.rb .nav{display:flex;justify-content:space-between;align-items:center;color:#b9b6d3;font:700 13px var(--sans)}
.rb .nav button{all:unset;cursor:pointer;color:#f5b335}`;

export function mount(el, cfg) {
  if (!document.getElementById('rb-css')) document.head.insertAdjacentHTML('beforeend', `<style id="rb-css">${css}</style>`);
  let i = 0;
  const box = document.createElement('div'); box.className = 'rb'; el.append(box);
  const render = () => {
    const t = cfg.tasks[i], pick = { in: null, out: null, env: null };
    const chips = k => `<div class="lbl">${{ in: 'Input', out: 'Output', env: 'Environment' }[k]}</div><div class="chips" data-k="${k}">${t.slots[k].map(c => `<button type="button" aria-pressed="false">${c}</button>`).join('')}</div>`;
    box.innerHTML = `<div class="nav"><span>Rule ${i + 1} of ${cfg.tasks.length}</span>${cfg.tasks.length > 1 ? '<button type="button" data-next>Next rule →</button>' : ''}</div>
<div class="say">${t.say}</div>
<div class="rule"><span class="slot" data-s="in">?</span>→<span class="slot" data-s="out">?</span>/<span class="slot" data-s="env">?</span></div>
${chips('in')}${chips('out')}${chips('env')}
<button type="button" class="go">Check my rule</button><div class="res" hidden></div>`;
    box.querySelectorAll('.chips').forEach(c => c.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      c.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      pick[c.dataset.k] = b.textContent;
      const s = box.querySelector(`[data-s="${c.dataset.k}"]`); s.textContent = b.textContent; s.classList.add('f');
    }));
    box.querySelector('.go').onclick = () => {
      const res = box.querySelector('.res'); res.hidden = false;
      const ok = ['in', 'out', 'env'].every(k => pick[k] === t.answer[k]);
      res.className = `res ${ok ? 'ok' : 'no'}`;
      res.innerHTML = ok ? `<b>✓ Correct.</b> ${t.why}` : `<b>Not yet.</b> ${['in', 'out', 'env'].filter(k => pick[k] !== t.answer[k]).map(k => ({ in: 'the input', out: 'the output', env: 'the environment' }[k])).join(', ')} ${pick.in && pick.out && pick.env ? 'is wrong' : 'is missing'}. Remember: basic form on the left, what it becomes on the right, where it happens after the slash.`;
    };
    box.querySelector('[data-next]')?.addEventListener('click', () => { i = (i + 1) % cfg.tasks.length; render(); });
  };
  render();
}
