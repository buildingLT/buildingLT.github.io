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
};

/**
 * The road on the homepage, newest first. It is drawn from top (today) to bottom (where it started).
 * `when` and `note` are optional; `href` links a stop to its page.
 */
export const journey = [
  {
    title: 'FOLO',
    role: 'Associate Product Manager, founding team',
    when: 'Now',
    note: 'Leading onboarding as we grew from a 5K closed beta to 1.3L+ users.',
    href: '/career#folo',
  },
  {
    title: 'Niyo',
    role: 'Product, forex cards',
    when: '',
    note: 'Onboarding for forex cards, and the launch of Niyo Express.',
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
    href: '',
  },
  {
    title: 'NIT Warangal',
    role: 'Bachelor’s in Chemical Engineering',
    when: '',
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
    blurb: 'What I’m building at FOLO, and what I learned at Niyo.',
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
    blurb: 'From founding a 180 Degrees Consulting branch to the Global Leadership Team.',
    accent: 'var(--dc)',
  },
  {
    key: 'travel',
    href: '/travel',
    label: 'Travel',
    kicker: 'Wandering',
    title: 'Notes from the road',
    blurb: 'Trips, photos, and the odd lesson from somewhere new.',
    accent: 'var(--travel)',
  },
] as const;

export type SectionKey = (typeof sections)[number]['key'];
