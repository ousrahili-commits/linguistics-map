import { q, key, cards, vs, ul, table, flips, note, p } from '../ui.mjs';

export default {
  id: '0-1', part: 0, num: '0.1', minutes: 5,
  title: 'What language is, and what linguists do',
  idea: 'Language is a <b>rule-governed system of communication</b> that lives in our minds. Linguistics studies it like a science.',
  darija: 'اللغة نظام فيه قواعد، ساكن فراسنا، كنتواصلو بيه',
  sections: [
    { h: 'The definition from class', html:
      key('Language is a <b>rule-governed system of communication</b>.', 'Write this in the exam') +
      p('Every word in that sentence carries an idea. Learn the six ideas behind it:') +
      cards([
        { big: '⚙', tag: 'System', t: 'Pieces that fit together', d: 'Sounds build words, words build sentences. There is structure and pattern, not chaos.' },
        { big: '§', tag: 'Rule-governed', t: 'There are rules', d: '<i>the cat</i> is fine. <i>*cat the</i> breaks a rule of English.' },
        { big: '⇄', tag: 'Communication', t: 'For sharing ideas', d: 'We use it to ask, tell, promise, joke and argue.' },
        { big: '☀', tag: 'Natural', t: 'Every child gets it', d: 'A 4-year-old speaks Darija fluently without a single lesson.' },
        { big: '∞', tag: 'Sophisticated', t: 'Endless new sentences', d: 'You can say and understand sentences nobody ever said before.' },
        { big: '◉', tag: 'Mental ability', t: 'It lives in your head', d: 'You know <i>*cat the</i> is wrong, but you can\'t always say why. The rules are unconscious.' },
      ]) },
    { h: 'Descriptive, not prescriptive', html:
      p('<b>Linguistics</b> is the scientific study of language. A scientist <b>describes</b> what really happens. A linguist does the same with speech: no judging, no "correct" or "wrong".') +
      vs({ t: 'Descriptive · linguists', html: ul(['Describes how people <b>really</b> speak', 'Looks for the rules in speakers\' heads', '"Many people say <i>ain\'t</i>. Here is when they use it."']) },
         { t: 'Prescriptive · school books', html: ul(['Says how people <b>should</b> speak', 'Follows the rules of a grammar book', '"Never say <i>ain\'t</i>. It is wrong."']) }) +
      note('<b>So for a linguist,</b> Darija is not "broken Arabic". It is a complete language with its own rules, just like Standard Arabic or English.') },
    { h: 'The parts of linguistics', html:
      p('Linguistics studies language at several levels, from the smallest piece to the biggest. Each level has its own <b>unit of analysis</b>, as in your class notes:') +
      table(['Branch', 'It studies', 'Unit', 'Here'], [
        ['<b>Phonetics</b>', 'speech sounds: how we make and hear them', 'the sound [ ]', 'Part 1'],
        ['<b>Phonology</b>', 'how a language organises its sounds', 'the phoneme / /', 'Part 2'],
        ['<b>Morphology</b>', 'how words are built', 'the morpheme { }', 'Part 3'],
        ['<b>Syntax</b>', 'how sentences are built', 'the sentence', 'Part 4'],
        ['Semantics, pragmatics', 'meaning, and meaning in context', 'meaning', 'not in this module'],
      ]) +
      vs({ t: 'Formal linguistics', html: p('Studies the <b>structure</b> and rules of language in themselves.') },
         { t: 'Functional linguistics', html: p('Studies how language is <b>used</b> to communicate in real life.') }) },
    { h: 'Two names to know', html: flips([
      { f: 'Saussure', sub: 'Tap me', b: 'Swiss, 1857–1913. Father of modern linguistics. His students published his lectures as the <i>Course in General Linguistics</i> (1916).' },
      { f: 'Chomsky', sub: 'Tap me', b: 'American, born 1928. <i>Syntactic Structures</i> (1957). Grammar is knowledge in the mind; we are born ready for language.' },
      { f: '1916', sub: 'What happened?', b: 'Saussure\'s <i>Course in General Linguistics</i> was published, three years after his death.' },
      { f: '1957', sub: 'What happened?', b: 'Chomsky published <i>Syntactic Structures</i>, which changed how linguists study sentences.' },
    ]) },
  ],
  exam: { q: '"Linguistics is descriptive, not prescriptive." Explain.', a: 'Linguists describe how people actually speak and look for the unconscious rules behind it. They don\'t judge speech as right or wrong; that is what prescriptive (school) grammar does. Example: a linguist records how <i>ain\'t</i> is used instead of banning it.' },
  trap: 'In linguistics, <b>grammar</b> means the rules in a speaker\'s head, not the rules in a school book. A sentence can break a school rule and still follow the speaker\'s mental grammar.',
  quiz: [
    q('Which is your professor\'s definition of language?', ['A list of words', 'A rule-governed system of communication', 'The way educated people speak', 'Writing and reading'], 1, 'Language is a system with rules, used to communicate.'),
    q('"The rules of language are a mental ability." What does this mean?', ['You must learn them at school first', 'They are stored in your head, mostly without you knowing', 'Only linguists know them', 'They are written in dictionaries'], 1, 'Native speakers know the rules without being able to explain them: unconscious knowledge.'),
    q('A linguist hears people say "I ain\'t going". What does the linguist do?', ['Corrects them', 'Describes how and when people use it', 'Ignores it', 'Says it is not English'], 1, 'Linguistics is descriptive: it records and explains real speech.'),
    q('Which branch studies how words are built?', ['Phonetics', 'Phonology', 'Morphology', 'Syntax'], 2, 'Morphology studies word structure. Its unit is the morpheme.'),
    q('What is the unit of analysis of phonology?', ['the sentence', 'the phoneme', 'the morpheme', 'the letter'], 1, 'Phonology studies sound systems. Its unit is the phoneme, written / /.'),
    q('Whose lectures became the <i>Course in General Linguistics</i> (1916)?', ['Chomsky', 'Saussure', 'Sapir', 'Bloomfield'], 1, 'Saussure\'s students published his lectures after his death.'),
  ],
};
