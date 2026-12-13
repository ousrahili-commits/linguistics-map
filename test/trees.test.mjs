import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseBrackets, toBrackets, classifyAffix } from '../assets/core.js';

test('parse and print round-trip (class sentence)', () => {
  const s = '[S [NP [N John]] [Aux will] [VP [V meet] [NP [Det his] [N employers]] [PP [P at] [NP [Det the] [N café]]]]]';
  const t = parseBrackets(s);
  assert.equal(t.label, 'S');
  assert.deepEqual(t.children.map(c => c.label), ['NP', 'Aux', 'VP']);
  assert.equal(toBrackets(t), s);
});

test('unlockable has two different structures', () => {
  const a = parseBrackets('[A un [A [V lock] able]]');
  const b = parseBrackets('[A [V un [V lock]] able]');
  assert.notEqual(toBrackets(a), toBrackets(b));
  assert.equal(a.children[0], 'un');
  assert.equal(b.children[1], 'able');
});

test('affix classifier knows the 8 inflections', () => {
  for (const a of ['-s (plural)', "-'s", '-s (3rd person)', '-ed', '-ing', '-en', '-er (comparative)', '-est']) assert.equal(classifyAffix(a), 'inflectional', a);
  for (const a of ['-ness', 'un-', '-er (agent)', '-ly', '-able', 're-']) assert.equal(classifyAffix(a), 'derivational', a);
});
