# Progress: kneejar.com redesign, Jekyll to Astro

**The new site is live since 2026-12-26.** All eight stages are done.

Read this first when picking the work up again. This repository is public, so nothing private goes in here. Private points are raised with Jacob in chat.

## Where things stand

| Stage | State |
|---|---|
| 1. Audit | Done |
| 2. Design | Done and approved on 2026-12-25: the Dragon in teal. Everything about the look is in `DESIGN.md`. |
| 3. Move to Astro | Done and approved on 2026-12-25. See "Stage 3" below |
| 4. Build | Header and footer done and approved. Home done and approved. Projects list and three project pages done and approved. About done and approved. Blog list and all 15 posts done and approved. 404 done and approved. Stage finished on 2026-12-25 |
| 5. Text | Done and approved on 2026-12-25. See `COPY_CHANGES.md` |
| 6. New post and project | Done and approved on 2026-12-26. Both are out of draft, and go online with the launch |
| 7. Review and test | Done and approved on 2026-12-26. See "Stage 7" below |
| 8. Launch | Planned, rehearsed and launched on 2026-12-26, with Jacob's yes. See "Stage 8" below |

- Repository on this PC: `C:\Users\Jacob\haye8277.github.io`
- Branch: `astro-redesign`. The tag `jekyll-final` marks the last Jekyll version. Both are on GitHub. Pull request 6 is merged. Work on `master` or a new branch from here on.
- Live site: `master`, published by GitHub Actions. The Pages source is "GitHub Actions" since the launch.
- Notes files: `BASELINE.md` (scores and weight), `URLS.md` (every address), `DESIGN.md` (the look), this file. Later: `COPY_CHANGES.md`.

## Rules that never change

1. Pushing to `master` publishes. Never push, merge or change GitHub settings without a clear yes.
2. Do not use oneshot, land-and-deploy or gstack-ship.
3. Never name the employer, its brands or its stores. Not in pages, code, notes or commit messages.
4. Never invent clients, results, numbers, quotes or dates. Ask.
5. Never commit anything listed in `.gitignore`.
6. Site text: Canadian spelling, no hyphens or dashes, no "cozy", keep the casual voice. Old posts keep their wording.
7. Stop after every stage, and after each page in stage 4, with screenshots at 375 and 1440 in light and dark.

## Skills

| Asked for | Found |
|---|---|
| ponytail-audit, ponytail-review, stop-slop | Yes |
| gstack-review | Yes, installed under the name `review` |
| design-direction, web-design, dogfood | Not installed. Do that work by hand |

## Verdict on moving

No strong reason to stay on Jekyll. The site is small and works, but it can't be built on this PC, nothing checks it before it goes live, and each project page would be hand made. The cost of moving is a set of packages to keep updated and one GitHub Pages setting to change on launch day.

## Audit of the code

What this repo does: a personal site of 4 pages, 15 posts and a 404 page. GitHub builds it with Jekyll on every push to `master`, and Cloudflare sits in front. Assumed load: a few visitors at a time, one editor.

### Must fix

1. **Contact links depend on a Cloudflare script** (every page, live only)
   - What this is: Cloudflare swaps each email link for a scrambled one, then a script puts it back.
   - Problem: if that script is blocked or fails, "Start a conversation" opens a 404 page and the address reads "[email protected]". Tested by blocking the script.
   - Fix: wrap the address in Cloudflare's `email_off` comments, or turn off Email Address Obfuscation.
   - If we skip it: some people who want to hire Jacob can't.
2. **The phone home page is slow** (`_includes/head.html`, `index.html`)
   - What this is: the main text waits for Google's font file and the stylesheet, then for its entrance animation.
   - Problem: main content shows at 4.3 s on a phone, and 268 KB of the 396 KB is fonts.
   - Fix: host fewer, smaller fonts on the site, and never animate the headline in.
   - If we skip it: the first impression on a phone is a blank page.

### Should fix

3. **Printing or saving as PDF leaves blanks** (`_layouts/default.html`, `_sass/_layout.scss`)
   - What this is: sections stay invisible until you scroll to them.
   - Problem: print the About page without scrolling and 26 blocks are missing.
   - Fix: content is visible by default. Motion only adds to it.
   - If we skip it: anyone passing the page to a boss as a PDF sends half of it.
4. **Reduced motion still hides things** (`_sass/_layout.scss:76`)
   - What this is: people who turn motion off should see everything at once.
   - Problem: the animation length is cut but not its delay, so the name and the role labels are missing for about a second, then pop in.
   - Fix: no animation at all under reduced motion.
   - If we skip it: the setting does the opposite of what it promises.
5. **An invisible button takes keyboard focus** (`_layouts/default.html:23`)
   - What this is: "Back to top" is hidden until you scroll.
   - Problem: it is only see through, so a keyboard user lands on nothing at the top of a page.
   - Fix: leave the button out of the new design, or hide it properly.
   - If we skip it: small but real annoyance for keyboard users.
6. **Nothing checks a change before it is public** (whole repo)
   - What this is: a push to `master` goes straight to visitors.
   - Problem: a mistyped address or a broken link is live before anyone sees it, and there is no way to run the same build here.
   - Fix: build in GitHub Actions and test every row in `URLS.md` before publishing.
   - If we skip it: the first person to find a mistake is a visitor.
7. **No security headers, and a script the repo doesn't know about** (live only)
   - What this is: headers are short rules the server sends to the browser. Cloudflare also adds a visitor statistics script to every page.
   - Problem: none of the six usual headers are sent, so another site can show kneejar.com inside a frame. A strict content policy would also block the statistics script.
   - Fix: a content policy inside each page. The rest are switches in Cloudflare, listed in stage 7. Decide whether to keep the statistics.
   - If we skip it: low risk for a site with no login, but easy to do right.
8. **Search engines get thin details for posts** (`_layouts/post.html`, `_includes/head.html:44`)
   - What this is: each page tells search engines what it is about.
   - Problem: three 2016 posts describe themselves as "Site Updates" or "In the new update:". Posts lack the full structured data the pages have.
   - Fix: written descriptions for those three, and proper article data on every post.
   - If we skip it: weak search listings.
9. **One project lives in three places** (`blog.html:18`, `blog.html:37`, `projects.html`)
   - What this is: the blog picks a project picture from a hand kept list of post names.
   - Problem: add a project and forget one list, and its card has no picture.
   - Fix: one file per project, read by every page that needs it.
   - If we skip it: every new project is three edits.
10. **The styles have outgrown the site** (`_sass/_layout.scss`)
    - What this is: 3,718 lines, 247 named styles and 40 animations for five kinds of page.
    - Problem: small changes have side effects, which happened several times in November.
    - Fix: start again from `DESIGN.md`, with each component keeping its own styles.
    - If we skip it: the redesign inherits the tangle.

### Nice to have

11. The 23 KB monogram drawing is pasted into every page. Simplify the drawing, or share one file.
12. The "9" in "9 years" is typed by hand and goes out of date in September 2027. Work it out from the start date at build time.
13. `http://kneejar.com` takes two hops to reach the secure address. One Cloudflare rule fixes it.
14. Two branches from 2016, `buildbranch` and `livebranch`, hold nothing that isn't in `master`.
15. `.visually-hidden` is never used.

Verdict: healthy, small and safe. Fix the contact links first.

Not checked: Cloudflare settings, the LinkedIn profile, and a real phone in the hand.

## Audit of the pages

Looked at on 375 and 1440: home, about, projects, blog and the newest post in both themes, and four 2016 posts, one more 2026 post and the 404 page in light. No sideways scrolling and no script errors anywhere.

**Keep:** the JH monogram, the portrait, the handwriting, the little ships and the droid jokes, the 404 joke, both themes and the switch, one file per post, the honest tone.

**Change**

- The offer. "Open to select consulting work" is small grey text under two buttons that lead elsewhere. The main button should be about hiring Jacob.
- The headline. "Marketing that actually connects with people" could be anyone's. It should say who, what and for whom.
- Projects. One long page. The strongest ones get their own page with the problem, what he did and the result.
- The proof. The best stories, the launch, three brands and the PR recovery, have no page and no detail.
- Long 2016 openings are set as large intro text, so one of them fills a phone screen and a half.

**Remove**

- The repeats: "serious about, creative about" three times, the smile three times, the convention three times, and organic or no vanity seven times.
- The six matching expertise cards, the scrolling strip, the "right now" box and the floating labels.
- The blog on the home page as three equal cards.

## Facts for stage 3

- Post addresses come from the category line in each post: `site update` becomes `/site/update/`, `Day 1` becomes `/day/1/`, and `site update;` keeps its semicolon. Posts from 2026 have no category. Copy the addresses from `URLS.md` and don't recalculate them.
- Dates in the 2016 posts carry a time zone. The 2026 ones are a plain day, Toronto time.
- The feed has the newest 10 posts, full text, with the full address as the id.
- GitHub Pages today: source is the `master` branch, old style build, custom domain `www.kneejar.com`, custom 404. The `github-pages` environment only allows chosen branches.
- GitHub shows no certificate of its own for the domain because Cloudflare handles HTTPS. "Enforce HTTPS" is off in GitHub. Don't touch either without checking the Cloudflare mode first.
- Cloudflare keeps the stylesheet for 4 hours and pages are not cached. File names with a hash solve the first.
- Versions seen on 2026-12-24: Astro 7.5.3 (needs Node 22.23.4 or newer, this PC has 24.14.0), `@astrojs/rss` 4.0.20, `@astrojs/sitemap` 3.7.8, `withastro/action` 6.1.4, `actions/checkout` 7.0.1, `actions/deploy-pages` 5.0.1.
- ESET on this PC unpacks web traffic, so weights measured here read high. Compare like with like.

## Stage 2: the directions

Working mock ups, each with a home page and a project page, in both themes. They live outside this repository in `C:\Users\Jacob\Documents\GitHub\personal site\directions` (open `index.html` for the chosen look, `round-four.html`, `round-three.html` and `round-two.html` for the earlier ones).

### Round one, turned down

A. The Ship's Manual, B. The Receipts, C. The First Conversation. Don't bring these back. The joke came first and Jacob came second.

What Jacob asked for instead: more of him in it. Intelligent, hardworking, always learning, committed, with proven skills. Sci fi and fantasy: swords, lightsabers, spaceships, magic. Still professional. A very distinct background with abstract graphic patterning. Stand out. Text that is easy to read.

### Round two, not picked

| Direction | Idea | First visit weight on a phone |
|---|---|---|
| D. Folded Steel | Forged blade pattern behind everything, one glowing saber, solid panels for text. The blade turns red in the dark theme | 198 KB |
| E. The Working | Magic circles that double as orbits and compasses, on strong ultramarine. "It looks like magic. It's mostly homework." | 143 KB |
| F. The Tapestry | A wall of geometric tiles: swords, sabers, ships, moons, planets. Each project gets its own mix. Text only on plain colour | 137 KB |

Checked: 24 views, no sideways scrolling, text contrast passes in both themes, theme switches and links work, body text is 18 px on phones and 20 px on computers, and every claim in the draft text comes from the live site or from Jacob.

### Round three, backgrounds only, not picked

One home page, four backgrounds, with a bar at the bottom to swap them. Each is an SVG file drawn by a script, in a wide and a tall shape and in both themes. It stays still behind the page while solid slabs scroll over it.

| Background | Idea | Art alone, as sent |
|---|---|---|
| G. Vortex | Swords, sabers and ships in one spiral. The same ring repeated at every size. Turns as you scroll on a computer | 0.9 KB |
| H. Jump | The jump to light speed in emerald. Every streak is a blade | 12 KB |
| I. Weave | Knotwork on the left turns into circuit traces on the right. Gold in the dark theme | 2.4 KB |
| J. Engraving | Banknote lines that swell into a ringed planet and ships, crossed by a saber | 16 KB |

Checked: 16 combinations of background, size and theme. No sideways scrolling, also at 320, 768 and 1920. Worst text contrast 6.2 to 1, measured on the pixels behind each line of text, where 4.5 is the rule. The turning is tied to scrolling, needs no JavaScript and switches off with reduced motion. First visit on a phone is 140 to 155 KB.

Jacob's verdict: the right direction but still not right. J was closest. Too literal, too flat, wrong colours. The mood is a mix of cinematic space, old magic and sleek technical, and he likes fractals. The photo, the layout and the headline needed work too.

### Round four, the Dragon in teal was picked

One new home page. The background is a real fractal, worked out by a script and lit by a warm light and a cool light, so it has depth. No swords, ships or sabers drawn anywhere: Jacob asked for the lightsaber to go. A bar at the bottom swaps scene and colour. It is for the preview only.

| Scene | Idea | Headline | First visit, phone / computer |
|---|---|---|---|
| K. Spiral | A Mandelbrot spiral. On a computer, scrolling dives nine times deeper into it | The closer you look, the more there is. | 186 / 675 KB |
| L. Dragon | A Julia set that curls like engraved scales | It looks like magic. It's mostly homework. | 182 / 247 KB |
| M. Hall | A 3D fractal hall with one light at the far end. Bright stone in the light theme | Ideas are the easy part. I do the rest. | 133 / 176 KB |

Colours: teal, gold, violet and ruby. Any scene works in any colour. Orange is out.

Also new: the portrait is lit to match the scene, colour and edge light only, with nothing about his face changed. Soft shade behind text instead of solid slabs. The numbers shrink from left to right the way a fractal does.

Checked: 48 combinations of scene, colour, size and theme. No sideways scrolling, also at 320, 768, 900, 1920 and 2560. All text passes the WCAG AA contrast rule, measured on the pixels behind each line. Buttons, theme switch and scroll motion work, and motion stops with reduced motion. Not tried on a real phone. The spiral is heavy on computers, so its two deeper layers should load after the page in the real build.

The tools that make the pictures are in `C:\Users\Jacob\Documents\GitHub\personal site\fractal-tools`, outside this repository.

### The chosen look: Dragon in teal

Two finished mock ups, home and the Sale Manager project page, both themes. `DESIGN.md` holds the colours, type, spacing, parts and rules.

What changed after the pick: the blue leaned out of the teal so it reads as teal, the light theme sits on warm paper instead of pale blue, and the project page looks at its own spot deeper in the same dragon.

Checked: both pages in both themes at 375, 768, 900, 1024, 1200 and 1440, and earlier the same day at 320, 1920 and 2560. No sideways scrolling, all text passes the AA contrast rule on the real pixels, the theme follows the system and remembers a choice, motion follows the scroll bar and stops with reduced motion, no bare corners up to 3440 wide. First visit: home 176 KB on a phone and 245 KB on a computer, project 159 and 259 KB. Not tried on a real phone.

Then Jacob asked for movement in the background. The home dragon breathes and its spirals coil. The project page winds into its spiral forever. It uses one small script, bends the picture already on the page, and has a pause button that is remembered. The phone picture for the project page was made again, closer in, so the winding never reaches the edge of the part that repeats. First visit is now 188 and 256 KB for home, 193 and 270 KB for the project. Checked while moving at 320, 375, 768, 900, 1024, 1200, 1440, 1920 and 2560: contrast, no sideways scrolling, pause by keyboard, reduced motion, no JavaScript, no graphics chip, a slow device. Two clips are in `directions/img`, `dragon-moving-computer.mp4` and `dragon-moving-phone.mp4`.

Jacob then asked for more movement, and for subtle animations and transitions so the site feels more lively. The home dragon now moves about seven times as much and the project spiral about three and a half times. New: the monogram signs itself, words settle and lines draw while scrolling, the theme opens from its switch, changing page dives into the dragon, and links, rows and buttons answer the pointer. The rules are in `DESIGN.md` under Motion. Fixed on the way: mirrored shapes at the edge of the phone project page, torn bits at the bottom left of the wide one, words sliding to the wrong place during a page change, and the button's light being too bright in the light theme. All checks pass at 320, 375, 768, 900, 1024, 1200, 1440, 1920 and 2560. Not tried: a real phone, Safari and Firefox.

Found and fixed on the way: at small laptop widths the shade stopped short of the text and failed contrast, the portrait shrank to a stamp, and a 12 degree turn showed a bare corner on ultrawide screens.

## Stage 3: the move to Astro

The same site as before, now built by Astro. Same pages, same words, same look, on purpose, so old and new could be compared piece by piece. The new look goes on in stage 4, page by page.

What is where: see `readme.md`. The old look is gone from this branch since the end of stage 4. The `jekyll-final` tag has all of it.

Packages, both pinned: `astro` 7.5.3 builds the site. `@astrojs/markdown-satteri` 0.5.1 is the Markdown reader Astro already uses, listed so the old posts can be read as plain Markdown. The feed and the sitemap are two small files of our own. The official sitemap package can't make `/sitemap.xml`.

`overrides` in `package.json` moves three small packages (`css-select`, `css-what`, `domutils`) to versions without known problems. They belong to an SVG tool that comes with Astro and that this site doesn't use. Remove the three lines once `svgo` asks for those versions itself.

Checked against a copy of the live site saved the same day:

- All 53 rows in `URLS.md` answer as they did, plus 474 links and files inside the pages. `npm test` repeats this, and it fails when a page is moved, a notes file is published or a capital letter changes.
- 20 pages compared element by element. The words are the same everywhere. Differences left: the version mark on the stylesheet address, wrappers around one code sample in a 2016 post, and the search description of another 2016 post, which used to show `&gt;` instead of `>`.
- 7 kinds of page photographed at 375 and 1440 in both themes, old next to new: no visible difference.
- Feed: same 10 posts, ids, dates and words. One title used to read "I&apos;ve Been Busy!" in some readers and is now right. Sitemap: same addresses and dates.
- Theme switch, links and scripts work, no errors. A clean copy installs, builds and passes on its own.

The saved copy of the live site and the comparison scripts are in `C:\Users\Jacob\Documents\GitHub\personal site\live-site-2026-12-25`, outside this repository.

Not checked: the workflow has never run on GitHub, because nothing is pushed. The GitHub Pages rules in the test are written from how the live site answers.

`.github/workflows/publish.yml` builds, tests and publishes from `master` only. Only the last job may publish. GitHub's own actions, pinned to exact versions.

For launch day: GitHub Pages must be switched from "Deploy from a branch" to "GitHub Actions" before the merge reaches `master`. If the merge goes first, the old style build runs on the new files, and could put raw files and these notes on the site. The `github-pages` environment already allows `master` and nothing else.

## Stage 4: the build

### Header and footer

On all 20 pages. `src/components/Header.astro` and `Footer.astro` keep their own styles and script. `src/styles/site.css` holds what every page shares: fonts, colours, page changes and the theme circle.

- The fonts come from the site itself, `src/fonts`. Google's fonts are still loaded for the old page content only, and go with it.
- The monogram drawing went from 22 KB to 7.6 KB, with the same shape.
- The email links in the header and footer sit in Cloudflare's `email_off` marks, which is the fix for "Must fix 1". It can only be confirmed once the site is live.
- The theme choice keeps its old name in the browser, `jh-theme`, so returning visitors keep theirs.
- Left out on purpose: the reading progress bar, the "Back to top" button, the signature and the footer slogan.

Until a page is rebuilt, its old content sits under the new header. The old stylesheet loads in a layer called `old`, so it always loses to the new styles. Its `--ink` and `--line` are now `--old-ink` and `--old-line`, because the new look uses those names.

Checked: 14 widths from 320 to 2560, both themes, 4 kinds of page. No sideways scrolling, nothing overlaps, every link and button is at least 44 px tall. Keyboard order, focus rings, skip link, theme switch, reduced motion, high contrast mode, printing and no JavaScript all work. Found and fixed: the theme switch was squashed at 320.

### Home

`src/pages/index.astro`, built from the approved mock up and compared with it pixel by pixel: the same at 375, 768 and 1440 in both themes.

- `src/layouts/Base.astro` is the head, header and footer of every page. `Page.astro` adds the new look and the dragon. `Old.astro` adds the old look, for the pages not rebuilt yet.
- `src/styles/look.css` holds the type, space, shade, dragon and small movements. Styles for one page or one part stay in that file.
- The dragon is drawn in its own thread, `src/scripts/dragon-worker.js`. `dragon.js` tells it what to do. Starting the graphics chip held the page for 200 ms or more on the main thread, on Jacob's PC. Now it holds nothing.
- The two fonts are fetched early, so the words are laid out once and not twice.
- The email links on every page sit inside one pair of Cloudflare `email_off` marks, in `Base.astro`.
- "9 years" is worked out from September 2017 on every build, so it goes up by itself, but only when the site is built again.

Lighthouse, three runs, from this PC: 100 for all four scores on a phone and a computer, every time. Main content at 1.1 s on a phone, was 4.3 s. First visit, zipped: 131 to 160 KB on a phone and 173 to 229 KB on a computer, light to dark. It was 396 KB on a phone.

Checked: text contrast on the real pixels with the dragon moving, 8 sizes from 320 to 1920 in both themes. No sideways scrolling. Pause button and its memory, theme switch, keyboard order, reduced motion, data saver, no graphics chip, losing the chip, an older browser, no JavaScript, WebP when AVIF fails, printing. The other pages look exactly as they did before, 20 views.

For stage 7: the content policy must allow the worker (`worker-src 'self'`) and the picture it reads (`connect-src 'self'`).

Not checked: a real phone, Safari, Firefox.

### Projects

The list at `/projects/`, and a page each for Sale Manager, Review Sharer and Analytics Tool. Those three have a problem, work and a result to tell. Hue TV Sync, Knee Jar and the game stay on the list with a link to their post or to the music.

- New addresses: `/projects/sale-manager/`, `/projects/review-sharer/`, `/projects/analytics-tool/`. They are in the sitemap and in `URLS.md`. The old `/projects/#name` addresses still land on the right project.
- `src/projects.js` is the one list of projects. Home, the projects page, the sitemap and the "Next project" links all read it. An address without a `#` means the project has its own page.
- `src/layouts/Project.astro` is the shape of a project page. To add one: a line in `projects.js`, a page in `src/pages/projects/`, four dragon pictures and a line in `views` in `dragon-worker.js`, the point it grows from.
- Sale Manager matches the approved mock up at 375, 768 and 1440 in both themes. The one difference is a link to the post, added on purpose.
- The amounts in the figures are examples and say so on the page. Every other claim comes from the old projects page or Jacob's posts.
- During a page change, about 0.75 s, the browser ignores clicks. That is how page animations work, and it can't be switched off.

Lighthouse from this PC: 100 for all four scores on all four pages, phone and computer. Main content at 1.1 s on a phone, was 1.8 s. First visit, zipped, on a phone in the dark theme: 123 to 178 KB, was 350 KB.

Checked: text contrast on the real pixels with the dragon moving, 7 sizes from 320 to 1920 in both themes. The moving dragon sits on the still one at 8 sizes. Pause button, keyboard, reduced motion, no JavaScript, page changes, every project link. Home still matches its mock up and the other old pages look the same as before.

Not checked: a real phone, Safari, Firefox.

### About

`src/pages/about/index.astro`. Jacob is the opening picture, standing in front of the very middle of the dragon. Then how he got here, how he works, the short version, who helped, what he does now and after hours.

- The words are his own from the old page, shortened. The headline comes from his line "I've ended up being the guy figuring out what's actually going wrong".
- Left out because home already says it: the product launch, the three brands and the PR recovery. Also gone: the four fact boxes, and the ships circling the portrait.
- The portrait is fetched early, because it is the biggest thing on the first screen. Only the one for the theme in use is downloaded.
- `Page.astro` has a `head` slot now, for things only one page needs early.

Lighthouse from this PC: 100 for all four scores, phone and computer. Main content at 1.7 s on a phone, was 3.0 s. First visit, zipped: 191 KB on a phone in the dark theme, was 375 KB.

Checked: text contrast on the real pixels with the dragon moving, 8 sizes from 320 to 1920 in both themes. The moving dragon sits on the still one at 8 sizes. Pause button, theme switch swapping the portrait, keyboard, reduced motion, no JavaScript, page changes. Home still matches its mock up, and the blog, a post and the 404 page look the same as before.

Going from here to a blog post used to skip the page animation. Fixed by the new post page.

Not checked: a real phone, Safari, Firefox.

### Blog

`src/pages/blog/index.astro` is the list and `src/pages/[...path].astro` is every post. Both sit beside the dragon's tail. In the list the newest title is the biggest and each one after it is smaller, down to 2016 at the tip, with an empty stretch where the nine quiet years were.

- New words, for Jacob to check: "The tale so far.", the sentence under it, "Read the newest" and "The early days. Then life got busy for nine years."
- The words of all 15 posts and the feed are exactly as before, compared by script with the build from before stage 4.
- The list shows whole sentences now. It used to cut off in the middle of one.
- On a post the dragon holds still beside the words.
- Shared parts: `ProjectList.astro` is now `Rows.astro`, and `Next.astro` came out of `Project.astro`.
- Fixed on every rebuilt page: the shade under the first screen ended in a hard line.
- The five drawings of the old project cards are gone. They are in the `jekyll-final` tag.

Lighthouse from this PC: 100 for all four scores on the list and the newest post, phone and computer. Main content at 1.1 s on a phone, was 1.8 s and 1.7 s. First visit, zipped: 114 and 120 KB on a phone, were 324 and 323 KB.

Checked: text contrast on the real pixels with the dragon moving, 7 sizes from 320 to 1920 in both themes, plus home, about and Sale Manager again after the shade changed. The moving dragon sits on the still one at 6 sizes. Pause button, keyboard, reduced motion, no JavaScript, page changes, printing. Home still matches its mock up and the 404 page is the same as before.

Not checked: a real phone, Safari, Firefox.

### 404

`src/pages/404.astro`. The visitor looks down the same endless spiral as on Sale Manager, from another side. The six little ships from the old site fly down the lane between its arms and shrink until they are gone, the lost droid first.

- The words are the old ones, with "Work" and "Blog" as links beside the button. Nothing new to check.
- The ships move only while the dragon does. The pause button stops both. With reduced motion, or without JavaScript, they hang still in the lane.
- No script was added. The ships are CSS only.
- With the last page rebuilt, the old look is gone: its stylesheet, its script, the Google fonts, `Old.astro` and three resized portraits only it used. The site now loads nothing from Google.
- A button with links beside it, `.go`, is shared by home, about and the 404 now, in `look.css`. The gap on the about page went from 26 to 22 pixels to match home.

Lighthouse from this PC: 100 for all four scores, phone and computer. Main content at 0.9 s on a phone. First visit, zipped: 160 KB on a phone in dark and 169 KB on a computer in light, were 307 to 394 KB.

Checked: opened at an address that doesn't exist, the way visitors get there. Text contrast on the real pixels with everything moving, 8 sizes from 320 to 1920 in both themes. The path of the ships, over the whole trip at 10 sizes: clear of the words, the menu and the buttons on all but the smallest phone. At 320 by 568 they pass behind the headline, dimmed by the shade, and it still reads well (12 or better, 3 is needed). Pause button, theme switch, keyboard, reduced motion, no JavaScript, links, page changes. Home and about again, because shared styles moved. All 15 posts and the feed have the same words as before.

Not checked: a real phone, Safari, Firefox.

## Stage 5: the text

`COPY_CHANGES.md` has every line before and after, why it changed, what was left alone, and how Jacob sounds. 49 lines changed. The voice comes from the old about page and the seven posts from 2026.

- Several lines went back to his own words from the old site, such as "Some of my favourite work happens between a good idea and a finished result."
- Points made twice are cut: the nine years, the evenings, the front lines story, "side by side", "copied by hand".
- New and worth his check: "which is pretty much the best review you can get", at the end of the product launch.
- The picture in link previews still had the old look and "Marketing, operations and product". It has the dragon and today's services now, at the same address. `card.mjs` in the fractal-tools folder draws it.
- The numbers on home got longer captions, so they wrap now, and all four numbers stand on one line.

Checked: no dashes, American spelling or banned words outside the posts. All 15 posts and the feed entries word for word the same. Text contrast on all 8 kinds of page in both themes, home at 6 sizes. The numbers row at 12 widths. The email button is on the first screen at 375 by 667 on home and about. Behaviour of the home page. Lighthouse 100 for all four scores on home, phone and computer, and on about on a phone.

Not checked: a real phone, Safari, Firefox. How LinkedIn or Facebook show the new preview picture, because the site has to be live for that.

## Stage 6: the post and the project

Post: `src/content/posts/2026-12-26-two-themes-built-from-scratch.md`. Project: the first entry in `src/projects.js`, with its page in `src/pages/projects/store-themes/`.

What Jacob said in the interview, and all the text may claim:

- Old stores: dated, slow, bad on phones, hard to change.
- Both themes written from nothing, partly at work and partly in the evenings.
- Hardest: learning the theme system, and two stores at once.
- Tested on real phones, and with speed and accessibility checks. They caught layouts that broke on phones and text without enough contrast.
- Both live since December 2026. Faster, easier to update, better on phones. No numbers given.
- The post may say BigCommerce. The project page doesn't. No screenshots. Tools are left out.

**Launch day:** the file name of the post is its address, and the date in it should be the day it goes out. The post also says "this December". If the launch slips to January, change that line, the date and the file name, and the address in `URLS.md`.

**Drafts.** `draft: true` in a post or a project shows it in `npm run dev` and keeps it out of the published site. Nothing is a draft right now.

## Stage 7: review and test

**The dragon, one more pass.** Jacob asked for it to look amazing. New light from the heart of the spiral, no more grey noise, and new movement: home flies six times closer into the spiral and back, Sale Manager, Review Sharer and the 404 fall forever. Only growing and turning, no bending. How it works is in `DESIGN.md`.

Skills: gstack-review and ponytail-review were used. `dogfood` isn't installed, so the walk through the site was done by hand, as a small business owner looking for help.

Found and fixed:

- The ships on the 404 circled the old centre of the spiral. They follow the new one.
- Changing the theme halfway through a trip made the dragon jump. It starts again from the still picture.
- Search descriptions were cut in the middle of a word, and two 2016 posts shared a 12 letter one. They end on a whole word now, and every page has its own.
- Posts had no picture or author address in their facts for search engines. Every page now has one block of facts that can be read, and `npm test` checks it.
- The 404 page tells search engines not to list it.
- A link in two 2016 posts led to a dead page on someone else's site. It goes to that project's GitHub page now. No words changed.
- Home downloaded the small portrait in both themes. Now only the one it shows.
- The link preview picture has the new dragon.

**Content policy.** Every page says what it may load: its own files and Cloudflare's statistics script, nothing else. Astro writes it from the settings in `astro.config.mjs`. `npm test` fails if a page has a script, a style or an attribute that the policy would block. A new outside service needs a line there first.

Results, all from this PC:

| What | Target | Now |
|---|---|---|
| Lighthouse, 10 pages on a phone, 6 on a computer | Nothing below `BASELINE.md` | 100 for all four scores |
| Main content shown (LCP) on a phone | Under 2 s | 0.9 to 1.7 s, was up to 4.3 s |
| A tap showing on screen (INP), processor slowed 4 times | Under 200 ms | 104 ms at worst |
| Layout jump (CLS) | Under 0.1 | 0 |
| First visit to home on a phone | | 123 KB light, 142 KB dark, was 396 KB. The closer dragon adds 72 to 97 KB on a phone afterwards |
| Text contrast on the moving dragon, 48 combinations of page, size and theme | 4.5, or 3 for large text | 5.0 at worst |
| WCAG 2.2 AA rules (axe), 10 pages, both themes, 2 sizes | None broken | None broken |
| Addresses | All of `URLS.md` | All 58, plus 697 links and files |
| Packages | No known problems | None, `npm audit` |
| Secrets or private files, in the files and the history | None | None found |

Also checked: every link and button by keyboard with a visible ring, no sideways scrolling at 320 pixels, wide text spacing, reduced motion, high contrast mode, the policy on 25 pages in a real browser, all outside links. LinkedIn refuses automatic visits, so that one was not confirmed.

Known and left alone: on a 320 by 568 screen the 404's ships pass behind the headline, dimmed. Run Lighthouse by itself: next to other work the blog dropped to 75, alone it was 100 three times out of three.

Not checked: a real phone, Safari, Firefox, a real screen reader. How LinkedIn or Facebook show the preview picture, because the site has to be live for that.

## Stage 8: the launch plan

The plan with every step is `launch-plan.md` in `C:\Users\Jacob\Documents\GitHub\personal site\stage-8`, outside this repository. Each part needs Jacob's clear yes.

1. **Dress rehearsal. Done on 2026-12-26.** The tag and the branch are pushed and the pull request is open. GitHub's own computer installed, built and tested the site in 12 seconds, with the same result as here: 58 addresses, 697 links and files, 129 files. The publish job was skipped, as it should be, and the live site didn't change.
2. **Launch. Done on 2026-12-26 at 16:39, Toronto time.** Pages source to "GitHub Actions" first, then `git merge --ff-only astro-redesign` and a push to `master`. The old site stayed up during the switch. Build and publish took 36 seconds together.
3. **Going back.** On `master`: `git restore --source=jekyll-final --staged --worktree .`, commit, push. Then Pages source to "Deploy from a branch", `master`, `/ (root)`. The code goes first and the setting second, the opposite of the launch.

New: `npm run live` (`tests/live.mjs`) checks the real site after a launch: every row of `URLS.md`, the forms of the domain, the content policy, the email links, and every picture, font and style. It shares the address list with `npm test` through `tests/urls.mjs`. It passes on the new build behind a stand in for GitHub Pages, catches planted faults, and reports today's live site as the old one.

Rehearsed on a throwaway copy without a link to GitHub: a clean install, the build, the merge, going back after a later change, and returning to the new site. Going back gives exactly the files of the tag. Also a launch on another day, which means changing the post's file name, its `date` line, the words "this December" and its row in `URLS.md`.

Checked on the live site right after: `npm run live`, all good, 63 addresses and 93 files. 10 pages in Chrome at 375 and 1440, no errors, nothing blocked that should run, Cloudflare's statistics run, the email links aren't scrambled, no sideways scrolling. Theme switch, pause button, page changes and going back work. Lighthouse 100 for all scores: home on a phone and a computer, Sale Manager on a phone. Main content at 1.1 s on a phone and 0.3 s on a computer.

Not checked: a real phone, Safari, Firefox. Cloudflare may show the old link preview picture for up to 4 hours after the launch, unless its cache is cleared.

## Decisions so far

- The background moves a lot, with a pause button. Small animations across the site. Words settle into place but are never hidden or faded in.
- The look: Dragon, teal. The headline: "Every business has a dragon. Let's tame yours." Jacob turned down "It looks like magic. It's mostly homework.", so don't bring it back.
- Services, in Jacob's words: marketing, business planning and ecommerce management.
- Confirmed true: nine years with the same brands, and other small businesses besides. 100K+ followers, 1M+ monthly views, roughly 1,000 attendees.
- Millions of dollars in sales for the brands he manages. He confirmed on 2026-12-25 that this is what "earned from my work" meant.
- Cloudflare's visitor statistics stay, so the content policy in stage 7 must allow them.

## Waiting on Jacob

1. A look at the site on a real phone.
2. The settings only he can change. He has the list.
