/**
 * Everything about you that appears in more than one place lives here.
 * Edit this file to change your name, headline, intro, "now" note or links.
 */
export const site = {
  name: 'Lakshya Tiwari',
  /** Homepage headline: the accent part is set in the italic accent colour */
  headline: { lead: 'Product manager obsessed with', accent: 'day one.' },
  intro:
    'I build the first five minutes of products, the moment someone decides whether to stay. I lead onboarding on FOLO’s founding team, write about products that get day one right, and consult for nonprofits with 180 Degrees Consulting.',
  description: 'Lakshya Tiwari: product, writing, consulting for social impact, and travel.',
  email: 'lakshya.tiwari1201@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lakshya-tiwari/',
  portrait: '/images/portrait.jpg',
  location: 'Bengaluru',

  /** A short "what I'm up to" note on the homepage. Update it whenever life changes. */
  now: {
    updated: 'Dec 2026',
    text: 'Leading onboarding at FOLO, writing my first product teardowns, and planning the next trip.',
  },

  /** The closing line above the contact buttons */
  contactLine: 'Talk to me about onboarding, nonprofits, or where to go next.',
};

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
