import { test } from 'node:test';
import assert from 'node:assert/strict';
import { consonants } from '../assets/ipa-data.js';
import { pose } from '../assets/widgets/mouth-2d.js';

test('every consonant has a mouth pose', () => {
  for (const c of consonants) {
    const p = pose(c.sym);
    for (const k of ['tip', 'blade', 'front', 'back', 'root']) assert.equal(p.tongue[k].length, 2, `${c.sym} ${k}`);
  }
});
test('nasals lower the velum, voiced sounds vibrate, bilabials close the lips', () => {
  assert.equal(pose('m').nasal, true);
  assert.equal(pose('b').nasal, false);
  assert.equal(pose('z').voiced, true);
  assert.equal(pose('s').voiced, false);
  assert.ok(pose('p').lip < -15);
  assert.equal(pose('t').lip, 0);
});
test('alveolar stop touches the ridge, fricative leaves a gap', () => {
  assert.ok(pose('s').tongue.tip[1] > pose('t').tongue.tip[1]);
  assert.ok(pose('k').tongue.back[1] < pose('p').tongue.back[1]);
});
