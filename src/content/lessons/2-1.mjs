import { q, key, cards, vs, table, steps, note, p, ipa, flips } from '../ui.mjs';

export default {
  id: '2-1', part: 2, num: '2.1', minutes: 7,
  title: 'Phonology: phones, phonemes and allophones',
  idea: 'Phonetics describes the sounds we <b>say</b>. Phonology studies how a language <b>organises</b> them in the mind. Its unit is the <b>phoneme</b>.',
  darija: 'الفونولوجيا: كيفاش اللغة كتنظم الأصوات فراسنا',
  video: { id: 'wA9--WJSPws', title: 'Phonemes & Allophones · Evan Ashworth' },
  sections: [
    { h: 'Phonetics vs phonology', html:
      vs({ t: 'Phonetics', html: p('The <b>physical</b> side: how sounds are made, sent and heard. Every tiny detail counts. Written in ' + ipa('[ ]') + '.') },
         { t: 'Phonology', html: p('The <b>mental</b> side: how speech sounds <b>function</b> and are <b>organised</b> in one specific language. Written in ' + ipa('/ /') + '.') }) +
      key('Your professor: phonology is <b>the study of how speech sounds form patterns</b>. Languages differ in the sounds they use and how those sounds can form sequences.') },
    { h: 'What phonology tells you', html:
      cards([
        { big: '1', t: 'Which sounds a language has', d: 'English has [θ]; French does not. Arabic has [ʕ]; English does not.' },
        { big: '2', t: 'Possible sequences', d: '<i>blick</i> could be an English word, <i>bnick</i> could not.' },
        { big: '3', t: 'Which features matter', d: 'Voicing separates <i>pat</i> and <i>bat</i>; aspiration separates nothing in English.' },
        { big: '4', t: 'How morphemes adjust', d: 'The plural and past endings change to suit their context: <i>cats</i> [s], <i>dogs</i> [z], <i>wanted</i> [ɪd].' },
      ]) +
      note('<b>Another clue from class:</b> a silent letter can come back in a related word. <i>sign / signature</i>, <i>autumn / autumnal</i>, <i>bomb / bombard</i>. Your mind stores the [g], [n], [b], even when you don\'t say them.') },
    { h: 'Phone, phoneme, allophone', html:
      table(['Term', 'What it is', 'Written', 'Example'], [
        ['<b>Phone</b>', 'any particular sound actually pronounced', '[ ]', ipa('[pʰ]') + ', ' + ipa('[p]')],
        ['<b>Phoneme</b>', 'an <b>abstract mental unit</b> that can change meaning; not directly heard', '/ /', ipa('/p/')],
        ['<b>Allophone</b>', 'a <b>predictable</b>, perceivable variant of a phoneme in a particular environment', '[ ]', ipa('[pʰ]') + ' in <i>pit</i>, ' + ipa('[p]') + ' in <i>spit</i>, ' + ipa('[p̚]') + ' in <i>stop</i>'],
      ]) +
      steps([
        { t: 'In the mind', d: p('You store <i>pit</i> and <i>spit</i> with the same phoneme ' + ipa('/p/') + '. Words are stored in the mental lexicon as strings of phonemes.') },
        { t: 'In the mouth', d: p('You pronounce ' + ipa('[pʰɪt]') + ' and ' + ipa('[spɪt]') + ': two different phones.') },
        { t: 'In the ear', d: p('An English listener hears "the same p". Those phones are <b>allophones</b> of one phoneme.') },
      ]) },
    { h: 'Same sounds, different systems', html:
      p('Languages organise the same phones differently. That is why phonology is language-specific.') +
      table(['Sounds', 'English', 'Another language'], [
        [ipa('[p] [pʰ]'), 'one phoneme /p/ (allophones)', '<b>Hindi, Korean, Thai</b>: two phonemes. Hindi ' + ipa('[pal]') + ' "take care of" vs ' + ipa('[pʰal]') + ' "knife edge"'],
        [ipa('[s] [ʃ]'), 'two phonemes: <i>see / she</i>', '<b>Japanese</b>: one phoneme; [ʃ] only before [i]'],
        [ipa('[l] [ɫ]'), 'one phoneme /l/', '<b>Polish</b>: two phonemes'],
        [ipa('[d] [ð]'), 'two phonemes: <i>den / then</i>', '<b>Spanish</b>: one phoneme; [ð] between vowels'],
      ]) },
    { h: 'Test yourself', html: flips([
      { f: 'Phoneme', b: 'Smallest unit of sound that can change meaning. Abstract, in the mind. / /' },
      { f: 'Allophone', b: 'A predictable variant of a phoneme; swapping it never changes meaning. [ ]' },
      { f: 'Phone', b: 'Any actual speech sound, as pronounced. [ ]' },
      { f: '/p/ in English', b: '[pʰ] pin · [p] spin · [p̚] stop' },
    ]) },
  ],
  exam: { q: 'What is the difference between a phoneme and an allophone? Give an example.', a: 'A phoneme is an abstract mental unit of sound that can change meaning (/p/ vs /b/: <i>pat / bat</i>). An allophone is one of its actual, predictable pronunciations in a given environment, and swapping allophones never changes meaning. /p/ in English has [pʰ] in <i>pin</i>, [p] in <i>spin</i> and [p̚] in <i>stop</i>.' },
  trap: 'Use the right brackets: <b>/ /</b> for phonemes, <b>[ ]</b> for allophones and phones. Writing /pʰ/ for English is wrong: aspiration is not a phoneme in English.',
  quiz: [
    q('Phonology studies…', ['how sounds are physically produced', 'how sounds are organised and function in a language', 'spelling', 'sentence structure'], 1, 'Phonetics = physical; phonology = mental organisation.'),
    q('A phoneme is…', ['a letter', 'any sound you hear', 'an abstract unit that can change meaning', 'a syllable'], 2, 'It lives in the mind; changing it changes the word.'),
    q('[pʰ] in <i>pin</i> and [p] in <i>spin</i> are, in English…', ['two phonemes', 'allophones of /p/', 'minimal pairs', 'morphemes'], 1, 'Predictable variants of the same phoneme.'),
    q('Which brackets for a phoneme?', ['[ ]', '/ /', '{ }', '< >'], 1, 'Slashes for phonemes.'),
    q('In Hindi, [pal] and [pʰal] mean different things. So in Hindi [p] and [pʰ] are…', ['allophones', 'two phonemes', 'free variants', 'the same sound'], 1, 'They change meaning, so they are separate phonemes in Hindi.'),
    q('<i>sign / signature</i> shows that…', ['spelling is random', 'the mind stores a [g] even when it is silent', 'English has no rules', 'g is always silent'], 1, 'The phonological form keeps the g, which surfaces in the related word.'),
  ],
};
