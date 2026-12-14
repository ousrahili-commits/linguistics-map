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

test('a section with Darija gets a closed Arabic box', () => {
  const l = { ...lesson, sections: [{ h: 'Lips', html: '<p>x</p>', ar: 'الشفايف <ب>' }, { h: 'Teeth', html: '<p>y</p>' }] };
  const html = renderLesson(l, { partTitle: 'Phonetics', index: 3, total: 7 });
  assert.equal((html.match(/<details class="ar-box">/g) || []).length, 1);
  assert.ok(html.includes('<summary>شرح بالدارجة</summary><p dir="rtl" lang="ar">الشفايف &lt;ب&gt;</p></details></section>'));
});

test('English and IPA inside Darija keep left-to-right order', () => {
  const l = { ...lesson, sections: [{ h: 'Rule', html: '', ar: 'القاعدة: /s/ → [ʃ] / _ i. و -ing لاصقة (suffix)، و 1) ف [p]' }] };
  const html = renderLesson(l, { partTitle: 'Phonology', index: 3, total: 9 });
  assert.ok(html.includes('القاعدة: <bdi dir="ltr">/s/ → [ʃ] / _ i</bdi>. و <bdi dir="ltr">-ing</bdi> لاصقة <bdi dir="ltr">(suffix)</bdi>، و 1) ف <bdi dir="ltr">[p]</bdi></p>'));
  const mixed = renderLesson({ ...lesson, sections: [{ h: 'x', html: '', ar: 'حذف). V = صائت (bad طويلة على bat).' }] }, { partTitle: 'P', index: 1, total: 1 });
  assert.ok(mixed.includes('حذف). <bdi dir="ltr">V</bdi> = صائت (<bdi dir="ltr">bad</bdi> طويلة على <bdi dir="ltr">bat</bdi>).</p>'));
});

test('English bits from different sentences are never glued into one block', () => {
  const box = ar => renderLesson({ ...lesson, sections: [{ h: 'x', html: '', ar }] }, { partTitle: 'P', index: 1, total: 1 });
  assert.ok(box('للإنسان (gift). natural evolution = تطور').includes('للإنسان <bdi dir="ltr">(gift)</bdi>. <bdi dir="ltr">natural evolution</bdi> = تطور'));
  assert.ok(box('مثال (Aztec): no- = ديالي').includes('مثال <bdi dir="ltr">(Aztec)</bdi>: <bdi dir="ltr">no-</bdi> = ديالي'));
  assert.ok(box('Nadia slept the sofa = * (sleep بلا مفعول).').includes('<bdi dir="ltr">Nadia slept the sofa = *</bdi> (<bdi dir="ltr">sleep</bdi> بلا مفعول).'));
  assert.ok(box('آخر (I mean). 3) شكون').includes('آخر <bdi dir="ltr">(I mean)</bdi>. 3) شكون'));
  assert.ok(box('هو [θ] ديال').includes('هو <bdi dir="ltr">[θ]</bdi> ديال'));
  assert.ok(box('تقريبا (-able: googleable). unproductive يعني').includes('تقريبا <bdi dir="ltr">(-able: googleable)</bdi>. <bdi dir="ltr">unproductive</bdi> يعني'));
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
  assert.ok(!html.includes('exam-map'));
});
