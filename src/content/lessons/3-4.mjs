import { q, key, cards, vs, table, note, p, ar, flips } from '../ui.mjs';

export default {
  id: '3-4', part: 3, num: '3.4', minutes: 9,
  title: 'Inflection and grammatical categories',
  idea: '<b>Inflection</b> makes different grammatical forms of the <b>same word</b>. English has only <b>eight</b> inflections, all suffixes.',
  darija: 'التصريف: نفس الكلمة، أشكال نحوية مختلفة',
  video: { id: 'sifW8kGrNyc', title: 'Morphology, part 2 · Evan Ashworth' },
  sections: [
    { h: 'The 8 English inflections', html:
      table(['#', 'Inflection', 'Job', 'Example (class notes)'], [
        ['1', '-s', '3rd person singular present', '<i>She likes movies.</i>'],
        ['2', '-\'s', 'possessive', '<i>the child\'s toy</i>'],
        ['3', '-s', 'plural', '<i>girl / girls</i>'],
        ['4', '-ing', 'progressive aspect', '<i>He is leaving.</i>'],
        ['5', '-ed', 'past tense / perfective', '<i>He talked. He has talked.</i>'],
        ['6', '-en', 'past participle (irregular)', '<i>stolen, eaten</i>'],
        ['7', '-er', 'comparative', '<i>small / smaller</i>'],
        ['8', '-est', 'superlative', '<i>small / smallest</i>'],
      ]) +
      key('Memorise these eight. <b>Every other affix is derivational.</b>') },
    { h: 'What inflection does', html:
      cards([
        { t: 'Same word, different form', d: '<i>talk, talks, talked, talking</i> are forms of one word (one <b>lexeme</b>). The dictionary form, <i>talk</i>, is the <b>lemma</b>.' },
        { t: 'Never changes the class', d: '<i>small</i> and <i>smaller</i> are both adjectives.' },
        { t: 'No new dictionary meaning', d: 'It adds grammar: tense, number, person, comparison.' },
        { t: 'Required by the grammar', d: '<i>two ___</i> forces a plural. <i>*Him plan to contact she in a few week</i> breaks inflection rules.' },
        { t: 'Very productive', d: '<i>-ing</i> attaches to any verb. Gaps: irregulars (<i>went</i>, <i>geese</i>), long adjectives (<i>more interesting</i>).' },
        { t: 'Last in the word', d: 'Suffixes only in English, after all derivation, and only one per word.' },
      ]) },
    { h: 'The grammatical categories', html:
      p('Inflection expresses these categories. English shows only some of them; other languages show many more.') +
      table(['Category', 'What it marks', 'Examples'], [
        ['<b>Person</b>', 'speaker (1st), addressee (2nd), others (3rd)', '<i>I / you / she</i>; English verb: only 3rd sg <i>-s</i>'],
        ['<b>Number</b>', 'how many', 'singular, plural; <b>dual</b> in Arabic ' + ar('كتابان') + ' and Slovenian <i>mesti</i> "two cities"'],
        ['<b>Gender</b>', 'noun class that other words agree with', 'Spanish <i>un amigo americano / una amiga americana</i>; German der/die/das; Swahili has about 15 classes'],
        ['<b>Case</b>', 'the noun\'s role: subject, object…', '<i>he</i> (nominative), <i>him</i> (accusative), <i>his</i>; Latin <i>Caesar-em</i>'],
        ['<b>Tense</b>', 'time relative to now', 'English: past vs non-past only; <i>will</i> is a separate word. Chinese has no tense.'],
        ['<b>Aspect</b>', 'how the action unfolds', '<i>was painting</i> (ongoing) vs <i>painted</i> (complete)'],
        ['<b>Mood</b>', 'the speaker\'s attitude', 'indicative, imperative <i>Go!</i>, subjunctive <i>if I were</i>, conditional'],
      ]) +
      note('<b>Agreement:</b> matching words share features. <i>That cat sleeps</i> / <i>Those cats sleep</i>. In Arabic the verb agrees in person, number and gender.') },
    { h: 'Number around the world', html:
      vs({ t: 'Mass nouns', html: p('Some nouns can\'t be counted: <i>rice, furniture, peace</i> (<i>*furnitures</i>). French <i>meubles</i> is countable: languages differ.') },
         { t: 'Classifiers', html: p('Chinese counts with classifiers: <i>wǔ-ge rén</i> "five people", <i>zhèi-běn shū</i> "this book".') }) },
    { h: 'Inflection or not?', html: flips([
      { f: 'taller', b: 'Inflection: comparative of an adjective' },
      { f: 'teacher', b: 'Derivation: verb → noun (a person)' },
      { f: 'walked', b: 'Inflection: past tense' },
      { f: 'unhappy', b: 'Derivation: un- is a prefix, and inflections are only suffixes' },
      { f: 'Ali\'s', b: 'Inflection: possessive' },
      { f: 'eaten', b: 'Inflection: past participle -en' },
    ]) },
  ],
  exam: { q: 'List the eight inflectional morphemes of English with an example each.', a: '-s 3rd sg (<i>likes</i>), -\'s possessive (<i>child\'s</i>), -s plural (<i>girls</i>), -ing progressive (<i>leaving</i>), -ed past (<i>talked</i>), -en past participle (<i>stolen</i>), -er comparative (<i>smaller</i>), -est superlative (<i>smallest</i>).' },
  trap: '<i>-er</i> has two lives. On an <b>adjective</b> (<i>taller</i>) it is inflection. On a <b>verb</b> (<i>teacher</i>, a person) it is derivation.',
  quiz: [
    q('How many inflectional morphemes does English have?', ['5', '8', '12', 'hundreds'], 1, 'Eight, all suffixes.'),
    q('Which is inflectional?', ['-ness', '-ful', '-est', 're-'], 2, 'Superlative -est.'),
    q('Inflection…', ['often changes the word class', 'never changes the word class', 'always adds a prefix', 'creates new words'], 1, 'Same word, different grammatical form.'),
    q('<i>he / him / his</i> show the category of…', ['tense', 'case', 'mood', 'aspect'], 1, 'The role of the pronoun in the sentence.'),
    q('<i>was painting</i> vs <i>painted</i> differ in…', ['tense', 'aspect', 'person', 'gender'], 1, 'Both past; ongoing vs completed.'),
    q('Arabic كتابان "two books" shows…', ['plural', 'dual number', 'gender', 'case'], 1, 'Dual = exactly two.'),
    q('The lemma of <i>broke, broken, breaking</i> is…', ['broke', 'break', 'breaking', 'breaks'], 1, 'The dictionary form of the lexeme.'),
  ],
};
