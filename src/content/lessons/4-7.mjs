import { q, key, cards, vs, table, note, p, ar, flips } from '../ui.mjs';

export default {
  id: '4-7', part: 4, num: '4.7', minutes: 9,
  title: 'Heads, complements, specifiers and X-bar',
  idea: 'Every phrase is built around a <b>head</b>. The <b>X-bar schema</b> gives every phrase the same three-level shape, and the sentence too (TP).',
  darija: 'كل جملة صغيرة عندها رأس، ونفس الشكل ديال ثلاث طوابق',
  widget: 'tree', widgetLabel: 'The X-bar shape · tap a tab',
  widgetData: { trees: [
    { title: 'NP', b: "[NP [Det the] [N' [N mother] [PP of the bride]]]", cap: "NP = specifier <i>the</i> + N'. N' = head <i>mother</i> + complement <i>of the bride</i>." },
    { title: 'PP', b: "[PP [Adv just] [P' [P over] [NP the hill]]]", cap: "Specifier <i>just</i>, head <i>over</i>, complement <i>the hill</i>." },
    { title: 'TP (sentence)', b: "[TP [NP the students] [T' [T will] [VP pass the exam]]]", cap: 'The sentence is a phrase too: subject = specifier, T (tense or modal) = head, VP = complement.' },
  ] },
  video: { id: 'velk4-QlMyU', title: 'Syntax, part 3 · Evan Ashworth' },
  sections: [
    { h: 'The head decides', html:
      key('The <b>head</b> is the one word a phrase cannot do without. It gives the phrase its category.') +
      table(['Phrase', 'Head', 'So it is'], [['the price of bread', 'price (N)', 'NP'], ['write a letter', 'write (V)', 'VP'], ['afraid of dogs', 'afraid (A)', 'AP'], ['right under the bed', 'under (P)', 'PP']]) },
    { h: 'Complement, specifier, adjunct', html:
      cards([
        { tag: 'Complement', t: 'Completes the head', d: 'Comes right next to it: <i>price <b>of bread</b></i>, <i>write <b>a letter</b></i>, <i>over <b>the hill</b></i>.' },
        { tag: 'Specifier', t: 'First in the phrase', d: 'Optional, before the head in English: <i><b>the</b> price</i>, <i><b>just</b> over the hill</i>, <i><b>very</b> proud</i>, <i><b>Sara\'s</b> phone</i>.' },
        { tag: 'Adjunct', t: 'Optional extra', d: 'Can be added again and again: <i>read the book <b>in the library</b> <b>on Sunday</b></i>.' },
      ]) },
    { h: 'The X-bar schema', html:
      table(['Level', 'Made of', 'the mother of the bride'], [['XP (whole phrase)', '(specifier) + X′', 'the + mother of the bride'], ['X′ ("X-bar")', 'X + (complement)', 'mother + of the bride'], ['X (head)', 'one word', 'mother']]) +
      note('X stands for <b>any</b> head: N, V, A or P. Brackets ( ) = optional; only the head must be there.') +
      vs({ t: 'Head first', html: p('English and Arabic: <i>read a book</i>, <i>in the house</i>; ' + ar('في البيت') + ' <i>fii l-bayti</i>, <i>qara\'a l-kitaab</i>.') }, { t: 'Head last', html: p('Turkish, Japanese: <i>kitabı okudu</i> "book read", <i>Ali için</i> "Ali for".') }) },
    { h: 'Fill the table', html: flips([
      { f: 'proud of his daughter', b: 'AP · spec: none · head: proud · comp: of his daughter' },
      { f: 'just over the wall', b: 'PP · spec: just · head: over · comp: the wall' },
      { f: 'read a novel', b: 'VP · spec: none · head: read · comp: a novel' },
      { f: 'very fond of music', b: 'AP · spec: very · head: fond · comp: of music' },
      { f: 'Nadia\'s bag', b: 'NP · spec: Nadia\'s · head: bag · comp: none' },
      { f: 'the destruction of the bridge', b: 'NP · spec: the · head: destruction · comp: of the bridge' },
      { f: 'right into the sea', b: 'PP · spec: right · head: into · comp: the sea' },
      { f: 'The kids may leave early', b: 'TP · spec: the kids · head T: may · comp: VP leave early' },
    ]) },
  ],
  exam: { q: 'Give the category, specifier, head and complement of "the mother of the bride" and "just over the hill".', a: '<i>the mother of the bride</i>: NP; specifier <i>the</i>; head <i>mother</i>; complement <i>of the bride</i>. <i>just over the hill</i>: PP; specifier <i>just</i>; head <i>over</i>; complement <i>the hill</i>.' },
  trap: 'Don\'t start a phrase with S or TP: <i>that interesting book on the shelf</i> is an <b>NP</b>, not a sentence. And in TP, only <b>one word</b> goes under T: the tense or the modal.',
  quiz: [
    q('The head of <i>afraid of dogs</i> is…', ['of', 'dogs', 'afraid', 'none'], 2, 'An adjective heads an AP.'),
    q('In <i>the price of bread</i>, <i>of bread</i> is the…', ['specifier', 'head', 'complement', 'adjunct'], 2, 'It completes the head and sits next to it.'),
    q('Which can be repeated many times?', ['head', 'complement', 'adjunct', 'specifier'], 2, 'in the library on Sunday at night…'),
    q('X′ is made of…', ['specifier + X′', 'X + (complement)', 'two heads', 'NP + VP'], 1, 'The middle level: head + complement.'),
    q('In TP, the subject is the…', ['head', 'complement', 'specifier', 'adjunct'], 2, 'Spec of TP.'),
    q('Japanese <i>kitabı okudu</i> "book read" shows…', ['head first', 'head last', 'no head', 'free order'], 1, 'Complement before the verb.'),
  ],
};
