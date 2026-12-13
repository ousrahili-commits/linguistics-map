import { q, key, cards, vs, ul, table, steps, note, p } from '../ui.mjs';

export default {
  id: '1-2', part: 1, num: '1.2', minutes: 6,
  title: 'The vocal tract and the speech organs',
  idea: 'Speech is <b>air from the lungs</b> shaped on its way out. The <b>speech organs</b> do the shaping; some move (<b>active</b>), some stay still (<b>passive</b>).',
  darija: 'الهوا كيخرج من الرية، والفم والحلق كيشكلوه',
  widget: 'mouth-2d', widgetData: { mode: 'organs' }, widgetLabel: 'The speech organs · tap a name',
  sections: [
    { h: 'The journey of the air', html:
      steps([
        { t: 'Lungs', d: p('They <b>supply the air</b>. Almost all speech uses air going out.') },
        { t: 'Larynx', d: p('Your Adam\'s apple. It <b>contains the vocal folds</b> (vocal cords). The space between them is the <b>glottis</b>.') },
        { t: 'Pharynx', d: p('The upper throat. It <b>connects</b> the larynx to the mouth and nose.') },
        { t: 'Mouth or nose', d: p('They <b>shape the exit</b>. The air leaves through the mouth (oral cavity), the nose (nasal cavity), or both.') },
      ]) +
      key('The <b>vocal tract</b> is the whole tube: larynx, pharynx, oral cavity and nasal cavity. It is what creates our voice.') },
    { h: 'What the vocal folds do', html:
      vs({ t: 'Apart: voiceless', html: p('The folds are open, so air passes freely through the glottis. No buzz. ' + '<span class="ipa">[p] [s]</span>') },
         { t: 'Together: voiced', html: p('The folds are close enough for the air to make them <b>vibrate</b>. You feel a buzz. ' + '<span class="ipa">[b] [z]</span>') }) +
      note('<b>Test it:</b> put your hand on your throat and say <i>ssss</i>, then <i>zzzz</i>. The buzz you feel on <i>zzzz</i> is voicing.') },
    { h: 'The velum: the door to the nose', html:
      vs({ t: 'Velum up · oral', html: p('The velum rises and closes the way to the nose. Air goes out through the mouth: <span class="ipa">[b] [d] [g]</span>.') },
         { t: 'Velum down · nasal', html: p('The velum lowers and opens the nose. Air goes out through the nose: <span class="ipa">[m] [n] [ŋ]</span>.') }) },
    { h: 'The speech organs', html:
      p('This list follows your class notes. Use the diagram above to find each one.') +
      table(['Organ', 'Where', 'Type'], [
        ['<b>Lips</b> (upper, lower)', 'front of the mouth', 'active'],
        ['<b>Teeth</b> (upper)', 'behind the lips', 'passive'],
        ['<b>Alveolar ridge</b>', 'the bump just behind the upper teeth', 'passive'],
        ['<b>Hard palate</b>', 'the hard roof of the mouth', 'passive'],
        ['<b>Velum</b> (soft palate)', 'the soft back of the roof', 'passive for most sounds'],
        ['<b>Uvula</b>', 'the small piece hanging at the back', 'passive'],
        ['<b>Tongue</b> (tip, blade, front, back, root)', 'the floor of the mouth', 'active'],
        ['<b>Pharynx</b>', 'the throat behind the tongue', 'passive'],
        ['<b>Epiglottis</b>', 'flap above the larynx', 'active'],
        ['<b>Glottis</b>', 'the gap between the vocal folds', 'active'],
      ]) },
    { h: 'Active and passive articulators', html:
      cards([
        { tag: 'Active · they move', t: 'Tongue, lips, epiglottis, glottis', d: 'They move towards another organ to block or narrow the air.' },
        { tag: 'Passive · they stay', t: 'Teeth, alveolar ridge, palate, uvula, pharynx', d: 'They stay still; an active articulator moves towards them.' },
      ]) +
      note('<b>Example:</b> in <span class="ipa">[t]</span> the tongue tip (active) rises to touch the alveolar ridge (passive).') },
  ],
  exam: { q: 'Distinguish between active and passive articulators, with examples.', a: 'Active articulators move during speech: the tongue (tip, blade, back), the lips, the glottis. Passive articulators stay still and the active ones move towards them: the upper teeth, the alveolar ridge, the hard palate, the uvula. In [t], the tongue tip (active) touches the alveolar ridge (passive).' },
  trap: 'The <b>glottis</b> is not an organ you can touch: it is the <b>space</b> between the vocal folds. And the <b>larynx</b> contains the folds; it is not the same thing as the pharynx (the throat above it).',
  quiz: [
    q('What supplies the air for speech?', ['the larynx', 'the lungs', 'the velum', 'the nose'], 1, 'The lungs push the air out; everything else shapes it.'),
    q('Where are the vocal folds?', ['in the pharynx', 'in the larynx', 'in the mouth', 'in the nose'], 1, 'The larynx contains the vocal folds; the gap between them is the glottis.'),
    q('Which one is an active articulator?', ['the teeth', 'the hard palate', 'the tongue', 'the alveolar ridge'], 2, 'The tongue moves; the others stay still.'),
    q('For [m], [n], [ŋ] the velum is…', ['up', 'down, so air goes through the nose', 'touching the teeth', 'vibrating'], 1, 'Nasal sounds need the velum lowered.'),
    q('You feel a buzz in your throat on [z]. Why?', ['the velum is down', 'the vocal folds vibrate', 'the lips are closed', 'the tongue touches the teeth'], 1, 'Vibrating vocal folds = a voiced sound.'),
    q('The bump just behind your upper teeth is the…', ['hard palate', 'uvula', 'alveolar ridge', 'velum'], 2, 'The alveolar ridge, where you make [t d n s z l].'),
  ],
};
