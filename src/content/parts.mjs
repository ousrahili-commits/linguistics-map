const ids = (n, count) => Array.from({ length: count }, (_, i) => `${n}-${i + 1}`);

export const parts = [
  { n: 0, slug: 'introduction', title: 'Introduction', blurb: 'What language is and where it came from', lessons: ids(0, 3) },
  { n: 1, slug: 'phonetics', title: 'Phonetics', blurb: 'Speech sounds and the mouth', lessons: ids(1, 7) },
  { n: 2, slug: 'phonology', title: 'Phonology', blurb: 'How a language organises its sounds', lessons: ids(2, 9) },
  { n: 3, slug: 'morphology', title: 'Morphology', blurb: 'How words are built', lessons: ids(3, 9) },
  { n: 4, slug: 'syntax', title: 'Syntax', blurb: 'How sentences are built', lessons: ids(4, 8) },
];
