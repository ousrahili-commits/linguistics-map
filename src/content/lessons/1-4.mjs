import { q, key, cards, vs, table, steps, note, p, ipa, ar, flips } from '../ui.mjs';

export default {
  id: '1-4', part: 1, num: '1.4', minutes: 8,
  title: 'Manner of articulation, and describing any consonant',
  idea: 'Manner = <b>how</b> the air is treated: <b>blocked</b>, <b>narrowed</b>, or <b>relatively free</b>. Add voicing, place and oral/nasal, and you can describe any consonant.',
  darija: 'كيفاش كيدوز الهوا: مسدود، ضيق، ولا حر',
  widget: 'consonant-chart', widgetLabel: 'The consonant chart · tap any sound',
  video: { id: '0ejxn8OWe-k', title: 'Consonants: place, manner, voicing · TrevTutor' },
  sections: [
    { h: 'The six manners', html:
      cards([
        { big: 'p b t d k g', tag: 'Stop (plosive)', t: 'Complete blockage', d: 'The air is fully blocked, then released with a small burst. You can\'t make it long.' },
        { big: 'f v θ ð s z ʃ ʒ h', tag: 'Fricative', t: 'Narrow passage', d: 'The articulators come very close; the air rubs through with friction (a hiss). You can make it long.' },
        { big: 'tʃ dʒ', tag: 'Affricate', t: 'Stop + fricative', d: 'A blockage released slowly into friction, at the same place: <i>church, judge</i>.' },
        { big: 'm n ŋ', tag: 'Nasal', t: 'Mouth blocked, nose open', d: 'Full closure in the mouth, velum down, air out through the nose.' },
        { big: 'l r', tag: 'Liquid', t: 'Some obstruction, no friction', d: 'The tongue is in the way, but not enough to make friction. [l] is lateral: air goes around the sides of the tongue.' },
        { big: 'w j', tag: 'Glide', t: 'Almost a vowel', d: 'The tongue glides towards a vowel position. Also called semi-vowels. In English they never end a word.' },
      ]) +
      note('<b>Approximants:</b> some books group liquids and glides together as approximants (articulators close, but no friction). ' + ipa('[w j ɹ]') + ' are central, ' + ipa('[l]') + ' is lateral.') },
    { h: 'Oral or nasal: what the velum does', html:
      vs({ t: 'Oral · velum up', html: p('Air goes out through the mouth. ' + ipa('[b]') + ', ' + ipa('[d]') + ', ' + ipa('[g]') + ' are voiced <b>oral</b> stops.') },
         { t: 'Nasal · velum down', html: p('Air goes out through the nose. ' + ipa('[m]') + ', ' + ipa('[n]') + ', ' + ipa('[ŋ]') + ' are <b>nasal</b> stops: the mouth is closed exactly like [b], [d], [g].') }) +
      key('That is why your professor calls [n] a <b>voiced alveolar stop, nasal</b>: the closure is a stop, and the air escapes through the nose.') },
    { h: 'The recipe for any consonant', html:
      steps([
        { t: 'Voicing', d: p('Voiced or voiceless? (hand on the throat)') },
        { t: 'Place', d: p('Where is the air blocked or narrowed?') },
        { t: 'Manner', d: p('Blocked, narrowed, both, or relatively free?') },
        { t: 'Oral or nasal', d: p('Is the velum up (mouth) or down (nose)?') },
      ]) +
      table(['Sound', 'Description in the professor\'s format'], [
        [ipa('[f]'), 'voiceless labiodental fricative, oral'], [ipa('[n]'), 'voiced alveolar stop, nasal'], [ipa('[t]'), 'voiceless alveolar stop, oral'],
        [ipa('[s]'), 'voiceless alveolar fricative, oral'], [ipa('[dʒ]'), 'voiced post-alveolar affricate, oral'], [ipa('[w]'), 'voiced labio-velar glide, oral'],
        [ipa('[q]'), 'voiceless uvular stop, oral'], [ipa('[h]'), 'voiceless glottal fricative, oral'],
      ]) +
      note('Many textbooks use only three labels and treat "nasal" as a manner: <i>[n] = voiced alveolar nasal</i>. Both are correct; in your exam use the professor\'s four.') },
    { h: 'Practise: what is it?', html:
      flips([
        { f: 'voiced bilabial stop, oral', b: ipa('[b]') },
        { f: 'voiceless interdental fricative', b: ipa('[θ]') + ' <i>think</i>' },
        { f: 'voiced velar stop, nasal', b: ipa('[ŋ]') + ' <i>sing</i>' },
        { f: 'voiced palatal glide', b: ipa('[j]') + ' <i>yes</i>' },
        { f: 'voiceless post-alveolar affricate', b: ipa('[tʃ]') + ' <i>church</i>' },
        { f: 'voiced alveolar liquid, lateral', b: ipa('[l]') + ' <i>leaf</i>' },
      ]) },
    { h: 'What separates two sounds?', html:
      p('A classic question: "What is different between these two sounds?" Compare the four labels and name the one that changes.') +
      table(['Pair', 'Same', 'Different'], [
        ['[p] / [b]', 'bilabial stop, oral', '<b>voicing</b>'], ['[t] / [k]', 'voiceless stop, oral', '<b>place</b> (alveolar / velar)'], ['[t] / [s]', 'voiceless alveolar, oral', '<b>manner</b> (stop / fricative)'], ['[b] / [m]', 'voiced bilabial stop', '<b>oral / nasal</b>'],
      ]) },
  ],
  exam: { q: 'Describe [w], [q] and [h]. (These three were on the mock exam.)', a: '[w]: voiced labio-velar glide, oral (lips rounded + back of the tongue to the velum). [q]: voiceless uvular stop, oral (Arabic ق). [h]: voiceless glottal fricative, oral.' },
  trap: '<b>[m] is not an oral stop</b>: the mouth is closed but the air leaves through the nose. And don\'t write "voiced" or "voiceless" for a vowel: vowels are always voiced, so voicing is never part of a vowel description.',
  quiz: [
    q('Air completely blocked, then released: which manner?', ['fricative', 'stop', 'glide', 'liquid'], 1, 'A stop (plosive) is a complete closure.'),
    q('[tʃ] in <i>church</i> is…', ['a stop', 'a fricative', 'an affricate', 'a liquid'], 2, 'Stop + fricative at the same place = affricate.'),
    q('Describe [n] in the professor\'s format.', ['voiced alveolar fricative, oral', 'voiced alveolar stop, nasal', 'voiceless alveolar stop, nasal', 'voiced velar stop, nasal'], 1, 'Closure at the ridge, velum down, folds vibrating.'),
    q('What is the only difference between [t] and [s]?', ['voicing', 'place', 'manner', 'oral/nasal'], 2, 'Both voiceless alveolar oral; [t] is a stop, [s] a fricative.'),
    q('Which is a glide?', ['[l]', '[j]', '[z]', '[ŋ]'], 1, '[j] and [w] are glides (semi-vowels).'),
    q('[l] is lateral because…', ['it is voiced', 'air flows around the sides of the tongue', 'it is made at the uvula', 'the velum is down'], 1, 'Lateral = air escapes at the sides.'),
    q('What is the only difference between [b] and [m]?', ['voicing', 'place', 'oral / nasal', 'manner of release'], 2, 'Both voiced bilabial closures; [m] lets air through the nose.'),
  ],
};
