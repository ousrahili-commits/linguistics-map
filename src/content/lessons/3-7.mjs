import { q, key, cards, vs, table, note, p, flips } from '../ui.mjs';

export default {
  id: '3-7', part: 3, num: '3.7', minutes: 10,
  title: 'Word formation processes',
  idea: 'Besides adding affixes, languages make words by <b>compounding</b>, <b>blending</b>, <b>clipping</b>, <b>conversion</b> and more. The exam asks you to name the process.',
  darija: 'الطرق اللي كنصنعو بيها كلمات جديدة',
  video: { id: 'Ya7rLeGhY1M', title: 'Word Formation Processes · Evan Ashworth' },
  sections: [
    { h: 'The main processes', html:
      table(['Process', 'What happens', 'Examples'], [
        ['<b>Affixation</b>', 'add a prefix or suffix', 'unhappy, predictable, deepen'],
        ['<b>Compounding</b>', 'join two or more whole words', 'toothbrush, rainbow, bittersweet, pickpocket'],
        ['<b>Blending</b>', 'join <b>parts</b> of two words', 'smog (smoke + fog), brunch, motel'],
        ['<b>Clipping</b>', 'cut a long word short', 'exam, lab, ad, doc, dorm, flu'],
        ['<b>Acronym</b>', 'first letters read as a word', 'NASA, laser, radar, UNESCO'],
        ['<b>Initialism</b>', 'first letters read one by one', 'FBI, BBC, DVD'],
        ['<b>Conversion</b> (zero derivation)', 'new class, nothing added', 'a text → to text; ring → <i>the police ringed the bank</i>'],
        ['<b>Backformation</b>', 'remove what looks like an affix', 'peddler → peddle, editor → edit, television → televise'],
        ['<b>Borrowing</b>', 'take a word from another language', 'sugar, algebra (Arabic), piano'],
        ['<b>Coinage</b>', 'invent a brand-new word', 'Kleenex, aspirin, Google'],
        ['<b>Eponym</b>', 'from a person\'s or place\'s name', 'sandwich, watt'],
      ]) },
    { h: 'Don\'t mix these pairs', html:
      table(['Pair', 'The difference'], [
        ['compounding / blending', 'whole words (<i>foot + ball</i>) / broken words (<i>sm-oke + f-og</i>)'],
        ['clipping / blending', 'cuts <b>one</b> word / mixes <b>two</b>'],
        ['clipping / backformation', 'same meaning and class (<i>exam</i>) / a new class made by removing a false suffix (<i>edit</i> from <i>editor</i>)'],
        ['acronym / initialism', 'read as one word / letter by letter'],
      ]) },
    { h: 'Compounds and their heads', html:
      key('In English, the <b>rightmost</b> word is the <b>head</b>: it gives the compound its class and basic meaning. <i>chocolate milk</i> is milk; <i>milk chocolate</i> is chocolate.') +
      table(['Compound', 'Class', 'Why'], [['headstrong', 'adjective', 'strong is an adjective'], ['homework', 'noun', 'work'], ['sundown', 'noun', 'class notes'], ['overtake', 'verb', 'with a preposition, the compound takes the other word\'s class (take)']]) +
      cards([
        { t: 'Stress on the first part', d: '<i>GREENhouse</i> (compound) vs <i>green HOUSE</i>.' },
        { t: 'Recursive', d: 'toenail → toenail clipper → toenail clipper accident → … insurance → company.' },
        { t: 'Exceptions (no head)', d: '<i>overweight, makeshift, breakdown, workout, kickback</i>: neither part gives the meaning.' },
      ]) },
    { h: 'Changes inside the word', html:
      cards([
        { tag: 'Reduplication', t: 'Copy all or part', d: 'Indonesian <i>orang</i> "person" → <i>orang-orang</i> "people"; Tagalog <i>bili</i> "buy" → <i>bi-bili</i> "will buy"; English <i>baby-schmaby</i>, <i>bye-bye</i>; Darija شوية شوية.' },
        { tag: 'Ablaut', t: 'Change the vowel', d: '<i>sing / sang / sung</i>, <i>foot / feet</i>, <i>man / men</i>, <i>ride / rode</i>.' },
        { tag: 'Suppletion', t: 'Replace the form', d: 'Total: <i>go / went</i>, <i>good / better</i>, <i>be / am / was</i>. Partial: <i>buy / bought</i>, <i>think / thought</i>.' },
        { tag: 'Stress shift', t: 'Move the stress', d: '<i>conVICT</i> (verb) → <i>CONvict</i> (noun); <i>reCORD / REcord</i>.' },
        { tag: 'Tone', t: 'Change the pitch', d: 'Somali: <i>árday</i> "student" → <i>ardáy</i> "students".' },
        { tag: 'Subtraction', t: 'Remove material', d: 'French: <i>grande</i> [gʁɑ̃d] → <i>grand</i> [gʁɑ̃].' },
      ]) },
    { h: 'Name the process', html: flips([
      { f: 'brunch', b: 'Blending: breakfast + lunch' },
      { f: 'phone', b: 'Clipping: telephone' },
      { f: 'football', b: 'Compounding: two whole words' },
      { f: 'to google', b: 'Conversion: noun → verb' },
      { f: 'UNESCO', b: 'Acronym: read as a word' },
      { f: 'edit', b: 'Backformation from editor' },
      { f: 'went', b: 'Suppletion (total)' },
      { f: 'sang', b: 'Ablaut: vowel change' },
    ]) },
  ],
  exam: { q: 'Name the word formation process: smog, exam, to text, peddle, NASA.', a: '<i>smog</i>: blending (smoke + fog). <i>exam</i>: clipping (examination). <i>to text</i>: conversion (noun → verb, nothing added). <i>peddle</i>: backformation (from <i>peddler</i>). <i>NASA</i>: acronym.' },
  trap: '<b>Clipping cuts one word; blending joins two; backformation removes a fake affix.</b> And conversion adds <b>nothing</b>: if there is a suffix, it is affixation.',
  quiz: [
    q('<i>motel</i> (motor + hotel) is…', ['compounding', 'blending', 'clipping', 'acronym'], 1, 'Parts of two words.'),
    q('<i>lab</i> from <i>laboratory</i> is…', ['clipping', 'backformation', 'blending', 'borrowing'], 0, 'One word cut short.'),
    q('<i>The police ringed the bank</i>: <i>ring</i> became a verb by…', ['affixation', 'conversion', 'compounding', 'suppletion'], 1, 'New class, nothing added.'),
    q('<i>edit</i> from <i>editor</i> is…', ['clipping', 'backformation', 'acronym', 'blending'], 1, 'People removed what looked like a suffix.'),
    q('The head of <i>milk chocolate</i> is…', ['milk', 'chocolate', 'both', 'neither'], 1, 'Rightmost word: it is a kind of chocolate.'),
    q('<i>good → better</i> is…', ['ablaut', 'suppletion', 'reduplication', 'conversion'], 1, 'A completely different form.'),
    q('<i>sing → sang</i> is…', ['ablaut', 'suppletion', 'clipping', 'tone'], 0, 'Only the vowel changes.'),
  ],
};
