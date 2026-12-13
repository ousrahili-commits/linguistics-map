import { q, key, cards, vs, table, steps, note, p, ipa, flips } from '../ui.mjs';

export default {
  id: '3-6', part: 3, num: '3.6', minutes: 8,
  title: 'Allomorphs: one morpheme, several forms',
  idea: 'An <b>allomorph</b> is one of the forms of a morpheme. The plural <i>-s</i> always means "more than one", but you say it <b>[s]</b>, <b>[z]</b> or <b>[ɪz]</b>.',
  darija: 'نفس المورفيم، نطق مختلف',
  sections: [
    { h: 'Hear it', html:
      table(['[s]', '[z]', '[ɪz]'], [['puffs', 'peas', 'peaches'], ['charts', 'charms', 'charges'], ['myths', 'mills', 'misses'], ['cakes', 'caves', 'cases'], ['flaps', 'flags', 'flashes']]) +
      key('Same meaning, three forms, and the form is <b>predictable</b>: the allomorphs are in complementary distribution, exactly like allophones.') },
    { h: 'Choose the ending in 3 questions', html:
      steps([
        { t: 'Is the last sound too similar to the ending?', d: p('Plural/3rd person: after a sibilant ' + ipa('s z ʃ ʒ tʃ dʒ') + ' → <b>[ɪz]</b>. Past: after ' + ipa('t d') + ' → <b>[ɪd]</b>.') },
        { t: 'No? Hand on the throat: is the last sound voiceless?', d: p('Voiceless ' + ipa('p t k f θ') + ' → plural <b>[s]</b>, past <b>[t]</b>.') },
        { t: 'It vibrates (voiced, or a vowel)?', d: p('→ plural <b>[z]</b>, past <b>[d]</b>.') },
      ]) +
      note('<b>The letter lies:</b> <i>pens</i> is written with s but said with [z]; <i>jumped</i> is written with d but said with [t]. Listen to sounds, not letters.') },
    { h: 'Plural and past, together', html:
      vs({ t: 'Plural / 3rd person -s · basic /z/', html: table(['Ending', 'After', 'Examples'], [['[ɪz]', 'sibilants', 'buses, roses, dishes, judges'], ['[s]', 'voiceless', 'cats, books, laughs'], ['[z]', 'voiced', 'dogs, pens, keys']]) },
         { t: 'Past -ed · basic /d/', html: table(['Ending', 'After', 'Examples'], [['[ɪd]', '[t] [d]', 'wanted, needed, hated'], ['[t]', 'voiceless', 'walked, kissed, jumped'], ['[d]', 'voiced', 'played, loved, begged']]) }) +
      p('<b>Why /z/ and /d/ are the basic forms:</b> they appear after vowels and most consonants, where nothing forces a change. The other forms come from two phonological rules (lesson 2.7): insert a vowel between too-similar sounds, then devoice after a voiceless sound.') },
    { h: 'Three kinds of conditioning', html:
      cards([
        { tag: 'Phonological', t: 'The sounds decide', d: 'plural [s z ɪz]; <i>a / an</i> (<i>an orange</i>); <i>in- im- il- ir-</i> (<i>inactive, impossible, illegal, irregular</i>); Turkish plural <i>-lar / -ler</i> by vowel harmony (<i>at-lar</i> "horses", <i>el-ler</i> "hands").' },
        { tag: 'Morphological', t: 'The word\'s class decides', d: 'Italian "you (pl.)": <i>lavor-ate</i>, <i>scriv-ete</i>, <i>dorm-ite</i>, by conjugation.' },
        { tag: 'Lexical (irregular)', t: 'The word itself decides', d: '<i>ox-en</i>, <i>child-ren</i>, <i>sheep</i> + Ø, <i>man → men</i>. Must be learned one by one.' },
      ]) +
      note('<b>The regular rule wins with new words:</b> <i>geek → geeks</i>, and with lost meanings: <i>flatfoots</i> (slang for police), not <i>*flatfeet</i>.') },
    { h: 'Practise (from our chat)', html: flips([
      { f: 'bags', b: '[z]: [g] is voiced' },
      { f: 'kissed', b: '[t]: [s] is voiceless' },
      { f: 'dishes', b: '[ɪz]: [ʃ] is a sibilant' },
      { f: 'pens', b: '[z]: [n] vibrates' },
      { f: 'watches', b: '[ɪz]: [tʃ] is a sibilant' },
      { f: 'jumped', b: '[t]: [p] is voiceless' },
      { f: 'started', b: '[ɪd]: ends in [t]' },
      { f: 'books', b: '[s]: [k] is voiceless' },
    ]) },
  ],
  exam: { q: 'Give the allomorphs of the English past tense, their environments, and the underlying form.', a: '[ɪd] after /t/ or /d/ (<i>wanted</i>); [t] after other voiceless sounds (<i>walked</i>); [d] after voiced sounds and vowels (<i>played</i>). The underlying form is /d/, the form found in the widest set of environments; the others come from vowel insertion and devoicing.' },
  trap: '<i>hated</i> takes <b>[ɪd]</b>, not [t]: the insertion rule applies first, so [ɪ] separates the two alveolar stops before devoicing could apply.',
  quiz: [
    q('Plural of <i>book</i> is pronounced with…', ['[s]', '[z]', '[ɪz]', '[d]'], 0, '[k] is voiceless.'),
    q('Plural of <i>rose</i>…', ['[s]', '[z]', '[ɪz]', '[t]'], 2, '[z] is a sibilant: insert a vowel.'),
    q('Past of <i>played</i>…', ['[t]', '[d]', '[ɪd]', '[s]'], 1, 'A vowel is voiced.'),
    q('Past of <i>needed</i>…', ['[t]', '[d]', '[ɪd]', '[z]'], 2, 'After [d].'),
    q('<i>a / an</i> are allomorphs conditioned by…', ['meaning', 'the next sound', 'gender', 'spelling'], 1, '<i>an</i> before a vowel sound.'),
    q('<i>oxen</i> shows conditioning that is…', ['phonological', 'lexical (irregular)', 'syntactic', 'semantic'], 1, 'Only this word takes -en.'),
    q('The basic form of the plural is…', ['/s/', '/z/', '/ɪz/', '/əz/'], 1, 'It appears in the widest set of environments.'),
  ],
};
