import { getCollection } from 'astro:content';
import { postLang, type Lang } from './i18n';

/** Date for a post saved without one: taken from the filename, else the day of the build. */
function fallbackDate(id: string): Date {
  const found = id.split('/').pop()?.match(/^\d{4}-\d{2}-\d{2}/);
  const date = found ? new Date(found[0]) : new Date();
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

/** Published posts in one language, newest first, each with a date. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection('blog', (p) => !p.data.draft && postLang(p) === lang);
  return posts
    .map((p) => ({ ...p, data: { ...p.data, date: p.data.date ?? fallbackDate(p.id) } }))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
