import { getCollection } from 'astro:content';
import { siteConfig } from '../site.config';
import { sitePath } from './paths';

export async function getPublishedPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((first, second) =>
    second.data.pubDate.valueOf() - first.data.pubDate.valueOf()
    || first.id.localeCompare(second.id)
  );
}

export function postPath(id: string) {
  const segments = id.split('/').map(encodeURIComponent);
  return sitePath(`/posts/${segments.join('/')}/`);
}

export const formatPostDate = new Intl.DateTimeFormat(siteConfig.lang, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
