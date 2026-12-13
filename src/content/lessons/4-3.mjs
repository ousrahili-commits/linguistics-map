import { q, key, cards, vs, table, note, p, flips } from '../ui.mjs';

export default {
  id: '4-3', part: 4, num: '4.3', minutes: 8,
  title: 'Parts of speech and syntactic categories',
  idea: 'Words fall into <b>categories</b> (noun, verb, determiner…). We find a word\'s category by <b>where it goes</b> and <b>which affixes it takes</b>, not by its meaning.',
  darija: 'نوع الكلمة كيبان من البلاصة ديالها، ماشي من المعنى',
  sections: [
    { h: 'Three levels of categories', html:
      cards([
        { tag: 'Lexical (word level)', t: 'N, V, A, P, Adv', d: 'Content words: <i>sun, melt, hot, in, quickly</i>.' },
        { tag: 'Phrasal', t: 'NP, VP, AP, PP, AdvP', d: 'A phrase built around a lexical word: <i>the hot sun</i> is an NP.' },
        { tag: 'Functional', t: 'Det, T (Aux)', d: 'Grammar words: Det <i>a, the, this, every, my</i>; T = tense and modals <i>will, can, may, must, should</i>.' },
      ]) },
    { h: 'Why not by meaning?', html:
      p('"A noun is a person, place or thing" fails: <i>appetite, destruction, a thump</i> are nouns but not things; <i>seem, know</i> are verbs but not actions. Use <b>form and position</b>:') +
      table(['Category', 'Takes (morphology)', 'Goes (syntax)'], [
        ['<b>Noun</b>', 'plural -s: <i>plans</i>', 'after a determiner: <i>the (big) plan</i>'],
        ['<b>Verb</b>', '-s, -ed, -ing: <i>walks, walked</i>', 'after an auxiliary: <i>will go</i>'],
        ['<b>Adjective</b>', '-er, -est: <i>bigger</i>', 'between Det and N: <i>the big house</i>; after <i>very</i>'],
        ['<b>Adverb</b>', 'often -ly: <i>quickly</i>', 'modifies V, A or Adv: <i>run fast, very bad</i>'],
        ['<b>Preposition</b>', 'no affixes', 'before an NP: <i>on the table</i>'],
        ['<b>Determiner</b>', 'none', 'before a noun, only one: <i>*the a car</i>'],
      ]) +
      note('Some words belong to several categories: <i>I can\'t bear the noise</i> (V) / <i>a bear</i> (N); <i>She talks</i> (V) / <i>three talks</i> (N).') },
    { h: 'Auxiliaries vs ordinary verbs', html:
      table(['Test', 'Ordinary verb', 'Auxiliary (modal)'], [['Negation', '<i>I don\'t want it</i> (needs do)', '<i>I will not come</i> (directly)'], ['Question', '<i>Do you know it?</i>', '<i>Will you come?</i> (inversion)'], ['Agreement', '<i>He knows</i>', '<i>He will</i>, never <i>*he wills</i>']]) +
      vs({ t: 'Pronoun', html: p('Replaces a whole NP: <i>I run</i>, <i>John likes <b>it</b></i>.') }, { t: 'Possessive = determiner', html: p('Goes before a noun: <i>my house</i>, <i>*John likes I house</i>.') }) },
    { h: 'The NP test', html:
      key('Put the words in the frame <b>"Who found ___ ?"</b> If it works, it is an NP.') +
      table(['Words', 'NP?', 'Why'], [['a bird', '✓', ''], ['the red banjo', '✓', ''], ['the woman who was laughing', '✓', ''], ['it', '✓', 'a pronoun is a whole NP'], ['John', '✓', 'proper noun'], ['with a balloon', '✗', 'PP'], ['have a nice day', '✗', 'VP'], ['went', '✗', 'V']]) },
    { h: 'Label every word', html:
      p('<i>The hot sun may melt the ice very quickly in the morning.</i>') +
      flips([
        { f: 'The · hot · sun', b: 'Det · A · N' },
        { f: 'may · melt', b: 'T (modal) · V' },
        { f: 'the · ice', b: 'Det · N' },
        { f: 'very · quickly', b: 'Adv · Adv' },
        { f: 'in · the · morning', b: 'P · Det · N' },
        { f: 'Functional words?', b: 'the, may, the, the' },
      ]) },
  ],
  exam: { q: 'Write the category under each word: "The young players will win the match very easily at home." Circle the functional ones.', a: 'The/Det young/A players/N will/T win/V the/Det match/N very/Adv easily/Adv at/P home/N. Functional: the, will, the.' },
  trap: 'Categories come from <b>position and affixes</b>, not meaning. And remember: a <b>pronoun</b> is a whole NP by itself, and <i>my, his</i> are determiners, not pronouns, in this framework.',
  quiz: [
    q('In <i>the plans</i>, <i>plans</i> is a noun because…', ['it names a thing', 'it follows a determiner and takes plural -s', 'it is long', 'it is a verb'], 1, 'Form and position decide.'),
    q('Which is a functional category?', ['N', 'V', 'Det', 'A'], 2, 'Determiners carry grammar.'),
    q('Which passes "Who found ___?"', ['with a smile', 'the girl who was dancing', 'left early', 'very happy'], 1, 'Only an NP fits.'),
    q('<i>will</i> in <i>will win</i> is…', ['V', 'T (modal)', 'Adv', 'Det'], 1, 'Modals go under T.'),
    q('An auxiliary differs from a main verb because it…', ['needs do in questions', 'inverts in questions and takes not directly', 'takes -s', 'has no meaning'], 1, 'Will you…? I will not…'),
    q('In <i>my house</i>, <i>my</i> is…', ['a pronoun', 'a determiner', 'an adjective', 'a noun'], 1, 'It sits before the noun like <i>the</i>.'),
  ],
};
