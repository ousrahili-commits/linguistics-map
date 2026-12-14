import { q, key, cards, vs, table, note, p, ipa } from '../ui.mjs';

export default {
  id: '1-7', part: 1, num: '1.7', minutes: 7,
  title: 'Diphthongs, triphthongs and suprasegmentals',
  idea: 'A <b>diphthong</b> glides between two vowel positions inside one syllable. <b>Suprasegmentals</b> (stress, intonation, tone) sit above single sounds.',
  darija: 'الصائت اللي كيتحرك، والنبرة والتنغيم',
  widget: 'vowel-chart', widgetLabel: 'Vowel chart · open the diphthong tabs',
  video: { id: 'bW6JruhVoRQ', title: 'Phonetics, part 3 · Evan Ashworth' },
  sections: [
    { h: 'Monophthong vs diphthong', html:
      vs({ t: 'Monophthong', html: p('The tongue stays in <b>one position</b>: ' + ipa('[iː]') + ' in <i>see</i>.') },
         { t: 'Diphthong', html: p('<b>Two vowel targets in one syllable</b>: the tongue glides from one to the other. ' + ipa('[aɪ]') + ' in <i>bite</i> moves from low central towards high front.') }) +
      note('<b>Careful:</b> <i>seeing</i> ' + ipa('[siːɪŋ]') + ' has [iː] then [ɪ], but in two different syllables. That is not a diphthong.') },
    { h: 'The 8 diphthongs of English (RP)', html:
      cards([
        { big: 'eɪ aɪ ɔɪ', tag: 'Closing to [ɪ]', t: 'day, my, boy', d: 'The tongue glides up and forward to [ɪ].' },
        { big: 'əʊ aʊ', tag: 'Closing to [ʊ]', t: 'go, now', d: 'The tongue glides up and back to [ʊ].' },
        { big: 'ɪə eə ʊə', tag: 'Centring to [ə]', t: 'near, hair, tour', d: 'The tongue glides to the middle, schwa.' },
      ]) +
      p('<b>On the chart at the top</b>, open the three diphthong tabs. Each arrow is one diphthong: it starts at the first vowel and points to where the tongue ends. ' + ipa('[eɪ]') + ' is the arrow from [e] to [ɪ].') +
      key('<b>Closing</b> diphthongs move towards a high (close) vowel. <b>Centring</b> diphthongs move towards the centre [ə]. Centring diphthongs exist because RP lost the r: American English says <i>here</i> with an [r] instead.') },
    { h: 'Triphthongs', html:
      p('Three vowel qualities in one go: a closing diphthong <b>plus schwa</b>. Your class example: <i>fire</i> = diphthong + schwa.') +
      table(['Triphthong', 'Example'], [[ipa('eɪə'), 'player'], [ipa('aɪə'), 'fire, higher'], [ipa('ɔɪə'), 'employer'], [ipa('əʊə'), 'lower'], [ipa('aʊə'), 'shower']]) },
    { h: 'Vowel nasalization', html:
      p('Before a nasal consonant, the velum lowers early and the vowel becomes nasal too: <i>bean</i> ' + ipa('[bĩːn]') + ', <i>ran</i> ' + ipa('[ræ̃n]') + '. In English this never changes meaning; in French it does (<i>sait / saint</i>).') },
    { h: 'Suprasegmentals: above the sounds', html:
      cards([
        { big: 'ˈ', tag: 'Stress', t: 'One syllable stands out', d: 'Louder, higher, longer. It can change the word: <i>ˈincrease</i> (noun) / <i>inˈcrease</i> (verb). Unstressed vowels often weaken: <i>ˈphotograph</i> [əʊ] vs <i>phoˈtography</i> [ə].' },
        { big: 'ː', tag: 'Length', t: 'Relative, not absolute', d: '[iː] is long compared with [ɪ]; one speaker\'s long vowel may be shorter than another\'s.' },
        { big: '↘↗', tag: 'Intonation', t: 'The melody of the sentence', d: '<i>You see him every Saturday.</i> ↘ statement. <i>You see him every Saturday?</i> ↗ question.' },
        { big: '˥˩', tag: 'Tone', t: 'Pitch changes the word', d: 'In Thai, the same syllable <i>khaa</i> means "leg", "price" or "to trade" depending on its tone. Chinese works the same way.' },
      ]) +
      note('Stress is marked with ˈ <b>before</b> the stressed syllable: ' + ipa('[ˈfəʊtəɡrɑːf]') + '.') },
    { h: 'Syllabic consonants', html:
      p('Sometimes a consonant forms a syllable on its own, with no vowel: <i>bottle</i> ' + ipa('[bɒtl̩]') + ', <i>listen</i> ' + ipa('[lɪsn̩]') + '. The small line under the symbol marks it. Only sonorants (l, n, m, r) can do this in English.') },
  ],
  exam: { q: 'What is a diphthong? Is there a diphthong in "seeing"?', a: 'A diphthong is a vowel with two targets in one syllable: the tongue glides from one position to another, e.g. [aɪ] in <i>bite</i>. In <i>seeing</i> [siːɪŋ] the [iː] and [ɪ] are in different syllables, so it is not a diphthong.' },
  trap: 'A diphthong is <b>one</b> vowel sound, not two vowels. And a triphthong is not three separate vowels: it is a closing diphthong + schwa in one syllable (<i>fire</i>).',
  quiz: [
    q('Which word has a diphthong?', ['see', 'boy', 'bed', 'put'], 1, '<i>boy</i> [ɔɪ] glides from [ɔ] to [ɪ].'),
    q('[ɪə] in <i>near</i> is…', ['a closing diphthong', 'a centring diphthong', 'a triphthong', 'a monophthong'], 1, 'It ends in schwa, the centre.'),
    q('Which is a triphthong?', ['[aɪ] my', '[aɪə] fire', '[iː] see', '[eə] hair'], 1, 'Closing diphthong [aɪ] + schwa.'),
    q('<i>ˈincrease</i> vs <i>inˈcrease</i> differ in…', ['tone', 'stress', 'intonation', 'length only'], 1, 'Stress on a different syllable: noun vs verb.'),
    q('A rising melody at the end of "You\'re coming?" is…', ['stress', 'tone', 'intonation', 'aspiration'], 2, 'Intonation = pitch over the whole sentence.'),
    q('In which language does pitch change the meaning of a single word?', ['English', 'Thai', 'French', 'Arabic'], 1, 'Thai is a tone language.'),
  ],
};
