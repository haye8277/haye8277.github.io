import { getCollection } from 'astro:content';
export { isoDate, feedDate, longDate, shortDate, yearOf } from './dates.js';

const plain = html => html.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&#(?:39|x27);/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();

// newest first
export const posts = (await getCollection('posts')).map(entry => {
  const [, year, month, day, slug] = entry.id.match(/^(\d{4})-(\d\d)-(\d\d)-(.+)$/), html = entry.rendered.html.trim();
  return {
    entry, html, slug,
    title: entry.data.title,
    date: entry.data.date,
    address: entry.data.address ?? `/${year}/${month}/${day}/${slug}.html`,
    categories: entry.data.categories?.split(' ') ?? [],
    minutes: Math.ceil(html.split(/\s+/).length / 200),
    excerpt: plain(html.match(/^<(\w+)[\s\S]*?<\/\1>/)[0]), // the first paragraph or heading
  };
}).sort((a, b) => b.date - a.date);

export const addressOf = slug => {
  const post = posts.find(p => p.slug === slug);
  if (!post) throw new Error(`No post called ${slug}`); // stops the build instead of publishing a dead link
  return post.address;
};

export const words = (text, count) => { const all = text.split(/\s+/); return all.length > count ? all.slice(0, count).join(' ') + '...' : all.join(' '); };
export const letters = (text, count) => { const line = text.replace(/\n/g, ''); return line.length > count ? line.slice(0, count - 3) + '...' : line; };
