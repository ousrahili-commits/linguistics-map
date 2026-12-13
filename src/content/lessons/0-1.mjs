const q = (q, choices, answer, why) => ({ q, choices, answer, why });

export default {
  id: '0-1', part: 0, num: '0.1', minutes: 5,
  title: 'What language is, and what linguists do',
  idea: 'Language is a <b>rule-governed system of communication</b> that lives in our minds. Linguistics studies it scientifically.',
  darija: 'اللغة نظام فيه قواعد، كاين فراسنا، كنتواصلو بيه',
  sections: [
    { h: 'The definition from class', html: `
<p>Your professor's definition: <b>language is a rule-governed system of communication.</b> Each part of that sentence matters:</p>
<div class="scroll"><table>
<tr><th>Part</th><th>What it means</th><th>Example</th></tr>
<tr><td><b>System</b></td><td>The pieces work together with structure and patterns, not randomly.</td><td>Sounds build words, words build sentences.</td></tr>
<tr><td><b>Rule-governed</b></td><td>There are rules for how pieces combine.</td><td><i>the cat</i> is fine, <i>*cat the</i> is not.</td></tr>
<tr><td><b>Communication</b></td><td>We use it to share ideas with other people.</td><td>Asking, telling, joking.</td></tr>
<tr><td><b>Natural</b></td><td>Every normal child picks it up without lessons.</td><td>A 4-year-old speaks Darija fluently.</td></tr>
<tr><td><b>Sophisticated</b></td><td>It can say an endless number of new things.</td><td>A sentence nobody has said before.</td></tr>
<tr><td><b>A mental ability</b></td><td>The rules are stored in our heads, mostly without us knowing them.</td><td>You know <i>*cat the</i> is wrong but can't always say why.</td></tr>
</table></div>
<p>That last point is important: the rules you have in your head are <b>unconscious</b>. Linguists try to discover them.</p>` },
    { h: 'Descriptive, not prescriptive', html: `
<p><b>Linguistics</b> is the scientific study of language. Like any science, it <b>describes</b> what really happens. It does not tell people how they "should" speak.</p>
<div class="scroll"><table>
<tr><th></th><th>Descriptive (linguists)</th><th>Prescriptive (school rules)</th></tr>
<tr><td>Goal</td><td>Describe how people really speak</td><td>Tell people how they should speak</td></tr>
<tr><td>Example</td><td>"Many English speakers say <i>ain't</i>; here is how it is used."</td><td>"Never say <i>ain't</i>, it is wrong."</td></tr>
<tr><td>Grammar means</td><td>The unconscious rules in every speaker's head</td><td>The rules in a school book</td></tr>
</table></div>
<p>So for a linguist, Darija is not "broken Arabic". It is a full language with its own rules, just like Standard Arabic.</p>` },
    { h: 'The parts of linguistics', html: `
<p>Linguistics looks at language at different levels, from the smallest piece to the biggest. Each level has its own <b>unit of analysis</b>. Your class notes list them like this:</p>
<div class="scroll"><table>
<tr><th>Branch</th><th>Studies</th><th>Unit</th><th>In this site</th></tr>
<tr><td>Phonetics</td><td>Speech sounds: how we make, send and hear them</td><td>the sound (phone) [ ]</td><td>Part 1</td></tr>
<tr><td>Phonology</td><td>How a language organises its sounds</td><td>the phoneme / /</td><td>Part 2</td></tr>
<tr><td>Morphology</td><td>How words are built</td><td>the morpheme { }</td><td>Part 3</td></tr>
<tr><td>Syntax</td><td>How sentences are built</td><td>the sentence</td><td>Part 4</td></tr>
<tr><td>Semantics, pragmatics</td><td>Meaning, and meaning in context</td><td>meaning</td><td>Not in this module</td></tr>
</table></div>
<p>Two big ways of doing linguistics: <b>formal</b> linguistics studies the structure and rules themselves; <b>functional</b> linguistics studies how language is used to communicate.</p>` },
    { h: 'Two names to know', html: `
<div class="note"><b>Ferdinand de Saussure</b> (1857–1913), Swiss. Called the father of modern linguistics. His students published his lectures after his death as the <i>Course in General Linguistics</i> (1916). He described the linguistic <b>sign</b> (lesson 0.3).</div>
<div class="note"><b>Noam Chomsky</b> (born 1928), American. His book <i>Syntactic Structures</i> (1957) changed linguistics. He sees grammar as knowledge in the mind, and argues humans are born ready for language (lesson 0.2).</div>` },
  ],
  exam: { q: '"Linguistics is descriptive, not prescriptive." Explain.', a: 'Linguists describe how people actually speak and look for the unconscious rules behind it. They do not judge speech as right or wrong; that is what prescriptive (school) grammar does. Example: a linguist records how <i>ain\'t</i> is used instead of banning it.' },
  trap: 'In linguistics, "grammar" means the <b>rules in a speaker\'s head</b>, not the rules in a school book. A sentence can break a school rule and still follow the speaker\'s mental grammar.',
  quiz: [
    q('Which is your professor\'s definition of language?', ['A list of words', 'A rule-governed system of communication', 'The way educated people speak', 'Writing and reading'], 1, 'Language is a system (pieces with structure) governed by rules, used for communication.'),
    q('"The rules of language are a mental ability." What does this mean?', ['You must study them at school first', 'They are stored in your head, mostly unconsciously', 'Only linguists know them', 'They are written in dictionaries'], 1, 'Native speakers know the rules without being able to state them: they are unconscious knowledge.'),
    q('A linguist hears people say "I ain\'t going". What does the linguist do?', ['Corrects them', 'Describes how and when people use it', 'Ignores it', 'Says it is not English'], 1, 'Linguistics is descriptive: it records and explains real usage.'),
    q('Which branch studies how words are built?', ['Phonetics', 'Phonology', 'Morphology', 'Syntax'], 2, 'Morphology studies word structure; its unit is the morpheme.'),
    q('What is the unit of analysis of phonology?', ['the sentence', 'the phoneme', 'the morpheme', 'the letter'], 1, 'Phonology studies sound systems; its unit is the phoneme, written between slashes.'),
    q('Who wrote the ideas published as the Course in General Linguistics (1916)?', ['Chomsky', 'Saussure', 'Sapir', 'Bloomfield'], 1, 'Saussure\'s students published his lectures in 1916, three years after his death.'),
  ],
};
