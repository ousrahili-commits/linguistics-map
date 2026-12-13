import { q, key, cards, table, note, p, ipa, flips } from '../ui.mjs';

export default {
  id: '2-4', part: 2, num: '2.4', minutes: 8,
  title: 'Distinctive features and natural classes',
  idea: 'Every sound is a bundle of <b>features</b> marked + or −. Sounds that share features form a <b>natural class</b>, and phonological rules apply to whole classes.',
  darija: 'كل صوت مجموعة ديال الخصائص: زائد ولا ناقص',
  sections: [
    { h: 'Why features?', html:
      p('A minimal pair differs in <b>at least one distinctive feature</b>. ' + ipa('/p/') + ' and ' + ipa('/b/') + ' differ only in voicing:') +
      table(['', '/p/ pat', '/b/ bat'], [['voice', '−', '+'], ['labial', '+', '+'], ['continuant', '−', '−'], ['nasal', '−', '−']]) +
      key('Features let one rule cover many sounds. Instead of three rules for /p/, /t/, /k/, write one rule for <b>[−voice, −continuant]</b> sounds.') },
    { h: 'The features from class', html:
      cards([
        { tag: '[syllabic]', t: 'Can be the heart of a syllable', d: 'Vowels are [+syllabic]. Nasals and liquids are [+syllabic] at the end of a word after a consonant: <i>bottle, button</i>.' },
        { tag: '[sonorant]', t: 'Air flows freely, musical', d: '[+sonorant]: vowels, nasals, liquids, glides (semi-vowels /j/ /w/). Obstruents are [−sonorant].' },
        { tag: '[consonantal]', t: 'A real constriction in the mouth', d: 'Consonants are [+consonantal]. Vowels and the glides /w j/ are [−consonantal].' },
        { tag: '[continuant]', t: 'Air keeps flowing', d: '[−continuant]: stops, affricates, nasals (the mouth is closed). Fricatives, liquids, glides, vowels are [+continuant].' },
        { tag: '[strident]', t: 'Noisy friction', d: '[+strident]: the hissing fricatives and affricates /s z ʃ ʒ tʃ dʒ/ (plus /f v/ in some books).' },
        { tag: '[nasal]', t: 'Velum down', d: '[+nasal]: /m n ŋ/. Everything else is [−nasal].' },
        { tag: '[voice]', t: 'Vocal folds vibrate', d: '[+voice] /b d g v z/…; [−voice] /p t k f s/…' },
      ]) +
      note('<b>Books disagree on a few sounds</b> (/h/, /l/, /f v/ for strident). Use your professor\'s table if he gives one.') },
    { h: 'Natural classes', html:
      p('A <b>natural class</b> is a group of sounds that share one or more features, and only those sounds have them. Your professor\'s example:') +
      key('[+voiced, +nasal, −oral] = ' + ipa('{ m, n, ŋ }') + ', the nasal sounds.') +
      table(['Class', 'Features', 'Sounds'], [
        ['Sibilants', '[+strident] hissing', ipa('s z ʃ ʒ tʃ dʒ')],
        ['Voiceless stops', '[−voice, −continuant, −nasal]', ipa('p t k')],
        ['Nasals', '[+nasal]', ipa('m n ŋ')],
        ['Liquids', '[+sonorant, +consonantal, +continuant, −nasal]', ipa('l r')],
        ['Glides', '[+sonorant, −consonantal, −syllabic]', ipa('w j')],
        ['Obstruents', '[−sonorant]', 'stops, fricatives, affricates'],
      ]) +
      note('<b>A rule from class:</b> English never puts a sibilant directly after a sibilant inside a word. That is why the plural of <i>bus</i> needs an extra vowel: <i>buses</i> [bʌsɪz].') },
    { h: 'Feature matrix and redundancy', html:
      table(['', 'x (Scots loch)', 'k', 'g', 'ŋ'], [['velar', '+', '+', '+', '+'], ['voice', '−', '−', '+', '+'], ['continuant', '+', '−', '−', '−'], ['nasal', '−', '−', '−', '+']]) +
      p('[+voice] is <b>redundant</b> for /ŋ/: all English nasals are voiced, so it adds nothing. Aspiration is not a feature of English phonemes at all, because it is predictable.') +
      p('Feature systems: Jakobson, Fant and Halle (1952), then Chomsky and Halle, <i>The Sound Pattern of English</i> (1968).') },
    { h: 'Name the class', html: flips([
      { f: 'p t k', b: 'voiceless stops [−voice, −continuant]' },
      { f: 'm n ŋ', b: 'nasals [+nasal]' },
      { f: 's z ʃ ʒ tʃ dʒ', b: 'sibilants [+strident]' },
      { f: 'w j', b: 'glides [−consonantal, +sonorant]' },
      { f: 'f v θ ð s z', b: 'voiceless and voiced fricatives (non-sibilant + sibilant) [+continuant, −sonorant]' },
    ]) },
  ],
  exam: { q: 'Give the features shared by /m n ŋ/ and explain what a natural class is.', a: '/m n ŋ/ are [+voice, +nasal, +sonorant, −continuant]. A natural class is a set of sounds sharing one or more features that no other sound in the set of the language shares together; rules apply to the whole class at once.' },
  trap: 'The name must fit <b>every</b> sound in the group. "Fricatives" fails if the group contains [d]. Use the most exact name: <i>voiceless stops</i>, not just <i>consonants</i>.',
  quiz: [
    q('Which feature separates /s/ and /z/?', ['nasal', 'voice', 'continuant', 'strident'], 1, 'Same place and manner; only voicing differs.'),
    q('Which sounds are [−continuant]?', ['f v s z', 'p t k m n', 'l r w j', 'vowels'], 1, 'Stops and nasals block the air in the mouth.'),
    q('[+voiced, +nasal] describes…', ['p b', 'm n ŋ', 's z', 'l r'], 1, 'The English nasals.'),
    q('Which group is a natural class?', ['p, s, m', 's, z, ʃ, ʒ', 'k, l, a', 'b, f, j'], 1, 'Sibilants share [+strident].'),
    q('/w/ and /j/ are…', ['[+consonantal]', '[−sonorant]', '[−consonantal, +sonorant]', '[+nasal]'], 2, 'Glides behave like vowels: no real constriction.'),
    q('Why is [+voice] redundant for English /ŋ/?', ['/ŋ/ is voiceless', 'all English nasals are voiced anyway', 'it is a vowel', 'it is aspirated'], 1, 'Predictable from [+nasal].'),
  ],
};
