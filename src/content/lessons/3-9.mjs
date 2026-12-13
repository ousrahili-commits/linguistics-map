import { q, key, cards, vs, table, steps, note, p, flips } from '../ui.mjs';

export default {
  id: '3-9', part: 3, num: '3.9', minutes: 9,
  title: 'Morphology problems and language types',
  idea: 'You can find the morphemes of a language you don\'t speak: compare words whose meanings differ in <b>one</b> way. Then languages fall into <b>types</b> by how they build words.',
  darija: 'كيفاش تحلل كلمات لغة ما كتعرفهاش',
  video: { id: 'OiBeAe4t7sk', title: 'Morphology, part 3 · Evan Ashworth' },
  sections: [
    { h: 'The method', html:
      steps([
        { t: 'Find two words whose meanings differ in one way', d: p('<i>house</i> vs <i>my house</i>.') },
        { t: 'Find the matching difference in form', d: p('Cree <i>tʃiːmaːn</i> "canoe" vs <i>nitʃiːmaːn</i> "my canoe": <b>ni-</b> = "my".') },
        { t: 'Check with another pair', d: p('<i>soːniya</i> "money" / <i>nisoːniya</i> "my money". Confirmed.') },
        { t: 'Write the rule', d: p('(1) category, (2) the change, (3) where, (4) special conditions. "To say <i>my X</i>, add <i>ni-</i> to the start of the noun."') },
      ]) },
    { h: 'Worked example: Michoacan Aztec', html:
      table(['Word', 'Meaning', 'Word', 'Meaning'], [['kali', 'house', 'kalimes', 'houses'], ['nokali', 'my house', 'nokalimes', 'my houses'], ['mokali', 'your house', 'ikali', 'his house'], ['pelo', 'dog', 'mopelomes', 'your dogs'], ['kwahmili', 'cornfield', 'ikwahmilimes', 'his cornfields']]) +
      cards([{ big: 'no-', t: 'my', d: 'prefix' }, { big: 'mo-', t: 'your', d: 'prefix' }, { big: 'i-', t: 'his', d: 'prefix' }, { big: '-mes', t: 'plural', d: 'suffix' }]) },
    { h: 'Try it: Isleta (New Mexico)', html:
      table(['Word', 'Meaning'], [['temiban', 'I went'], ['amiban', 'You went'], ['temiwe', 'I am going'], ['mimiay', 'He was going'], ['tewanban', 'I came'], ['tewanhi', 'I will come']]) +
      flips([
        { f: 'I / you / he', b: 'te- / a- / mi-' },
        { f: 'go / come', b: 'mi / wan' },
        { f: 'past / present progressive', b: '-ban / -we' },
        { f: 'past progressive / future', b: '-ay / -hi' },
        { f: 'Order?', b: 'subject + verb + tense' },
        { f: 'He went · I will go · You were coming', b: 'mimiban · temihi · awanay' },
      ]) },
    { h: 'More data to recognise', html:
      table(['Language', 'Data', 'Process'], [
        ['Indonesian', 'rumah "house" → rumahrumah "houses"; bili "buy" → bibili "will buy"', 'full reduplication (plural), partial (future)'],
        ['Bontoc', 'fikas "strong" → fumikas "he is becoming strong"', 'infix <i>-um-</i>'],
        ['Turkish', 'ev "house", ev-ler "houses", ev-ler-in "of the houses"', 'one suffix per meaning'],
        ['French', 'je mange / ils mangent, same pronunciation [mɑ̃ʒ]', 'zero morpheme in speech'],
      ]) },
    { h: 'Language types', html:
      cards([
        { tag: 'Analytic (isolating)', t: 'One morpheme per word', d: 'Vietnamese, Chinese: grammar shown by separate words and word order.' },
        { tag: 'Agglutinating', t: 'Many suffixes, one meaning each', d: 'Turkish <i>ev-ler-in</i>, Finnish, Hungarian: pieces glue together and are easy to separate.' },
        { tag: 'Fusional', t: 'One affix, several meanings', d: 'Latin, Czech, Spanish: Czech <i>-a</i> = noun + feminine + singular + nominative at once.' },
        { tag: 'Polysynthetic', t: 'A whole sentence in one word', d: 'Eskimo <i>angyaghllangyugtuq</i> "he wants to acquire a big boat".' },
      ]) +
      note('<b>English is mixed:</b> analytic in places (<i>will go</i>, <i>has seen</i>), synthetic in others (<i>-s, -ed</i>). Morphemes per word: Greenlandic 3.72, Swahili 2.55, English 1.68, Vietnamese 1.06.') },
  ],
  exam: { q: 'Isleta: temiban "I went", amiban "You went", tewanhi "I will come". Give the morphemes for "I", "you", "come", "past", "future", and translate "You will go".', a: 'I = te-, you = a-, go = mi, come = wan, past = -ban, future = -hi. Order: subject + verb + tense. "You will go" = <b>amihi</b>.' },
  trap: 'Always <b>check</b> your morpheme with a second pair before you write it. And give the <b>order</b> of morphemes: many marks are for the rule, not only the list.',
  quiz: [
    q('Cree <i>niwiyaːʃ</i> "my meat". The morpheme for "my" is…', ['wiyaːʃ', 'ni-', '-aːʃ', 'n-'], 1, 'Same prefix as nitʃiːmaːn "my canoe".'),
    q('In Aztec, "his dogs" is…', ['nopelomes', 'ipelomes', 'mopelo', 'pelomes'], 1, 'i- (his) + pelo + -mes (plural).'),
    q('Isleta "I will go" is…', ['temiban', 'temihi', 'amihi', 'mimihi'], 1, 'te- + mi + -hi.'),
    q('Turkish ev-ler-in, one meaning per suffix, is…', ['analytic', 'agglutinating', 'fusional', 'polysynthetic'], 1, 'Pieces glue together, each with one job.'),
    q('A language where one ending marks gender, number and case at once is…', ['agglutinating', 'fusional', 'isolating', 'polysynthetic'], 1, 'The meanings fuse in one affix.'),
    q('Indonesian rumahrumah "houses" uses…', ['infixation', 'reduplication', 'suppletion', 'ablaut'], 1, 'The whole word is copied.'),
  ],
};
