// Page templates. Content strings are authored by us (trusted HTML); plain-text fields are escaped.
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ar = s => s ? `<bdi dir="rtl" lang="ar">${esc(s)}</bdi>` : '';
const numHtml = num => { const [a, b] = String(num).split('.'); return b ? `${esc(a)}<small>.${esc(b)}</small>` : esc(a); };

export function page({ title, body, depth = 0, desc = '' }) {
  const up = depth ? '../'.repeat(depth) : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#1f2fae">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc || 'Learn Introduction to Linguistics (S3) from zero: phonetics, phonology, morphology and syntax, with interactive lessons and exam practice.')}">
<link rel="stylesheet" href="${up}assets/site.css">
<script type="module" src="${up}assets/app.js"></script>
</head>
<body data-root="${up}">
<header class="bar"><div class="wrap">
<a class="home" href="${up}index.html">✦ <b>Linguistics</b> · S3</a><span class="sp"></span>
<a class="pill" href="${up}exam/index.html">Exam room</a>
</div></header>
${body}
<footer class="foot"><div class="wrap">Made for S3 English students · Chouaïb Doukkali University · Explanations written for revision, check your class notes too.</div></footer>
</body>
</html>
`;
}

export function videoSlot(id, title = 'Watch the video') {
  const url = `https://www.youtube.com/watch?v=${esc(id)}`;
  return `<div class="video reveal">
<button type="button" data-yt="${esc(id)}" aria-label="Play video: ${esc(title)}"><span class="play" aria-hidden="true">▶</span><span><span class="vt">${esc(title)}</span><br><span class="vs">Video · plays here when you tap</span></span></button>
<a class="alt" href="${url}" target="_blank" rel="noopener">Watch on YouTube instead</a>
</div>`;
}

export function renderHome(parts, lessonsById, { examDate = '2026-12-28' } = {}) {
  const total = parts.reduce((n, p) => n + p.lessons.length, 0);
  const rows = parts.map(p => `
<a class="part" href="#part-${p.n}" data-part="${p.n}">
  <span class="badge" aria-hidden="true">${p.n}</span>
  <span><h2>${esc(p.title)}</h2><p>${esc(p.blurb)} · ${p.lessons.length} lessons</p></span>
  <span class="count" data-part-count="${p.n}">0/${p.lessons.length}</span>
</a>`).join('');
  const lists = parts.map(p => `
<section class="block reveal" id="part-${p.n}">
<span class="k" style="color:var(--gold-ink)">Part ${p.n}</span>
<h2>${esc(p.title)}</h2>
<ol class="lessonlist">${p.lessons.map(id => {
    const l = lessonsById[id];
    const n = id.replace('-', '.');
    return l
      ? `<li><a href="lessons/${id}.html" data-lesson="${id}"><span class="n">${n}</span><span>${esc(l.title)}</span><span class="done-mark" data-done="${id}" hidden>✓</span></a></li>`
      : `<li><a aria-disabled="true" style="opacity:.55"><span class="n">${n}</span><span>Coming soon</span></a></li>`;
  }).join('')}</ol>
</section>`).join('');
  const body = `
<main>
<section class="hero zellige"><div class="wrap">
<span class="k" style="color:#c9ceff">Introduction to Linguistics · S3</span>
<h1 style="margin-top:18px">Learn it once.<br><i>Pass it calm.</i></h1>
<p>Every lesson of the module, from zero: phonetics, phonology, morphology and syntax. Short pages, things to tap, and exam practice.</p>
<div class="meter" aria-hidden="true"><i data-total-meter></i></div>
<div class="meta"><span data-total-text>0 of ${total} lessons done</span><span data-countdown="${examDate}">Exam · 28 December</span></div>
</div></section>
<div class="wrap">
<nav class="parts" aria-label="Parts of the module">${rows}</nav>
<a class="examcard" href="exam/index.html"><span><span class="k">Exam room</span><p>Exam format · model answers · every trap · timed mock</p></span><span aria-hidden="true">→</span></a>
${lists}
</div>
</main>`;
  return page({ title: 'Introduction to Linguistics · S3 study site', body });
}

export function renderLesson(l, { prev, next, partTitle, index, total }) {
  const quiz = l.quiz.map((q, i) => `
<fieldset data-answer="${q.answer}">
<legend>${i + 1}. ${q.q}</legend>
${q.choices.map((c, j) => `<label><input type="radio" name="q${i}" value="${j}"><span>${c}</span></label>`).join('')}
<p class="why" hidden>${q.why}</p>
</fieldset>`).join('');
  const sections = l.sections.map(s => `<section class="block reveal">${s.h ? `<h2>${esc(s.h)}</h2>` : ''}${s.html}</section>`).join('');
  const stage = l.widget ? `<div class="stage zellige" data-widget="${esc(l.widget)}"${l.widgetData ? ` data-config='${esc(JSON.stringify(l.widgetData))}'` : ''}><span class="k">${esc(l.widgetLabel || 'Try it')}</span><noscript><p>This interactive part needs JavaScript.</p></noscript></div>` : '';
  const vid = l.video ? videoSlot(typeof l.video === 'string' ? l.video : l.video.id, l.video.title || 'Watch the video') : '';
  const body = `
<main class="wrap lesson" data-lesson-id="${esc(l.id)}" data-part="${l.part}">
<div class="lesson-top">
<div class="crumb k"><a href="../index.html#part-${l.part}">← ${esc(partTitle)}</a><span>${index} / ${total}</span></div>
<div class="progress" aria-hidden="true"><i style="width:${Math.round(index / total * 100)}%"></i></div>
<div class="headline"><div class="bignum" aria-hidden="true">${numHtml(l.num)}</div><span class="k">${l.minutes ? `${l.minutes} min read` : ''}</span></div>
<h1 class="title"><span class="sr">Lesson ${esc(l.num)}: </span>${esc(l.title)}</h1>
<div class="idea"><p>${l.idea}${ar(l.darija)}</p></div>
</div>
${stage}
${sections}
<div class="cards2 reveal">
<div class="exam"><span class="k">Exam asks</span><p class="q">${l.exam.q}</p><p class="a">${l.exam.a}</p></div>
<div class="trap"><span class="k">Trap</span><p>${l.trap}</p></div>
</div>
${vid}
<form class="quiz" data-quiz="${esc(l.id)}">
<h2>Check yourself</h2><p style="margin:0;color:var(--muted)">Tap an answer to see if it's right, and why.</p>
${quiz}
<p class="score" aria-live="polite"></p>
</form>
<nav class="pager" aria-label="Lesson navigation">
${prev ? `<a href="${prev.id}.html"><span class="k">← Previous</span><span class="t">${esc(prev.title)}</span></a>` : '<span></span>'}
${next ? `<a class="next" href="${next.id}.html"><span class="k">Next →</span><span class="t">${esc(next.title)}</span></a>` : `<a class="next" href="../exam/index.html"><span class="k">Next →</span><span class="t">Exam room</span></a>`}
</nav>
</main>`;
  return page({ title: `${l.num} ${l.title} · Linguistics S3`, body, depth: 1, desc: l.idea.replace(/<[^>]+>/g, '') });
}

export function renderExamHome() {
  const body = `
<main class="wrap lesson">
<div class="lesson-top">
<div class="crumb k"><a href="../index.html">← Home</a><span>Exam room</span></div>
<div class="headline"><div class="bignum" aria-hidden="true">✦</div><span class="k">28 December 2026</span></div>
<h1 class="title">The exam room</h1>
<div class="idea"><p>Know the rules of the game before you play it.<bdi dir="rtl" lang="ar">عرف القواعد ديال الامتحان قبل ما تدخل</bdi></p></div>
</div>
<section class="block reveal"><h2>How the exam works</h2>
<div class="scroll"><table>
<tr><th>Rule</th><th>What it means for you</th></tr>
<tr><td><b>1h30</b>, four parts</td><td>Phonetics, phonology, morphology, syntax: about 5 points each, so about 20 minutes per part.</td></tr>
<tr><td>Canadian grading</td><td>If <b>more than half</b> of an exercise is wrong, that exercise scores 0. Don't rush one part to save time.</td></tr>
<tr><td>Always justify</td><td>A right answer with no reason loses points. Write the reason in one short sentence.</td></tr>
</table></div>
</section>
<section class="block reveal"><h2>Coming here soon</h2>
<p>Model answers for every question type, every trap in one page, a timed mock exam, a glossary and search.</p>
<p>Meanwhile, your <a href="../exam-map.html">exam mind map</a> is still here.</p>
</section>
</main>`;
  return page({ title: 'Exam room · Linguistics S3', body, depth: 1 });
}
