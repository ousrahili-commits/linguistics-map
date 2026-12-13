import { q, key, cards, vs, table, note, p, flips, examples } from '../ui.mjs';

export default {
  id: '3-2', part: 3, num: '3.2', minutes: 7,
  title: 'Morphemes: free, bound, lexical, grammatical',
  idea: 'A <b>morpheme</b> is the <b>smallest unit that carries meaning</b> or a grammatical job. Morpheme = <b>form + meaning</b>.',
  darija: 'المورفيم: أصغر قطعة فيها معنى',
  sections: [
    { h: 'Cutting words into morphemes', html:
      key('Class example: <b>un</b> + <b>break</b> + <b>able</b> = 3 morphemes: "not" + the root + "capable of".') +
      table(['Word', 'Morphemes', 'How many'], [['cat', 'cat', '1'], ['cats', 'cat + s', '2'], ['unbreakable', 'un + break + able', '3'], ['teachers', 'teach + er + s', '3'], ['disempowering', 'dis + em + power + ing', '4']]) +
      vs({ t: 'Monomorphemic', html: p('One morpheme: <i>cat, water, butter, monster, elephant</i>.') }, { t: 'Polymorphemic', html: p('More than one: <i>cats, replay, kindness, teachers</i>.') }) +
      p('Your professor writes morphemes in braces: <b>{book} + {-s}</b>, <b>{re-} + {play}</b>, <b>{kind} + {-ness}</b>, <b>{teach} + {-er} + {-s}</b>, <b>{un-} + {happ} + {-ily}</b>.') },
    { h: 'Free and bound', html:
      vs({ t: 'Free morphemes', html: p('Can function <b>independently as words</b>.') + examples([['move'], ['run'], ['eat'], ['book'], ['the']]) },
         { t: 'Bound morphemes', html: p('Appear <b>only as parts of words</b>, attached to a root.') + examples([['un-'], ['-ing'], ['in-'], ['-s'], ['-ness']]) }) +
      p('Class examples: <b>un</b>breakable, writ<b>ing</b>, <b>in</b>dispensable, citie<b>s</b>.') +
      note('<b>Free in one language, bound in another.</b> English past <i>-ed</i> is bound; Mandarin <i>le</i> and Koranko <i>yá</i> are separate words. English infinitive <i>to</i> is free (<i>to very narrowly win</i>); French <i>-er</i> in <i>gagner</i> is bound.') },
    { h: 'Lexical and grammatical morphemes', html:
      vs({ t: 'Lexical (content)', html: p('Rich meaning: things, actions, qualities. Nouns, verbs, adjectives: <i>dog, bite, little</i>.') },
         { t: 'Grammatical (functional)', html: p('Grammar information, relations between words: <i>the, their, to, -ed, -s, -al</i>.') }) +
      p('Find them in: <i>Their maniacal little dog attempted to bite the mailman.</i> Grammatical: <b>their, -al, -ed, to, the</b>. Lexical: maniac, little, dog, attempt, bite, mailman.') },
    { h: 'The zero morpheme', html:
      p('Sometimes a meaning has <b>no visible form</b>: a null or zero morpheme, written <b>Ø</b>.') +
      cards([{ t: 'cat = cat + Ø', d: 'Singular is shown by nothing, in contrast with plural <i>-s</i>.' }, { t: 'sheep = sheep + Ø', d: 'Plural with no ending at all.' }, { t: 'I/you/we eat + Ø', d: 'Only he/she/it gets <i>-s</i>.' }]) },
    { h: 'Practise: find every morpheme', html:
      p('<i>The musicians reconsidered their director\'s unusual proposal.</i> Tap each word:') +
      flips([
        { f: 'musicians', b: 'music + ian (person) + s (plural)' },
        { f: 'reconsidered', b: 're (again) + consider + ed (past)' },
        { f: 'director\'s', b: 'direct + or (person) + \'s (possessive)' },
        { f: 'unusual', b: 'un (not) + usual' },
        { f: 'proposal', b: 'propose + al (verb → noun)' },
        { f: 'their', b: 'one grammatical morpheme' },
      ]) },
  ],
  exam: { q: 'Divide "unbreakable" and "cities" into morphemes and say which are free and which are bound.', a: '<i>unbreakable</i> = {un-} bound + {break} free + {-able} bound. <i>cities</i> = {city} free + {-s} bound (plural). Free morphemes can stand alone as words; bound ones must attach to another morpheme.' },
  trap: '<b>A morpheme is not a syllable.</b> <i>banana</i> has three syllables but one morpheme; <i>cats</i> has one syllable but two morphemes. The parts must <b>carry meaning</b>.',
  quiz: [
    q('How many morphemes in <i>unbreakable</i>?', ['1', '2', '3', '4'], 2, 'un + break + able.'),
    q('Which is a bound morpheme?', ['book', 'run', '-ness', 'the'], 2, '-ness must attach to a base.'),
    q('<i>elephant</i> is…', ['polymorphemic', 'monomorphemic', 'two morphemes', 'a bound root'], 1, 'Three syllables, one morpheme.'),
    q('In <i>Their little dog attempted to bite</i>, which is grammatical?', ['dog', 'little', '-ed', 'bite'], 2, '-ed marks past tense: grammar information.'),
    q('<i>sheep</i> as a plural has…', ['the -s morpheme', 'a zero morpheme', 'no meaning', 'an infix'], 1, 'Plural meaning, no visible form: Ø.'),
    q('{teach} + {-er} + {-s} has…', ['one free, two bound', 'three free', 'three bound', 'two free'], 0, 'teach is free; -er and -s are bound.'),
  ],
};
