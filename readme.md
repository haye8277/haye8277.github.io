# kneejar.com

Jacob Hayes's personal site. A static site built with [Astro](https://astro.build) and served by GitHub Pages.

## Everyday use

```
npm install      once, and again after an update
npm run dev      work on the site, with changes showing as you save
npm run build    make the finished site in dist/
npm test         check every address in URLS.md against dist/
npm run preview  look at the finished site
```

A push to `master` builds, tests and publishes the site. If a test fails, nothing is published.

## Where things are

- `src/content/posts/` one Markdown file per blog post. The file name sets the date and the address
- `src/pages/` one file per page, plus the feed and the sitemap
- `src/layouts/` `Base.astro` is on every page, `Page.astro` adds the new look, `Old.astro` the old one
- `src/projects.js` the list of projects
- `src/components/` the header, the footer and other parts
- `src/styles/` `site.css` has the fonts and colours, `look.css` the rest of the new look
- `src/scripts/` the moving dragon
- `src/img/` the dragon pictures and the portrait
- `src/old/` what's left of the old look. It goes away page by page
- `public/` files that go out exactly as they are
- `tests/addresses.mjs` the address test
- `DESIGN.md`, `PROGRESS.md`, `URLS.md`, `BASELINE.md` working notes. None of them are published

## Packages

- `astro` builds the site
- `@astrojs/markdown-satteri` is the Markdown reader Astro already uses. It's listed so its settings can be changed

`overrides` in `package.json` moves three packages inside an unused SVG tool to versions without known problems.

The fonts are Radio Canada and Radio Canada Big, free under the SIL Open Font License.

The last Jekyll version is the tag `jekyll-final`.
