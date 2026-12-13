import { q, key, cards, vs, table, note, p, flips } from '../ui.mjs';

export default {
  id: '4-1', part: 4, num: '4.1', minutes: 8,
  title: 'What syntax is, and grammaticality',
  idea: '<b>Syntax</b> is our knowledge of how words combine into sentences. A <b>finite</b> set of rules lets us make and understand an <b>infinite</b> number of sentences.',
  darija: 'التركيب: القواعد اللي كتجمع الكلمات فجملة',
  video: { id: 'n9168PgGHBc', title: 'Syntax, part 1 · Evan Ashworth' },
  sections: [
    { h: 'Units of analysis', html:
      table(['Unit', 'Studied by'], [['phoneme', 'phonology'], ['morpheme', 'morphology'], ['<b>sentence</b>', '<b>syntax</b>']]) +
      key('Finite rules, infinite sentences: <i>the cat chased the mouse that ate the cheese that lay in the house that…</i> You can always add more. This is <b>productivity</b>, and the rule that repeats itself is <b>recursion</b>.') },
    { h: 'Three jobs of syntax rules', html:
      cards([
        { tag: 'Word order', t: 'English is SVO', d: 'Subject + Verb + Object. <i>The teacher praised the student</i> ✓ / <i>*Praised the student the teacher</i>.' },
        { tag: 'Meaning', t: 'Same words, new meaning', d: '<i>I mean what I say</i> ≠ <i>I say what I mean</i>.' },
        { tag: 'Who did what to whom', t: 'Grammatical relations', d: '<i>Your dog chased my cat</i> ≠ <i>My cat chased your dog</i>.' },
      ]) },
    { h: 'G, * and !', html:
      table(['Mark', 'Meaning', 'Example'], [
        ['G (no mark)', 'grammatical', '<i>The cat slept on the bed.</i>'],
        ['<b>*</b>', 'ungrammatical: breaks a syntax rule', '<i>*Slept the bed cat on the.</i>'],
        ['<b>!</b>', 'grammatical but semantically odd', '<i>!The table drank the coffee.</i>'],
      ]) +
      p('Grammaticality does <b>not</b> depend on…') +
      cards([
        { tag: 'Meaning', t: 'Colorless green ideas sleep furiously', d: 'Chomsky\'s sentence: nonsense, but grammatical. Compare <i>*Furiously sleep ideas green colorless</i>.' },
        { tag: 'Truth', t: 'Paris is in Morocco', d: 'False, but perfectly grammatical (G).' },
        { tag: 'Real words', t: '’Twas brillig, and the slithy toves…', d: 'Lewis Carroll\'s <i>Jabberwocky</i>: fake words, real grammar.' },
        { tag: 'Having heard it', t: 'A new sentence', d: 'You judge sentences you have never heard before.' },
      ]) +
      note('The rules are an <b>unconscious mental grammar</b>, not the prescriptive rules of school books (lesson 0.1).') },
    { h: 'Selection: each verb chooses', html:
      table(['Sentence', 'Mark', 'Why'], [
        ['<i>The boy found.</i>', '*', '<i>find</i> needs an object'],
        ['<i>Michael slept the baby.</i>', '*', '<i>sleep</i> takes no object'],
        ['<i>John may win the race yesterday.</i>', '*', 'the tense (may, future) clashes with <i>yesterday</i>'],
        ['<i>Unicorns are sleeping in my garden.</i>', 'G', 'false or imaginary, but grammatical'],
      ]) },
    { h: 'Mark them: G, * or !', html: flips([
      { f: 'Mouse the chased cat the.', b: '<b>*</b> word order breaks SVO' },
      { f: 'The table drank the coffee.', b: '<b>!</b> a table can\'t drink, structure is fine' },
      { f: 'Enormous crickets in pink socks danced at the prom.', b: '<b>G</b> strange but possible' },
      { f: 'The boy quickly in the house the ball found.', b: '<b>*</b> the object must follow the verb' },
      { f: 'Nadia slept the sofa.', b: '<b>*</b> sleep takes no object' },
      { f: 'Dragons are cooking in my kitchen.', b: '<b>G</b> false, but grammatical' },
    ]) },
  ],
  exam: { q: 'Mark G, * or ! and justify: (a) The table drank the coffee. (b) Castle the built children the. (c) Paris is in Morocco.', a: '(a) <b>!</b> grammatical structure, but a table cannot drink: semantically odd. (b) <b>*</b> ungrammatical: the word order breaks English SVO and determiner + noun order. (c) <b>G</b>: false, but grammaticality does not depend on truth.' },
  trap: '<b>*</b> breaks a rule; <b>!</b> is grammatical but odd. A <b>false</b> sentence you can imagine is <b>G</b>, not !. And write only <b>one</b> mark per sentence.',
  quiz: [
    q('<i>Colorless green ideas sleep furiously</i> is…', ['*', '!', 'grammatical (and meaningless)', 'lexically ambiguous'], 2, 'Correct structure, no sensible meaning: grammar ≠ meaning.'),
    q('<i>She go to school yesterday.</i>', ['G', '*', '!', 'ambiguous'], 1, 'Agreement/tense rule broken.'),
    q('<i>The wall drank the tea.</i>', ['G', '*', '!', 'ambiguous'], 2, 'Fine structure, impossible meaning.'),
    q('Finite rules giving infinite sentences is called…', ['arbitrariness', 'productivity (recursion)', 'ambiguity', 'agreement'], 1, 'Rules can reapply without limit.'),
    q('<i>*Michael slept the baby</i> is wrong because…', ['sleep needs an object', 'sleep takes no object', 'wrong tense', 'wrong order'], 1, 'Selection: sleep is intransitive.'),
    q('English basic word order is…', ['SOV', 'VSO', 'SVO', 'free'], 2, 'Subject, verb, object.'),
  ],
};
