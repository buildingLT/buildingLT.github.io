/**
 * Everything about you that appears in more than one place lives here.
 * Edit this file to change your name, headline, intro, the homepage road (journey) or links.
 */
export const site = {
  name: 'Lakshya Tiwari',
  /** Homepage headline: the accent part is set in the italic accent colour */
  headline: { lead: 'Building user experiences', accent: 'worth coming back to.' },
  intro:
    'I’m Lakshya, a product manager on FOLO’s founding team. I work on onboarding: the first five minutes that decide whether someone stays.',
  description: 'Lakshya Tiwari: product, writing, consulting for social impact, and travel.',
  email: 'lakshya.tiwari1201@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lakshya-tiwari/',
  portrait: '/images/portrait.jpg',
  location: 'Bengaluru',

  /** The closing line above the contact buttons */
  contactLine: 'Talk to me about onboarding, nonprofits, or where to go next.',
  /** A short status line under the homepage headline */
  now: 'APM at FOLO · Bengaluru',
};

/**
 * Mock case interviews (/cases).
 * Paste your Cal.com or Calendly link into `url`. Until then, the button opens an email to you.
 */
export const booking = {
  url: '',
  /** Shown on the page; leave empty to hide */
  length: '45 minutes',
  where: 'Google Meet',
  price: '',
};

/** 2026 in transit, from the travel log. Shown on the Travel page. */
export const transit = {
  year: 2026,
  legs: 35,
  modes: [
    { mode: 'buses', count: 11 },
    { mode: 'flights', count: 10 },
    { mode: 'trains', count: 9 },
    { mode: 'trek days', count: 2 },
    { mode: 'jeeps', count: 2 },
    { mode: 'auto', count: 1 },
  ],
};

/**
 * The road on the homepage, newest first. It is drawn from top (today) to bottom (where it started).
 * `when` and `note` are optional; `href` links a stop to its page.
 */
export const journey = [
  {
    title: 'FOLO',
    role: 'Associate Product Manager, founding team',
    when: 'Aug 2025 – now',
    note: 'Leading onboarding as we grew from a 5K closed beta to 1.3L+ users.',
    href: '/career#folo',
  },
  {
    title: 'Niyo',
    role: 'Product Management Intern, forex cards',
    when: 'Dec 2024 – Jul 2025',
    note: 'Built Niyo Express from zero to one and moved 7K+ users to new partner banks.',
    href: '/career#niyo',
  },
  {
    title: '180DC NIT Warangal',
    role: 'Founder and Director of Clients & Outreach',
    when: 'Sep 2024',
    note: 'Named Best New Branch in APAC; eight nonprofit and social-enterprise clients.',
    href: '/180dc',
  },
  {
    title: 'INSEAD',
    role: 'Research Intern',
    when: '2023',
    note: 'Six months on “India through the Eyes of Google”, studying Indian consumer behaviour with Prof. Abhishek Borah.',
    href: '/career#insead',
  },
  {
    title: 'NIT Warangal',
    role: 'Bachelor’s in Chemical Engineering',
    when: '2021 – 2025',
    note: 'Where the road starts.',
    href: '',
  },
];

/** The sections, in nav order. Writing hides itself until a post is published. */
export const sections = [
  {
    key: 'career',
    href: '/career',
    label: 'Work',
    kicker: 'Building',
    title: 'Onboarding & growth',
    blurb: 'Onboarding and growth at FOLO, zero to one at Niyo, and research at INSEAD.',
    accent: 'var(--work)',
  },
  {
    key: 'writing',
    href: '/writing',
    label: 'Writing',
    kicker: 'Thinking',
    title: 'Product teardowns',
    blurb: 'How great products win the first session, and what I’d change.',
    accent: 'var(--writing)',
  },
  {
    key: '180dc',
    href: '/180dc',
    label: '180DC',
    kicker: 'Giving back',
    title: 'Consulting for impact',
    blurb: 'Founding a 180 Degrees Consulting branch, Harvard, and a run of case competitions.',
    accent: 'var(--dc)',
  },
  {
    key: 'travel',
    href: '/travel',
    label: 'Travel',
    kicker: 'Wandering',
    title: 'Notes from the road',
    blurb: 'Postcards from the road, most recent first, with the itinerary on the back.',
    accent: 'var(--travel)',
  },
  {
    key: 'cases',
    href: '/cases',
    label: 'Mock cases',
    kicker: 'Practising',
    title: 'Book a mock case',
    blurb: 'Preparing for consulting or PM interviews? Practise a live case with me.',
    accent: 'var(--primary)',
  },
  {
    key: 'about',
    href: '/about',
    label: 'About',
    kicker: 'Hello',
    title: 'About me',
    blurb: 'Who I am, where I’ve been, and how to reach me.',
    accent: 'var(--primary)',
  },
] as const;

export type SectionKey = (typeof sections)[number]['key'];
