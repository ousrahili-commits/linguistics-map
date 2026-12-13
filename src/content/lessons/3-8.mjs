import { q, key, cards, vs, table, steps, note, p } from '../ui.mjs';

export default {
  id: '3-8', part: 3, num: '3.8', minutes: 8,
  title: 'Word trees: the order of building',
  idea: 'A word is built <b>in steps</b>, one affix at a time. A <b>tree diagram</b> shows the order, and it explains why some words have two meanings.',
  darija: 'الشجرة كتبين الترتيب اللي تبنات بيه الكلمة',
  widget: 'tree', widgetLabel: 'Word trees · tap a tab, watch it grow',
  widgetData: { trees: [
    { title: 'commitments', b: '[N [N [V commit] ment] s]', cap: '<b>commit</b> (verb, free) + <b>-ment</b> (derivational, V → N) + <b>-s</b> (inflectional, plural). Derivation first, inflection last.' },
    { title: 'refinalizes', b: '[V [V re [V [A final] ize]] s]', cap: '<b>final</b> (adj) → <b>finalize</b> (verb, -ize) → <b>refinalize</b> (verb, re-) → <b>refinalizes</b> (3rd person -s).' },
    { title: 'unlockable · 1', b: '[A un [A [V lock] able]]', cap: 'un + (lock + able) = <b>not able to be locked</b>.' },
    { title: 'unlockable · 2', b: '[A [V un [V lock]] able]', cap: '(un + lock) + able = <b>able to be unlocked</b>.' },
    { title: 'unbelievable', b: '[A un [A [V believe] able]]', cap: 'un + (believe + able). Not (un + believe) + able, because there is no verb <i>*unbelieve</i>.' },
  ] },
  sections: [
    { h: 'The method from class', html:
      steps([
        { t: 'Identify the root', d: p('Find the core: <i>commitments</i> → <b>commit</b>.') },
        { t: 'Look for derivational morphemes', d: p('Add them one by one, closest first: <i>commit + ment</i> → noun.') },
        { t: 'Look for inflectional morphemes', d: p('Add them last: <i>commitment + s</i>.') },
        { t: 'Draw the tree', d: p('Each step is a node with its word class. The root at the bottom, the whole word at the top.') },
      ]) +
      key('Your professor\'s exam question: <b>"Commitsment: what\'s wrong with this? Draw a tree diagram."</b> Answer: the inflection <i>-s</i> is inside the derivation <i>-ment</i>. Inflection must come <b>last</b>, so the word is impossible.') },
    { h: 'Why the order matters', html:
      p('Each affix <b>selects</b> a base of a certain class, so you can only add it when the base is that class:') +
      table(['Affix', 'Needs', 'So'], [['-able', 'a verb', 'lock + able, believe + able'], ['un- ("not")', 'an adjective', 'un + lockable, un + happy'], ['un- ("reverse")', 'a verb', 'un + lock, un + zip'], ['-ize', 'a noun or adjective', 'final + ize']]) +
      note('Class example: <b>un + systematic</b> works because <i>systematic</i> is an adjective. There is no <i>*unsystem</i>: un- cannot attach to the noun <i>system</i>.') },
    { h: 'Two trees, two meanings', html:
      vs({ t: 'un + (lockable)', html: p('Build <i>lockable</i> first (verb + able = adjective), then add "not": <b>it cannot be locked</b>.') },
         { t: '(unlock) + able', html: p('Build <i>unlock</i> first (un + verb = verb), then add -able: <b>it can be unlocked</b>.') }) +
      key('<b>The piece added last gives the main meaning.</b> un- outside → "not …". -able outside → "can be …". Same for <i>undoable</i>: "can\'t be done" or "can be undone".') +
      note('Your class notes call this lexical ambiguity of the word; many books call it <b>structural ambiguity inside a word</b>, because the pieces are the same and only the structure differs.') },
    { h: 'Bracket notation', html:
      p('A tree can also be written in one line with labelled brackets: ' + '<span class="ipa">[A un [A [V lock] able]]</span>. Count the brackets: each opening one is a node.') +
      p('Longer example, <i>dehumidifiers</i>: humid (A) → humid-ify (V) → de-humidify (V) → dehumidifi-er (N) → dehumidifier-s (N, plural).') },
  ],
  exam: { q: 'Draw the tree of "commitments" and explain why "*commitsment" is impossible.', a: 'Tree: [N [N [V commit] -ment] -s]. commit (V, free root) + -ment (derivational, V → N) = commitment (N); + -s (inflectional plural) = commitments. *commitsment puts the inflectional -s before the derivational -ment, but in English inflection always comes last.' },
  trap: 'In the tree, every node needs its <b>word class</b> label (N, V, A). And build from the root <b>outwards</b>: the first affix added sits lowest.',
  quiz: [
    q('Which affix is added last in <i>commitments</i>?', ['commit', '-ment', '-s', 'none'], 2, 'Inflection always comes last.'),
    q('Why is <i>*commitsment</i> impossible?', ['commit is bound', 'inflection appears before derivation', 'it has no root', '-ment is inflectional'], 1, 'Inflectional -s must be outermost.'),
    q('un + (lock + able) means…', ['can be unlocked', 'cannot be locked', 'locked again', 'not a lock'], 1, 'un- added last = "not lockable".'),
    q('(un + tie) + able means…', ['can be untied', 'cannot be tied', 'tied again', 'a tie'], 0, '-able added last = "can be untied".'),
    q('Why is <i>unbelievable</i> un + (believe + able)?', ['-able needs a noun', 'there is no verb *unbelieve', 'un- needs a verb', 'it is a compound'], 1, 'Only believable exists as the inner piece.'),
    q('In <i>refinalizes</i>, the root is…', ['re', 'final', 'ize', 'finalize'], 1, 'final (adjective) is the core.'),
  ],
};
