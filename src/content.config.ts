import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Files whose names start with "_" (like _template.md) are ignored,
 * so you can keep templates next to real entries.
 */
const md = (dir: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${dir}` });

/** A role or chapter: used by Career and 180DC */
const role = z.object({
  org: z.string(),
  role: z.string(),
  /** Free text, e.g. "Dec 2024" */
  start: z.string(),
  /** e.g. "Jun 2025" or "Present"; leave out to show only the start */
  end: z.string().optional(),
  location: z.string().optional(),
  /** Website for the organisation, shown as a link */
  url: z.string().url().optional(),
  /** Lower numbers appear first */
  order: z.number().default(100),
  /** Up to ~4 headline numbers, shown as highlight pills */
  metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  /** Short tags such as skills or areas */
  tags: z.array(z.string()).default([]),
  /** One-line summary shown above the story */
  summary: z.string().optional(),
  /** Hide from the site without deleting */
  draft: z.boolean().default(false),
});

const career = defineCollection({ loader: md('career'), schema: role });
const dc = defineCollection({ loader: md('180dc'), schema: role });

const travel = defineCollection({
  loader: md('travel'),
  schema: z.object({
    /** Headline on the postcard, e.g. "Edinburgh & the Scottish Highlands" */
    title: z.string(),
    /** Region or state, e.g. Scotland, Kerala */
    place: z.string(),
    country: z.string(),
    /** Three-letter code on the postmark, e.g. GBR, IND */
    code: z.string().max(3).optional(),
    /** Position in the list: 1 is the most recent trip */
    order: z.number(),
    /** Free text for when it was, e.g. "Oct 2025" (optional) */
    when: z.string().optional(),
    /** Stops on a multi-place trip */
    stops: z.array(z.string()).default([]),
    /** One or two lines, written like a postcard */
    excerpt: z.string().optional(),
    /** The legs of the trip, shown as a ticket stub on the dispatch page */
    route: z
      .array(z.object({ date: z.string(), from: z.string(), to: z.string(), mode: z.string() }))
      .default([]),
    /** Path to an image in public/, e.g. /images/travel/edinburgh/cover.jpg */
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    /** More photos for the dispatch page, shown as a contact sheet */
    photos: z.array(z.object({ src: z.string(), alt: z.string().default(''), caption: z.string().optional() })).default([]),
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: md('writing'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string().optional(),
    /** e.g. Teardown, Case, Essay */
    kind: z.string().default('Note'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { career, '180dc': dc, travel, writing };
