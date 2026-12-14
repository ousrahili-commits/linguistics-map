import { test } from 'node:test';
import assert from 'node:assert/strict';
import { arc } from '../assets/widgets/vowel-chart.js';

test('diphthong arrows stop short of both vowel circles and bow to the right of travel', () => {
  const [ax, ay, cx, cy, bx, by] = arc([0, 0], [100, 0], 20, 10, 25).match(/-?[\d.]+/g).map(Number);
  assert.equal(Math.round(Math.hypot(ax, ay)), 10);
  assert.equal(Math.round(Math.hypot(bx - 100, by)), 25);
  assert.deepEqual([cx, cy], [50, 20]); // travelling right on screen, "right of travel" is down
});
