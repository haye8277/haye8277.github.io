# Design: the Dragon, in teal

Jacob picked this on 2026-12-25 after four rounds. This file is the source for stage 4. If the build and this file disagree, fix one of them the same day.

The build: `src/styles/look.css`, `src/layouts/Page.astro` and `src/components`. Working reference: `index.html`, `sale-manager.html`, `dragon.css` and `dragon.js` in `C:\Users\Jacob\Documents\GitHub\personal site\directions`, outside this repository.

## The idea

**Every business has a dragon. Let's tame yours.** Jacob picked it on 2026-12-25.

The background is a real fractal, a Julia set, worked out by a script and lit like an object. From far away it looks like a dragon's scales. Up close it is the same small rule, repeated with patience. The dragon is the visitor's problem, and patience is how Jacob tames it.

What someone should remember an hour later: the teal dragon, the headline, his face.

Three things carry the look. Everything else stays quiet.

1. The dragon, one picture behind the whole page.
2. Very large, plain headlines.
3. His portrait, lit by the same light as the dragon.

## Never

- No swords, sabers, ships or dragons drawn as pictures. Jacob asked for the lightsaber to go. The fantasy is in the pattern. The only place for the little ships is the 404 page, see "Small jokes".
- No orange. No pale teal page colour. That was the old site.
- No cards, boxes, rounded panels or drop shadows. Text sits on the page with a soft shade behind it.
- No small capital labels above headings, no icons beside headings, no scrolling strips.
- No second accent colour.
- No text on the bright part of the dragon without the shade.
- No change to Jacob's face in the photo. Colour and edge light only.

## Colour

One set of names, two themes. Numbers in brackets are contrast against the page colour. The rule is 4.5 for text and 3 for large text.

| Name | Used for | Light | Dark |
|---|---|---|---|
| `--ink` | The page itself, and the shade behind text | `#fbf9f3` warm paper | `#02070b` near black |
| `--strong` | Headings, menu, footer | `#082c3b` (13.9) | `#ffffff` (20.2) |
| `--text` | Reading text | `#2b4954` (9.1) | `#d0e2e3` (15.1) |
| `--hot` | The one accent: service names, the biggest number, the email address, focus ring | `#0a6871` (6.2) | `#7fe3d8` (13.4) |
| `--line` | Thin rules between list items, never the only sign of anything | `#cbd8d3` | `#17434d` |
| `--btn` and `--btn-t` | Button and its text | `#0a6871`, `#ffffff` (6.5) | `#7fe3d8`, `#02161a` (12.3) |
| `--btn-h` | Button under the pointer | `#064550` | `#c4f8f0` |

The theme follows the visitor's system until they press the switch. Their choice is kept in the browser. It has to be applied before the page paints, so no one sees a flash of the wrong theme.

## Type

Two free fonts, both made for Radio Canada, both variable, both hosted on the site. About 44 KB together. They are drawn for screens, they are Canadian, and they handle French accents.

| Font | File | Used for |
|---|---|---|
| Radio Canada Big, 700 | 18 KB | Headings, big numbers, the email address |
| Radio Canada, 400 to 700 | 25 KB | Everything else |

Headings are set at -0.02em spacing and 1.1 line height, in sentence case. The hero is tighter, 0.98 to 1.02. Reading text is never smaller than 17 px, with a 1.6 line height and lines no longer than 36em.

| Piece | Phone | Tablet, 600 up | Computer, 900 up |
|---|---|---|---|
| Hero headline | 36 to 52 px, by width | 76 px | 70 to 104 px, by width |
| Closing headline | 46 px | 68 px | 96 px |
| Section heading | 36 px | 46 px | 56 px |
| Service name | 34 px | 42 px | 50 px |
| Small heading | 24 px | 24 px | 28 px |
| Lead text | 20 px | 20 px | 23 px |
| Reading text | 18 px | 18 px | 20 px |
| Menu, footer | 17 px | 17 px | 19 px, footer 17 px |

## Space

- Page column: 1240 px at most, with 16 px at each side on a phone.
- Reading column on a computer: 600 px, always on the left. The dragon owns the right.
- Sections: 130 px above and below on a phone, 190 px on a computer. The numbers section gets 260 px.
- Between sections there is an empty stretch, `.see`, 46% of the screen height on a phone and 60% on a computer. It is there so the dragon can be seen. It is the most important space on the page, so don't fill it.
- List items: 24 px above and below on a phone, 32 px on a computer, with a 2 px rule on top.
- Corners are square. Only the small portrait and the theme switch are round.

## The dragon

A fixed layer behind the page. It never scrolls with the text.

Every page looks at a different spot in the same dragon, so moving through the site feels like moving through one place. Each spot needs four files: wide and tall, light and dark.

| Spot | Page | Centre | Width of view, wide / tall |
|---|---|---|---|
| Home | Home | 0, 0 | 3.0 / 1.55 |
| Heart | Home, once it has flown in | 0.5224386604, -0.0733540337, the heart of the spiral, framed so it lies exactly over Home at three times the size | 1.0 / 0.517 |
| About | About | 0, 0, turned the other way | 2.5 / 1.45 |
| Work | Projects list | 1.1497276064, -0.0971334569 | 0.5 / 0.36 |
| Sale | Sale Manager | The heart, 44 repeats down on wide, 33 on tall | 0.0055 / 0.0049 |
| Review | Review Sharer | 0.1875566076, 0.2400434825, the middle of a fan, 16 repeats down on wide, 14 on tall | 0.0062 / 0.0059 |
| Analytics | Analytics Tool | 0.9890589952, -0.3798466013 | 0.62 / 0.24 |
| Blog | Blog list and every post | 1.1, -0.08, the tail | 1.5 / 0.85 |
| Stores | Store Themes | 0, 0, where the same spiral shows up twice, hooked together | 0.084 / 0.046 |
| Lost | 404 | The heart, 41 repeats down on wide, 34 on tall, turned further round | 0.0052 / 0.0052 |

A new spot needs a line in `views` at the top of `dragon-worker.js` too: the point it grows from, across and down.

The number behind all of them is c = -0.79 + 0.15i. Keep it. Changing it makes a different animal.

- Wide file 2240 by 1400, tall file 860 by 1862, AVIF. Phones get the tall one. Tablets get the wide one, framed at the top. A visitor only downloads the one they need.
- Dark is lit from the heart of the spiral, with a cool blue light behind it. Light is teal enamel on paper. They are two separate pictures, not one picture with a filter.
- The light comes from the heart because a spiral repeats itself, and light from its heart repeats with it. That is what makes an endless fall possible without a seam.
- Where the detail is finer than a pixel, the colours are averaged and sink into deep teal. Without that the dense parts turn into grey sand.
- On blog posts the dragon holds still once the first screen is gone, so nothing moves beside the words. The first idea was plain page colour under the text. The posts are short, so the usual shade does the job.
- To make or change one, use the scripts in `C:\Users\Jacob\Documents\GitHub\personal site\fractal-tools`: `node frac.mjs jobs_spots.json` works out every spot, `spots.py wide sale dark,light` lights one and saves it as AVIF and WebP, `deep_jobs.py` works out the views for an endless fall, `rep.py` measures how exactly a picture repeats, `face_teal.py` lights the portrait. A very detailed spot is saved at quality 34 to 36 instead of 44, to stay under about 150 KB.

### The shade

Text never gets a box. It gets a soft patch of the page colour that fades out before its edges.

- Phone: the whole width, 90% strong, fading over 120 px above and below.
- Computer, text on the left: 92% strong behind the column, gone about 300 px past its edge.
- The first screen's shade fades out below it. It used to stop at a hard line, which showed wherever the picture behind it was bright.
- The shade is measured from where the text column ends, `--mid`, not from the middle of the window. Using the middle failed the contrast rule on small laptops.
- Computer, full width text such as the numbers: 89%, so the dragon is a ghost behind them.

## Motion

The dragon is alive. Jacob asked for this on 2026-12-25, then for more of it, and for small animations across the site. Two layers: the dragon, and the small movements.

| Where | What it does |
|---|---|
| Home | The big one. From the whole dragon, slowly down into the heart of its spiral until it fills the screen, six times closer, and back out again. 78 seconds there and back. Halfway in, a second picture takes over, so it stays sharp |
| Sale Manager, 404 | Falls into the spiral forever, at a steady rate. This spiral is the same picture again after a 16 degree turn and an 11% zoom, so one still picture gives an endless fall, about 4.5 seconds long, with no seam |
| Review Sharer | Falls into the middle of a fan with ten arms, forever. It repeats after a 31 degree turn and a 42% zoom, about 8 seconds |
| The rest | Grows by up to 45% and turns 10 degrees, 5 on a phone, over 11 seconds, then unwinds |
| All of them | A glint of light passes over the scales. On a post it stops when the first screen is scrolled away |
| The ships on the 404 | Six little ships fly down the dark lane between the arms, turning and shrinking at the rate the spiral does, so they never leave the lane. One trip takes 48 seconds |
| With a mouse | The dragon leans a little toward the pointer |
| Computers, while scrolling | The whole picture also grows to 1.5 times and turns 8 degrees. Home turns left, every other page turns right. 8 is the limit, at 12 a bare corner shows on ultrawide screens. Not on the 404, which is one screen |

How it works: `dragon-worker.js` redraws the picture that is already on the page, using the graphics chip, in its own thread so the page never waits for it. `dragon.js` tells it what to do. No video is used, and the picture is not downloaded twice. Only home fetches one more, about 100 KB, and only after the page has finished and the dragon is moving. The scroll part is CSS only.

Rules:

- **The dragon never bends.** It only grows, turns and slides. The first version twisted each spiral, swayed the body and flexed the arm. Jacob said on 2026-12-25 that it looked warped, so all of that is gone. Don't bring it back. Measured on eight pages: after undoing the growth and the turn, every detail is within 0.2 of a pixel of where it should be.
- The still picture comes first and is always underneath. The movement starts only after the page has finished loading.
- **There is always a pause button**, "Let the dragon rest" and "Wake the dragon". WCAG asks for one on anything that moves by itself for more than five seconds. The choice is remembered on every page.
- It never starts for people who prefer reduced motion or save data.
- 30 pictures a second at most. If a device can't keep up it lowers the detail, and if that isn't enough it goes back to the still picture.
- Measured on an older Intel graphics chip, UHD 630: 4 to 12 thousandths of a second per picture, out of 33 available.
- An endless fall has to start very deep, a view about .005 wide. Closer to the surface a spiral only nearly repeats itself, and the difference shows.
- During a fall the turn would show a bare corner, so the corners are filled with the same view from a few repeats deeper.
- On the pages that only grow, more turn than 10 degrees, or 5 on a phone, brings the edge of the picture into view.

### Small movements

All CSS, except four short lines for the theme switch. One idea: lines draw themselves, light passes over things, and the site moves like the dragon does.

| Where | What it does |
|---|---|
| Arriving | The monogram signs itself, once per visit and not again on every page. The headline, the sentence and the button settle up into place, one just after the other. Light runs over the button once |
| Changing page | A dive. The old dragon grows and turns away, the new one is underneath, and the new words settle in. Every page needs its own `view-transition-name` on `main`, or the browser slides the old words to the wrong place |
| Theme switch | The other theme opens in a circle from the switch, like an eye, and the switch turns over |
| Scrolling down | Headings, words and rows settle up into place. The lines above rows draw themselves from the left. The sale price grows. The portrait comes closer |
| Pointing | A teal line runs along a project row and its name steps right. Underlines grow in the menu and drop lower on links. The portrait's ring widens. The monogram tips. Light runs over the button |
| Pressing | Buttons sink a little |

Rules:

- **Words are never hidden or faded while someone waits for them.** They only move. The one fade is the half second of changing page.
- Nothing small plays on a loop. It answers an arrival, a scroll, a pointer or a press, and it is over in about a second. Only the dragon keeps going, and the ships on the 404 page. The pause button stops both.
- Only movement, size and line length change, so nothing pushes the page around. Measured layout shift is 0.0001.
- The light over the button is fainter in the light theme, so the white label stays above 4.5 to 1.
- Reduced motion switches off every one of these. Browsers that don't know scroll or page animations just show the finished page.

## Components

| Component | What it is | Notes |
|---|---|---|
| Header | Monogram, name, Work, About, Blog, Email, theme switch | See through, on a soft shade. The name hides under 700 px. The current page is underlined. No menu button is needed at any width |
| Hero | Headline, small round portrait beside one sentence, button and written address | Fills the first screen, text at the bottom left. The button must be on the first screen at 375 by 667 |
| Project hero | "All projects" link, name, one line | Same shape, no portrait |
| Portrait hero | The portrait large in front of the dragon, headline, one short paragraph, button and LinkedIn | About page only. On a phone the portrait fills whatever the words leave over. The button must be on the first screen at 375 by 667 |
| Post hero | "All posts" link, title, small round portrait beside name, date and reading time | `Hero short`. 80 to 86% of the screen, so the first words show below it |
| Service list | Name in teal, one short paragraph | Three rows with a rule on top |
| Numbers | Four facts, each smaller than the last | The shrinking copies the fractal. One row from 1180 px, two by two from 900, stacked below that. The first is teal |
| Tail | The posts of recent years, newest first, each title smaller than the last: 84 px down to 34 on a computer, 50 to 27 on a phone | Blog list only. The newest is teal. 2016 carries on from 28 down to 20, names and dates only |
| Climb | Six steps from front lines to leadership, each bigger than the last | About page only. The numbers on home shrink, these grow, the way a spiral opens up. The last is teal |
| Stories | Three short true stories under the numbers | Three columns on a computer |
| Rows | Projects and posts: name and one line, the whole row is the link | A list on purpose, not cards. On the projects page the names are bigger and in teal, with one or two sentences more |
| Portrait | Cut out, standing in front of the dragon, sweater fading at the edge | Light and dark versions |
| Three steps | Sale Manager: $40, $32, $40. Analytics Tool: $200, $600, $3. Store Themes: 0, 2, Dec | `Steps.astro`. One of the three is the point, big and teal. Four letters or fewer fit. Made up amounts say "Example" under them |
| Echo | Review Sharer: the same review three times, smaller each time | Lives in that page. Every strong project gets one figure that explains it, drawn in type and rules |
| Story parts | What was wrong, What I did, The result | Same three headings on every project page |
| Next | One link in large type: the next project, or the newer and older post | `Next.astro`. `small` for post titles, 46 px on a computer and 32 on a phone |
| Close | "Tell me what's stuck.", two sentences, the address in large type | On every page except the 404 |
| Lost | Headline in three short lines, one sentence, button home, links to the work and the blog | 404 only. One screen and the footer. Three lines keep the headline out of the ships' way |
| Pause button | "Let the dragon rest" | In the hero. A round icon over the art on phones and tablets, with words at the bottom right on computers. Hidden when nothing moves |
| Footer | Copyright and links | Fades up from the page colour, no hard edge |

Buttons are square, 54 px tall on a phone and 60 on a computer. Links in text are underlined. Every link and button is at least 44 px tall.

## Small jokes and the hand drawn feel

The brief asks to keep both. They are lighter in this look than on the old site, so they need a home on purpose:

- The JH monogram stays as drawn, in the header of every page. It is the main hand drawn piece.
- The small jokes run beside the headline: "Look a little closer", "Closer still" and "Up close, it's just me" running down the page. The pause button is a small one. The blog is "The tale so far", beside the tail.
- The 404 page keeps its joke, "This isn't the page you're looking for.", and the little ships, drawn in one line weight in `--hot` over a thick outline in the page colour, so they can be seen on the scales. The lost droid leads the way.
- "No bots, promise" sits under the followers, and the lost droid has the 404.
- How the text sounds is in `COPY_CHANGES.md`, under "How you sound".

## New pages and parts

Every page has its design now. A new part needs a line in this file.

## Rules the build must meet

- WCAG 2.2 AA in both themes, measured on the real pixels behind the text and not only on the colour table.
- A "Skip to the content" link as the first stop for keyboards.
- A 3 px focus ring in `--hot`, 3 px away from the item.
- Works at 320 px wide with no sideways scrolling, and at 200% zoom.
- Printing hides the dragon and prints black on white. Nothing goes missing.
- First visit budget: 200 KB on a phone and 300 KB on a computer. The mock ups are at 195 and 264 for home, 201 and 278 for the project, movement included. That counts the text files unzipped. Zipped, as GitHub Pages sends them, it is about 157 and 226, 164 and 241.
- The dragon loads early on the home page because it is the biggest thing on the screen. The large portrait loads only when needed, and only in the theme being used.
- AVIF first, with a WebP copy for older browsers. If neither loads, the page colour is already right and all text can still be read.
