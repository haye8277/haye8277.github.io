import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://www.kneejar.com',
  // 'preserve' writes each page to the file name its source has, so old posts keep their .html addresses
  build: { format: 'preserve' },
  // tidy the HTML, but never drop a space between words
  compressHTML: true,
  // plain Markdown, so the old posts come out as they always have: no surprise links, no recoloured code
  markdown: { processor: satteri({ features: { gfm: false } }), syntaxHighlight: false },
  devToolbar: { enabled: false },
  // every page says what it may load, and the browser refuses the rest. The one outside script is Cloudflare's visitor
  // statistics, which Cloudflare adds to the live site by itself
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self'", "font-src 'self'", "connect-src 'self'", "worker-src 'self'", "base-uri 'none'", "form-action 'none'"],
      scriptDirective: { resources: ["'self'", 'https://static.cloudflareinsights.com'] },
    },
  },
});
