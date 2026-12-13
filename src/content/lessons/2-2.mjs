import { q, key, cards, vs, table, note, p, ipa, flips } from '../ui.mjs';

export default {
  id: '2-2', part: 2, num: '2.2', minutes: 8,
  title: 'Minimal pairs and the three distributions',
  idea: 'Two sounds are <b>two phonemes</b> if swapping them changes meaning. They are <b>allophones</b> if they never meet in the same place, or if swapping them changes nothing.',
  darija: 'إلا بدلتي الصوت وتبدل المعنى، راه فونيمين',
  sections: [
    { h: 'Minimal pairs: the proof', html:
      key('A <b>minimal pair</b> is two words with <b>different meanings</b> that are identical except for <b>one sound in the same position</b>.') +
      p('Exercise from class. Each pair proves two phonemes:') +
      table(['Phonemes', 'Minimal pair'], [[ipa('/k/ /g/'), '<i>clad / glad</i>'], [ipa('/l/ /r/'), '<i>leap / reap</i>'], [ipa('/p/ /f/'), '<i>pat / fat</i>'], [ipa('/tʃ/ /dʒ/'), '<i>chin / gin</i>'], [ipa('/s/ /z/'), '<i>sip / zip</i>'], [ipa('/iː/ /e/'), '<i>bead / bed</i>']]) +
      note('<b>Count sounds, not letters.</b> <i>knot / lot</i> is a minimal pair ([n] vs [l]). <i>pat / tap</i> is not: the sounds are in different positions.') },
    { h: 'The three distributions', html:
      p('<b>Distribution</b> = the set of places in a word where a sound can appear. Two sounds can relate in three ways:') +
      cards([
        { tag: 'Contrastive (parallel)', t: 'Same place, new meaning', d: 'They occur in the same environment and change meaning. <b>Two phonemes.</b> <i>pin / bin</i>.' },
        { tag: 'Complementary', t: 'Never in the same place', d: 'Where one occurs, the other never does. <b>Allophones of one phoneme.</b> [pʰ] / [p].' },
        { tag: 'Free variation', t: 'Same place, same meaning', d: 'Both can occur in the same place and nothing changes. <b>Allophones.</b> Released or unreleased t at the end of <i>cat</i>.' },
      ]) },
    { h: 'Complementary distribution', html:
      p('Your professor\'s definition: the allophones of a phoneme <b>never appear in the same phonetic environment</b>. Where one occurs, the other cannot.') +
      table(['Phoneme', 'Allophone', 'Where it appears'], [
        [ipa('/p/'), ipa('[pʰ]'), 'start of a stressed syllable: <i>pit</i> ' + ipa('[pʰɪt]')],
        [ipa('/p/'), ipa('[p]'), 'after /s/: <i>spit</i> ' + ipa('[spɪt]')],
        [ipa('/l/'), ipa('[l]'), 'before a vowel: <i>leaf</i>'],
        [ipa('/l/'), ipa('[ɫ]'), 'after a vowel: <i>feel</i>'],
        [ipa('/ɪ/'), ipa('[ɪ̃]'), 'before a nasal in the same syllable: <i>sin</i>'],
      ]) +
      note('<b>Like Superman and Clark Kent:</b> never seen in the same place, because they are one person. Swapping them sounds foreign but never changes the meaning.') },
    { h: 'The phonemic principle', html:
      vs({ t: 'Same phoneme if…', html: '<ol><li>they are in <b>complementary</b> distribution, <b>and</b></li><li>they are <b>phonetically similar</b>.</li></ol>' },
         { t: 'Different phonemes if…', html: '<ol><li>they are in <b>parallel</b> (overlapping) distribution, <b>and</b></li><li>they create a <b>meaning contrast</b>.</li></ol>' }) +
      key('<b>Why similarity matters:</b> [h] only starts syllables and [ŋ] only ends them, so they are complementary. But they are completely different sounds, and [ŋ] behaves like the other nasals. So /h/ and /ŋ/ are <b>two phonemes</b>.') },
    { h: 'Free variation is not always free', html:
      p('Many speakers say <i>water</i> with [t] or with a glottal stop [ʔ], and the meaning stays the same. Phonetically this is free variation. But listeners judge the [ʔ] version as lower status: the choice depends on <b>social</b> factors, not on the sounds around it.') },
    { h: 'Two ways phonemes contrast', html:
      p('From your class notes: phonemes are distinctive in two ways.') +
      flips([
        { f: 'Minimal pairs', b: 'pat / bat: one sound swapped, new word.' },
        { f: 'Voicing', b: '/s/ voiceless vs /z/ voiced: <i>sip / zip</i>' },
        { f: 'Place', b: '/t/ alveolar vs /k/ velar: <i>tan / can</i>' },
        { f: 'Manner', b: '/t/ stop vs /s/ fricative: <i>tip / sip</i>' },
        { f: 'Vowel height / backness', b: '/iː/ high front vs /uː/ high back: <i>feet / food</i>' },
      ]) },
  ],
  exam: { q: 'Are [pʰ] and [p] two phonemes in English? Justify.', a: 'No. They are in complementary distribution: [pʰ] occurs at the start of stressed syllables (<i>pit</i>) and [p] after /s/ (<i>spit</i>); there is no minimal pair. They are phonetically similar (both voiceless bilabial stops). So they are allophones of one phoneme, /p/.' },
  trap: 'Complementary distribution alone is not enough: the sounds must also be <b>phonetically similar</b> ([h] and [ŋ] are complementary but two phonemes). And always give the <b>evidence</b> (the environments or the minimal pair), not only the answer.',
  quiz: [
    q('Which is a minimal pair?', ['pat / tap', 'ship / sheep', 'cat / cuts', 'know / no'], 1, '/ɪ/ vs /iː/ in the same position. know/no sound identical.'),
    q('Sounds that never occur in the same environment are in…', ['contrastive distribution', 'complementary distribution', 'free variation', 'a minimal pair'], 1, 'Complementary: where one appears, the other cannot.'),
    q('Clear [l] and dark [ɫ] in English are…', ['two phonemes', 'allophones in complementary distribution', 'in free variation', 'a minimal pair'], 1, 'Clear before vowels, dark after them.'),
    q('[h] and [ŋ] never occur in the same place. Why are they still two phonemes?', ['They are both voiced', 'They are not phonetically similar', 'They form a minimal pair', 'They are allophones'], 1, 'Allophones must be similar sounds.'),
    q('Released or unreleased [t] at the end of <i>cat</i>, same meaning:', ['contrastive', 'complementary', 'free variation', 'neutralization'], 2, 'Same place, no change of meaning.'),
    q('<i>tan / can</i> shows a contrast in…', ['voicing', 'place', 'manner', 'height'], 1, '/t/ alveolar vs /k/ velar.'),
  ],
};
