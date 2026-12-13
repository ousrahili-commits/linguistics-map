import { readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { parts } from './content/parts.mjs';
import { validateLesson } from './validate.mjs';
import { renderHome, renderLesson, renderExamHome } from './templates.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (name, def) => { const i = process.argv.indexOf(name); return i > 0 ? resolve(process.argv[i + 1]) : def; };
const contentDir = arg('--content', join(here, 'content'));
const outDir = arg('--out', resolve(here, '..'));

const lessonsDir = join(contentDir, 'lessons');
const lessons = {};
const errors = [];
if (existsSync(lessonsDir)) {
  for (const f of readdirSync(lessonsDir).filter(f => f.endsWith('.mjs')).sort()) {
    const l = (await import(pathToFileURL(join(lessonsDir, f)).href)).default;
    errors.push(...validateLesson(l));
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
writeFileSync(join(outDir, 'exam', 'index.html'), renderExamHome());
console.log(`Built home + ${order.length} lessons into ${outDir}`);
