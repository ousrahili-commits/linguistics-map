import { q, key, cards, vs, table, note, p, ipa, ar } from '../ui.mjs';

export default {
  id: '1-3', part: 1, num: '1.3', minutes: 7,
  title: 'Voicing and places of articulation',
  idea: 'To describe a consonant, first ask two things: do the vocal folds <b>vibrate</b> (voicing)? <b>Where</b> in the mouth is the air blocked (place)?',
  darija: 'واش الحبال الصوتية كيهتزو؟ وفين كيتسد الهوا؟',
  widget: 'mouth-2d', widgetLabel: 'Tap a sound · watch where it is made',
  video: { id: 'HTdvSVGp1Ew', title: 'Phonetics, part 2 · Evan Ashworth' },
  sections: [
    { h: 'Voicing: the buzz test', html:
      key('Put your hand on your throat. Say <i>ffff</i>, then <i>vvvv</i>. On <i>vvvv</i> you feel a buzz: the vocal folds vibrate. That makes ' + ipa('[v]') + ' <b>voiced</b> and ' + ipa('[f]') + ' <b>voiceless</b>.') +
      p('English has <b>8 pairs</b> that differ only in voicing. Same place, same manner, only the buzz changes:') +
      table(['Voiceless', 'Voiced', 'Example pair'], [
        [ipa('p'), ipa('b'), '<i>pin / bin</i>'], [ipa('t'), ipa('d'), '<i>ten / den</i>'], [ipa('k'), ipa('g'), '<i>coat / goat</i>'], [ipa('f'), ipa('v'), '<i>fan / van</i>'],
        [ipa('θ'), ipa('ð'), '<i>thigh / thy</i>'], [ipa('s'), ipa('z'), '<i>sip / zip</i>'], [ipa('ʃ'), ipa('ʒ'), '<i>mesher / measure</i>'], [ipa('tʃ'), ipa('dʒ'), '<i>chin / gin</i>'],
      ]) +
      note('<b>Always voiced:</b> the nasals ' + ipa('m n ŋ') + ', the liquids ' + ipa('l r') + ' and the glides ' + ipa('w j') + '. All vowels are voiced too.') },
    { h: 'Places, from the lips to the throat', html:
      p('Place of articulation = <b>where</b> the active articulator meets (or comes close to) the passive one. Tap the sounds in the diagram as you read.') +
      cards([
        { big: 'p b m', tag: 'Bilabial', t: 'Both lips', d: 'The lower lip meets the upper lip.' },
        { big: 'f v', tag: 'Labiodental', t: 'Lip + teeth', d: 'Lower lip against the upper teeth, leaving a narrow gap.' },
        { big: 'θ ð', tag: 'Interdental', t: 'Tongue between teeth', d: 'Tongue tip between the teeth. Some books say <i>dental</i>. Arabic ' + ar('ث ذ') + '.' },
        { big: 't d n s z l r', tag: 'Alveolar', t: 'Tongue tip + ridge', d: 'Tip of the tongue on or near the alveolar ridge.' },
        { big: 'ʃ ʒ tʃ dʒ', tag: 'Post-alveolar', t: 'Just behind the ridge', d: 'Blade of the tongue behind the ridge. Also called <i>palato-alveolar</i>. Arabic ' + ar('ش') + ', Moroccan ' + ar('ج') + ' [ʒ].' },
        { big: 'j', tag: 'Palatal', t: 'Hard palate', d: 'Front of the tongue rises to the hard palate: <i>yes</i>.' },
        { big: 'k g ŋ', tag: 'Velar', t: 'Soft palate', d: 'Back of the tongue against the velum. Arabic ' + ar('خ') + ' [x] is velar too.' },
        { big: 'q', tag: 'Uvular', t: 'Uvula', d: 'Back of the tongue against the uvula. No English sound, but Arabic ' + ar('ق') + '.' },
        { big: 'ħ ʕ', tag: 'Pharyngeal', t: 'Throat', d: 'Root of the tongue pulled back into the pharynx. No English sound; Arabic ' + ar('ح ع') + '.' },
        { big: 'h ʔ', tag: 'Glottal', t: 'Vocal folds', d: '[h] and the glottal stop [ʔ], the catch in <i>uh-oh</i>. Arabic ' + ar('ه ء') + '.' },
      ]) },
    { h: 'One sound, two places: [w]', html:
      vs({ t: 'Lips', html: p('The lips are <b>rounded</b>, like for a kiss.') }, { t: 'Velum', html: p('At the same time the <b>back of the tongue</b> rises towards the velum.') }) +
      key('So ' + ipa('[w]') + ' is <b>labio-velar</b>: voiced labio-velar glide. If an exam asks for [w], name both places.') },
    { h: 'Feel it yourself', html:
      table(['Say', 'Feel', 'Place'], [
        ['<i>p</i>, <i>b</i>', 'both lips close', 'bilabial'], ['<i>t</i>, <i>d</i>', 'tongue tip taps the ridge', 'alveolar'], ['<i>k</i>, <i>g</i>', 'the back of your tongue goes up', 'velar'], ['<i>q</i> ' + ar('ق'), 'even further back, at the uvula', 'uvular'],
      ]) +
      note('<b>Arabic helps you:</b> you already pronounce ' + ar('ق') + ' (uvular) and ' + ar('ك') + ' (velar) differently. Feel the difference: that is two places of articulation.') },
  ],
  exam: { q: 'Give the voicing and place of [ʒ], [q] and [h].', a: '[ʒ]: voiced, post-alveolar (palato-alveolar). [q]: voiceless, uvular (Arabic ق, not English). [h]: voiceless, glottal (the air rubs through the open glottis).' },
  trap: ar('ق') + ' <b>[q] is uvular, not velar.</b> ' + ar('ك') + ' [k] is velar. And [w] has <b>two</b> places (lips + velum): labio-velar.',
  quiz: [
    q('Which pair differs only in voicing?', ['[p] / [t]', '[s] / [z]', '[m] / [n]', '[f] / [θ]'], 1, '[s] and [z] are both alveolar fricatives; only the buzz differs.'),
    q('Where is [f] made?', ['bilabial', 'labiodental', 'interdental', 'alveolar'], 1, 'Lower lip against upper teeth.'),
    q('Where is [ŋ] (as in <i>sing</i>) made?', ['alveolar', 'palatal', 'velar', 'glottal'], 2, 'Back of the tongue against the velum, like [k] and [g].'),
    q('Arabic ' + ar('ق') + ' [q] is…', ['velar', 'uvular', 'pharyngeal', 'glottal'], 1, 'Further back than [k]: at the uvula.'),
    q('Which sound has two places of articulation?', ['[w]', '[j]', '[l]', '[h]'], 0, '[w]: rounded lips + back of the tongue to the velum = labio-velar.'),
    q('Which sounds are always voiced?', ['stops', 'fricatives', 'nasals, liquids and glides', 'affricates'], 2, 'm n ŋ, l r, w j are always voiced in English.'),
    q('Arabic ' + ar('ع') + ' [ʕ] is made in the…', ['uvula', 'pharynx', 'glottis', 'velum'], 1, 'Pharyngeal: the tongue root moves back into the throat.'),
  ],
};
