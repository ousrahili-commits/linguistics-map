// Sound data in the professor's framing: voicing, place, manner, oral/nasal.
// Nasals are "stops, nasal" (complete closure in the mouth, air through the nose).
const C = (sym, voice, place, manner, example, extra = {}) => ({ sym, voice, place, manner, nasal: false, english: true, example, ...extra });

export const places = ['bilabial', 'labiodental', 'interdental', 'alveolar', 'post-alveolar', 'palatal', 'velar', 'uvular', 'pharyngeal', 'glottal'];

export const consonants = [
  C('p', 'voiceless', 'bilabial', 'stop', 'pin'), C('b', 'voiced', 'bilabial', 'stop', 'bin'),
  C('m', 'voiced', 'bilabial', 'stop', 'man', { nasal: true }),
  C('f', 'voiceless', 'labiodental', 'fricative', 'fan'), C('v', 'voiced', 'labiodental', 'fricative', 'van'),
  C('θ', 'voiceless', 'interdental', 'fricative', 'think'), C('ð', 'voiced', 'interdental', 'fricative', 'this'),
  C('t', 'voiceless', 'alveolar', 'stop', 'ten'), C('d', 'voiced', 'alveolar', 'stop', 'den'),
  C('n', 'voiced', 'alveolar', 'stop', 'no', { nasal: true }),
  C('s', 'voiceless', 'alveolar', 'fricative', 'sip'), C('z', 'voiced', 'alveolar', 'fricative', 'zip'),
  C('l', 'voiced', 'alveolar', 'liquid', 'leaf', { lateral: true }), C('r', 'voiced', 'alveolar', 'liquid', 'red', { note: 'often post-alveolar [ɹ]' }),
  C('ʃ', 'voiceless', 'post-alveolar', 'fricative', 'ship'), C('ʒ', 'voiced', 'post-alveolar', 'fricative', 'measure'),
  C('tʃ', 'voiceless', 'post-alveolar', 'affricate', 'church'), C('dʒ', 'voiced', 'post-alveolar', 'affricate', 'judge'),
  C('j', 'voiced', 'palatal', 'glide', 'yes'),
  C('k', 'voiceless', 'velar', 'stop', 'cat'), C('g', 'voiced', 'velar', 'stop', 'go'),
  C('ŋ', 'voiced', 'velar', 'stop', 'sing', { nasal: true }),
  C('w', 'voiced', 'labio-velar', 'glide', 'wet'),
  C('h', 'voiceless', 'glottal', 'fricative', 'hat'),
  C('q', 'voiceless', 'uvular', 'stop', 'قلب qalb', { english: false, arabic: 'ق' }),
  C('ħ', 'voiceless', 'pharyngeal', 'fricative', 'حب ħubb', { english: false, arabic: 'ح' }),
  C('ʕ', 'voiced', 'pharyngeal', 'fricative', 'عين ʕayn', { english: false, arabic: 'ع' }),
  C('ʔ', 'voiceless', 'glottal', 'stop', 'uh-oh, Cockney "wa\'er"', { english: false, arabic: 'ء' }),
  C('x', 'voiceless', 'velar', 'fricative', 'Scottish loch, خ', { english: false, arabic: 'خ' }),
];

export const describe = sym => {
  const c = consonants.find(x => x.sym === sym);
  return c ? `${c.voice} ${c.place} ${c.manner}, ${c.nasal ? 'nasal' : 'oral'}` : '';
};

// RP monophthongs, classified as in the course (Belfakir handout + class notes): [ʌ] is low central.
const V = (sym, height, backness, round, long, example) => ({ sym, height, backness, round, long, example });
export const vowels = [
  V('iː', 'high', 'front', false, true, 'beat'), V('ɪ', 'high', 'front', false, false, 'bit'),
  V('e', 'mid', 'front', false, false, 'bet'), V('æ', 'low', 'front', false, false, 'bat'),
  V('ɜː', 'mid', 'central', false, true, 'bird'), V('ə', 'mid', 'central', false, false, 'about'),
  V('ʌ', 'low', 'central', false, false, 'luck'),
  V('uː', 'high', 'back', true, true, 'boot'), V('ʊ', 'high', 'back', true, false, 'put'),
  V('ɔː', 'mid', 'back', true, true, 'bought'), V('ɒ', 'low', 'back', true, false, 'pot'),
  V('ɑː', 'low', 'back', false, true, 'father'),
];
export const describeVowel = sym => {
  const v = vowels.find(x => x.sym === sym);
  return v ? `${v.height} ${v.backness} ${v.round ? 'rounded' : 'unrounded'}, ${v.long ? 'long' : 'short'}` : '';
};

export const diphthongs = [
  { sym: 'eɪ', from: 'e', to: 'ɪ', type: 'closing', example: 'day' }, { sym: 'aɪ', from: 'a', to: 'ɪ', type: 'closing', example: 'my' },
  { sym: 'ɔɪ', from: 'ɔː', to: 'ɪ', type: 'closing', example: 'boy' }, { sym: 'əʊ', from: 'ə', to: 'ʊ', type: 'closing', example: 'go' },
  { sym: 'aʊ', from: 'a', to: 'ʊ', type: 'closing', example: 'now' }, { sym: 'ɪə', from: 'ɪ', to: 'ə', type: 'centring', example: 'near' },
  { sym: 'eə', from: 'e', to: 'ə', type: 'centring', example: 'hair' }, { sym: 'ʊə', from: 'ʊ', to: 'ə', type: 'centring', example: 'tour' },
];
