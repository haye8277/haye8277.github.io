import { site } from '../site.js';
import { posts, isoDate } from '../posts.js';
import { projects } from '../projects.js';

const pages = ['/', '/about/', '/projects/', '/blog/', ...projects.map(p => p.address).filter(a => !a.includes('#'))];

export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(path => `  <url>\n    <loc>${site.url}${path}</loc>\n  </url>`).join('\n')}
${posts.map(post => `  <url>\n    <loc>${site.url}${post.address}</loc>\n    <lastmod>${isoDate(post.date)}</lastmod>\n  </url>`).join('\n')}
</urlset>
`, { headers: { 'content-type': 'application/xml' } });
