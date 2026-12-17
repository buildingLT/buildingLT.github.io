/**
 * Everything about you that appears in more than one place lives here.
 * Edit this file to change your name, intro, links or the homepage details.
 */
export const site = {
  name: 'Lakshya Tiwari',
  /** Shown under your name on the homepage and used as the default page description */
  intro: 'Product manager on a founding team, building things people come back to.',
  description: 'Lakshya Tiwari: product, consulting for social impact, and travel.',
  email: 'lakshya.tiwari1201@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lakshya-tiwari/',
  portrait: '/images/portrait.jpg',

  /** The label/value rows on the homepage passport page */
  details: [
    { term: 'Now', value: 'Associate Product Manager at FOLO' },
    { term: 'Before', value: 'Forex cards at Niyo' },
    { term: 'Based in', value: 'Bengaluru' },
  ],

  /** Second line of the passport strip (A–Z and spaces only) */
  mrzTagline: 'PRODUCT ONBOARDING GROWTH BENGALURU',

  /** Optional: put a PDF in public/ and set this to e.g. '/resume.pdf' to show a Resume link */
  resume: '',
};

/** The sections, in nav order. A section is hidden from nav and homepage when `show` is false. */
export const sections = [
  {
    key: 'career',
    href: '/career',
    label: 'Career',
    date: 'Since Dec 2024',
    ink: 'var(--navy)',
    shape: 'rect',
    tilt: -4,
    blurb: 'Onboarding and growth at FOLO and Niyo.',
  },
  {
    key: '180dc',
    href: '/180dc',
    label: '180DC',
    date: 'Since Sep 2024',
    ink: 'var(--dc-green-deep)',
    shape: 'oval',
    tilt: 3,
    blurb: 'Founding a branch, then the Global Leadership Team.',
  },
  {
    key: 'writing',
    href: '/writing',
    label: 'Writing',
    date: 'Notes & teardowns',
    ink: 'var(--plum)',
    shape: 'dashed',
    tilt: -3,
    blurb: 'Product teardowns, case notes and things I’m figuring out.',
  },
  {
    key: 'travel',
    href: '/travel',
    label: 'Travel',
    date: 'Always open',
    ink: 'var(--vermilion)',
    shape: 'double',
    tilt: -2,
    blurb: 'Trips, notes and photos from the road.',
  },
] as const;

export type SectionKey = (typeof sections)[number]['key'];
