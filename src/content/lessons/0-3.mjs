import { q, key, cards, vs, table, flips, note, p, ar } from '../ui.mjs';

export default {
  id: '0-3', part: 0, num: '0.3', minutes: 6,
  title: 'Signs, arbitrariness and the features of language',
  idea: 'A word is a <b>sign</b>: a form joined to a meaning. The link between them is <b>arbitrary</b>, fixed by <b>social convention</b>.',
  darija: 'الكلمة علامة: شكل ومعنى، والرابط بيناتهم اتفاق بين الناس',
  sections: [
    { h: 'The linguistic sign', html:
      p('Saussure said every word is a <b>sign</b> with two sides, like the two faces of a coin:') +
      vs({ t: 'Signifier · the form', html: p('The sounds (or letters) of the word: <span class="ipa">/triː/</span>') },
         { t: 'Signified · the meaning', html: p('The idea in your mind: a tall plant with a trunk and leaves.') }) },
    { h: 'Arbitrary = no natural link', html:
      key('Nothing in the sounds of <i>water</i> is wet. The link between form and meaning is <b>arbitrary</b>: it exists only because a community agreed on it. That agreement is a <b>social convention</b>.') +
      p('The proof: every language uses different sounds for the same thing.') +
      table(['Meaning', 'English', 'French', 'Arabic'], [['water', 'water', 'eau', ar('ماء')], ['dog', 'dog', 'chien', ar('كلب')], ['house', 'house', 'maison', ar('دار')]]) +
      note('<b>Convention means you must follow it.</b> You can\'t decide alone to call a dog a "table": nobody would understand you.') },
    { h: 'Onomatopoeia: the exception', html:
      p('<b>Onomatopoeic words</b> copy a real sound, so here the form does look like the meaning:') +
      cards([{ big: 'buzz', d: 'a bee' }, { big: 'bang', d: 'a gun or a door' }, { big: 'meow', d: 'a cat' }, { big: 'cuckoo', d: 'a bird' }]) +
      note('<b>Even these are partly conventional:</b> a dog says <i>woof</i> in English and <i>ouaf</i> in French. And there are very few of them.') },
    { h: 'Icon, index, symbol', html:
      p('Signs in general, not only words, come in three types. Tap each card:') +
      flips([
        { f: 'Icon', sub: 'Tap', b: 'Looks or sounds <b>like</b> its meaning: a map, a photo, an emoji, <i>buzz</i>.' },
        { f: 'Index', sub: 'Tap', b: 'Is <b>caused by</b> or connected to its meaning: smoke means fire, footprints mean someone walked.' },
        { f: 'Symbol', sub: 'Tap', b: 'Linked by <b>pure convention</b>: most words, a red traffic light, numbers.' },
      ]) +
      key('Most words are <b>symbols</b>, which is another way of saying they are arbitrary.') },
    { h: 'What makes human language special', html:
      p('Linguists list features that human language has and animal signals lack. These six are the ones usually taught; your class notes stress <b>arbitrariness</b> and <b>productivity</b>.') +
      cards([
        { tag: 'Arbitrariness', t: 'No natural link', d: 'water / eau / ماء' },
        { tag: 'Productivity', t: 'Endless new sentences', d: 'You understand sentences you never heard before.' },
        { tag: 'Displacement', t: 'Not here, not now', d: 'We talk about yesterday, next year, even dragons.' },
        { tag: 'Duality', t: 'Two levels', d: 'Meaningless sounds /t/ /æ/ /k/ make meaningful words: <i>tack, cat, act</i>.' },
        { tag: 'Cultural transmission', t: 'Learned from people around us', d: 'A Moroccan baby raised in Japan speaks Japanese.' },
        { tag: 'Discreteness', t: 'Separate units', d: 'Change one sound and the word changes: <i>pin / bin</i>.' },
      ]) },
  ],
  exam: { q: 'What does it mean that the linguistic sign is arbitrary? Give an example and one exception.', a: 'There is no natural link between a word\'s form and its meaning; the link is a social convention. Example: <i>water</i> in English, <i>eau</i> in French, ماء in Arabic for the same liquid. Exception: onomatopoeic words like <i>buzz</i> imitate a sound, though even they differ between languages.' },
  trap: 'Arbitrary does <b>not</b> mean "any word for any meaning, as you like". Once the community has fixed the link, everyone must follow it. Arbitrary means <b>no natural reason</b>, not free choice.',
  quiz: [
    q('A sign has two sides. What are they?', ['letter and sound', 'form and meaning', 'noun and verb', 'speaker and listener'], 1, 'Saussure: signifier (form) + signified (meaning).'),
    q('Why do we say words are arbitrary?', ['Words change every day', 'There is no natural link between sound and meaning', 'Anyone can invent any word', 'Words are random noise'], 1, 'Different languages use different forms for the same meaning: the link is convention.'),
    q('Which word is onomatopoeic?', ['table', 'buzz', 'happy', 'water'], 1, '"Buzz" imitates the sound of a bee.'),
    q('Smoke tells you there is fire. What kind of sign is it?', ['icon', 'index', 'symbol', 'morpheme'], 1, 'An index is caused by or connected to what it means.'),
    q('A map of Morocco is which kind of sign?', ['icon', 'index', 'symbol', 'none'], 0, 'An icon looks like what it stands for.'),
    q('"We can talk about yesterday and about dragons." Which feature?', ['duality', 'displacement', 'discreteness', 'arbitrariness'], 1, 'Displacement: talking about things not here and not now.'),
    q('A child of Moroccan parents grows up in Japan and speaks Japanese. Which feature?', ['productivity', 'cultural transmission', 'arbitrariness', 'duality'], 1, 'We learn the language of the people around us.'),
  ],
};
