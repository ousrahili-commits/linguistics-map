import { q, key, cards, vs, table, note, p } from '../ui.mjs';

export default {
  id: '4-2', part: 4, num: '4.2', minutes: 8,
  title: 'Ambiguity: lexical and structural',
  idea: 'A sentence is <b>ambiguous</b> when it has two meanings. Either <b>one word</b> has two meanings (lexical), or the words can be <b>grouped two ways</b> (structural).',
  darija: 'جملة بجوج معاني: كلمة وحدة، ولا طريقة التجميع',
  widget: 'tree', widgetLabel: 'One string, two trees',
  widgetData: { trees: [
    { title: 'old [men] and women', b: '[NP [NP [A old] [N men]] [Conj and] [NP [N women]]]', cap: 'Only the <b>men</b> are old.' },
    { title: 'old [men and women]', b: '[NP [A old] [NP [N men] [Conj and] [N women]]]', cap: 'The men <b>and</b> the women are old.' },
  ] },
  sections: [
    { h: 'The two kinds', html:
      vs({ t: 'Lexical ambiguity', html: p('<b>One word</b> has two meanings. The structure is the same.') + p('<i>She went to the bank.</i> money bank / river bank') },
         { t: 'Structural ambiguity', html: p('The words are clear, but they <b>group two ways</b>: one string, two structures.') + p('<i>old men and women</i>: [old men] and women / old [men and women]') }) +
      key('<b>The quick test:</b> can you blame one single word? Yes → lexical. No, it\'s about which words go together → structural.') },
    { h: 'How to answer in the exam', html:
      cards([
        { big: '1', t: 'Two paraphrases', d: 'Write each meaning as a clear new sentence.' },
        { big: '2', t: 'Name the type', d: 'Lexical or structural.' },
        { big: '3', t: 'Show it', d: 'Lexical: name the word. Structural: give the two bracketings or two trees.' },
      ]) },
    { h: 'Worked examples', html:
      table(['Sentence', 'Meaning 1', 'Meaning 2', 'Type'], [
        ['<i>The magician touched the child with the wand.</i>', 'he used the wand', 'the child had the wand', 'structural'],
        ['<i>I saw the man with the telescope.</i>', 'I used a telescope', 'the man had a telescope', 'structural'],
        ['<i>Old men and women sat down.</i>', 'only the men are old', 'both are old', 'structural'],
        ['<i>Visiting relatives can be tiring.</i>', 'going to visit relatives', 'relatives who visit you', 'structural'],
        ['<i>They said she would go yesterday.</i>', 'they said it yesterday', 'she would go yesterday', 'structural'],
        ['<i>Dick finally decided on the boat.</i>', 'he chose the boat', 'he decided while on the boat', 'structural'],
        ['<i>The design has big squares and circles.</i>', 'big squares, circles any size', 'big squares and big circles', 'structural'],
        ['<i>Terry loves his wife and so do I.</i>', 'I love Terry\'s wife too', 'I love my own wife too', 'structural (ellipsis)'],
        ['<i>This will make you smart.</i>', 'make you clever', 'make you hurt (sting)', '<b>lexical</b>: smart'],
        ['<i>She can\'t bear children.</i>', 'can\'t stand children', 'can\'t give birth', '<b>lexical</b>: bear'],
        ['<i>She found a ring.</i>', 'a piece of jewellery', 'a group of criminals', '<b>lexical</b>: ring'],
      ]) },
    { h: 'More from class', html:
      p('<b>Intelligent boys and girls</b>: [intelligent boys] and girls / intelligent [boys and girls]. <b>Egyptian cotton shirts</b>: shirts made of Egyptian cotton / cotton shirts made in Egypt. <b>What worries me is being ignored by everyone</b>: (1) I am worried about being ignored; (2) the thing that worries me is ignored by everyone.') +
      note('Immediate Constituent Analysis (lesson 4.4) cuts the sentence in two different places for each meaning. That is exactly how structure resolves the ambiguity.') },
  ],
  exam: { q: 'Paraphrase "The magician touched the child with the wand" in two ways and say what kind of ambiguity it is.', a: '(1) The magician used the wand to touch the child. (2) The magician touched the child who was holding the wand. Structural ambiguity: the PP <i>with the wand</i> attaches either to the verb (instrument) or inside the NP <i>the child with the wand</i>.' },
  trap: 'Don\'t call it lexical just because you can explain one word. In <i>with the telescope</i>, no word changes meaning: only the <b>grouping</b> does. For structural ambiguity, always add the two bracketings.',
  quiz: [
    q('<i>I went to the bank.</i>', ['lexical', 'structural', 'not ambiguous', 'phonological'], 0, 'One word, two meanings.'),
    q('<i>Old men and women</i>', ['lexical', 'structural', 'not ambiguous', 'morphological'], 1, 'Two groupings.'),
    q('<i>The police shot the man with a gun.</i>', ['lexical', 'structural', 'not ambiguous', 'both'], 1, 'Did the police use the gun, or did the man have it?'),
    q('<i>She can\'t bear children.</i>', ['lexical (bear)', 'structural', 'not ambiguous', 'phonological'], 0, 'bear = stand / give birth.'),
    q('For structural ambiguity, the exam answer needs…', ['a dictionary definition', 'two paraphrases and two bracketings', 'only the type', 'a translation'], 1, 'Show both structures.'),
    q('<i>Visiting relatives can be tiring</i> is…', ['lexical', 'structural', 'not ambiguous', 'a minimal pair'], 1, 'visiting = going to visit, or relatives who visit.'),
  ],
};
