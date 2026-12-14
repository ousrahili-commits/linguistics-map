import { readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { parts } from './content/parts.mjs';
import { validateLesson, attachDarija } from './validate.mjs';
import { renderHome, renderLesson, renderExamHome, renderTraps, renderModels, renderMock, renderGlossary } from './templates.mjs';
import { mock, glossary } from './content/exam.mjs';
import { buildSearchIndex } from '../assets/core.js';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? resolve(process.argv[i + 1]) : def; };
const contentDir = arg('--content', join(here, 'content'));
const outDir = arg('--out', resolve(here, '..'));

const lessonsDir = join(contentDir, 'lessons');
const lessons = {};
const errors = [];
const darijaDir = join(contentDir, 'darija');
const darija = {};
if (existsSync(darijaDir)) for (const f of readdirSync(darijaDir).filter(f => f.endsWith('.mjs'))) Object.assign(darija, (await import(pathToFileURL(join(darijaDir, f)).href)).default);
if (existsSync(lessonsDir)) {
  for (const f of readdirSync(lessonsDir).filter(f => f.endsWith('.mjs')).sort()) {
    const l = (await import(pathToFileURL(join(lessonsDir, f)).href)).default;
    errors.push(...validateLesson(l), ...attachDarija(l, darija[l.id]));
    lessons[l.id] = l;
  }
}
if (errors.length) { console.error('Build failed:\n  ' + errors.join('\n  ')); process.exit(1); }

const order = parts.flatMap(p => p.lessons).filter(id => lessons[id]);
mkdirSync(join(outDir, 'lessons'), { recursive: true });
writeFileSync(join(outDir, 'index.html'), renderHome(parts, lessons));
for (const p of parts) {
  const inPart = p.lessons;
  for (const id of inPart.filter(id => lessons[id])) {
    const at = order.indexOf(id);
    const pick = x => x && { id: x, title: lessons[x].title };
    writeFileSync(join(outDir, 'lessons', `${id}.html`), renderLesson(lessons[id], {
      prev: pick(order[at - 1]), next: pick(order[at + 1]), partTitle: p.title,
      index: inPart.indexOf(id) + 1, total: inPart.length,
    }));
  }
}
mkdirSync(join(outDir, 'exam'), { recursive: true });
const ordered = order.map(id => lessons[id]);
const examLinks = `<section class="block reveal"><div class="shead"><span class="sn" style="color:var(--gold-ink)">02</span><h2>Practise</h2></div><div class="cards">
<a class="card" href="mock.html" style="text-decoration:none"><span class="big" style="color:var(--gold-ink)">90′</span><h3>Mock exam</h3><p>A full 1h30 paper in the real format, with a key.</p></a>
<a class="card" href="models.html" style="text-decoration:none"><span class="big" style="color:var(--gold-ink)">✓</span><h3>Model answers</h3><p>How to answer every question type, with the reason.</p></a>
<a class="card" href="traps.html" style="text-decoration:none"><span class="big" style="color:var(--red)">!</span><h3>Every trap</h3><p>${ordered.length} traps in one page. Read it the night before.</p></a>
<a class="card" href="glossary.html" style="text-decoration:none"><span class="big" style="color:var(--gold-ink)">A–Z</span><h3>Glossary</h3><p>${glossary.length} key terms in one line each.</p></a>
</div></section>
<section class="block reveal"><div class="shead"><span class="sn" style="color:var(--gold-ink)">03</span><h2>Find anything</h2></div>
<input type="search" data-search placeholder="Search every lesson: uvular, allomorph, X-bar…" style="width:100%;padding:14px 16px;border-radius:14px;border:1px solid var(--line-2);font:16px var(--sans);background:var(--card)"><div data-results style="display:grid;gap:8px;margin-top:12px"></div></section>
<section class="block reveal"><div class="shead"><span class="sn" style="color:var(--gold-ink)">04</span><h2>On the day</h2></div><ol class="steps">
<li><b>Read the whole paper first</b><p>Start with the part you know best to bank points.</p></li>
<li><b>About 20 minutes per part</b><p>Leave 10 minutes at the end to reread.</p></li>
<li><b>Never leave an exercise half done</b><p>More than half wrong scores 0: a full, careful answer beats speed.</p></li>
<li><b>Justify every answer</b><p>One short sentence of reason, every time.</p></li>
</ol></section>`;
writeFileSync(join(outDir, 'exam', 'index.html'), renderExamHome(examLinks));
writeFileSync(join(outDir, 'exam', 'traps.html'), renderTraps(ordered));
writeFileSync(join(outDir, 'exam', 'models.html'), renderModels(lessons, parts));
writeFileSync(join(outDir, 'exam', 'mock.html'), renderMock(mock));
writeFileSync(join(outDir, 'exam', 'glossary.html'), renderGlossary(glossary));
writeFileSync(join(outDir, 'assets', 'search.json'), JSON.stringify(buildSearchIndex(ordered)));
console.log(`Built home + ${order.length} lessons into ${outDir}`);
