import { q, key, cards, vs, table, note, p, ipa, flips } from '../ui.mjs';

export default {
  id: '1-5', part: 1, num: '1.5', minutes: 7,
  title: 'The fine details: aspiration, flaps, dark l and more',
  idea: 'The same consonant can be pronounced in slightly different ways. These <b>details</b> are tested, and they prepare you for phonology.',
  darija: 'نفس الصوت كيتنطق بطرق صغيرة مختلفة',
  sections: [
    { h: 'Sonorants and obstruents', html:
      vs({ t: 'Obstruents', html: p('The air is <b>obstructed</b>: stops, fricatives, affricates. They come in voiced/voiceless pairs.') + p(ipa('p b t d k g f v θ ð s z ʃ ʒ h tʃ dʒ')) },
         { t: 'Sonorants', html: p('The air flows <b>relatively freely</b>, so they sound musical: nasals, liquids, glides (and vowels). Always voiced in English.') + p(ipa('m n ŋ l r w j')) }) },
    { h: 'Aspiration: the puff of air', html:
      key('Hold a sheet of paper in front of your mouth. Say <i>pin</i>: the paper moves. Say <i>spin</i>: it hardly moves. The puff in <i>pin</i> is <b>aspiration</b>, written ' + ipa('[pʰ]') + '.') +
      table(['Where', 'Sound', 'Example'], [
        ['start of a stressed syllable', ipa('[pʰ] [tʰ] [kʰ]') + ' aspirated', '<i>pin, tick, kin, pot</i> ' + ipa('[pʰɒt]')],
        ['after [s]', ipa('[p] [t] [k]') + ' unaspirated', '<i>spin, stick, skin</i>'],
        ['end of a word', 'often unreleased ' + ipa('[p̚]'), '<i>stop, cap</i>'],
      ]) +
      note('<b>Only voiceless stops</b> are aspirated in English. In Hindi, Korean or Thai, aspiration can change the meaning of a word (Part 2).') },
    { h: 'Four special consonants', html:
      cards([
        { big: 'ɾ', tag: 'Flap (tap)', t: 'American t and d', d: 'A very quick tap of the tongue on the ridge between vowels: <i>water, writer, rider, Betty</i>.' },
        { big: 'ʔ', tag: 'Glottal stop', t: 'Closing the vocal folds', d: 'Replaces [t] in many accents: <i>butter</i> [bʌʔə], <i>water</i> in Cockney. Also in <i>uh-oh</i>.' },
        { big: 'r', tag: 'Trill', t: 'Rolled r', d: 'The tongue beats several times against the ridge, as in Scottish English, Spanish or Arabic ر.' },
        { big: 'ɹ', tag: 'Approximant r', t: 'English r', d: 'Most English speakers don\'t touch the ridge at all: the tongue only comes close. Some Americans curl it back (retroflex).' },
      ]) },
    { h: 'Clear l and dark l', html:
      vs({ t: 'Clear l [l]', html: p('Before a vowel: <i>leaf, light, clever</i>.') },
         { t: 'Dark l [ɫ]', html: p('After a vowel, at the end of a syllable: <i>feel, milk, pull</i>. The back of the tongue also rises towards the velum.') }) +
      p('This extra lifting of the back of the tongue is a <b>secondary articulation</b> called <b>velarization</b>. Raising the front of the tongue towards the palate instead is <b>palatalization</b>.') },
    { h: 'Nasals copy their neighbours', html:
      p('A nasal often takes the place of the consonant after it. This is <b>assimilation</b> (Part 2), and it is why you sometimes hear new nasal sounds:') +
      table(['Word', 'Nasal', 'Why'], [
        ['<i>comfort, pamphlet</i>', ipa('[ɱ]') + ' labiodental', 'before labiodental [f]'],
        ['<i>tenth</i>', ipa('[n̪]') + ' dental', 'before dental [θ]'],
        ['<i>think, incredible</i>', ipa('[ŋ]') + ' velar', 'before velar [k]'],
      ]) +
      note('<b>Nasal vs nasalized:</b> a <i>nasal</i> sound sends air through the nose only. A <i>nasalized</i> vowel sends air through mouth <b>and</b> nose, as in <i>bean</i> ' + ipa('[bĩːn]') + '.') },
    { h: 'Quick check', html: flips([
      { f: 'pin', sub: 'aspirated?', b: 'Yes: ' + ipa('[pʰɪn]') + ', start of a stressed syllable' },
      { f: 'spin', sub: 'aspirated?', b: 'No: ' + ipa('[spɪn]') + ', after [s]' },
      { f: 'feel', sub: 'which l?', b: 'Dark ' + ipa('[ɫ]') + ', end of the syllable' },
      { f: 'writer (US)', sub: 'which t?', b: 'Flap ' + ipa('[ɾ]') + ' between vowels' },
    ]) },
  ],
  exam: { q: 'Explain why the p in pin and the p in spin are different.', a: 'The p in <i>pin</i> is aspirated [pʰ]: a voiceless stop at the start of a stressed syllable is followed by a puff of air. In <i>spin</i> the [p] comes after [s], where English voiceless stops are not aspirated. English speakers hear both as the same /p/.' },
  trap: 'Aspiration happens only to <b>voiceless stops</b> (p t k), never to [b d g], and never after [s].',
  quiz: [
    q('Which word has an aspirated stop?', ['spin', 'stop', 'top', 'skin'], 2, '<i>top</i>: [tʰ] at the start of a stressed syllable. The others have [s] before the stop.'),
    q('Which group are sonorants?', ['p t k', 'f v s z', 'm n l w', 'tʃ dʒ'], 2, 'Nasals, liquids and glides let the air flow freely.'),
    q('In American <i>water</i>, the t is usually…', ['aspirated', 'a flap [ɾ]', 'a trill', 'silent'], 1, 'Between vowels Americans tap the tongue quickly: a flap.'),
    q('The l in <i>milk</i> is…', ['clear', 'dark (velarized)', 'nasal', 'voiceless'], 1, 'After a vowel at the end of the syllable: dark l.'),
    q('The n in <i>comfort</i> is often pronounced…', ['[ŋ]', '[ɱ] labiodental', '[m] bilabial', '[ʔ]'], 1, 'It copies the labiodental place of the following [f].'),
    q('A glottal stop is made by…', ['closing the lips', 'closing the vocal folds', 'touching the velum', 'rolling the tongue'], 1, 'The folds close completely, then open.'),
  ],
};
