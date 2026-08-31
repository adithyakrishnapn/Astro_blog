import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context: any) {
  const posts = (await getCollection('blogs'))
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: 'Arivix Blog — Omnichannel AI Agents',
    description: 'Latest articles and engineering insights from Arivix, the Omnichannel AI Agent Platform for Business.',
    site: context.site || 'https://blog.arivix.in',
    items: posts.map((post) => {
      const slug = post.id.replace(/\.mdx?$/, '');
      return {
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        customData: `<author>${post.data.author}</author><category>${post.data.category}</category>`,
        link: `/blog/${slug}/`,
      };
    }),
  });
}
