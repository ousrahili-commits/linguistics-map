import { q, key, cards, vs, table, note, p, ipa, ar, flips } from '../ui.mjs';

export default {
  id: '2-6', part: 2, num: '2.6', minutes: 9,
  title: 'Phonological processes',
  idea: 'Sounds change because of their neighbours: they become <b>more alike</b> (assimilation), <b>less alike</b> (dissimilation), get <b>added</b>, <b>dropped</b> or <b>swapped</b>.',
  darija: 'الأصوات كتبدل حسب الجيران ديالها',
  sections: [
    { h: 'The five processes', html:
      cards([
        { tag: 'Assimilation', t: 'More alike', d: 'A sound copies a feature of its neighbour. <i>input</i> → [ɪmpʊt]' },
        { tag: 'Dissimilation', t: 'Less alike', d: 'Two similar sounds become different. Latin <i>-alis</i> → <i>-aris</i>: <i>angular</i>' },
        { tag: 'Insertion (epenthesis)', t: 'A sound is added', d: '<i>hamster</i> → [hæmpstə], <i>prince</i> → [prɪnts]' },
        { tag: 'Deletion (elision)', t: 'A sound is dropped', d: '<i>camera</i> → [kæmrə], <i>friends</i> → [frenz]' },
        { tag: 'Metathesis', t: 'Two sounds swap', d: '<i>ask</i> → [æks]; Arabic dialects ' + ar('زوج') + ' → ' + ar('جوز') },
      ]) +
      key('Why? Mostly <b>ease of articulation</b>: the mouth takes a shortcut. Assimilation depends on speakers and speed.') },
    { h: 'Assimilation, the most asked', html:
      p('Your professor\'s definition: <b>two sounds influence each other</b>. Three questions describe any case:') +
      vs({ t: 'Regressive', html: p('The <b>following</b> sound influences the <b>preceding</b> one (←). <i>five pounds</i> ' + ipa('[faɪf paʊndz]') + ': [p] makes [v] voiceless. Partial assimilation.') },
         { t: 'Progressive', html: p('The <b>preceding</b> sound influences the <b>following</b> one (→). <i>worked</i> ' + ipa('[wɜːkt]') + ': voiceless [k] makes /d/ voiceless. Partial assimilation.') }) +
      vs({ t: 'Partial', html: p('Only one feature is copied (voicing, or place).') }, { t: 'Complete', html: p('The two sounds become <b>identical</b>: <i>football</i> ' + ipa('[fʊbbɔːl]') + '.') }) +
      table(['Feature copied', 'Example'], [
        ['<b>Place</b>', '<i>input</i> [ɪmpʊt], <i>ten bikes</i> [tem baɪks], <i>comfort</i> [ɱf], <i>incredible</i> [ŋk]'],
        ['<b>Voicing</b>', '<i>five pounds</i> [f p], <i>have to</i> [hæftə], <i>cats</i> [s], <i>worked</i> [t]'],
        ['<b>Nasality</b>', '<i>bean</i> [bĩːn]: the vowel becomes nasal before [n]'],
        ['<b>Palatalization</b>', '<i>because you</i> [bɪkɒʒju], <i>did you</i> [dɪdʒu]: sounds move towards the palate before [j]'],
      ]) +
      note('<b>Arabic does it too:</b> in ' + ar('الشمس') + ' the /l/ of the article becomes [ʃ]: [aʃʃams]. That is complete regressive assimilation, before the "sun letters".') +
      note('<b>How to analyse five pounds:</b> place of articulation of [v]→[f]? no change. Manner? no change. Voicing? yes ✓. So: regressive partial assimilation in voicing.') },
    { h: 'Dissimilation, insertion, deletion, metathesis', html:
      table(['Process', 'Example', 'What happened'], [
        ['Dissimilation', 'Latin -alis → -aris after an l: <i>angul-ar</i>, but <i>annu-al</i>', 'avoid two [l] close together'],
        ['Dissimilation', '<i>fifth</i> → [fɪft]', 'two fricatives → fricative + stop'],
        ['Insertion', '<i>prince</i> [prɪnts], <i>hamster</i> [hæmpstə]', 'timing: velum and tongue change at different moments'],
        ['Insertion', 'C ə C: <i>athlete</i> → [æθəliːt]', 'a vowel breaks a cluster'],
        ['Deletion', '<i>okay</i> → [kʰeɪ], <i>last night</i> [lɑːs naɪt]', 'easier and faster'],
        ['Metathesis', 'Czech <i>velryba</i> → <i>verlyba</i>; Leti (obligatory)', 'two neighbours swap'],
      ]) },
    { h: 'More rules from class', html:
      vs({ t: 'Vowel lengthening', html: p('Vowels are longer before a voiced consonant: <i>bad</i> [bæːd] vs <i>bat</i> [bæt].') },
         { t: '[aɪ] raising (exercise)', html: p(ipa('[aɪ] → [ʌɪ]') + ' before voiceless consonants: <i>write</i> [rʌɪt] vs <i>ride</i> [raɪd] in some accents.') }) +
      p('German and Czech: <b>final devoicing</b>, ' + ipa('/hund/ → [hunt]') + ' <i>Hund</i> "dog". Spanish: voiced stops become fricatives between vowels.') },
    { h: 'Name the process', html: flips([
      { f: 'input → [ɪmpʊt]', b: 'Regressive place assimilation' },
      { f: 'camera → [kæmrə]', b: 'Deletion (elision)' },
      { f: 'athlete → [æθəliːt]', b: 'Insertion (epenthesis)' },
      { f: 'ask → [æks]', b: 'Metathesis' },
      { f: 'football → [fʊbbɔːl]', b: 'Complete assimilation' },
      { f: 'worked [wɜːkt]', b: 'Progressive voicing assimilation' },
    ]) },
  ],
  exam: { q: 'Analyse "five pounds" pronounced [faɪf paʊndz].', a: 'Regressive, partial assimilation: the following voiceless [p] influences the preceding /v/, which becomes voiceless [f]. Only voicing changes; place and manner stay the same.' },
  trap: '<b>The sound that changes decides the direction.</b> If the first sound changes (because of the second), it is regressive. If the second changes, progressive. One symbol more = insertion; one less = deletion.',
  quiz: [
    q('<i>impossible</i>: in- → im- before [p]. Which process?', ['dissimilation', 'place assimilation', 'metathesis', 'deletion'], 1, 'The nasal copies the bilabial place of [p].'),
    q('In <i>five pounds</i>, which sound changes?', ['[p]', '[v] → [f]', '[aɪ]', 'none'], 1, 'The first sound changes because of the second: regressive.'),
    q('<i>football</i> [fʊbbɔːl] is…', ['partial assimilation', 'complete assimilation', 'insertion', 'dissimilation'], 1, 'The two sounds become identical.'),
    q('<i>worked</i> [wɜːkt]: /d/ → [t] after [k]. Direction?', ['regressive', 'progressive', 'none', 'metathesis'], 1, 'The preceding sound influences the following one.'),
    q('[prɪnts] for <i>prince</i> shows…', ['deletion', 'insertion', 'metathesis', 'neutralization'], 1, 'A [t] is added.'),
    q('Arabic ' + ar('الشمس') + ' [aʃʃams] shows…', ['dissimilation', 'complete regressive assimilation', 'insertion', 'metathesis'], 1, 'The /l/ becomes identical to the following [ʃ].'),
    q('<i>ask</i> said [æks] is…', ['assimilation', 'metathesis', 'deletion', 'insertion'], 1, 'The [s] and [k] swap places.'),
  ],
};
