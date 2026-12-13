import { q, key, cards, vs, ul, table, note, p } from '../ui.mjs';

export default {
  id: '0-2', part: 0, num: '0.2', minutes: 4,
  title: 'Where language came from',
  idea: 'Nobody recorded the first words, so there are only <b>hypotheses</b>. Your class covers three: <b>divine origin</b>, <b>natural evolution</b> and <b>innateness</b>.',
  darija: 'منين جات اللغة؟ كاينين تلاتة ديال الآراء',
  sections: [
    { h: 'Why it is a hard question', html:
      key('Speech leaves <b>no fossils</b>. Writing is only about 5,000 years old, but humans spoke long before. So every answer is a hypothesis: something we can argue for, not prove.') },
    { h: 'The three hypotheses', html:
      cards([
        { big: 'I', tag: 'Divine origin', t: 'A gift from God', d: 'The first humans received language directly from God.' },
        { big: 'II', tag: 'Natural evolution', t: 'It grew slowly', d: 'Language developed step by step as humans evolved, from simpler signals.' },
        { big: 'III', tag: 'Innateness', t: 'Born with it', d: 'Every human brain comes ready for language from birth.' },
      ]) },
    { h: 'I · Divine origin', html:
      note('<b>In the Qur\'an, Surat Al-Baqarah (2:31):</b> Allah taught Adam the names of all things. Other traditions tell similar stories: in the Bible, Adam names the animals.') +
      vs({ t: 'What it explains', html: p('Why language feels so special and so human.') },
         { t: 'Its limit', html: p('It cannot be tested scientifically, so linguists treat it as a belief rather than a hypothesis they can check.') }) },
    { h: 'II · Natural evolution', html:
      p('Language <b>developed gradually</b> over human history. Three ideas belong to this family:') +
      cards([
        { tag: 'Natural sounds', t: 'Copying nature', d: 'The first words imitated sounds like animal cries. Onomatopoeia (<i>buzz, cuckoo</i>) is the evidence people give.' },
        { tag: 'Gestures', t: 'Hands first', d: 'Humans first communicated with the hands, and speech grew alongside.' },
        { tag: 'The body', t: 'Built for speech', d: 'Teeth, lips, larynx and brain slowly became suited to speaking.' },
      ]) +
      note('<b>Weakness:</b> very few words copy sounds, and those that do differ between languages. This cannot explain most of language.') },
    { h: 'III · Innateness', html:
      p('Humans are <b>born with a language ability</b> in the brain. Chomsky made this idea famous. The evidence:') +
      ul(['Every normal child learns a language, quickly and without lessons.', 'Children learn complex rules nobody teaches them directly.', 'Only humans develop full language.']) +
      vs({ t: 'It explains', html: p('<b>Why</b> children learn so fast.') }, { t: 'It doesn\'t explain', html: p('<b>When</b> or <b>how</b> the first language appeared.') }) },
    { h: 'All three at a glance', html:
      table(['Hypothesis', 'Main idea', 'Key word'], [['<b>Divine origin</b>', 'God gave language to humans', 'gift'], ['<b>Natural evolution</b>', 'Language grew slowly from simple signals', 'gradual'], ['<b>Innateness</b>', 'We are born with a language ability', 'from birth']]) },
  ],
  exam: { q: 'Briefly present two hypotheses about the origin of language.', a: '<b>Divine origin:</b> language is a gift from God (e.g. Surat Al-Baqarah: Allah taught Adam the names); it cannot be tested scientifically. <b>Innateness:</b> humans are born with a language ability (Chomsky); evidence: every normal child learns language fast, without teaching.' },
  trap: 'Don\'t mix the two "natural" ideas. <b>Natural evolution</b> = language grew slowly over human history. <b>Innateness</b> = each baby is born with a language ability. One is about our species, the other about every child.',
  quiz: [
    q('Why can no theory of the origin of language be proven?', ['Linguists disagree', 'Speech leaves no record from that time', 'There are too many languages', 'It is forbidden'], 1, 'Speech leaves no fossils, and writing came much later.'),
    q('"Allah taught Adam the names of all things." Which hypothesis?', ['Natural evolution', 'Innateness', 'Divine origin', 'Onomatopoeia'], 2, 'Language as a gift from God is the divine origin view (Surat Al-Baqarah 2:31).'),
    q('Which hypothesis is linked to Chomsky?', ['Divine origin', 'Innateness', 'Natural sounds', 'Gestures'], 1, 'Chomsky argued humans are born with a language ability.'),
    q('Which is evidence for innateness?', ['Words like "buzz"', 'Children learn language fast without lessons', 'Old religious texts', 'Writing is 5,000 years old'], 1, 'Fast, untaught learning by every normal child suggests a built-in ability.'),
    q('Onomatopoeic words are evidence for…', ['the natural sounds idea (natural evolution)', 'innateness', 'divine origin', 'syntax'], 0, 'If first words copied nature, words like "buzz" would be traces of that.'),
    q('Main weakness of the natural sounds idea?', ['It is religious', 'Very few words copy sounds, and they differ across languages', 'It is too new', 'Chomsky rejected it'], 1, 'Most words have no link to sounds in nature.'),
  ],
};
