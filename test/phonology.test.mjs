import { test } from 'node:test';
import assert from 'node:assert/strict';
import { segments, environments } from '../assets/core.js';

test('segments keeps diacritics with their sound', () => {
  assert.deepEqual(segments('pʰul'), ['pʰ', 'u', 'l']);
  assert.deepEqual(segments('siːl'), ['s', 'iː', 'l']);
  assert.deepEqual(segments('tʃɪn'), ['tʃ', 'ɪ', 'n']);
});

test('Korean [s]/[ʃ]: ʃ only before i, no minimal pair', () => {
  const r = environments(['ʃi', 'miʃin', 'son', 'sal', 'sosəl'], 's', 'ʃ');
  assert.deepEqual([...r.b.after].sort(), ['i']);
  assert.ok(!r.a.after.has('i'));
  assert.deepEqual(r.minimalPairs, []);
});

test('Hindi pal / pʰal is a minimal pair', () => {
  const r = environments(['pal', 'pʰal', 'bal'], 'p', 'pʰ');
  assert.deepEqual(r.minimalPairs, [['pal', 'pʰal']]);
  assert.ok(r.a.before.has('#') && r.b.before.has('#'));
});
