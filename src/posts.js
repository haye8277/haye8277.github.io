import { getCollection } from 'astro:content';
import { ready } from './site.js';
export { isoDate, feedDate, longDate, yearOf } from './dates.js';

// one line that ends on a whole word
const letters = (text, count) => { const line = text.replace(/\s+/g, ' '); return line.length > count ? line.slice(0, count - 3).replace(/\s\S*$/, '') + '...' : line; };
const plain = html => html.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&#(?:39|x27);/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();

// newest first
export const posts = (await getCollection('posts', entry => ready(entry.data))).map(entry => {
  const [, year, month, day, slug] = entry.id.match(/^(\d{4})-(\d\d)-(\d\d)-(.+)$/), html = entry.rendered.html.trim();
  const excerpt = plain(html.match(/^<(\w+)[\s\S]*?<\/\1>/)[0]); // the first paragraph or heading
  return {
    entry, html, slug,
    title: entry.data.title,
    date: entry.data.date,
    address: entry.data.address ?? `/${year}/${month}/${day}/${slug}.html`,
    categories: entry.data.categories?.split(' ') ?? [],
    minutes: Math.ceil(html.split(/\s+/).length / 200),
    excerpt,
    // for search results and link previews. A post that opens with a two word heading carries on into the next lines
    description: letters(excerpt.length < 50 ? plain(html) : excerpt, 160),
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
