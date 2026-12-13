import { q, key, cards, vs, table, steps, note, p, ipa, flips } from '../ui.mjs';

export default {
  id: '3-1', part: 3, num: '3.1', minutes: 6,
  title: 'Words and the mental lexicon',
  idea: '<b>Morphology</b> is the study of the <b>internal structure of words</b>: what pieces they have, what each piece means, and how they combine.',
  darija: 'المورفولوجيا: كيفاش الكلمة مبنية من الداخل',
  video: { id: 'mv7t6Q0uebY', title: 'Morphology, part 1 · Evan Ashworth' },
  sections: [
    { h: 'What is a word?', html:
      p('Harder than it looks. Three tests, and why none is perfect:') +
      cards([
        { tag: 'It stands alone', t: '"Coffee or tea?" "Tea."', d: 'A word can be an answer by itself. Good test, but <i>the</i> or <i>of</i> almost never stand alone.' },
        { tag: 'Spaces in writing', t: 'Not reliable', d: 'Chinese writes no spaces, and people who can\'t read still know their words.' },
        { tag: 'Stress', t: 'GREENhouse vs green HOUSE', d: 'One stress = one compound word (a place for plants); two = two words (a house that is green).' },
      ]) +
      key('A working definition: a <b>word</b> is the smallest <b>grammatically independent</b> unit of language. Like every sign, it is <b>arbitrary</b>: water, eau, mizu, ماء.') },
    { h: 'Content words and function words', html:
      vs({ t: 'Content words · open class', html: p('Nouns, verbs, adjectives, adverbs. They carry the main meaning, and new ones appear all the time (<i>selfie, to google</i>).') },
         { t: 'Function words · closed class', html: p('Articles, prepositions, pronouns, conjunctions, auxiliaries. They hold the sentence together; new ones almost never appear.') }) },
    { h: 'The mental lexicon', html:
      p('Your <b>lexicon</b> is the dictionary in your head. For the word <i>sleep</i> you know:') +
      steps([
        { t: 'Its sound', d: p(ipa('/sliːp/')) },
        { t: 'Its meaning', d: p('to rest unconsciously, and that only living things sleep') },
        { t: 'Its grammar', d: p('a verb with no object (<i>she sleeps late</i>), also a noun (<i>talks in his sleep</i>)') },
        { t: 'Its exceptions', d: p('the past is <i>slept</i>, not <i>*sleeped</i>: this must be memorised') },
      ]) },
    { h: 'Possible words: the "frimp" test', html:
      p('Hear one new verb, <i>frimp</i> ("John likes to frimp on weekends"), and you already know how to make:') +
      flips([{ f: 'past', b: 'frimped' }, { f: 'progressive', b: 'frimping' }, { f: 'a person who does it', b: 'a frimper' }, { f: 'an adjective', b: 'his frimping ways' }]) +
      note('That is why morphology studies <b>possible</b> words and the <b>rules</b> that build them, not only words in the dictionary. The number of possible words is infinite.') },
    { h: 'Morphology inside and across words', html:
      vs({ t: 'Inside a word', html: p('<i>cat</i> + <i>-s</i> → <i>cats</i>: the form and meaning change.') },
         { t: 'Across words (agreement)', html: p('<i>That cat sleep<b>s</b></i> / <i>Those cats sleep</i>: the verb and determiner match the noun.') }) +
      p('Morphology also shows <b>who did what to whom</b>. English uses word order (<i>Brutus killed Caesar</i> ≠ <i>Caesar killed Brutus</i>). Latin uses endings: <i>Brutus Caesar<b>em</b> occidit</i> means the same in any order, because <i>-em</i> marks the object.') },
  ],
  exam: { q: 'Define morphology and give one argument that speakers know word-building rules, not just lists of words.', a: 'Morphology is the study of the internal structure of words and how morphemes combine. Speakers can build forms of words they have never heard: given a new verb <i>frimp</i>, anyone produces <i>frimped, frimping, frimper</i>. So they know rules, not only a list.' },
  trap: 'Spaces in writing don\'t decide what a word is (<i>greenhouse</i>, <i>green house</i>, <i>green-house</i>). Use grammar and stress, not spelling.',
  quiz: [
    q('Morphology studies…', ['sentence structure', 'the internal structure of words', 'speech sounds', 'meaning in context'], 1, 'How words are built from smaller pieces.'),
    q('Which is a closed-class (function) word?', ['run', 'beautiful', 'the', 'quickly'], 2, 'Articles almost never get new members.'),
    q('GREENhouse vs green HOUSE shows that…', ['spelling decides words', 'stress helps identify compound words', 'colours are adjectives', 'houses are nouns'], 1, 'One main stress = one compound word.'),
    q('You hear "to frimp" and say "frimped". This shows…', ['memorised lists', 'knowledge of morphological rules', 'phonology', 'syntax only'], 1, 'You apply the past-tense rule to a new word.'),
    q('The mental lexicon is…', ['a printed dictionary', 'the store of words in a speaker\'s mind', 'grammar rules for sentences', 'a list of sounds'], 1, 'The dictionary in your head.'),
    q('In Latin, word order is free because…', ['Latin has no grammar', 'endings like -em mark the object', 'Latin is dead', 'it has tones'], 1, 'Morphology (case endings) shows who did what.'),
  ],
};
