import { q, key, cards, vs, table, steps, note, p, ipa } from '../ui.mjs';

export default {
  id: '2-7', part: 2, num: '2.7', minutes: 9,
  title: 'Underlying forms, alternants and neutralization',
  idea: 'Each morpheme is stored with <b>one form</b> in the mind. Rules then give it several pronunciations (<b>alternants</b>). Sometimes a contrast disappears in one position: <b>neutralization</b>.',
  darija: 'شكل واحد فراسنا، وبزاف ديال النطقات',
  sections: [
    { h: 'One prefix, four pronunciations', html:
      p('The negative prefix <i>in-</i> changes with the next sound:') +
      table(['Word', 'Prefix said', 'Next sound'], [['<i>impossible, imbalanced</i>', ipa('[ɪm]'), 'bilabial'], ['<i>infelicitous</i>', ipa('[ɪɱ]'), 'labiodental'], ['<i>intangible, indirect, insane</i>', ipa('[ɪn]'), 'alveolar'], ['<i>incorrect, inglorious</i>', ipa('[ɪŋ]'), 'velar'], ['<i>inactive, inaudible</i>', ipa('[ɪn]'), '<b>a vowel</b>']]) +
      key('Before a vowel nothing can influence the nasal, and it is [n]. So the stored (underlying) form is <b>/ɪn/</b>, and a rule of nasal assimilation does the rest. The four pronunciations are its <b>alternants</b>.') +
      note('Same with <i>un-</i>: <i>unclear</i> [ʌŋ], <i>unbearable</i> [ʌm], <i>unfair</i> [ʌɱ], but <i>unaided</i> [ʌn].') },
    { h: 'The endings adjust too', html:
      cards([
        { big: '/z/', tag: 'Plural, 3rd person -s', t: '[s] [z] [ɪz]', d: '<i>cats</i> [s] after voiceless, <i>dogs</i> [z] after voiced, <i>buses</i> [ɪz] after a sibilant.' },
        { big: '/d/', tag: 'Past -ed', t: '[t] [d] [ɪd]', d: '<i>worked</i> [t] after voiceless, <i>played</i> [d] after voiced, <i>wanted</i> [ɪd] after [t]/[d].' },
      ]) +
      p('This is "morpheme adjustment", point 4 of what phonology tells you. Morphology (lesson 3.6) studies these forms as <b>allomorphs</b>.') },
    { h: 'Neutralization', html:
      key('<b>Neutralization</b> = a contrast between two phonemes is <b>suspended</b> in a certain position. The contrast exists elsewhere, but not there.') +
      vs({ t: 'German final devoicing', html: p('<i>Rad</i> "wheel" and <i>Rat</i> "advice" are both ' + ipa('[ʁaːt]') + '. In the plural the difference comes back: <i>Räder</i> [d] vs <i>Räte</i> [t]. Word-finally, /d/ and /t/ are neutralized.') },
         { t: 'English nasals before stops', html: p('Before /p/ you can only have [m], before /k/ only [ŋ]: <i>input, increase</i>. The /m n ŋ/ contrast is neutralized there.') }) +
      p('<b>Trubetzkoy</b> (Prague School) called the sound in that position an <b>archiphoneme</b>, written with a capital: <b>N</b> = "some nasal, its place decided by the next stop".') +
      note('<b>American English:</b> <i>Marry, merry, Mary</i> all become [mɛri]: three vowel phonemes neutralized before /r/. British RP keeps them apart.') },
    { h: 'Phonemic overlap and biuniqueness', html:
      p('A phone like [m] can belong to two phonemes: /m/ in <i>map</i>, and /n/ in <i>improbable</i>. This is <b>phonemic overlapping</b>. The context tells you which.') +
      p('The <b>biuniqueness condition</b> says an allophone should belong to only one phoneme. Neutralization is the exception phonologists accept.') },
    { h: 'Hidden sounds that come back', html:
      steps([
        { t: 'Linking r', d: p('Non-rhotic British speakers don\'t say the r in <i>car</i>, but they do in <i>car of the year</i>. The /r/ is stored; a rule deletes it unless a vowel follows.') },
        { t: 'Intrusive r', d: p('Some speakers even add an r that was never there: <i>law and order</i> → "lawr and order".') },
        { t: 'French liaison', d: p('<i>les gens</i> [le ʒɑ̃] but <i>les amis</i> [lez ami]: the final /z/ is stored and surfaces before a vowel.') },
      ]) },
  ],
  exam: { q: 'What is the underlying form of the prefix in- and how do you know?', a: '/ɪn/. It appears as [ɪm], [ɪɱ], [ɪn] and [ɪŋ] depending on the next consonant (nasal assimilation). Before a vowel (<i>inactive</i>) nothing influences it and it surfaces as [ɪn], so /n/ is the stored form.' },
  trap: 'Neutralization is not deletion: the sound is still there, only the <b>contrast</b> between two phonemes disappears in that position. And pick the underlying form from the context where <b>no rule</b> applies.',
  quiz: [
    q('The underlying form of <i>in-</i> is…', ['/ɪm/', '/ɪŋ/', '/ɪn/', '/ɪɱ/'], 2, 'It is [ɪn] before vowels, where no assimilation happens.'),
    q('[ɪm], [ɪn], [ɪŋ] are the prefix\'s…', ['phonemes', 'alternants', 'archiphonemes', 'minimal pairs'], 1, 'Different pronunciations of one stored form.'),
    q('German Rad and Rat sound the same because…', ['they are synonyms', '/d/ and /t/ are neutralized word-finally', 'German has no /d/', 'metathesis'], 1, 'Final devoicing suspends the contrast.'),
    q('An archiphoneme is written…', ['in lower case', 'with a capital letter, e.g. N', 'in square brackets', 'with Ø'], 1, 'Capital letters mark archiphonemes.'),
    q('"car of the year" with an [r] shows…', ['intrusive r', 'linking r: the stored /r/ appears before a vowel', 'metathesis', 'dissimilation'], 1, 'The r exists underlyingly in <i>car</i>.'),
    q('Neutralization means…', ['a sound is deleted', 'a phonemic contrast is unavailable in some position', 'two words mean the same', 'a sound is added'], 1, 'Contrast suspended in a specific context.'),
  ],
};
