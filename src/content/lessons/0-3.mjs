const q = (q, choices, answer, why) => ({ q, choices, answer, why });

export default {
  id: '0-3', part: 0, num: '0.3', minutes: 6,
  title: 'Signs, arbitrariness and the features of language',
  idea: 'A word is a <b>sign</b>: a form joined to a meaning. The link between them is <b>arbitrary</b>, fixed by <b>social convention</b>.',
  darija: 'الكلمة علامة: الشكل والمعنى، والعلاقة بيناتهم اتفاق بين الناس',
  sections: [
    { h: 'The linguistic sign', html: `
<p>Saussure said every word is a <b>sign</b> with two sides, like the two sides of a coin:</p>
<div class="scroll"><table>
<tr><th>Side</th><th>Saussure's term</th><th>Example: <i>tree</i></th></tr>
<tr><td>The form (sounds or letters)</td><td>signifier</td><td>/triː/</td></tr>
<tr><td>The meaning (the idea)</td><td>signified</td><td>the idea of a tree</td></tr>
</table></div>` },
    { h: 'Arbitrary = fixed by convention', html: `
<p>There is <b>no natural link</b> between the form and the meaning. Nothing in the sounds of <i>water</i> is wet. Proof: every language uses different sounds for the same thing.</p>
<div class="scroll"><table>
<tr><th>Meaning</th><th>English</th><th>French</th><th>Arabic</th></tr>
<tr><td>water</td><td>water</td><td>eau</td><td><bdi dir="rtl" lang="ar">ماء</bdi></td></tr>
<tr><td>dog</td><td>dog</td><td>chien</td><td><bdi dir="rtl" lang="ar">كلب</bdi></td></tr>
</table></div>
<p>The link is a <b>social convention</b>: a community agreed on it, and each child learns it. You can't decide alone to call a dog a "table".</p>` },
    { h: 'Onomatopoeia: the exception', html: `
<p><b>Onomatopoeic words</b> copy a real sound: <i>buzz, bang, meow, cuckoo</i>. Here the form <b>does</b> look like the meaning.</p>
<p>But even these are partly conventional: a dog says <i>woof</i> in English and <i>ouaf</i> in French. And there are very few of them.</p>` },
    { h: 'Icon, index, symbol', html: `
<p>Signs in general (not only words) come in three types:</p>
<div class="scroll"><table>
<tr><th>Type</th><th>The link</th><th>Examples</th></tr>
<tr><td><b>Icon</b></td><td>It <b>looks or sounds like</b> its meaning</td><td>a map, a photo, an emoji, <i>buzz</i></td></tr>
<tr><td><b>Index</b></td><td>It is <b>caused by or connected to</b> its meaning</td><td>smoke means fire, footprints mean someone walked</td></tr>
<tr><td><b>Symbol</b></td><td>The link is <b>pure convention</b></td><td>most words, a red traffic light, numbers</td></tr>
</table></div>
<p>Most words are <b>symbols</b>. That is just another way of saying they are arbitrary.</p>` },
    { h: 'What makes human language special', html: `
<p>Linguists list properties that human language has and animal signals lack. These six are the ones usually taught in introductions (your class notes stress arbitrariness and productivity):</p>
<div class="scroll"><table>
<tr><th>Feature</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Arbitrariness</b></td><td>No natural link between form and meaning</td><td>water / eau / ماء</td></tr>
<tr><td><b>Productivity</b> (creativity)</td><td>We make and understand new sentences without limit</td><td>A sentence you never heard before</td></tr>
<tr><td><b>Displacement</b></td><td>We talk about things not here and now</td><td>Yesterday, next year, a dragon</td></tr>
<tr><td><b>Duality</b></td><td>Meaningless sounds combine into meaningful words</td><td>/t/ /æ/ /k/ → <i>tack, cat, act</i></td></tr>
<tr><td><b>Cultural transmission</b></td><td>We learn our language from the people around us</td><td>A Moroccan baby raised in Japan speaks Japanese</td></tr>
<tr><td><b>Discreteness</b></td><td>Sounds are separate units that change meaning</td><td><i>pin</i> vs <i>bin</i></td></tr>
</table></div>` },
  ],
  exam: { q: 'What does it mean that the linguistic sign is arbitrary? Give an example and one exception.', a: 'There is no natural link between a word\'s form and its meaning; the link is a social convention. Example: the same liquid is <i>water</i> in English, <i>eau</i> in French, ماء in Arabic. Exception: onomatopoeic words like <i>buzz</i> imitate a sound, though even they differ between languages.' },
  trap: 'Arbitrary does <b>not</b> mean "any word for any meaning, as you like". Once the community has fixed the link, you must follow it. Arbitrary means <b>no natural reason</b>, not "free choice".',
  quiz: [
    q('A sign has two sides. What are they?', ['letter and sound', 'form and meaning', 'noun and verb', 'speaker and listener'], 1, 'Saussure: signifier (form) + signified (meaning).'),
    q('Why do we say words are arbitrary?', ['Words change every day', 'There is no natural link between sound and meaning', 'Anyone can invent any word', 'Words are random noise'], 1, 'Different languages use different forms for the same meaning: the link is convention.'),
    q('Which word is onomatopoeic?', ['table', 'buzz', 'happy', 'water'], 1, '"Buzz" imitates the sound a bee makes.'),
    q('Smoke tells you there is fire. What kind of sign is it?', ['icon', 'index', 'symbol', 'morpheme'], 1, 'An index is caused by or connected to what it means.'),
    q('A map of Morocco is which kind of sign?', ['icon', 'index', 'symbol', 'none'], 0, 'An icon looks like what it stands for.'),
    q('"We can talk about yesterday and about dragons." Which feature?', ['duality', 'displacement', 'discreteness', 'arbitrariness'], 1, 'Displacement: talking about things not present in time or place.'),
    q('A child of Moroccan parents grows up in Japan and speaks Japanese. Which feature?', ['productivity', 'cultural transmission', 'arbitrariness', 'duality'], 1, 'We learn the language of the people around us, not of our parents\' genes.'),
  ],
};
