import { q, key, cards, vs, table, steps, note, p, ipa, flips } from '../ui.mjs';

export default {
  id: '1-6', part: 1, num: '1.6', minutes: 8,
  title: 'Vowels',
  idea: 'Vowels <b>shape the open airstream</b>: nothing blocks the air. We describe them by <b>tongue height</b>, <b>front or back</b>, <b>lip rounding</b> and <b>length</b>.',
  darija: 'الحروف الصائتة: الهوا كيدوز حر، والفم هو اللي كيتبدل',
  widget: 'vowel-chart', widgetLabel: 'The vowel chart · tap a vowel',
  video: { id: 'rulmiO9_hLc', title: 'Vowels: production and transcription · TrevTutor' },
  sections: [
    { h: 'Vowels vs consonants', html:
      vs({ t: 'Consonants', html: p('The air is <b>blocked or narrowed</b> somewhere. Described by voicing, place, manner.') },
         { t: 'Vowels', html: p('The air flows <b>freely</b>. The tongue and lips only change the shape of the mouth. Always voiced.') }) },
    { h: 'The four labels', html:
      cards([
        { big: '↕', tag: 'Height', t: 'How high is the tongue?', d: '<b>High</b> (close) ' + ipa('[iː]') + ', <b>mid</b> ' + ipa('[e]') + ', <b>low</b> (open) ' + ipa('[æ]') + '. Your jaw opens as the tongue goes down.' },
        { big: '↔', tag: 'Backness', t: 'Which part is highest?', d: '<b>Front</b> ' + ipa('[iː]') + ', <b>central</b> ' + ipa('[ə]') + ', <b>back</b> ' + ipa('[uː]') + '.' },
        { big: '◯', tag: 'Lips', t: 'Rounded or not?', d: '<b>Rounded</b> ' + ipa('[uː] [ʊ] [ɔː] [ɒ]') + '. All others are <b>unrounded</b> (spread like a smile, or neutral).' },
        { big: 'ː', tag: 'Length', t: 'Long or short?', d: '<b>Long</b> (tense) ' + ipa('[iː] [ɑː] [ɔː] [uː] [ɜː]') + '; <b>short</b> (lax) the other seven.' },
      ]) +
      key('<b>Description order:</b> height + backness + rounding (+ length). ' + ipa('[uː]') + ' = high back rounded, long.') },
    { h: 'The 12 English vowels', html:
      p('This classification follows your course handout. Use the key words from class to remember each vowel.') +
      table(['Vowel', 'Key word', 'Description'], [
        [ipa('iː'), 'beat', 'high front unrounded, long'], [ipa('ɪ'), 'bit', 'high front unrounded, short'],
        [ipa('e'), 'bet', 'mid front unrounded, short'], [ipa('æ'), 'bat', 'low front unrounded, short'],
        [ipa('ɜː'), 'bird', 'mid central unrounded, long'], [ipa('ə'), 'about', 'mid central unrounded, short (schwa)'],
        [ipa('ʌ'), 'luck', 'low central unrounded, short'], [ipa('ɑː'), 'father', 'low back unrounded, long'],
        [ipa('ɒ'), 'pot', 'low back rounded, short'], [ipa('ɔː'), 'bought', 'mid back rounded, long'],
        [ipa('ʊ'), 'put', 'high back rounded, short'], [ipa('uː'), 'boot', 'high back rounded, long'],
      ]) +
      note('<b>Books differ on a few vowels.</b> Some put [ʌ] at mid height, or use four heights (close, close-mid, open-mid, open). In the exam, follow your professor\'s chart.') },
    { h: 'Schwa: the most common vowel', html:
      p(ipa('[ə]') + ' is the short, relaxed vowel in the middle of the mouth. It appears only in <b>unstressed</b> syllables: <i>about, banana, potato, support</i>.') +
      vs({ t: '[ə] schwa', html: p('Never stressed. Very short. <i>a</i>bout') }, { t: '[ɜː] NURSE', html: p('Same place, but long and <b>can</b> be stressed. <i>b</i>i<i>rd</i>') }) },
    { h: 'Cardinal vowels: the map\'s corners', html:
      steps([
        { t: '8 reference points', d: p('Phoneticians fixed 8 <b>cardinal vowels</b> at the edges of the vowel space: 1 ' + ipa('[i]') + ' high front, 4 ' + ipa('[a]') + ' low front, 5 ' + ipa('[ɑ]') + ' low back, 8 ' + ipa('[u]') + ' high back, and points in between.') },
        { t: 'Used as a map', d: p('Real vowels of any language are placed <b>in relation</b> to them. English [iː] is close to cardinal 1, but a little lower and less front.') },
        { t: 'Secondary cardinals', d: p('Cardinals 9 to 16 are the same positions with the lip rounding <b>reversed</b>: French <i>tu</i> [y] is [i] with rounded lips.') },
      ]) },
    { h: 'British vs American', html:
      table(['Word', 'RP (British)', 'GA (American)'], [['pot', ipa('[ɒ]'), ipa('[ɑ]')], ['bath', ipa('[ɑː]'), ipa('[æ]')], ['car', ipa('[kɑː]') + ' no r', ipa('[kɑr]') + ' r pronounced']]) +
      p('RP is the accent of British dictionaries; GA (General American) is the common American accent. Both are described the same way.') },
    { h: 'Describe these', html: flips([
      { f: '[æ]', sub: 'mock exam', b: 'low front unrounded, short · <i>bat</i>' },
      { f: '[ʊ]', sub: 'mock exam', b: 'high back rounded, short · <i>put</i>' },
      { f: '[ɜː]', sub: 'mock exam', b: 'mid central unrounded, long · <i>bird</i>' },
      { f: '[ɔː]', b: 'mid back rounded, long · <i>bought</i>' },
    ]) },
  ],
  exam: { q: 'Describe the vowels [æ], [ʊ] and [ɜː]. (On the mock exam.)', a: '[æ]: low front unrounded, short (<i>bat</i>). [ʊ]: high back rounded, short (<i>put</i>). [ɜː]: mid central unrounded, long (<i>bird</i>).' },
  trap: '[æ] is <b>front</b>, not back. [ɑː] is back but <b>unrounded</b>. And never mention voicing in a vowel description.',
  quiz: [
    q('Which vowel is high front unrounded and long?', ['[ɪ]', '[iː]', '[uː]', '[e]'], 1, '[iː] as in <i>beat</i>.'),
    q('[uː] is…', ['high front rounded', 'high back rounded', 'low back rounded', 'mid central'], 1, 'The tongue back is high, lips rounded: <i>boot</i>.'),
    q('Which vowels are rounded in English?', ['iː ɪ e', 'uː ʊ ɔː ɒ', 'æ ʌ ɑː', 'ə ɜː'], 1, 'Only back vowels are rounded in English, and [ɑː] is the exception (unrounded).'),
    q('Schwa [ə] appears only in…', ['stressed syllables', 'unstressed syllables', 'long words', 'American English'], 1, 'Schwa is never stressed.'),
    q('[ɜː] in <i>bird</i> is…', ['high front', 'mid central, long', 'low back', 'mid central, short'], 1, 'Same place as schwa, but long and stressable.'),
    q('Secondary cardinal vowels differ from primary ones in…', ['height', 'backness', 'lip rounding', 'length'], 2, 'Same tongue positions, rounding reversed.'),
    q('Why don\'t we say "voiced" when describing vowels?', ['Vowels are voiceless', 'All vowels are voiced, so it tells nothing', 'It is not tested', 'Only for long vowels'], 1, 'Voicing is the same for every vowel.'),
  ],
};
