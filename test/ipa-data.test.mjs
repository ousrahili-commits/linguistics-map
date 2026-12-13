import { test } from 'node:test';
import assert from 'node:assert/strict';
import { consonants, vowels, describe, describeVowel } from '../assets/ipa-data.js';

test('24 English consonant phonemes plus Arabic/extra sounds', () => {
  assert.equal(consonants.filter(c => c.english).length, 24);
  for (const s of ['q', 'ʕ', 'ħ', 'ʔ']) assert.ok(consonants.find(c => c.sym === s), s);
});
test("professor's 4-label description", () => {
  assert.equal(describe('n'), 'voiced alveolar stop, nasal');
  assert.equal(describe('f'), 'voiceless labiodental fricative, oral');
  assert.equal(describe('q'), 'voiceless uvular stop, oral');
});
test('all nasals are voiced', () => assert.ok(consonants.filter(c => c.nasal).every(c => c.voice === 'voiced')));
test('12 RP monophthongs, æ is front low unrounded', () => {
  assert.equal(vowels.length, 12);
  const ae = vowels.find(v => v.sym === 'æ');
  assert.deepEqual([ae.backness, ae.height, ae.round], ['front', 'low', false]);
  assert.equal(describeVowel('uː'), 'high back rounded, long');
});
