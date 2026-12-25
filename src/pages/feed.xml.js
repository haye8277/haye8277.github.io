import { site } from '../site.js';
import { posts, feedDate } from '../posts.js';

const safe = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// the newest 10 posts in full. The guid is what readers remember, so it must stay the full address
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${safe(site.title)}</title>
    <description>${safe(site.description)}</description>
    <link>${site.url}/</link>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
    <pubDate>${feedDate(new Date())}</pubDate>
    <lastBuildDate>${feedDate(new Date())}</lastBuildDate>
    <generator>Astro</generator>
    <language>en-ca</language>
${posts.slice(0, 10).map(post => `    <item>
      <title>${safe(post.title)}</title>
      <description>${safe(post.html)}</description>
      <pubDate>${feedDate(post.date)}</pubDate>
      <link>${site.url}${post.address}</link>
      <guid isPermaLink="true">${site.url}${post.address}</guid>
${post.categories.map(c => `      <category>${safe(c)}</category>\n`).join('')}    </item>`).join('\n')}
  </channel>
</rss>
`, { headers: { 'content-type': 'application/xml' } });
