import { q, key, cards, vs, table, steps, note, p, flips } from '../ui.mjs';

export default {
  id: '3-5', part: 3, num: '3.5', minutes: 9,
  title: 'Derivation: making new words',
  idea: 'A <b>derivational morpheme</b> adds meaning to a base and <b>creates a new word</b>. It often changes the word class.',
  darija: 'الاشتقاق: كنصنعو كلمة جديدة',
  sections: [
    { h: 'Changing the class', html:
      p('Your class notes list derivations by the change they make:') +
      table(['Change', 'Examples'], [
        ['Noun → Adjective', 'boy-<b>ish</b>, virtu-<b>ous</b>, care-<b>ful</b>'],
        ['Adjective → Adverb', 'exact-<b>ly</b>, happi-<b>ly</b>'],
        ['Adjective → Noun', 'tall-<b>ness</b>, free-<b>dom</b>, happi-<b>ness</b>'],
        ['Adjective → Verb', 'dark-<b>en</b>, <b>en</b>-rich, ugli-<b>fy</b>'],
        ['Verb → Noun', 'sing-<b>er</b>, accus-<b>ation</b>, clear-<b>ance</b>, teach-<b>er</b>'],
        ['Noun → Verb', 'moral-<b>ize</b>, <b>be</b>-friend'],
        ['Verb → Adjective', 'read-<b>able</b>, oppress-<b>ive</b>'],
      ]) +
      key('<b>Not every derivation changes the class.</b> friend → friend-<b>ship</b> (N→N), do → <b>un</b>-do (V→V), happy → <b>un</b>-happy (A→A). The meaning changes, so it is still a new word.') },
    { h: 'Step by step: ugly → uglification', html:
      steps([
        { t: 'ugly (adjective)', d: '' },
        { t: 'ugli + fy → uglify (verb)', d: p('Rule: <b>adjective + -ify = verb</b> "to make (adjective)"') },
        { t: 'uglify + cation → uglification (noun)', d: p('Rule: <b>verb + -cation = noun</b> "the process of making (adjective)"') },
      ]) +
      note('Even if <i>uglification</i> is not in your dictionary, you understand it at once: you know the rules. A word that rules allow but nobody uses yet is a <b>lexical gap</b>.') },
    { h: 'Affixes choose their bases', html:
      table(['Affix', 'Attaches to', 'Gives', 'Examples'], [
        ['re-, dis-, mis-, pre-, de-', 'verbs', 'verbs', 'replay, dislike, misread, preview, decode'],
        ['un-', 'adjectives / verbs', 'same class', 'unhappy / unzip'],
        ['-able', 'verbs', 'adjectives', 'washable, readable'],
        ['-er, -ant, -ist, -ian', 'verbs / nouns', 'person nouns (agentive)', 'singer, applicant, violinist, magician'],
        ['-ness, -ity, -dom', 'adjectives', 'abstract nouns', 'kindness, sensitivity, freedom'],
        ['-ment, -ion, -al', 'verbs', 'nouns', 'agreement, discussion, refusal'],
        ['-ize, -ify, -en', 'nouns / adjectives', 'verbs', 'modernize, purify, redden'],
        ['-ful, -less, -ous, -y', 'nouns', 'adjectives', 'careful, careless, famous, snowy'],
        ['-ly', 'adjectives', 'adverbs', 'quickly'],
      ]) +
      p('Many English affixes come from <b>Latin and Greek</b> (<i>in-, non-, hyper-, epi-</i>); a few are Germanic (<i>-dom, -ard, a-</i> in <i>asleep</i>). Some words mix origins: <i>auto</i>(Greek)<i>mobile</i>(Latin).') },
    { h: 'Productivity and blocking', html:
      vs({ t: 'Productive', html: p('<i>-able</i> attaches to almost any verb: <i>faxable, googleable</i>. <i>-ness</i> too.') }, { t: 'Unproductive', html: p('<i>-th</i>: <i>warmth, truth, growth</i>, but <i>*coolth, *smallth</i>. <i>-ess</i> (<i>actress</i>) is dying out for social reasons.') }) +
      cards([
        { tag: 'Blocking', t: 'If a word exists, its rival is blocked', d: '<i>communist</i> exists, so <i>*communite</i> and <i>*communian</i> are blocked (class example). <i>thief</i> blocks <i>*stealer</i>.' },
        { tag: 'Semantic limits', t: 'un- prefers positive bases', d: '<i>unhappy, unwell, unclean</i>, but <i>*unsad, *unill, *undirty</i>.' },
        { tag: 'Class note', t: 'Morphological rules restrict us', d: '<i>un + systematic</i> works, but there is no <i>*unsystem</i>: un- attaches to the adjective, not the noun.' },
      ]) },
    { h: 'Inflection vs derivation, side by side', html:
      table(['', 'Inflection', 'Derivation'], [
        ['Result', 'a form of the same word', 'a new word'],
        ['Word class', 'never changes', 'often changes'],
        ['Meaning', 'grammatical only', 'lexical, often big'],
        ['Position (English)', 'suffix only, at the very end', 'prefix or suffix, closer to the root'],
        ['How many', '8, at most one per word', 'hundreds, several per word'],
        ['Productivity', 'very high, regular', 'variable, with gaps'],
      ]) +
      note('<b>Order:</b> derivation first, inflection last. <i>teach + er + s</i>, never <i>*teach + s + er</i>. <i>de + class + ify + ed</i>.') },
    { h: 'Derivation or inflection?', html: flips([
      { f: 'singer', b: 'Derivation: V → N, a person' },
      { f: 'smaller', b: 'Inflection: comparative' },
      { f: 'friendship', b: 'Derivation: N → N, new meaning' },
      { f: 'walking', b: 'Inflection: progressive (in <i>is walking</i>)' },
      { f: 'darken', b: 'Derivation: Adj → V' },
      { f: 'undo', b: 'Derivation: V → V, opposite meaning' },
    ]) },
  ],
  exam: { q: 'Give three differences between inflection and derivation.', a: '1) Derivation creates a new word; inflection makes a form of the same word. 2) Derivation can change the word class (<i>teach → teacher</i>); inflection never does (<i>small → smaller</i>). 3) In English, inflection is always a suffix at the end of the word, after all derivational affixes.' },
  trap: 'Changing class is <b>not required</b> for derivation: <i>unhappy, undo, friendship</i> are derivations with no class change. Ask "is it a new word?"',
  quiz: [
    q('<i>happiness</i> shows…', ['inflection', 'derivation Adj → N', 'compounding', 'conversion'], 1, '-ness makes an abstract noun.'),
    q('Which derivation keeps the word class?', ['teacher', 'quickly', 'unhappy', 'darken'], 2, 'happy and unhappy are both adjectives.'),
    q('<i>uglify</i> follows the rule…', ['verb + -cation = noun', 'adjective + -ify = verb', 'noun + -ful = adj', 'verb + -er = noun'], 1, 'ugly (adj) → uglify (verb, "to make ugly").'),
    q('Why is <i>*communite</i> not a word?', ['it is too long', 'blocking: communist already exists', 'un- rules', 'it is French'], 1, 'An existing word blocks its rival.'),
    q('Which order is correct?', ['teach + s + er', 'teach + er + s', 's + teach + er', 'er + teach + s'], 1, 'Derivation before inflection.'),
    q('Which affix is least productive?', ['-able', '-ness', '-th', '-ing'], 2, 'warmth, truth… but no *coolth.'),
  ],
};
