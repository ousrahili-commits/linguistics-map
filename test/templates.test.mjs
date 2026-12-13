import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { renderHome, renderLesson, videoSlot } from '../src/templates.mjs';
import { parts } from '../src/content/parts.mjs';

const q = { q: 'Q?', choices: ['a', 'b', 'c'], answer: 1, why: 'because' };
const lesson = {
  id: '1-3', part: 1, num: '1.3', title: 'Places of articulation', idea: 'Where the air gets blocked.', darija: 'فين كيتسد الهوا', minutes: 4,
  sections: [{ h: 'Lips', html: '<p>bilabial</p>' }], exam: { q: 'Describe [ŋ]', a: 'voiced velar stop, nasal' },
  trap: 'ق is uvular', quiz: [q, q, q, q, q], video: 'abc123',
};

test('home lists parts in order with lesson links', () => {
  const html = renderHome(parts, { '0-1': { title: 'What language is' } });
  const pos = parts.map(p => html.indexOf(`>${p.title}<`));
  assert.ok(pos.every(x => x > 0));
  assert.deepEqual([...pos].sort((a, b) => a - b), pos);
  assert.ok(html.includes('href="lessons/0-1.html"'));
});

test('lesson page has every block', () => {
  const html = renderLesson(lesson, { prev: { id: '1-2', title: 'Prev' }, next: { id: '1-4', title: 'Next' }, partTitle: 'Phonetics', index: 3, total: 7 });
  assert.match(html, /class="bignum"[^>]*>1<small>\.3<\/small>/);
  assert.ok(html.includes('Where the air gets blocked.'));
  assert.ok(html.includes('<bdi dir="rtl" lang="ar">فين كيتسد الهوا</bdi>'));
  assert.ok(html.includes('class="exam"') && html.includes('class="trap"'));
  assert.equal((html.match(/<fieldset/g) || []).length, 5);
  assert.ok(html.includes('<form class="quiz"'));
  assert.ok(html.includes('href="1-2.html"') && html.includes('href="1-4.html"'));
  assert.ok(html.includes('../assets/site.css'));
});

test('video slot is a facade with a plain fallback link', () => {
  const s = videoSlot('abc123', 'Title');
  assert.ok(s.includes('data-yt="abc123"'));
  assert.ok(s.includes('href="https://www.youtube.com/watch?v=abc123"'));
  assert.ok(!s.includes('<iframe'));
});

test('build fails on an invalid lesson', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ling-'));
  mkdirSync(join(dir, 'lessons'));
  writeFileSync(join(dir, 'lessons', '0-1.mjs'), 'export default { id: "0-1", part: 0, num: "0.1", title: "x", idea: "y", sections: [] };');
  let failed = false;
  try { execFileSync(process.execPath, ['src/build.mjs', '--content', dir, '--out', join(dir, 'out')], { stdio: 'pipe' }); }
  catch { failed = true; }
  assert.ok(failed);
});

test('exam room page states the exam rules and links the old map', async () => {
  const { renderExamHome } = await import('../src/templates.mjs');
  const html = renderExamHome();
  assert.ok(html.includes('1h30'));
  assert.ok(html.includes('more than half'));
  assert.ok(html.includes('href="../exam-map.html"'));
});
