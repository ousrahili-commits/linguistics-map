const q = (q, choices, answer, why) => ({ q, choices, answer, why });

export default {
  id: '0-2', part: 0, num: '0.2', minutes: 4,
  title: 'Where language came from',
  idea: 'Nobody recorded the first words, so there are <b>hypotheses</b>, not proofs. Your class covers three: <b>divine origin</b>, <b>natural evolution</b> and <b>innateness</b>.',
  darija: 'منين جات اللغة؟ كاينين تلاتة ديال الآراء',
  sections: [
    { h: 'Why it is a hard question', html: `
<p>Speech leaves no fossils. The oldest writing is only about 5,000 years old, but humans were speaking long before that. So every answer is a <b>hypothesis</b>: an idea we can argue for, not prove.</p>` },
    { h: 'I · The divine origin', html: `
<p>Language is a <b>gift from God</b>. The first humans received it directly.</p>
<div class="note">In the Qur'an, <b>Surat Al-Baqarah</b> (2:31): Allah taught Adam the names of all things. Other religious traditions tell similar stories: in the Bible, Adam gives names to the animals.</div>
<p><b>What it explains:</b> why language seems so special to humans. <b>What it cannot do:</b> it can't be tested scientifically, so linguists treat it as a belief, not a hypothesis they can check.</p>` },
    { h: 'II · The natural evolution hypothesis', html: `
<p>Language <b>developed slowly</b> as humans evolved, from simpler ways of communicating. Ideas in this family:</p>
<ul>
<li><b>Natural sounds:</b> first words copied sounds from nature, like animal noises. Onomatopoeic words (<i>buzz, cuckoo</i>) are the evidence people point to.</li>
<li><b>Gestures:</b> people first communicated with the hands, and speech grew alongside.</li>
<li><b>The body changed:</b> human teeth, lips, larynx and brain slowly became suited to speech.</li>
</ul>
<p><b>Weakness:</b> very few words are onomatopoeic, and the sounds differ between languages, so this cannot explain most of language.</p>` },
    { h: 'III · The innateness hypothesis', html: `
<p>Humans are <b>born with a special ability for language</b> in the brain. Chomsky made this idea famous.</p>
<p>The evidence people give:</p>
<ul>
<li>Every normal child learns a language, quickly, without lessons.</li>
<li>Children learn complex rules nobody teaches them directly.</li>
<li>Only humans develop full language; other animals do not.</li>
</ul>
<p>It explains <b>why</b> children learn so fast, but not <b>when or how</b> the first language appeared.</p>` },
    { h: 'All three side by side', html: `
<div class="scroll"><table>
<tr><th>Hypothesis</th><th>Main idea</th><th>Key word</th></tr>
<tr><td>Divine origin</td><td>God gave language to humans</td><td>gift</td></tr>
<tr><td>Natural evolution</td><td>Language grew slowly from simpler signals</td><td>gradual</td></tr>
<tr><td>Innateness</td><td>We are born with a language ability</td><td>in the brain from birth</td></tr>
</table></div>` },
  ],
  exam: { q: 'Briefly present two hypotheses about the origin of language.', a: '<b>Divine origin:</b> language is a gift from God (e.g. Surat Al-Baqarah: Allah taught Adam the names); it cannot be tested scientifically. <b>Innateness:</b> humans are born with a language ability (Chomsky); evidence: all normal children learn language fast without teaching.' },
  trap: 'Don\'t mix the two "natural" ideas. <b>Natural evolution</b> = language grew slowly over human history. <b>Innateness</b> = each baby is born with a language ability. One is about our species, the other about every child.',
  quiz: [
    q('Why can no theory of the origin of language be proven?', ['Linguists disagree', 'Speech leaves no record from that time', 'Languages are too many', 'It is forbidden'], 1, 'Speech leaves no fossils, and writing appeared long after speech.'),
    q('"Allah taught Adam the names of all things." Which hypothesis?', ['Natural evolution', 'Innateness', 'Divine origin', 'Onomatopoeia'], 2, 'Language as a gift from God is the divine origin view (Surat Al-Baqarah 2:31).'),
    q('Which hypothesis is linked to Chomsky?', ['Divine origin', 'Innateness', 'Natural sounds', 'Gestures'], 1, 'Chomsky argued that humans are born with a language ability.'),
    q('Which is evidence for innateness?', ['Words like "buzz"', 'Children learn language fast without lessons', 'Old religious texts', 'Writing is 5,000 years old'], 1, 'Fast, untaught learning by every normal child suggests a built-in ability.'),
    q('Onomatopoeic words are used as evidence for…', ['the natural sounds idea in natural evolution', 'innateness', 'divine origin', 'syntax'], 0, 'If first words copied nature\'s sounds, words like "buzz" would be traces of that.'),
    q('What is the main weakness of the natural sounds idea?', ['It is religious', 'Very few words copy sounds, and they differ across languages', 'It is too new', 'Chomsky rejected it'], 1, 'Most words have no link to sounds in nature.'),
  ],
};
