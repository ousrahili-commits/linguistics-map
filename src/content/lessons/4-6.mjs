import { q, key, cards, vs, table, note, p, flips } from '../ui.mjs';

export default {
  id: '4-6', part: 4, num: '4.6', minutes: 8,
  title: 'Labelled brackets, and two trees for one sentence',
  idea: 'A tree can be written on <b>one line</b> with labelled brackets. An ambiguous sentence needs <b>two trees</b>, one for each meaning.',
  darija: 'الشجرة فسطر واحد، وجوج شجرات لجملة بجوج معاني',
  widget: 'tree', widgetLabel: 'The magician touched the child with the wand',
  widgetData: { trees: [
    { title: 'PP in the VP', b: '[VP [V touched] [NP [Det the] [N child]] [PP [P with] [NP [Det the] [N wand]]]]', cap: '<b>He used the wand.</b> The PP hangs on the verb phrase: it tells how he touched (instrument).' },
    { title: 'PP in the NP', b: '[VP [V touched] [NP [NP [Det the] [N child]] [PP [P with] [NP [Det the] [N wand]]]]]', cap: '<b>The child had the wand.</b> The PP is inside the NP: "the child with the wand" is one block.' },
  ] },
  sections: [
    { h: 'From tree to brackets', html:
      key('Open a bracket, write the label, put what is inside, close it. <span class="ipa">[S [NP [N John]] [VP [V bought] [NP [Det an] [N apple]]]]</span>') +
      p('Your class example, <i>John will meet his employers at the café</i>:') +
      `<div class="note" style="font-family:var(--ipa);font-size:16px;line-height:1.6;word-break:break-word">[S [NP [N John]] [Aux will] [VP [V meet] [NP [Det his] [N employers]] [PP [P at] [NP [Det the] [N café]]]]]</div>` +
      note('<b>Check your brackets:</b> count them. Every <b>[</b> needs its <b>]</b>. A missing one changes the structure.') },
    { h: 'Practise: write the brackets', html: flips([
      { f: 'The puppy found the child.', b: '[S [NP [Det the] [N puppy]] [VP [V found] [NP [Det the] [N child]]]]' },
      { f: 'The ice melted quickly.', b: '[S [NP [Det the] [N ice]] [VP [V melted] [AdvP [Adv quickly]]]]' },
      { f: 'The old tree swayed in the wind.', b: '[S [NP [Det the] [A old] [N tree]] [VP [V swayed] [PP [P in] [NP [Det the] [N wind]]]]]' },
      { f: 'A surly passenger insulted the attendant.', b: '[S [NP [Det a] [A surly] [N passenger]] [VP [V insulted] [NP [Det the] [N attendant]]]]' },
    ]) },
    { h: 'Two trees, two meanings', html:
      p('Tap between the two trees in the frame above. The words are the same; only <b>where the PP hangs</b> changes:') +
      vs({ t: 'PP attached to the VP', html: p('[VP touched [the child] [with the wand]]: the magician <b>used</b> the wand.') }, { t: 'PP inside the NP', html: p('[VP touched [the child with the wand]]: the child <b>had</b> the wand.') }) +
      p('Same with <i>I saw a man with a telescope</i>, <i>The girl hit the boy with the umbrella</i>, <i>The detective saw the thief with the camera</i>.') +
      note('<b>World knowledge</b> often picks one meaning (<i>I saw a dog with a telescope</i>: the dog doesn\'t hold it), but <b>syntactically</b> both structures exist.') },
    { h: 'Brackets for coordination', html:
      table(['Meaning', 'Brackets'], [['only the men are old', '[[old men] and women]'], ['both are old', '[old [men and women]]'], ['only the bread is fresh', '[[fresh bread] and milk]'], ['both are fresh', '[fresh [bread and milk]]']]) },
  ],
  exam: { q: '"The detective saw the thief with the camera." Give the two meanings and say where the PP goes in each.', a: '(1) The detective used the camera to see the thief: the PP attaches to the VP, next to the verb. (2) The thief had the camera: the PP is inside the NP <i>the thief with the camera</i>. Two structures, two trees: structural ambiguity.' },
  trap: 'A tree shows <b>one</b> structure only. For an ambiguous sentence draw <b>two</b> trees and write the paraphrase under each.',
  quiz: [
    q('[NP [Det the] [N dog]] contains…', ['one bracket pair', 'three bracket pairs', 'two words and three labels', 'a verb'], 1, 'NP, Det and N each have a pair.'),
    q('In "hit the boy with the umbrella" (she used the umbrella), the PP is attached to…', ['the NP the boy', 'the VP', 'the subject', 'the determiner'], 1, 'Instrument = attached to the verb phrase.'),
    q('If the boy had the umbrella, the PP is…', ['inside the NP', 'in the VP', 'under Aux', 'a separate sentence'], 0, '[the boy with the umbrella] is one NP.'),
    q('How many trees does an ambiguous sentence need?', ['one', 'two', 'three', 'none'], 1, 'One per meaning.'),
    q('[old [men and women]] means…', ['only men are old', 'men and women are old', 'only women are old', 'nobody is old'], 1, 'old modifies the whole group.'),
    q('A missing bracket…', ['doesn\'t matter', 'can change the structure', 'is optional', 'means coordination'], 1, 'Brackets are the structure.'),
  ],
};
