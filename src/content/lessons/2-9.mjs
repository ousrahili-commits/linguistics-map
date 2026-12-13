import { q, key, cards, vs, table, note, p, ipa } from '../ui.mjs';

export default {
  id: '2-9', part: 2, num: '2.9', minutes: 7,
  title: 'Accents compared, and phonemic length',
  idea: 'Everyone has an <b>accent</b>. Phonology explains accent differences in three ways: different <b>inventories</b>, different <b>distributions</b>, or different <b>realizations</b>.',
  darija: 'كلشي عندو لكنة، والفونولوجيا كتفسرها',
  video: { id: '19-89IFBvNM', title: 'Language Change · Evan Ashworth' },
  sections: [
    { h: 'Accent vs dialect', html:
      vs({ t: 'Accent', html: p('Differences in <b>pronunciation</b> only (phonetics and phonology).') }, { t: 'Dialect', html: p('Differences in pronunciation <b>and</b> vocabulary and grammar.') }) +
      p('<b>Standard English</b> is a dialect (vocabulary + grammar). You can speak it with any accent: Scottish, American, Moroccan. <b>RP</b> (Received Pronunciation) is a prestige British accent; <b>GA</b> (General American) is the common American one.') },
    { h: 'Three kinds of accent difference', html:
      cards([
        { tag: 'Inventory', t: 'One accent has a phoneme the other lacks', d: 'Southern English has /ʌ/ vs /ʊ/ (<i>cud / could</i>); Northern English doesn\'t. Scottish English has /x/ (<i>loch</i> vs <i>lock</i>).' },
        { tag: 'Distribution', t: 'Same phonemes, used in different words', d: '<i>bath, laugh, dance</i>: [ɑː] in the South of England, [æ] in the North. Rhotic accents (US) say /r/ after vowels: <i>car</i>; non-rhotic ones don\'t.' },
        { tag: 'Realization', t: 'Same system, different sounds', d: '/r/ is [ɹ] in England, a tap or trill [r] in Scotland. The contrasts stay identical.' },
      ]) },
    { h: 'RP and GA side by side', html:
      table(['Word', 'RP', 'GA', 'Type of difference'], [
        ['<i>cot / caught</i>', ipa('[kɒt] / [kɔːt]'), ipa('[kɑt] / [kɔːt]'), 'inventory: RP has /ɒ/'],
        ['<i>bath</i>', ipa('[bɑːθ]'), ipa('[bæθ]'), 'distribution'],
        ['<i>here</i>', ipa('[hɪə]'), ipa('[hɪr]'), 'rhoticity: RP centring diphthong'],
        ['<i>water</i>', ipa('[wɔːtə]'), ipa('[wɑɾər]'), 'realization of /t/ (flap)'],
        ['<i>Marry/merry/Mary</i>', 'three vowels', 'one vowel [ɛ]', 'neutralization before /r/'],
      ]) },
    { h: 'Length: phonemic or allophonic?', html:
      vs({ t: 'Phonemic length', html: p('Length alone changes meaning. Limbu (Nepal) ' + ipa('[sapma]') + ' "to write" vs ' + ipa('[saːpma]') + ' "to flatter"; Malayalam ' + ipa('[ciri]') + ' "smile" vs ' + ipa('[ciːri]') + ' "shrieked". Arabic too: جمل <i>jamal</i> "camel" vs جمال <i>jamaal</i> "beauty".') },
         { t: 'Allophonic length', html: p('Length is predictable. In Scottish English some vowels are long only at the end of a word or before /v ð z r/: <i>breeze</i> [briːz] vs <i>beef</i> [bif]. In RP, vowels are longer before voiced consonants: <i>bad</i> vs <i>bat</i>.') }) +
      key('The same phonetic fact (a long vowel) can be <b>phonemic</b> in one language and <b>allophonic</b> in another. That is the central lesson of phonology.') },
    { h: 'Learners and phonology', html:
      p('Learning a new language is hard in two different ways:') +
      vs({ t: 'Articulatory difficulty', html: p('A new sound you have never made: Japanese speakers learning English [l]; French speakers learning [ð], who often say [z] or [d].') },
         { t: 'Phonological difficulty', html: p('Sounds you already make, but your mind files them as one phoneme. Korean speakers make [l] and [ɾ], yet find the English /l/–/r/ contrast hard, because in Korean they are allophones.') }) +
      note('Babies of 6 months can hear the difference between aspirated and unaspirated stops. English-learning children later stop noticing it, because it never changes meaning in English.') },
  ],
  exam: { q: 'Give one inventory and one distributional difference between two English accents.', a: 'Inventory: Southern English has two phonemes /ʊ/ and /ʌ/ (<i>could / cud</i>), Northern English has only /ʊ/. Distribution: both accents have /æ/ and /ɑː/, but <i>bath, laugh</i> take /ɑː/ in the South and /æ/ in the North.' },
  trap: 'A <b>realizational</b> difference changes no contrasts (just how a phoneme sounds). An <b>inventory</b> difference adds or removes a phoneme. Don\'t mix them.',
  quiz: [
    q('An accent differs from a dialect because an accent concerns…', ['grammar', 'pronunciation only', 'vocabulary', 'writing'], 1, 'Dialect = pronunciation + grammar + vocabulary.'),
    q('Scottish English distinguishes <i>loch</i> and <i>lock</i>. This is a difference of…', ['distribution', 'inventory', 'realization', 'stress'], 1, 'Scottish English has an extra phoneme /x/.'),
    q('[ɑː] vs [æ] in <i>bath</i> (South vs North) is…', ['inventory', 'distribution', 'realization', 'neutralization'], 1, 'Both accents have both phonemes; they use them in different words.'),
    q('In Limbu, [sapma] and [saːpma] mean different things. Length is…', ['allophonic', 'phonemic', 'free variation', 'stress'], 1, 'Length alone changes meaning.'),
    q('Korean speakers find /l/–/r/ hard mainly because…', ['they cannot pronounce [l]', 'in Korean [l] and [ɾ] are allophones of one phoneme', 'Korean has no r', 'of spelling'], 1, 'The difficulty is mental (phonological), not articulatory.'),
    q('A rhotic accent…', ['drops r after vowels', 'pronounces r after vowels too', 'has no r', 'trills every r'], 1, 'GA is rhotic: car [kɑr].'),
  ],
};
