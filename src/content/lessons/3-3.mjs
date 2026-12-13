import { q, key, cards, vs, table, note, p, ar, flips } from '../ui.mjs';

export default {
  id: '3-3', part: 3, num: '3.3', minutes: 7,
  title: 'Roots, bases and the four kinds of affixes',
  idea: 'The <b>root</b> is the core of the word. <b>Affixes</b> attach to it: before (prefix), after (suffix), inside (infix) or around it (circumfix).',
  darija: 'الجدر، والزوائد اللي كيتلصقو فيه',
  sections: [
    { h: 'Root, base, stem', html:
      table(['Term', 'Meaning', 'In <i>unkindnesses</i>'], [
        ['<b>Root</b>', 'the core; can\'t be cut further', 'kind'],
        ['<b>Affix</b>', 'a bound morpheme added to a root or base', 'un-, -ness, -es'],
        ['<b>Base</b>', 'whatever an affix attaches to', 'kind, then unkind, then unkindness'],
        ['<b>Stem</b>', 'the base an inflection attaches to', 'unkindness (+ -es)'],
      ]) +
      note('<b>Bound roots</b> never stand alone: <i>-ceive</i> in <i>receive, perceive, conceive</i>; <i>cran-</i> in <i>cranberry</i>. Your class notes: bound roots usually come from other languages (here Latin <i>capere</i> "to take"). For ordinary speakers <i>receive</i> is just one morpheme.') },
    { h: 'The four kinds of affixes', html:
      cards([
        { big: 'un·', tag: 'Prefix', t: 'Before the root', d: '<i>un</i>happy, <i>re</i>play, <i>pre</i>judge, <i>dis</i>like' },
        { big: '·ness', tag: 'Suffix', t: 'After the root', d: 'kind<i>ness</i>, quick<i>ly</i>, sing<i>er</i>, walk<i>ed</i>' },
        { big: '·um·', tag: 'Infix', t: 'Inside the root', d: 'Tagalog <i>sulat</i> "write" → <i>s-um-ulat</i> "wrote". English only in jokes: <i>abso-bloody-lutely</i>.' },
        { big: 'ge··t', tag: 'Circumfix', t: 'Around the root', d: 'German <i>ge-zeig-t</i> "shown", <i>ge-kann-t</i> "known". Two parts, one morpheme.' },
      ]) +
      p('Across languages, suffixes are most common, then prefixes; infixes and circumfixes are rare. Turkish is mostly suffixing, Chichewa (Malawi) mostly prefixing.') },
    { h: 'Arabic: root and pattern', html:
      key('In Arabic the root is only <b>consonants</b>, and it never appears alone. A <b>vowel pattern</b> (template) is woven through it. ' + ar('ك ت ب') + ' k-t-b = "write".') +
      table(['Pattern', 'Word', 'Meaning'], [['CaCaC', 'katab', 'to write'], ['CaCaCa', 'kataba', 'he wrote'], ['CuCiC', 'kutib', 'has been written'], ['aCCuC', 'aktub', 'be writing'], ['CiCaaC', 'kitaab', 'book'], ['CuCuC', 'kutub', 'books'], ['CaaCiC', 'kaatib', 'clerk, writer'], ['maCCaCa', 'maktaba', 'library']]) +
      p('This is <b>non-concatenative</b> morphology: pieces are not added like beads on a string but interleaved.') },
    { h: 'Your turn: the root d-r-s "study"', html:
      flips([{ f: 'he studied', sub: 'CaCaCa', b: 'darasa ' + ar('درس') }, { f: 'has been studied', sub: 'CuCiC', b: 'duris' }, { f: 'be studying', sub: 'aCCuC', b: 'adrus' }, { f: 'school', sub: 'ma + CCaCa', b: 'madrasa ' + ar('مدرسة') + ': "place for studying"' }]) },
  ],
  exam: { q: 'Name the four kinds of affixes with one example each.', a: 'Prefix, before the root: <i>un-happy</i>. Suffix, after it: <i>kind-ness</i>. Infix, inside it: Tagalog <i>s-um-ulat</i> "wrote". Circumfix, around it: German <i>ge-zeig-t</i> "shown".' },
  trap: 'A circumfix is <b>one</b> morpheme in two parts, not a prefix plus a suffix: <i>*geberg</i> and <i>*bergte</i> don\'t exist alone in Dutch <i>ge-berg-te</i>.',
  quiz: [
    q('The root of <i>unkindness</i> is…', ['un', 'kind', 'ness', 'unkind'], 1, 'The core you can\'t cut further.'),
    q('Tagalog <i>s-um-ulat</i> has…', ['a prefix', 'a suffix', 'an infix', 'a circumfix'], 2, '-um- sits inside the root.'),
    q('German <i>ge-zeig-t</i> has…', ['an infix', 'a circumfix', 'two prefixes', 'a compound'], 1, 'ge-…-t surrounds the root.'),
    q('<i>-ceive</i> in <i>receive</i> is…', ['a free root', 'a bound root', 'a suffix', 'an inflection'], 1, 'It never stands alone.'),
    q('In Arabic k-t-b, <i>kaatib</i> means…', ['book', 'he wrote', 'writer, clerk', 'library'], 2, 'Pattern CaaCiC = the one who does it.'),
    q('Arabic root-and-pattern morphology is…', ['concatenative', 'non-concatenative', 'compounding', 'clipping'], 1, 'The pattern is interleaved with the root.'),
  ],
};
