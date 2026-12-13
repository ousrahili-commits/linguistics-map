import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSearchIndex, search } from '../assets/core.js';
import { renderTraps, renderMock } from '../src/templates.mjs';

const lessons = [
  { id: '1-3', num: '1.3', title: 'Voicing and places', idea: 'where', sections: [{ h: 'Places', html: '<p>q is <b>uvular</b></p>' }], trap: 'ق is uvular, not velar', exam: { q: 'x', a: 'y' } },
  { id: '2-1', num: '2.1', title: 'Phonemes', idea: 'mind', sections: [{ h: 'A', html: '<p>allophone</p>' }], trap: 'brackets', exam: { q: 'x', a: 'y' } },
];

test('search finds lessons by words in their text', () => {
  const idx = buildSearchIndex(lessons);
  assert.deepEqual(search(idx, 'uvular').map(r => r.id), ['1-3']);
  assert.deepEqual(search(idx, 'ALLOPHONE').map(r => r.id), ['2-1']);
  assert.deepEqual(search(idx, 'zzz'), []);
  assert.ok(!idx[0].text.includes('<b>'));
});

test('traps page lists every lesson trap', () => {
  const html = renderTraps(lessons);
  assert.ok(html.includes('ق is uvular, not velar') && html.includes('brackets'));
  assert.ok(html.includes('../lessons/1-3.html'));
});

test('mock exam has four parts and a timer', () => {
  const html = renderMock([{ part: 'Phonetics', items: [{ q: 'Describe [w]', key: 'voiced labio-velar glide' }] }, { part: 'Phonology', items: [] }, { part: 'Morphology', items: [] }, { part: 'Syntax', items: [] }]);
  assert.equal((html.match(/class="mock-part/g) || []).length, 4);
  assert.ok(html.includes('data-timer="90"'));
});
