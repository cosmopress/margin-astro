import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPublishedPosts, postPath } from '../lib/posts';
import { siteConfig } from '../site.config';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts();
  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: site ?? siteConfig.url,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      categories: data.tags,
      pubDate: data.pubDate,
      link: postPath(id),
    })),
  });
};
