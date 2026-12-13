import { q, key, cards, vs, table, steps, note, p } from '../ui.mjs';

export default {
  id: '4-5', part: 4, num: '4.5', minutes: 9,
  title: 'Phrase structure rules and tree diagrams',
  idea: 'A <b>phrase structure rule</b> says what a phrase is made of: <b>S → NP VP</b> reads "a sentence is made of a noun phrase and a verb phrase". A <b>tree</b> draws the result.',
  darija: 'القواعد اللي كتقول الجملة مكونة من شنو، والشجرة اللي كترسمها',
  widget: 'tree', widgetLabel: 'Class trees · tap a tab',
  widgetData: { trees: [
    { title: 'John bought an apple', b: '[S [NP [N John]] [VP [V bought] [NP [Det an] [N apple]]]]', cap: 'S → NP VP · NP → N · VP → V NP · NP → Det N' },
    { title: 'John will meet…', b: '[S [NP [N John]] [Aux will] [VP [V meet] [NP [Det his] [N employers]] [PP [P at] [NP [Det the] [N café]]]]]', cap: 'S → NP Aux VP · VP → V NP PP · PP → P NP · NP → Det N' },
    { title: 'The old tree swayed…', b: '[S [NP [Det the] [A old] [N tree]] [VP [V swayed] [PP [P in] [NP [Det the] [N wind]]]]]', cap: 'NP → Det A N · VP → V PP' },
    { title: 'The ice melted quickly', b: '[S [NP [Det the] [N ice]] [VP [V melted] [AdvP [Adv quickly]]]]', cap: 'Adverbs go under AdvP: VP → V AdvP' },
  ] },
  video: { id: 'MPWuI9whbEY', title: 'Syntax, part 2 · Evan Ashworth' },
  sections: [
    { h: 'The rules from class', html:
      table(['Rule', 'Example'], [
        ['S → NP VP', '[John] [bought an apple]'],
        ['S → NP Aux VP', '[John] [will] [meet his employers]'],
        ['NP → N | PN | Pronoun', 'apples · John · she'],
        ['NP → Det N', 'an apple'],
        ['NP → Det Adj N', 'the old tree'],
        ['VP → V', 'slept'],
        ['VP → V NP', 'bought an apple'],
        ['VP → V NP PP', 'put the cup on the table'],
        ['VP → V NP PP AdvP', 'put the cup on the table carefully'],
        ['PP → P NP', 'at the café'],
        ['AdvP → (Adv) Adv', 'very quickly'],
      ]) +
      note('<b>( ) = optional.</b> NP → (Det) (A) N covers <i>cats, noisy cats, the cat, those noisy cats</i> in one rule.') },
    { h: 'Lexical insertion rules', html:
      p('After the phrase rules, <b>lexical insertion rules</b> put real words under the categories:') +
      cards([{ big: 'V', d: 'meet, bought' }, { big: 'N', d: 'John, employers, café, apple' }, { big: 'P', d: 'at' }, { big: 'Det', d: 'his, the, an' }, { big: 'Aux', d: 'will' }]) },
    { h: 'How to draw a tree in 4 steps', html:
      steps([
        { t: 'Start with S at the top', d: '' },
        { t: 'Cut S with a rule', d: p('NP (subject) + VP, or NP + Aux + VP if there is a modal like <i>will, can</i>.') },
        { t: 'Cut every phrase with a rule', d: p('NP → Det N, VP → V NP PP… until you reach single words.') },
        { t: 'Check', d: p('Every word hangs under its category (Det, N, V…). Every phrase contains its head (an NP has an N, a VP a V).') },
      ]) +
      key('What a tree shows: the <b>order</b> of the words, the <b>category</b> of each word, the <b>grouping</b> into phrases (hierarchy), and the <b>head</b> of each phrase.') },
    { h: 'Rules are generative', html:
      vs({ t: 'Generative', html: p('The grammar doesn\'t list sentences; it gives the recipe to build them.') }, { t: 'Recursive', html: p('A rule can feed itself: NP → Det N PP and PP → P NP give <i>the book on the shelf in the corner of the bedroom…</i> without end.') }) },
  ],
  exam: { q: 'Draw the tree of "John will meet his employers at the café" and give the rules used.', a: 'S → NP Aux VP; NP → N (John); Aux → will; VP → V NP PP; NP → Det N (his employers); PP → P NP; NP → Det N (the café). Tree: [S [NP [N John]] [Aux will] [VP [V meet] [NP [Det his] [N employers]] [PP [P at] [NP [Det the] [N café]]]]].' },
  trap: 'Only the <b>modal/auxiliary</b> goes under Aux (or T): <i>will, can, must</i>. The main verb stays inside the VP. And a <b>pronoun</b> or a name is a whole NP by itself.',
  quiz: [
    q('S → NP VP means…', ['a sentence becomes a noun', 'a sentence is made of an NP and a VP', 'NP follows VP', 'VP is optional'], 1, 'The arrow reads "is made of".'),
    q('Which rule builds <i>put the book on the shelf</i>?', ['VP → V', 'VP → V NP', 'VP → V NP PP', 'PP → P NP'], 2, 'Verb + object NP + PP.'),
    q('Which rule builds <i>the old tree</i>?', ['NP → Det N', 'NP → Det A N', 'NP → N', 'AP → A'], 1, 'Det + Adj + N.'),
    q('In <i>John will meet…</i>, <i>will</i> goes under…', ['V', 'Aux', 'NP', 'PP'], 1, 'S → NP Aux VP.'),
    q('Lexical insertion rules…', ['create sentences', 'put real words under categories', 'delete words', 'move phrases'], 1, 'V → meet, N → John…'),
    q('Parentheses ( ) in a rule mean…', ['obligatory', 'optional', 'repeat', 'either/or'], 1, 'The part may be absent.'),
  ],
};
