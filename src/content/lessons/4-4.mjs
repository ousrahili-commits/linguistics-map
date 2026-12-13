import { q, key, cards, vs, table, steps, note, p } from '../ui.mjs';

export default {
  id: '4-4', part: 4, num: '4.4', minutes: 9,
  title: 'Constituents and Immediate Constituent Analysis',
  idea: 'A sentence is not a line of words: words form <b>natural groups</b> called <b>constituents</b>. Cutting a sentence into them, two at a time, is <b>Immediate Constituent Analysis (ICA)</b>.',
  darija: 'الجملة مقسمة لمجموعات، وكنقطعوها جوج بجوج',
  widget: 'tree', widgetLabel: 'ICA · John answered two questions',
  widgetData: { trees: [{ title: 'Binary cuts', b: '[S [Subject John] [Predicate [V answered] [NP [Det two] [N questions]]]]', cap: 'Cut 1: subject | predicate. Cut 2: answered | two questions. Cut 3: two | questions. The single words at the bottom are the <b>ultimate constituents</b>.' }] },
  sections: [
    { h: 'Three tests for a constituent', html:
      table(['Test', 'Question', 'The puppy played [in the garden].'], [
        ['<b>Stand alone</b>', 'Can it answer a question?', '<i>Where did the puppy play?</i> In the garden.'],
        ['<b>Replace</b>', 'Can a pronoun, <i>there</i> or <i>do so</i> replace it?', '<i>The puppy played <b>there</b>.</i>'],
        ['<b>Move</b>', 'Can it move as one block?', '<i>In the garden is where the puppy played.</i>'],
      ]) +
      note('A fourth test from the textbook: the <b>cleft</b>. <i>It is [the president of the company] who likes profits.</i> Only constituents fit there. You don\'t need every test: one or two, written out, is enough.') },
    { h: 'The famous trap', html:
      vs({ t: 'Jack ran [up the hill]', html: p('<i>Up the hill Jack ran</i> ✓. <i>up the hill</i> is a constituent: a PP.') },
         { t: 'Jack looked [up the word]', html: p('<i>*Up the word Jack looked</i> ✗. Here <i>looked up</i> goes together (a phrasal verb) and <i>the word</i> is its object NP.') }) +
      p('Same with <i>ran up the bill</i> (= made the bill big): <i>up the bill</i> is not a constituent.') },
    { h: 'ICA, the class method', html:
      steps([
        { t: 'Segmentation', d: p('Cut the sentence into its constituents.') },
        { t: 'Binary cuts', d: p('Always cut <b>in two</b>. First cut: sentence = <b>subject + predicate</b>.') },
        { t: 'Keep cutting', d: p('Cut each part in two again, until only single words are left.') },
        { t: 'Name the levels', d: p('<b>Immediate</b> constituents: the two parts of any cut. <b>Intermediate</b>: the parts in the middle levels. <b>Ultimate</b>: the single words at the end.') },
      ]) +
      key('<i>John answered two questions</i> → John | answered two questions → answered | two questions → two | questions.') },
    { h: 'Expansion and the head', html:
      p('A group can grow while doing the same job:') +
      table(['Expansion', 'Head'], [['man', 'man'], ['a nice man', 'man'], ['an elegant nice man', 'man']]) +
      p('The word that stays, and that the group cannot do without, is the <b>head</b>. Joining equals with <i>and</i> is <b>coordination</b>: <i>John and Mary</i>.') },
    { h: 'ICA solves ambiguity', html:
      vs({ t: 'intelligent | boys and girls', html: p('Both boys and girls are intelligent.') }, { t: 'intelligent boys | and girls', html: p('Only the boys are intelligent.') }) +
      p('Different first cut → different meaning. That is why ICA can show structural ambiguity.') },
  ],
  exam: { q: 'Is "up the number" a constituent in "He looked up the number"? Justify with a test.', a: 'No. It cannot move as a block: <i>*Up the number he looked</i>. Here <i>looked up</i> is a phrasal verb and <i>the number</i> is its object NP (replace test: <i>He looked it up</i>).' },
  trap: 'Same words, different structure: <i>ran up the hill</i> (PP constituent) vs <i>looked up the word</i> (not a constituent). Always <b>test</b>, don\'t guess from the words.',
  quiz: [
    q('Which test replaces a group with <i>there</i> or a pronoun?', ['stand alone', 'replace', 'move', 'cleft'], 1, 'The replacement (substitution) test.'),
    q('In <i>She put [the keys] on the table</i>, is <i>the keys</i> a constituent?', ['yes, NP (she put them…)', 'no', 'yes, PP', 'only with a cleft'], 0, 'Replace with <i>them</i>.'),
    q('The first ICA cut of a sentence gives…', ['article + noun', 'subject + predicate', 'verb + object', 'word + word'], 1, 'Sentence = subject + predicate.'),
    q('The single words at the end of ICA are…', ['immediate constituents', 'ultimate constituents', 'heads', 'phrases'], 1, 'Ultimate = can\'t be cut further.'),
    q('In <i>an elegant nice man</i>, the head is…', ['an', 'elegant', 'nice', 'man'], 3, 'The group can\'t do without <i>man</i>.'),
    q('<i>*Up the word Jack looked</i> shows…', ['up the word is a PP', 'up the word is not a constituent', 'Jack is a verb', 'nothing'], 1, 'It fails the move test.'),
  ],
};
