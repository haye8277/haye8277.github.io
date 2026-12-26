# Every live address

Checked against www.kneejar.com on 2026-12-24. The new site must answer every row in tables 1 to 4 the same way.

Addresses are case sensitive, and one contains a semicolon. Both are correct and must stay.

## 1. Pages and posts (all in the sitemap)

| Address | Answer now | In the RSS feed |
|---|---|---|
| `/` | 200 | page |
| `/about/` | 200 | page |
| `/projects/` | 200 | page |
| `/blog/` | 200 | page |
| `/2026/12/26/two-themes-built-from-scratch.html` | 200 | yes |
| `/2026/11/07/getting-reviews-where-they-belong.html` | 200 | yes |
| `/2026/10/28/first-build-of-the-game.html` | 200 | yes |
| `/2026/10/25/lights-that-follow-the-screen.html` | 200 | yes |
| `/2026/09/13/analytics-tool.html` | 200 | yes |
| `/2026/06/21/a-game-just-for-fun.html` | 200 | yes |
| `/2026/05/18/sale-manager.html` | 200 | yes |
| `/2026/02/20/finding-time-to-update.html` | 200 | yes |
| `/hosting/2016/09/17/Jekyll-And-Heroku.html` | 200 | yes |
| `/site/update/2016/09/13/I-Have-Been-Busy.html` | 200 | yes |
| `/site/update/2016/08/23/Aug-23-keybase-and-projects.html` | 200 | no, the feed holds the newest 10 |
| `/site/update/2016/08/09/Aug-9-Quick-update.html` | 200 | no, the feed holds the newest 10 |
| `/site/update;/2016/07/17/weekend-update.html` | 200 | no, the feed holds the newest 10 |
| `/update/2016/07/13/site-update.html` | 200 | no, the feed holds the newest 10 |
| `/site/update/2016/06/26/new-domain-is-live.html` | 200 | no, the feed holds the newest 10 |
| `/day/1/2016/06/23/welcome-to-jekyll.html` | 200 | no, the feed holds the newest 10 |
| `/projects/store-themes/` | 200 | new in the redesign |
| `/projects/sale-manager/` | 200 | new in the redesign |
| `/projects/review-sharer/` | 200 | new in the redesign |
| `/projects/analytics-tool/` | 200 | new in the redesign |

## 2. Files other services rely on

| Address | Answer now | Type | Why it matters |
|---|---|---|---|
| `/feed.xml` | 200 | application/xml | RSS readers. Post ids in the feed are the full post addresses, so they must not change |
| `/sitemap.xml` | 200 | application/xml | Search engines |
| `/robots.txt` | 200 | text/plain | Search engines |
| `/404.html` | 200 | text/html | GitHub Pages shows it for unknown addresses |
| `/assets/img/social-card.jpg` | 200 | image/jpeg | Picture in link previews |
| `/assets/img/portrait.jpg` | 200 | image/jpeg | Named in the structured data |
| `/assets/img/profile.jpg` | 200 | image/jpeg | Photo by the posts |
| `/favicon.svg` | 200 | image/svg+xml | Tab icon |
| `/favicon-32.png` | 200 | image/png | Tab icon |
| `/favicon.ico` | 200 | image/vnd.microsoft.icon | Tab icon |
| `/apple-touch-icon.png` | 200 | image/png | Phone home screen icon |

## 3. Other spellings that work today

GitHub Pages does this by itself. Test them after launch, not only in the local preview.

| Address | Answer now | Goes to |
|---|---|---|
| `/index.html` | 200 | the page itself |
| `/about` | 301 | `/about/` |
| `/about/index.html` | 200 | the page itself |
| `/projects` | 301 | `/projects/` |
| `/projects/index.html` | 200 | the page itself |
| `/blog` | 301 | `/blog/` |
| `/blog/index.html` | 200 | the page itself |
| `/feed` | 200 | the page itself |
| `/2026/11/07/getting-reviews-where-they-belong` | 200 | the page itself |

## 4. Domain forms

| Address | Answer now | Goes to |
|---|---|---|
| `https://www.kneejar.com/` | 200 | the site |
| `https://kneejar.com/` | 301 | `https://www.kneejar.com/` |
| `http://www.kneejar.com/` | 301 | `https://www.kneejar.com/` |
| `http://kneejar.com/` | 301 | `http://www.kneejar.com/`, then https |
| `https://haye8277.github.io/` | 301 | `http://www.kneejar.com/`, then https |

## 5. Must stay not found

Old or private addresses that answer 404 today. None of them should come back, and no working note may ever be served.

| Address | Answer now |
|---|---|
| `/keybase.txt` | 404 |
| `/keybase/` | 404 |
| `/contact/` | 404 |
| `/what-ive-been-building/` | 404 |
| `/2026/11/01/what-ive-been-building.html` | 404 |
| `/favicon.png` | 404 |
| `/readme.md` | 404 |
| `/_config.yml` | 404 |
| `/.gitignore` | 404 |
| `/BASELINE.md` | not made yet, must be 404 |
| `/URLS.md` | not made yet, must be 404 |
| `/PROGRESS.md` | not made yet, must be 404 |
| `/DESIGN.md` | not made yet, must be 404 |
| `/COPY_CHANGES.md` | not made yet, must be 404 |

## 6. Files free to change

The stylesheet `/css/main.css` and the resized portraits (`portrait-480.jpg`, `portrait-480.webp`, `portrait-760.webp`) were only used by the site's own pages. They went away with the old look on 2026-12-25.
