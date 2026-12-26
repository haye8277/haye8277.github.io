import { getCollection } from 'astro:content';
import { ready } from './site.js';
export { isoDate, feedDate, longDate, yearOf } from './dates.js';

const plain = html => html.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&#(?:39|x27);/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();

// newest first
export const posts = (await getCollection('posts', entry => ready(entry.data))).map(entry => {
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

// as many whole sentences from the start as fit in count words, always at least one
export const sentences = (text, count) => {
  let all = '';
  for (const next of text.match(/.+?(?:[.!?](?=\s|$)|$)\s*/gs)) {
    if (all && (all + next).trim().split(/\s+/).length > count) break;
    all += next;
  }
  return all.trim();
};
export const letters = (text, count) => { const line = text.replace(/\n/g, ''); return line.length > count ? line.slice(0, count - 3) + '...' : line; };
