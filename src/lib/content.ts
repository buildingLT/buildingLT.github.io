import { getCollection } from 'astro:content';
import { sections } from '../data/site';

const published = <T extends { data: { draft: boolean } }>(e: T) => !e.data.draft;

export async function getRoles(collection: 'career' | '180dc') {
  const entries = (await getCollection(collection)).filter(published);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getTrips() {
  const entries = (await getCollection('travel')).filter(published);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPosts() {
  const entries = (await getCollection('writing')).filter(published);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Writing only shows up once something is published; everything else always shows. */
export async function getVisibleSections() {
  const hasWriting = (await getPosts()).length > 0;
  return sections.filter((s) => s.key !== 'writing' || hasWriting);
}

export const formatDate = (d: Date, opts: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' }) =>
  d.toLocaleDateString('en-GB', { ...opts, timeZone: 'UTC' });

/** Rough reading time from a Markdown body */
export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
