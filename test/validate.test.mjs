import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateLesson, attachDarija } from '../src/validate.mjs';
import { parts } from '../src/content/parts.mjs';

const q = { q: 'Q?', choices: ['a', 'b'], answer: 0, why: 'because' };
const good = () => ({
  id: '1-3', part: 1, num: '1.3', title: 'Places', idea: 'Where air is blocked.', darija: 'فين كيتسد الهوا', minutes: 4,
  sections: [{ h: 'A', html: '<p>x</p>' }], exam: { q: 'Describe [ŋ]', a: 'voiced velar stop, nasal' },
  trap: 'ق is uvular', quiz: [q, q, q, q, q],
});

test('valid lesson has no errors', () => assert.deepEqual(validateLesson(good()), []));
test('missing exam is reported', () => { const l = good(); delete l.exam; assert.ok(validateLesson(l).some(e => e.includes('exam'))); });
test('short quiz is reported', () => { const l = good(); l.quiz = [q]; assert.ok(validateLesson(l).some(e => e.includes('quiz'))); });
test('answer out of range is reported', () => { const l = good(); l.quiz[2] = { ...q, answer: 5 }; assert.ok(validateLesson(l).some(e => e.includes('answer'))); });
test('empty trap is reported', () => { const l = good(); l.trap = ''; assert.ok(validateLesson(l).some(e => e.includes('trap'))); });
test('Darija lines attach one per section', () => {
  const l = good(); l.sections.push({ h: 'B', html: '' });
  assert.deepEqual(attachDarija(l, ['واحد', 'جوج']), []);
  assert.deepEqual(l.sections.map(s => s.ar), ['واحد', 'جوج']);
});
test('missing or empty Darija is reported', () => {
  assert.ok(attachDarija(good(), undefined)[0].includes('Darija'));
  assert.ok(attachDarija(good(), ['a', 'b'])[0].includes('Darija'));
  assert.ok(attachDarija(good(), [' '])[0].includes('Darija'));
});
test('parts hold 36 unique lesson ids in order', () => {
  const ids = parts.flatMap(p => p.lessons);
  assert.equal(ids.length, 36);
  assert.equal(new Set(ids).size, 36);
  assert.deepEqual(parts.map(p => p.n), [0, 1, 2, 3, 4]);
  assert.equal(ids[0], '0-1');
});
