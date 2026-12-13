import { q, key, cards, vs, table, note, p, flips } from '../ui.mjs';

export default {
  id: '4-8', part: 4, num: '4.8', minutes: 8,
  title: 'Selection, subjects and objects, case and agreement',
  idea: 'Each verb <b>selects</b> what follows it. Languages then show <b>who did what to whom</b> with word order, <b>case</b> endings or <b>agreement</b>.',
  darija: 'كل فعل كيختار شنو يجي موراه',
  sections: [
    { h: 'Selection (valency)', html:
      table(['Verb type', 'Needs', 'Example', 'Wrong'], [
        ['<b>Intransitive</b>', 'a subject only', '<i>John snores.</i>', '<i>*John snores a book.</i>'],
        ['<b>Transitive</b>', 'subject + object', '<i>John buys a candy.</i>', '<i>*John buys.</i>'],
        ['<b>Ditransitive</b>', 'subject + two objects', '<i>John gives his friend a book.</i>', ''],
        ['<i>put</i>', 'an NP <b>and</b> a PP', '<i>put the cup on the table</i>', '<i>*put the cup</i>'],
      ]) +
      note('Some verbs are both: <i>John dances</i> / <i>John dances samba</i>. Adjectives select too: <i>fond</i> needs <i>of</i> + NP.') },
    { h: 'Subject and object', html:
      cards([
        { tag: 'Subject', t: 'Usually the doer', d: 'Before the verb in English statements. All English sentences except imperatives have one.' },
        { tag: 'Object', t: 'The other participant', d: 'After the verb. In the passive it becomes the subject: <i>John loves Mary</i> → <i>Mary is loved (by John)</i>.' },
        { tag: 'Tag question test', t: 'The tag pronoun = the subject', d: '<i>The girl wrote a book, didn\'t <b>she</b>?</i>' },
      ]) +
      vs({ t: 'Word order', html: p('English: <i>A small dog chases a big cat</i> (S V O). Questions: <i>Does a small dog chase a big cat?</i> (Aux S V O).') }, { t: 'Form', html: p('Subjects and objects can be NPs or whole sentences: <i>That I lost the tickets annoys me.</i>') }) },
    { h: 'Case', html:
      key('<b>Case</b> = a change in a word\'s form that shows its job in the sentence.') +
      table(['Language', 'Example'], [
        ['English (pronouns only)', '<i>He</i> sees Mary (nominative) / Mary sees <i>him</i> (accusative)'],
        ['Latin', '<i>deus</i> (God, subject) / <i>deum</i> (God, object)'],
        ['Czech', '<i>Malá kočka vidí Honzu</i> "The small cat sees John" / <i>Malou kočku vidí Honza</i> "John sees the small cat": same order, endings decide'],
      ]) +
      p('Old English and German have 4 cases, Latin 6, Finnish 15.') },
    { h: 'Agreement', html:
      p('Subject and verb share features (person, number, gender):') +
      table(['', 'Singular', 'Plural'], [['1', 'yo habl<b>o</b> (I speak)', 'nosotros habl<b>amos</b>'], ['2', 'tú habl<b>as</b>', 'vosotros habl<b>áis</b>'], ['3', 'él habl<b>a</b>', 'ellos habl<b>an</b>']]) +
      p('Spanish shows six forms. English shows only one: 3rd person singular <i>-s</i>: <i>I write</i> / <i>*I writes</i>. Arabic agrees in person, number <b>and gender</b>.') },
    { h: 'Adjuncts, and syntax vs meaning', html:
      p('Adjuncts (<i>often, loudly, in the morning, when he gets hungry</i>) combine with almost any verb, can be repeated, have their own meaning, and are usually adverbs or PPs.') +
      vs({ t: 'Same syntax…', html: p('<i>I ate a cake.</i> / <i>I entered a room.</i> Both: subject + verb + object.') }, { t: '…different meaning', html: p('The cake is gone afterwards; the room is still there. Syntax describes structure, not what happens in the world.') }) },
    { h: 'Spot the error', html: flips([
      { f: '*The girl found.', b: 'find is transitive: it needs an object NP' },
      { f: '*Ali slept the baby.', b: 'sleep is intransitive: no object' },
      { f: '*Sara will travel yesterday.', b: 'tense clash: will + yesterday' },
      { f: '*He want this book.', b: 'agreement: 3rd person singular needs -s' },
      { f: '*I see she.', b: 'case: the object pronoun is <i>her</i>' },
    ]) },
  ],
  exam: { q: 'Why are "*The boy found" and "*Michael slept the baby" ungrammatical?', a: 'Selection (valency): <i>find</i> is transitive and selects an NP object, which is missing. <i>sleep</i> is intransitive and selects no object, but one is given.' },
  trap: 'English marks case only on <b>pronouns</b> (he/him, she/her, they/them). Don\'t look for case endings on English nouns.',
  quiz: [
    q('<i>snore</i> is…', ['transitive', 'intransitive', 'ditransitive', 'auxiliary'], 1, 'No object possible.'),
    q('<i>give</i> in <i>gives his friend a book</i> is…', ['intransitive', 'transitive with one object', 'ditransitive', 'a modal'], 2, 'Two objects.'),
    q('<i>He</i> vs <i>him</i> shows…', ['agreement', 'case', 'tense', 'aspect'], 1, 'Form changes with the job: subject vs object.'),
    q('<i>I writes a letter</i> breaks…', ['case', 'agreement', 'selection', 'word order'], 1, 'Only 3rd person singular takes -s.'),
    q('In the passive <i>Mary is loved by John</i>, Mary was the…', ['subject', 'object of the active sentence', 'adjunct', 'verb'], 1, 'The object becomes the subject.'),
    q('Which is an adjunct in <i>John eats in the morning</i>?', ['John', 'eats', 'in the morning', 'none'], 2, 'Optional, repeatable extra information.'),
  ],
};
