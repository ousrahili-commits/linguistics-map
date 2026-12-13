import { q, key, cards, vs, table, steps, note, p, ipa, ar } from '../ui.mjs';

export default {
  id: '2-3', part: 2, num: '2.3', minutes: 10,
  title: 'Solving phonology data problems',
  idea: 'The exam gives you words from a language you don\'t know and asks: <b>one phoneme or two?</b> A fixed method always gets you there.',
  darija: 'طريقة ثابتة باش تحل أي تمرين ديال الداطا',
  widget: 'allophone-sorter', widgetLabel: 'Solve it yourself · Korean [l] and [ɾ]',
  widgetData: { a: 'l', b: 'ɾ', words: [['mul', 'water'], ['mulkama', 'place for water'], ['muɾe', 'at the water'], ['mal', 'horse'], ['malkama', 'place for horse'], ['maɾe', 'at the horse']], phonemes: 1, conclusion: 'No minimal pair, and [ɾ] occurs only between vowels while [l] never does. Complementary distribution + similar sounds (both voiced alveolar) = allophones of one phoneme /l/. Rule: /l/ → [ɾ] / V _ V.' },
  video: { id: 'SAABG01KUu4', title: 'Phonological Analysis · Evan Ashworth' },
  sections: [
    { h: 'The method', html:
      steps([
        { t: 'Find the suspicious pair', d: p('Look only at sounds that are <b>phonetically similar</b>: [d]/[ɖ], [s]/[ʃ], [l]/[ɾ].') },
        { t: 'Look for a minimal pair', d: p('Found one? The sounds <b>contrast</b>: two phonemes. Quote the pair and stop.') },
        { t: 'If none, list the environments', d: p('Write what comes <b>before</b> and <b>after</b> each sound (# = word edge). These lists carry points.') },
        { t: 'Compare the lists', d: p('No overlap = <b>complementary</b> = allophones. Overlap with no meaning change = free variation.') },
        { t: 'Name the basic form and write the rule', d: p('The allophone with the <b>wider</b> distribution is basic. Rule: basic → special / environment.') },
      ]) +
      note('<b>Careful:</b> no minimal pair in the data does not prove allophones. Some languages have few minimal pairs; then <b>near-minimal pairs</b> (similar words) can still show a contrast.') },
    { h: 'Worked example 1 · Two phonemes (Gooniyandi)', html:
      table(['Word', 'Meaning', 'Word', 'Meaning'], [[ipa('[ɟʊdu]'), 'straight', ipa('[ɟʊɖu]'), 'dust'], [ipa('[lambadi]'), 'father-in-law', ipa('[lambaɖi]'), 'little'], [ipa('[bɪdi]'), 'they', ipa('[bɪɖi]'), 'thigh']]) +
      key('Three minimal pairs. [d] and [ɖ] occur in the same environment and change meaning, so they are <b>two phonemes</b>, /d/ and /ɖ/.') },
    { h: 'Worked example 2 · One phoneme (Japanese)', html:
      table(['Word', 'Meaning'], [[ipa('[saru]'), 'monkey'], [ipa('[ʃiru]'), 'to know'], [ipa('[sora]'), 'sky'], [ipa('[ʃika]'), 'deer']]) +
      vs({ t: '[s] occurs before', html: p('[a], [o], [u] … every vowel except [i]') }, { t: '[ʃ] occurs before', html: p('[i] only') }) +
      key('Complementary and similar: <b>allophones of /s/</b>. [s] is basic (more environments). Rule: ' + ipa('/s/ → [ʃ] / _ i') + '. In English, <i>see / she</i> is a minimal pair, so there they are two phonemes.') },
    { h: 'Worked example 3 · Spanish [d] and [ð]', html:
      table(['Word', 'Meaning'], [[ipa('[dar]'), 'to give'], [ipa('[dias]'), 'days'], [ipa('[naða]'), 'nothing'], [ipa('[poðer]'), 'to be able'], [ipa('[banda]'), 'ribbon'], [ipa('[andar]'), 'to go']]) +
      p('[d] appears at the start of a word or after [n]; [ð] only between vowels. Complementary + similar: one phoneme ' + ipa('/d/') + '. Rule: ' + ipa('/d/ → [ð] / V _ V') + '. In English <i>den / then</i> makes them two phonemes.') },
    { h: 'Worked example 4 · Standard Arabic glottal stop', html:
      table(['Word', 'Meaning', 'Word', 'Meaning'], [[ipa('[faʔl]'), 'good fortune', ipa('[fatl]'), 'twisting'], [ipa('[baʔs]'), 'strength', ipa('[baːs]'), 'he kissed']]) +
      p('<i>faʔl / fatl</i> is a minimal pair: [ʔ] contrasts with [t]. So Arabic has a glottal stop <b>phoneme</b> ' + ar('ء') + ' /ʔ/. In English, [ʔ] in <i>kettle</i> is only a way of saying /t/: no phoneme.') },
    { h: 'The answer template', html:
      key('"There is no minimal pair for [X] and [Y]. [X] occurs ___ and [Y] occurs ___. They are in complementary distribution and phonetically similar, so they are allophones of one phoneme /X/. [X] is basic because it occurs in more environments. Rule: /X/ → [Y] / ___."', 'Copy this shape in the exam') },
  ],
  exam: { q: 'Given data, decide whether two sounds are one phoneme or two. What must your answer contain?', a: 'Either a minimal pair (→ two phonemes), or the full list of environments of each sound, the type of distribution (complementary / free / contrastive), the phonetic similarity, the basic allophone with a reason, and the rule in A → B / C _ D form.' },
  trap: 'Writing only "allophones" earns half the points at best. The <b>environment lists</b> and the <b>rule</b> carry marks. And check similarity before you conclude.',
  quiz: [
    q('First step with a data problem?', ['Write a rule', 'Pick phonetically similar sounds and look for minimal pairs', 'Count the words', 'Translate everything'], 1, 'Suspicious pair, then minimal pairs.'),
    q('You find a minimal pair. Conclusion?', ['one phoneme', 'two phonemes', 'free variation', 'need more data'], 1, 'A minimal pair proves contrast.'),
    q('Japanese [ʃ] occurs only before [i]. The rule is…', ['/ʃ/ → [s] / _ i', '/s/ → [ʃ] / _ i', '/i/ → [ʃ]', '/s/ → [ʃ] / i _'], 1, 'Basic /s/ becomes [ʃ] before i.'),
    q('Which allophone is usually the basic one?', ['the rarer one', 'the one in more (and more varied) environments', 'the voiced one', 'the first in the alphabet'], 1, 'The elsewhere form is basic.'),
    q('Spanish [ð] appears only between vowels. [d] and [ð] are…', ['two phonemes', 'allophones of /d/', 'a minimal pair', 'unrelated'], 1, 'Complementary + similar.'),
    q('Arabic faʔl / fatl shows that…', ['[ʔ] is an allophone of /t/', 'Arabic has a /ʔ/ phoneme', 'Arabic has no glottal stop', 'it is free variation'], 1, 'Minimal pair: /ʔ/ contrasts with /t/.'),
  ],
};
