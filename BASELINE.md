# Baseline: the Jekyll site before the redesign

Measured on the live site on 2026-12-24, commit 4c21a99. The new site must not score lower on any row.

## Lighthouse

Lighthouse 13.9.1, Chrome, run from Jacob's PC. Middle value of three runs, one at a time.

| Page | Device | Speed | Accessibility | Best practices | Search | Main content shown (LCP) | Blocked time (TBT) | Layout jump (CLS) |
|---|---|---|---|---|---|---|---|---|
| Home | Phone | 80 | 100 | 100 | 100 | 4.3 s | 240 ms | 0.007 |
| About | Phone | 93 | 100 | 100 | 100 | 3.0 s | 0 ms | 0.002 |
| Projects | Phone | 98 | 100 | 100 | 100 | 1.8 s | 63 ms | 0.043 |
| Blog | Phone | 98 | 100 | 100 | 100 | 1.8 s | 35 ms | 0.006 |
| Newest post | Phone | 99 | 100 | 100 | 100 | 1.7 s | 21 ms | 0.002 |
| Home | Desktop | 99 | 100 | 100 | 100 | 1.0 s | 0 ms | 0.001 |
| About | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 ms | 0.007 |
| Projects | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 ms | 0.019 |
| Blog | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 ms | 0.001 |
| Newest post | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 ms | 0.001 |

Speed runs behind the phone home page: 79, 84, 80. INP needs real visitors, so blocked time stands in for it here.

## Page weight

First visit, nothing cached. "Real visitor" counts the page and stylesheet compressed, the way they travel to most people. "This PC" is higher because ESET antivirus unpacks web traffic before Chrome sees it. Compare like with like.

| Page | Phone, real visitor | Phone, this PC | Desktop, real visitor | Desktop, this PC | Requests on a phone |
|---|---|---|---|---|---|
| Home | 396 KB | 488 KB | 356 KB | 448 KB | 14 |
| About | 375 KB | 456 KB | 353 KB | 434 KB | 13 |
| Projects | 350 KB | 432 KB | 310 KB | 392 KB | 13 |
| Blog | 324 KB | 404 KB | 309 KB | 389 KB | 12 |
| Newest post | 323 KB | 399 KB | 323 KB | 399 KB | 12 |
| 404 page | 320 KB | 394 KB | 307 KB | 381 KB | 12 |

Where the phone home page weight goes, as a real visitor gets it:

| Part | Size |
|---|---|
| Fonts from Google | 268 KB |
| Pictures | 58 KB |
| Icons and other | 23 KB |
| The page itself | 21 KB |
| Stylesheet | 14 KB |
| Scripts Cloudflare adds | 12 KB |

## Targets for the new site

| Measure | Target on a phone | Today, worst page |
|---|---|---|
| LCP | under 2 s | 4.3 s |
| CLS | under 0.1 | 0.043 |
| INP | under 200 ms | not measurable without visitors |
| Every Lighthouse score | at least the row above | |
