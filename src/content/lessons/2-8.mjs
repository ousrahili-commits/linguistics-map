import { q, key, cards, vs, table, note, p, ipa, ar, flips } from '../ui.mjs';

export default {
  id: '2-8', part: 2, num: '2.8', minutes: 8,
  title: 'Syllables and phonotactics',
  idea: 'A <b>syllable</b> has an <b>onset</b> and a <b>rhyme</b> (nucleus + coda). <b>Phonotactics</b> are the rules saying which sound sequences a language allows.',
  darija: 'المقطع، والقواعد ديال شنو يقدر يتجمع مع شنو',
  sections: [
    { h: 'Inside a syllable', html:
      `<svg viewBox="0 0 320 170" style="width:100%;max-width:420px;display:block;margin:10px auto" role="img" aria-label="Syllable tree for cat: sigma splits into onset k and rhyme; rhyme splits into nucleus a and coda t">
<g font-family="Plus Jakarta Sans, sans-serif" font-size="13" fill="#14132a" text-anchor="middle">
<text x="160" y="20" font-size="22" font-family="Fraunces, serif">σ</text>
<line x1="160" y1="28" x2="80" y2="62" stroke="#11a37f" stroke-width="2"/><line x1="160" y1="28" x2="230" y2="62" stroke="#11a37f" stroke-width="2"/>
<text x="80" y="78" font-weight="800">Onset</text><text x="230" y="78" font-weight="800">Rhyme</text>
<line x1="230" y1="86" x2="190" y2="116" stroke="#11a37f" stroke-width="2"/><line x1="230" y1="86" x2="275" y2="116" stroke="#11a37f" stroke-width="2"/>
<text x="190" y="132" font-weight="800">Nucleus</text><text x="275" y="132" font-weight="800">Coda</text>
<line x1="80" y1="86" x2="80" y2="146" stroke="#d8d0c0"/>
<text x="80" y="164" font-size="22" font-family="Gentium Book Plus, serif">k</text><text x="190" y="164" font-size="22" font-family="Gentium Book Plus, serif">æ</text><text x="275" y="164" font-size="22" font-family="Gentium Book Plus, serif">t</text>
</g></svg>` +
      cards([
        { tag: 'Onset', t: 'Consonants before the vowel', d: 'Optional in English: <i>I, oh, eel</i> have none.' },
        { tag: 'Nucleus', t: 'The heart: a vowel', d: '<b>Obligatory.</b> Sometimes a syllabic consonant: <i>bottle</i> [bɒtl̩].' },
        { tag: 'Coda', t: 'Consonants after the vowel', d: 'Optional. With a coda the syllable is <b>closed</b> (<i>met</i>); without, <b>open</b> (<i>me</i>).' },
      ]) +
      note('<b>Rhyme</b> = nucleus + coda. Words rhyme when their rhymes are identical: <i>bend / trend, cold / bold</i>.') },
    { h: 'What languages allow', html:
      table(['Fact', 'Example'], [
        ['Some languages <b>require</b> an onset', 'Arabic: every syllable starts with a consonant'],
        ['Some languages <b>forbid</b> codas', 'Hawaiian: only open syllables'],
        ['<b>No language requires a coda</b>', 'so the basic syllable is <b>CV</b>'],
        ['English onsets: up to 3 consonants', 'only <b>s + voiceless stop + liquid/glide</b>: <i>spring, street, scroll, square</i>'],
        ['Russian allows heavy clusters', '<i>vzdor</i> "nonsense", <i>vnuk</i> "grandson"'],
      ]) },
    { h: 'Phonotactics: possible and impossible words', html:
      key('<b>Phonotactics</b> = the rules that govern the sequences of sounds. You know them without being taught: <i>blick</i> could be English, <i>bnick</i> could not.') +
      vs({ t: 'Accidental gaps', html: p('Possible but unused words: <i>blick, brillig, slithy</i> (Lewis Carroll\'s <i>Jabberwocky</i>). New words like <i>selfie</i> fill such gaps.') },
         { t: 'Impossible words', html: p('They break the rules: <i>*bzork, *thlick, *ngap</i>. English never starts a syllable with [ŋ] and never ends one with [h].') }) +
      table(['English rule', 'Example'], [['[ŋ] never starts a syllable', '<i>sing</i> but no <i>*ngap</i>'], ['[h] never ends a syllable', '<i>hat</i> but no <i>*tah</i> [tæh]'], ['no sibilant + sibilant', 'so <i>bus + s</i> needs a vowel: <i>buses</i>'], ['/d/ past ending adjusts', '[t] after voiceless, [d] after voiced, [ɪd] after alveolar stops']]) },
    { h: 'When words travel', html:
      p('Borrowed words are reshaped to fit the new language\'s phonotactics:') +
      table(['Language', 'English word', 'Borrowed as'], [['Japanese (CV only)', 'baseball, strike', '<i>besuboru, sutoraiku</i>'], ['Setswana', 'Christmas, glass', '<i>kirisimasi, gelase</i>'], ['Spanish (no initial sp-)', 'speak', '"<i>espeak</i>"'], ['Standard Arabic', 'two consonants at the start', ar('كتاب') + ' kitaab, while Darija allows <i>ktab</i>']]) },
    { h: 'Dividing syllables: maximum onset', html:
      p('When a consonant could go either way, give as many consonants as possible to the <b>onset</b> of the next syllable, as long as English allows that onset.') +
      flips([
        { f: 'express', b: 'ex.press [ɪk.spres]: [kspr] is not a possible onset, [spr] is' },
        { f: 'carry vs orchard', b: 'ca.rry: r is an onset, so non-rhotic speakers pronounce it. or.chard: r is a coda, so they drop it' },
        { f: 'wool vs woolly', b: 'wool: l in the coda = dark. woo.lly: l in the onset = clear' },
      ]) },
  ],
  exam: { q: 'Draw the syllable structure of "cat" and define the rhyme.', a: 'σ → Onset [k] + Rhyme; Rhyme → Nucleus [æ] + Coda [t]. The rhyme is the nucleus plus the coda; only the nucleus is obligatory.' },
  trap: 'The <b>nucleus</b> is the only obligatory part, not the onset. And phonotactics are about <b>sounds</b>: <i>knee</i> starts with [n], not [kn].',
  quiz: [
    q('Which part of the syllable is obligatory?', ['onset', 'nucleus', 'coda', 'rhyme and onset'], 1, 'Every syllable needs a nucleus.'),
    q('The rhyme is…', ['onset + nucleus', 'nucleus + coda', 'onset + coda', 'the whole word'], 1, 'Nucleus + coda.'),
    q('Which could be an English word?', ['bnick', 'ngap', 'blick', 'tlop'], 2, '[bl] is an allowed onset; [bn], [ŋ]-initial and [tl] are not.'),
    q('A three-consonant English onset must start with…', ['[p]', '[s]', '[l]', '[t]'], 1, 's + voiceless stop + liquid/glide: spring, street.'),
    q('Japanese besuboru from baseball shows…', ['metathesis', 'phonotactics reshaping a loanword', 'neutralization', 'tone'], 1, 'Japanese prefers CV syllables, so vowels are inserted.'),
    q('By maximum onset, <i>express</i> divides as…', ['exp.ress', 'ex.press', 'expr.ess', 'e.xpress'], 1, '[spr] is a fine onset; [kspr] is not.'),
  ],
};
