import { q, key, cards, vs, table, steps, note, p, ipa } from '../ui.mjs';

export default {
  id: '2-5', part: 2, num: '2.5', minutes: 8,
  title: 'Phonological rules and how to write them',
  idea: 'A rule turns a <b>phoneme</b> into the <b>sound</b> you actually say. Short form: <b>input → output / environment</b>.',
  darija: 'القاعدة: شنو كيولي الصوت، وفين',
  widget: 'rule-builder', widgetLabel: 'Build the rule · tap the pieces',
  widgetData: { tasks: [
    { say: 'In English, /p/ is aspirated at the beginning of a word.', slots: { in: ['/p/', '[pʰ]', '/b/'], out: ['[pʰ]', '[p]', '[b]'], env: ['# _', '_ #', 's _'] }, answer: { in: '/p/', out: '[pʰ]', env: '# _' }, why: 'Basic /p/ on the left, [pʰ] on the right, # _ = at the start of a word.' },
    { say: 'In Korean, /l/ becomes a flap [ɾ] between vowels.', slots: { in: ['/l/', '[ɾ]', '/r/'], out: ['[l]', '[ɾ]', '[ɫ]'], env: ['V _ V', '_ #', '# _'] }, answer: { in: '/l/', out: '[ɾ]', env: 'V _ V' }, why: 'V _ V means between two vowels.' },
    { say: 'In German, /d/ becomes [t] at the end of a word (Rad [ʁaːt]).', slots: { in: ['/d/', '/t/', '[t]'], out: ['[d]', '[t]', '[ð]'], env: ['_ #', '# _', 'V _ V'] }, answer: { in: '/d/', out: '[t]', env: '_ #' }, why: '_ # = at the end of a word. This is final devoicing.' },
    { say: 'A schwa is inserted between two sibilants at the end of a word (bus + s → buses).', slots: { in: ['Ø', '/ə/', '/s/'], out: ['[ə]', 'Ø', '[z]'], env: ['[+sib] _ [+sib] #', '# _', 'C _ C'] }, answer: { in: 'Ø', out: '[ə]', env: '[+sib] _ [+sib] #' }, why: 'Ø → [ə] means "nothing becomes schwa": an insertion rule. (Some books write [ɪ].)' },
  ] },
  sections: [
    { h: 'Reading a rule', html:
      key('<span class="ipa" style="font-size:26px">A → B / C _ D</span><br>"A becomes B when it comes after C and before D."', 'The shape') +
      table(['Symbol', 'Means', 'Example'], [
        ['→', 'becomes / is realized as', ipa('/t/ → [ɾ]')],
        ['/', 'in the environment', ipa('/ V _ V')],
        ['_', 'where the sound is', ipa('_ i') + ' = before i'],
        ['#', 'word boundary', ipa('# _') + ' = word-initial; ' + ipa('_ #') + ' = word-final'],
        ['Ø', 'nothing (null)', ipa('Ø → [ə]') + ' insertion; ' + ipa('[t] → Ø') + ' deletion'],
        ['{ }', 'either one or the other', ipa('/m/ → [ɱ] / _ {f, v}')],
        ['( )', 'optional', ipa('_ (C) #')],
        ['$', 'syllable boundary', ''],
        ['V, C', 'any vowel, any consonant', ''],
      ]) },
    { h: 'From one sound to a whole class', html:
      steps([
        { t: 'One phoneme', d: p(ipa('/p/ → [pʰ] / # _') + ': /p/ is aspirated word-initially.') },
        { t: 'Three phonemes, three rules?', d: p('The same is true of /t/ and /k/. Writing three rules misses the pattern.') },
        { t: 'One rule with features', d: p(ipa('[−voice, −continuant] → [+aspirated] / # _') + ': voiceless stops are aspirated word-initially.') },
      ]) +
      note('This is why features matter (lesson 2.4): rules apply to <b>natural classes</b>, not random lists.') },
    { h: 'Rules from class', html:
      table(['Rule', 'In words'], [
        [ipa('/p/ → [pʰ] / # _'), '/p/ is aspirated at the start of a word'],
        [ipa('/voiceless stops/ → [+aspiration] / # _'), 'all voiceless stops do the same'],
        [ipa('Ø → [ə] / [+sib] _ [+sib] #'), 'insert schwa between two sibilants at word end (<i>buses</i>)'],
        [ipa('Ø → [ə] / C _ C #'), 'insert schwa between two consonants at word end (past tense <i>wanted</i>)'],
        [ipa('V → [+nasal] / _ [+nasal]'), 'vowels are nasalized before a nasal (<i>bean</i>)'],
      ]) },
    { h: 'Ordered rules: a derivation', html:
      p('Sometimes two rules apply one after the other. Showing the steps is called a <b>derivation</b>. <i>feel</i> in many accents:') +
      table(['Step', 'Form'], [['phonemes (underlying form)', ipa('/fiːl/')], ['rule 1: /l/ → [ɫ] after a vowel', ipa('fiːɫ')], ['rule 2: /iː/ → [iːə] before [ɫ]', ipa('fiːəɫ')], ['what you hear', ipa('[fiːəɫ]')]]) +
      p('Rule 2 needs the dark l, so rule 1 must come first: <b>rule ordering</b>.') },
    { h: 'Obligatory or optional', html:
      vs({ t: 'Obligatory', html: p('Every speaker, every time: final devoicing in German, aspiration in English.') }, { t: 'Optional', html: p('Some speakers, or only in fast speech: the [t] in <i>prince</i>, dropping sounds in <i>camera</i>.') }) },
  ],
  exam: { q: 'Write as a rule: "In English, vowels become nasalized before a nasal consonant." Then read /t/ → [ɾ] / V _ V.', a: 'V → [+nasal] / _ [+nasal]. The second rule reads: /t/ becomes a flap [ɾ] between two vowels (American English, e.g. <i>water</i>).' },
  trap: 'Don\'t write the rule backwards. The <b>basic form</b> (the phoneme, in / /) goes on the left; what it <b>becomes</b> goes on the right. The underscore marks where the changing sound sits.',
  quiz: [
    q('In A → B / C _ D, the slash means…', ['becomes', 'in the environment', 'optional', 'nothing'], 1, 'Everything after / describes where the change happens.'),
    q('# _ means…', ['at the end of a word', 'at the start of a word', 'between vowels', 'before a consonant'], 1, '# is the word boundary; _ after it = word-initial.'),
    q('Ø → [ə] is a rule of…', ['deletion', 'insertion', 'assimilation', 'metathesis'], 1, 'Nothing becomes schwa: a sound is added.'),
    q('Write: /d/ becomes [t] at the end of a word.', ['/t/ → [d] / _ #', '/d/ → [t] / # _', '/d/ → [t] / _ #', '[t] → /d/ / _ #'], 2, 'Basic /d/, output [t], word-final environment.'),
    q('Why write [−voice, −continuant] instead of p, t, k?', ['it is shorter', 'it shows the rule applies to a natural class', 'it is required by IPA', 'it sounds better'], 1, 'One rule for the whole class captures the pattern.'),
    q('In the derivation of <i>feel</i>, why must the dark-l rule come first?', ['alphabetical order', 'the vowel rule needs a dark l to apply', 'it is optional', 'there is no order'], 1, 'Rule ordering: the second rule depends on the first.'),
  ],
};
