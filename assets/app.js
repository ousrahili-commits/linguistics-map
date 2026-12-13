import { createStore, gradeQuiz } from './core.js';

let storage = null;
try { storage = window.localStorage; } catch { storage = null; }
const store = createStore(storage);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.body.dataset.root || '';

/* Quizzes: instant feedback per question, lesson marked done at 50 % or more. */
for (const form of $$('form.quiz')) {
  const id = form.dataset.quiz;
  const sets = $$('fieldset', form);
  const picks = new Array(sets.length).fill(null);
  const scoreEl = form.querySelector('.score');
  sets.forEach((fs, i) => {
    const answer = Number(fs.dataset.answer);
    fs.addEventListener('change', e => {
      if (picks[i] !== null) return; // first answer counts
      const pick = Number(e.target.value);
      picks[i] = pick;
      $$('label', fs).forEach((lab, j) => {
        lab.querySelector('input').disabled = true;
        if (j === answer) lab.classList.add('right');
        else if (j === pick) lab.classList.add('wrong');
      });
      const why = fs.querySelector('.why');
      why.hidden = false;
      why.insertAdjacentText('afterbegin', pick === answer ? '✓ Right. ' : '✗ Not quite. ');
      if (picks.every(p => p !== null)) {
        const r = gradeQuiz(sets.map(s => ({ answer: Number(s.dataset.answer) })), picks);
        store.quizScore(id, r.score);
        const pass = r.score / r.total >= 0.5;
        if (pass) store.markDone(id);
        scoreEl.textContent = `${r.score} / ${r.total}. ${pass ? 'Lesson marked as done ✓' : 'Less than half: in the exam that exercise would score 0. Read the lesson again and retry.'}`;
        if (!pass) {
          const again = document.createElement('button');
          again.type = 'button'; again.className = 'btn ghost'; again.textContent = 'Try again';
          again.onclick = () => location.reload();
          scoreEl.after(again);
        }
      }
    });
  });
}

/* Home: progress meters, per-part counts, done marks, countdown. */
const lessonLinks = $$('[data-lesson]');
if (lessonLinks.length || document.querySelector('[data-total-meter]')) {
  let done = 0, total = 0;
  for (const sec of $$('section[id^="part-"]')) {
    const n = sec.id.slice(5);
    const ids = $$('.lessonlist li', sec).length;
    const doneHere = $$('[data-lesson]', sec).filter(a => store.get(a.dataset.lesson).done).length;
    done += doneHere; total += ids;
    const c = document.querySelector(`[data-part-count="${n}"]`);
    if (c) c.textContent = `${doneHere}/${ids}`;
    const row = document.querySelector(`.part[data-part="${n}"]`);
    if (row && doneHere) row.classList.add(doneHere === ids ? 'done' : 'started');
  }
  for (const m of $$('[data-done]')) m.hidden = !store.get(m.dataset.done).done;
  const meter = document.querySelector('[data-total-meter]');
  if (meter && total) requestAnimationFrame(() => { meter.style.width = `${Math.round(done / total * 100)}%`; });
  const tt = document.querySelector('[data-total-text]');
  if (tt) tt.textContent = `${done} of ${total} lessons done`;
}
const cd = document.querySelector('[data-countdown]');
if (cd) {
  const days = Math.ceil((new Date(cd.dataset.countdown + 'T08:00:00') - new Date()) / 864e5);
  cd.textContent = days > 0 ? `Exam · 28 Dec · ${days} day${days === 1 ? '' : 's'} left` : days === 0 ? 'Exam is today. You got this.' : 'Exam done';
}

/* Video facade: load the privacy-enhanced player only on tap. */
for (const b of $$('button[data-yt]')) {
  b.addEventListener('click', () => {
    const f = document.createElement('div');
    f.className = 'frame';
    f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0" title="${b.getAttribute('aria-label')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    b.replaceWith(f);
  });
}

/* Reveal on scroll (CSS turns this off under reduced motion). */
const reveals = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  reveals.forEach(el => io.observe(el));
} else reveals.forEach(el => el.classList.add('in'));

/* Interactive widgets: each lives in assets/widgets/<name>.js and exports mount(el, config). */
const widgets = $$('[data-widget]');
if (widgets.length) {
  const load = async el => {
    try {
      const mod = await import(`${root}assets/widgets/${el.dataset.widget}.js`);
      mod.mount(el, el.dataset.config ? JSON.parse(el.dataset.config) : {});
    } catch (err) {
      el.insertAdjacentHTML('beforeend', '<p style="text-align:center;color:#d6d4e6">This part could not load. The lesson below has everything you need.</p>');
      console.error(err);
    }
  };
  if ('IntersectionObserver' in window) {
    const wo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { wo.unobserve(e.target); load(e.target); } }), { rootMargin: '200px' });
    widgets.forEach(el => wo.observe(el));
  } else widgets.forEach(load);
}
