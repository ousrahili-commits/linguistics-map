import { q, key, cards, vs, ul, table, flips, note, p, ipa, examples } from '../ui.mjs';

export default {
  id: '1-1', part: 1, num: '1.1', minutes: 6,
  title: 'Phonetics and the IPA',
  idea: '<b>Phonetics</b> is the study of speech <b>sounds</b>. To write sounds exactly, linguists use the <b>IPA</b>, where one symbol always means one sound.',
  darija: 'الفونيتيك كيدرس الأصوات، ماشي الحروف',
  video: { id: 'mOd3iDQLnKE', title: 'Phonetics, part 1 · Evan Ashworth' },
  sections: [
    { h: 'Three branches of phonetics', html:
      p('A sound has a life in three steps: someone makes it, it travels through the air, someone hears it. Each step has its own branch:') +
      cards([
        { big: '👄', tag: 'Articulatory', t: 'Making sounds', d: 'How the mouth, tongue, lips and vocal folds <b>produce</b> sounds. This is the branch your exam is about.' },
        { big: '〰', tag: 'Acoustic', t: 'The sound wave', d: 'The <b>physical properties</b> of the sound as it travels through the air.' },
        { big: '👂', tag: 'Auditory', t: 'Hearing sounds', d: 'How the ear and brain <b>perceive</b> the sound.' },
      ]) },
    { h: 'Sounds are not letters', html:
      key('Your class notes: <b>sounds are independent of spelling.</b> English spelling is a bad guide to pronunciation, so we never trust letters.') +
      table(['Problem', 'Examples'], [
        ['One letter, different sounds', '<b>c</b> in <i>cat</i> ' + ipa('[k]') + ' and <i>city</i> ' + ipa('[s]') + '; <b>g</b> in <i>gap</i> and <i>beige</i>'],
        ['One sound, different spellings', ipa('[iː]') + ' in <i>see, sea, piece, receive, people</i>'],
        ['Silent letters', '<i>know, lamb, though</i> ' + ipa('[ðəʊ]')],
        ['Two letters, one sound', '<i>sh</i>ip ' + ipa('[ʃ]') + ', <i>th</i>in ' + ipa('[θ]') + ', si<i>ng</i> ' + ipa('[ŋ]')],
        ['Where words split', '<i>grey day</i> and <i>grade A</i>; <i>ice cream</i> and <i>I scream</i> sound almost the same'],
      ]) },
    { h: 'The IPA and the brackets', html:
      p('The <b>International Phonetic Alphabet</b> (first published in 1888) gives every sound of every language its own symbol. A symbol always means the same sound: ' + ipa('[g]') + ' is always the sound in <i>gap</i>, never the one in <i>beige</i>.') +
      vs({ t: '[ square brackets ]', html: p('For <b>sounds</b> as they are pronounced (phonetics). ' + ipa('[pʰɪn]')) },
         { t: '/ slashes /', html: p('For <b>phonemes</b>, the sounds in your mind (phonology, Part 2). ' + ipa('/pɪn/')) }) +
      note('<b>Exam rule from class:</b> when you transcribe sounds, always use square brackets.') },
    { h: 'Practise transcribing', html:
      p('These are the words from your class notes. Say each one aloud, then tap to check:') +
      flips([
        { f: 'heat', b: ipa('[hiːt]') },
        { f: 'stroke', b: ipa('[strəʊk]') },
        { f: 'scream', b: ipa('[skriːm]') },
        { f: 'fruit', b: ipa('[fruːt]') + '<br>the <i>ui</i> is one long vowel' },
        { f: 'preacher', b: ipa('[priːtʃə]') + '<br><i>ch</i> = one sound' },
        { f: 'crash', b: ipa('[kræʃ]') },
        { f: 'though', b: ipa('[ðəʊ]') + '<br><i>gh</i> is silent' },
        { f: 'thing', b: ipa('[θɪŋ]') + '<br><i>ng</i> = one sound' },
      ]) },
    { h: 'English sounds in numbers', html:
      cards([{ big: '24', t: 'consonant phonemes', d: 'p b t d k g tʃ dʒ f v θ ð s z ʃ ʒ h m n ŋ l r w j' }, { big: '12', t: 'pure vowels', d: 'iː ɪ e æ ʌ ɑː ɒ ɔː ʊ uː ɜː ə' }, { big: '8', t: 'diphthongs', d: 'eɪ aɪ ɔɪ əʊ aʊ ɪə eə ʊə' }]) +
      p('That is British English (RP). You will meet all of them in the next lessons.') },
  ],
  exam: { q: 'Why do linguists use the IPA instead of normal spelling?', a: 'Because spelling is not consistent: one letter can stand for several sounds (<i>c</i> in <i>cat</i>/<i>city</i>), one sound has several spellings (<i>see, sea</i>), and some letters are silent (<i>know</i>). In the IPA, one symbol always represents one sound, so transcriptions are exact.' },
  trap: 'Count <b>sounds</b>, not letters. <i>Thought</i> has 7 letters but only 3 sounds: ' + ipa('[θɔːt]') + '. And always put sounds in <b>[ ]</b>, not between slashes, unless the question is about phonemes.',
  quiz: [
    q('Which branch of phonetics studies how sounds are produced?', ['Acoustic', 'Auditory', 'Articulatory', 'Phonology'], 2, 'Articulatory phonetics: production by the speech organs.'),
    q('Which branch studies the physical sound wave?', ['Acoustic', 'Auditory', 'Articulatory', 'Morphology'], 0, 'Acoustic phonetics: the physical properties of sound.'),
    q('How many sounds are in <i>though</i>?', ['6', '4', '2', '3'], 2, ipa('[ðəʊ]') + ': [ð] + the diphthong [əʊ]. Count sounds, not letters.'),
    q('Which brackets do we use for sounds as pronounced?', ['/ /', '[ ]', '{ }', '( )'], 1, 'Square brackets for phonetic transcription.'),
    q('What is special about IPA symbols?', ['They are English letters', 'One symbol always means one sound', 'They show stress only', 'They change by language'], 1, 'Each symbol has a constant value.'),
    q('The transcription of <i>crash</i> is…', [ipa('[kræʃ]'), ipa('[crash]'), ipa('[kræsh]'), ipa('[kraʃ]')], 0, 'c = [k], a = [æ], sh = one sound [ʃ].'),
  ],
};
