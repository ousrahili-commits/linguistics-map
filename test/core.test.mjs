import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore, gradeQuiz, partProgress } from '../assets/core.js';

const memStorage = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)) }; };

test('store works in memory with no storage', () => {
  const s = createStore(null);
  s.markDone('0-1');
  assert.equal(s.get('0-1').done, true);
});

test('store survives a storage that throws', () => {
  const bad = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  const s = createStore(bad);
  assert.doesNotThrow(() => s.markDone('1-1'));
  assert.equal(s.get('1-1').done, true);
});

test('store persists to storage under ling.v2', () => {
  const st = memStorage();
  createStore(st).quizScore('2-1', 4);
  assert.equal(createStore(st).get('2-1').score, 4);
  assert.ok(st.getItem('ling.v2'));
});

test('gradeQuiz counts right answers and returns reasons', () => {
  const quiz = [{ answer: 0, why: 'a' }, { answer: 1, why: 'b' }, { answer: 2, why: 'c' }];
  const r = gradeQuiz(quiz, [0, 0, 2]);
  assert.equal(r.score, 2); assert.equal(r.total, 3);
  assert.deepEqual(r.results.map(x => x.correct), [true, false, true]);
  assert.equal(r.results[1].why, 'b');
});

test('partProgress counts only that part', () => {
  const s = createStore(null);
  s.markDone('1-1'); s.markDone('1-2'); s.markDone('2-1');
  assert.deepEqual(partProgress({ lessons: ['1-1', '1-2', '1-3'] }, s), { done: 2, total: 3 });
});
