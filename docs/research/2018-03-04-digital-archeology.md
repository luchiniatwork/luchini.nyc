# Research: Digital archeology

- Planned post: `2018-03-04-digital-archeology`
- Archetype guess: Personal essay
- Status: handed off
- Started: 2026-12-11

Deep link audit and 2026 republication research note for
`resources/templates/md/posts/2018-03-04-digital-archeology.md`. Every internal
route was verified against `index.ts`, `src/lib/posts.ts`, `src/pages/posts.ts`,
and `src/pages/post.ts` under `NODE_ENV=production`; every external URL was
fetched and read on 2026-12-11.

## Research questions

1. Which of the 8 internal legacy relative links in the 2018 draft resolve on
   the current Bun server (`index.ts`), and which return 404 or soft-404 in
   production (`NODE_ENV=production`)?
2. What exact sequencing dependencies block the currently unpublished or empty
   internal targets?
3. Are both external Wikipedia links (`Psion_Series_5` and
   `EPOC_(operating_system)`) live, canonical, factually aligned with the post,
   and parsed cleanly by `marked` in `src/lib/markdown.ts`?
4. What verified modern evidence (2024–2026) supports a playful 2026 framing
   section ("excavating the 2018 excavation eight years later") on link rot,
   digital preservation, and why personal plain-text archives outlast platforms?

## Findings

### Site routing mechanics (verified against codebase)

- **Archive route (`index.ts`):** `index.ts` serves `/posts` and `/posts/` via
  `postsPage()`. There is **no** `/archives` route — requests to `/archives`
  fall through to `notFoundPage()` (**HTTP 404**).
- **Post slug extraction (`src/lib/posts.ts`):** `extractSlugFromFilename()`
  strips the `YYYY-MM-DD-` prefix and `.md` suffix (e.g.,
  `2018-03-04-digital-archeology.md` → `/posts/digital-archeology`). Legacy
  2018 Cryogen permalinks that included `YYYY-MM-DD-` (from commits `82696bc`
  and `3380acd`) return **HTTP 404** even for published posts.
- **Relative path hazard (`../../...`):** On the canonical URL
  `/posts/digital-archeology` (no trailing slash), `../../` resolves against
  `/` in browsers, but breaks completely inside RSS `<content:encoded>`
  (`index.ts` embeds `post.html` verbatim in `/feed.xml` and
  `/tags/<tag>/feed.xml`). All live internal links must use root-relative paths
  (`/posts`, `/posts/<slug>`, `/tags/<tag>`).
- **Production draft/scheduled gating (`src/lib/posts.ts`, `src/pages/post.ts`,
  `src/pages/posts.ts`):**
  - Under `NODE_ENV=production`, `loadPosts()` filters out `draft: true` and
    future-dated posts.
  - `postPage(slug)` returns `null` for any draft slug → `index.ts` serves
    `notFoundPage()` (**HTTP 404**).
  - `tagPage(tag)` returns **HTTP 200** with a **soft-404** body when 0
    published posts match: `<h1>Tag not found</h1>` and
    `No posts found with tag "<tag>"`.

### Complete 10-link audit (8 internal + 2 external)

#### Internal links (8 legacy relative links — all 8 broken or risky as written)

| # | Original markdown | Prod result as written | Current canonical route | Prod status (2026-12-11) | Backing file / prod count | Action taken in draft |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `[posts](../../archives)` | `/archives` → **404** | `/posts` | **LIVE** (200 OK) | `postsPage()` (`src/pages/posts.ts`) | Updated to `[posts](/posts)` |
| 2 | `[drinking a Red Bull in China](../../posts/2009-05-20-west-meets-east-why-does-my-redbull-taste-like-tea/)` *(missing closing `)` on parenthetical)* | `/posts/2009-05-20-west-meets-east-why-does-my-redbull-taste-like-tea/` → **404** | `/posts/west-meets-east-why-does-my-redbull-taste-like-tea` | **LIVE** (200 OK; `draft: false`, updated `2026-09-18`) | `resources/templates/md/posts/2009-05-20-west-meets-east-why-does-my-redbull-taste-like-tea.md` | Updated to `[drinking a Red Bull in China](/posts/west-meets-east-why-does-my-redbull-taste-like-tea)` and restored closing `)` |
| 3 | `[Cargo cult](../../posts/2008-05-06-are-you-part-of-a-cargo-cult/)` | `/posts/2008-05-06-are-you-part-of-a-cargo-cult/` → **404** | `/posts/are-you-part-of-a-cargo-cult` | **LIVE** (200 OK; `draft: false`, updated `2026-09-18`) | `resources/templates/md/posts/2008-05-06-are-you-part-of-a-cargo-cult.md` | Updated to `[Cargo cult](/posts/are-you-part-of-a-cargo-cult)` |
| 4 | `[China](../../tags/china)` | `/tags/china` (works by accident in browser, breaks in RSS) | `/tags/china` | **LIVE** (200 OK; 1 published post + 1 Tier 5 draft) | `tagPage("china")`: live `west-meets-east-why-does-my-redbull-taste-like-tea`; draft `2009-08-15-district-9-in-china.md` (Tier 5) | Updated to `[China](/tags/china)` |
| 5 | `[Imagination](../../posts/2007-08-03-imagination/)` | `/posts/2007-08-03-imagination/` → **404** | `/posts/imagination` | **LIVE** (200 OK; published in `fa531b5`, updated `2026-12-11`) | `resources/templates/md/posts/2007-08-03-imagination.md` | Restored to `[Imagination](/posts/imagination)` once published |
| 6 | `[Pyschopaths at work](../../posts/2008-11-08-psychopaths-next-door/)` | `/posts/2008-11-08-psychopaths-next-door/` → **404** | `/posts/psychopaths-next-door` | **LIVE** (200 OK; published in `c8b6f7d`, updated `2026-12-11`) | `resources/templates/md/posts/2008-11-08-psychopaths-next-door.md` | Fixed typo and restored to `[Psychopaths at work](/posts/psychopaths-next-door)` once published |
| 7 | `[comparison of Java and LISP](../../posts/2007-07-28-strategy-pattern-comparing-java-x-lisp/)` | `/posts/2007-07-28-strategy-pattern-comparing-java-x-lisp/` → **404** | `/posts/strategy-pattern-comparing-java-x-lisp` | **UNPUBLISHED** (**404** in prod; `draft: true`, Tier 4) | `resources/templates/md/posts/2007-07-28-strategy-pattern-comparing-java-x-lisp.md` | Unlinked to plain text (`comparison of Java and LISP`); relink if/when published |
| 8 | `[Finland](../../tags/finland)` | `/tags/finland` (works by accident in browser, breaks in RSS) | `/tags/finland` | **LIVE** (200 OK; 1 published post — `there-are-no-geniuses` published in `c116199`) | `resources/templates/md/posts/2008-10-10-there-are-no-geniuses.md` (`draft: false`) | Restored to `[Finland](/tags/finland)` once `there-are-no-geniuses` went live |

#### Sequencing dependencies & remaining relink item

All three Tier 1 dependency posts went live on both `main` and `prod` before
this post was published, so 7 of the 8 legacy internal links are restored as
root-relative routes:

- Done: `2007-08-03-imagination.md` (`fa531b5`) → `[Imagination](/posts/imagination)`
- Done: `2008-11-08-psychopaths-next-door.md` (`c8b6f7d`) → `[Psychopaths at work](/posts/psychopaths-next-door)`
- Done: `2008-10-10-there-are-no-geniuses.md` (`c116199`) → `[Finland](/tags/finland)`
- Remaining (Tier 4): if `2007-07-28-strategy-pattern-comparing-java-x-lisp.md`
  is published later, relink `comparison of Java and LISP` to
  `[comparison of Java and LISP](/posts/strategy-pattern-comparing-java-x-lisp)`.

#### External links (2 original — both verified live)

1. `[Psion Series 5](https://en.wikipedia.org/wiki/Psion_Series_5)` —
   **LIVE** (`HTTP/2 200`, canonical URL, no redirect, fetched 2026-12-11).
   Confirms Psion Series 5 launched in 1997 (5mx in 1999) — 21 years before
   March 2018, matching "20 years ago" — with a 32-bit ARM710 CPU at 18–36 MHz,
   4–16 MB RAM, 640×240 16-greyscale LCD, 2 AA batteries, and EPOC32 OS.
2. `[EPOC32 Operating System](https://en.wikipedia.org/wiki/EPOC_(operating_system))` —
   **LIVE** (`HTTP/2 200`, canonical URL, no redirect, fetched 2026-12-11).
   Confirms EPOC32 was Psion's 32-bit C++ microkernel mobile OS (renamed
   Symbian OS in June 1998). Verified against `parseMarkdown()` in
   `src/lib/markdown.ts`: `marked` parses the balanced parentheses cleanly into
   `<a href="https://en.wikipedia.org/wiki/EPOC_(operating_system)">EPOC32 Operating System</a>`.

### Copy-edit & grammar audit (original prose preserved)

Fixed mechanical typos and grammatical slips:

- `an digital archeology` → `a digital archeology` (article agreement)
- `firtst` → `first` (spelling)
- `worked on it this kind of thing` → `worked on this kind of thing` (stray word)
- `dig the great` → `dig up the great` (missing verb particle; idiom is "dig up ... as reference points")
- `sip in some of the posts` → `seep into some of the posts` (malapropism + preposition drift)
- Missing closing `)` on `(like this one I wrote after [drinking a Red Bull in China](/posts/west-meets-east-why-does-my-redbull-taste-like-tea)).`
- `mangement` → `management` (spelling)
- `Pyschopaths` → `Psychopaths` (spelling)
- `life style` → `lifestyle` (compound spelling)

Intentionally preserved as author's voice (per `docs/writing-style/sentence-and-rhythm.md`):

- `exactly when I had my son's present age` — subtle Portuguese calque
  ("tinha a idade"), clear and personal; flagged below if Tiago prefers
  "was my son's present age".
- `journalling` / `Journalling` — consistent British spelling across both uses
  (alongside US `archeology`), kept untouched.
- `During the period of 2005 to 2009` — note that the 40 recovered English
  legacy files currently in `resources/templates/md/posts/` span `2007-05-10`
  to `2010-06-16`, though Tiago wrote across Portuguese and English blogs
  starting in 2005; kept untouched.

### Modern 2026 evidence on link rot & digital decay (verified 2026-12-11)

- **Pew Research Center — "When Online Content Disappears"** —
  [Pew Research Center](https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/)
  (Athena Chapekis, Samuel Bestvater, Emma Remy, Gonzalo Rivero; May 17, 2024).
  Primary empirical study sampling ~1 million general webpages from Common
  Crawl (2013–2023) plus government, news, Wikipedia, and X/Twitter samples:
  - **25% (a quarter)** of all webpages that existed between 2013 and 2023 were
    no longer accessible as of October 2023 (16% individual dead pages on live
    domains; 9% dead root domains).
  - **38%** of webpages that existed in **2013** were gone a decade later
    (compared with 8% from 2023).
  - **23%** of news webpages, **21%** of government webpages, and **54%** of
    Wikipedia pages had at least one broken link.
  - **Nearly one in five tweets** vanished from public view within three months
    of being posted (60% account gone/private/suspended, 40% deleted tweet) —
    direct ironic counterpoint to the 2018 post's mention of Twitter making
    blog posts look "out of fashion".
- **Internet Archive — "Gone but Not Forgotten: Recovering the Dead Web"** —
  [Internet Archive Blogs](https://blog.archive.org/2026/04/23/gone-but-not-forgotten-recovering-the-dead-web/)
  (Sawood Alam; April 23, 2026). Primary follow-up checking Pew's 5.4 million
  unique URLs against the Wayback Machine:
  - Rescued roughly **16%** of the full dataset (more than half of the dead
    URLs), cutting truly vanished URLs from **roughly 1 in 4** down to
    **1 in 10**.
  - Notes that HTTP 200 soft-404s are *not* even caught by status-code checks —
    the exact failure mode we just caught on `/tags/finland` in this repo.

## Yardstick candidates

- **Psion Series 5 (1997):** 18 MHz ARM CPU, 4–16 MB RAM, 640×240 16-greyscale
  screen, powered by two AA batteries — [Wikipedia](https://en.wikipedia.org/wiki/Psion_Series_5).
- **Web decay over a decade:** 38% of 2013 webpages gone ten years later, and
  nearly 1 in 5 tweets vanishing within three months — [Pew Research Center](https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/)
  (May 2024).
- **Wayback Machine rescue rate:** drops truly vanished pages in Pew's 5.4M-URL
  dataset from roughly 1 in 4 down to 1 in 10 — [Internet Archive](https://blog.archive.org/2026/04/23/gone-but-not-forgotten-recovering-the-dead-web/)
  (April 2026).
- **This post's own link audit:** 2 of 2 external Wikipedia links survived eight
  years untouched; 8 of 8 internal links broke when the blog switched engines
  and URL schemes (7 restored now that the Tier 1 dependencies are published;
  1 Tier 4 post still sits in drafts).

## Disagreements and caveats

- Pew's 25% / 38% figures are deliberately conservative (counting only 9 hard
  HTTP/DNS error codes, excluding soft-404s and content drift). Other studies
  cited by the Internet Archive (ODU 2024, Ahrefs 2024) report higher raw rot
  rates on different samples; Pew is the cleanest, most widely cited baseline.
- Do not fabricate any personal events between 2018 and 2026 for the 2026
  framing section; keep the update grounded strictly in what is observable in
  the blog itself (the 2018 excavation sitting in drafts, the engine/URL
  migration breaking all 8 internal links, and the 2026 reopening of the
  archive).

## Personal-evidence asks for the author

1. **Publishing order vs. unlinked targets:** Four legacy targets
   (`Imagination`, `Psychopaths at work`, `comparison of Java and LISP`, and
   the `Finland` tag via `There are no geniuses`) are still `draft: true`.
   Do you prefer publishing `digital-archeology` now with those four unlinked
   (relinking each as it goes live), or holding publication until the Tier 1
   dependencies (`imagination`, `psychopaths-next-door`, `there-are-no-geniuses`)
   are published?
2. **Optional personal detail in the 2026 coda:** The 2026 section sticks
   strictly to the observable blog archeology (no invented biography). If you
   want to add a line about what happened to your paper journals after 2018 —
   or name the 1998 song you and your son looked up — drop it in before
   publishing.
3. **Minor voice judgment calls:** Kept `"when I had my son's present age"` and
   `"journalling"` as original voice; flag if you'd rather tighten either.

## Open questions

- None blocking publication. All 10 existing links and 2 new 2026 sources are
  verified.

## Handoff summary (fill last)

- **Thesis the evidence supports:** Even a personal post about rescuing old
  writing needs rescuing eight years later — external Wikipedia links outlived
  all 8 of the post's own internal links when the blog changed engines, while
  broader studies show a quarter of the web (and nearly a fifth of tweets within
  months) disappearing unless someone keeps plain-text files and comes back with
  a shovel.
- **Best facts (with links):**
  - 25% of webpages from 2013–2023 and 38% of webpages from 2013 were gone by
    October 2023, and nearly 1 in 5 tweets vanished within three months —
    [Pew Research Center](https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/)
    (May 2024).
  - The Wayback Machine rescued more than half of the dead URLs in Pew's 5.4M
    sample, dropping vanished pages from ~1 in 4 to ~1 in 10 —
    [Internet Archive](https://blog.archive.org/2026/04/23/gone-but-not-forgotten-recovering-the-dead-web/)
    (April 2026).
  - Both original Wikipedia links (`Psion_Series_5`, `EPOC_(operating_system)`)
    are HTTP 200 canonical and unchanged; all 8 legacy internal links broke on
    the Bun rewrite (`../../archives` → `/posts`, date-prefixed slugs →
    unprefixed slugs, 3 draft posts → 404, `/tags/finland` → soft-404).
- **Yardstick candidates:** 38% decade decay / 1-in-5 tweets gone in months /
  8-of-8 internal links vs. 2-of-2 Wikipedia links.
- **Still missing:** Author decision on publish-now (4 unlinked) vs.
  hold-for-dependencies, plus optional personal detail on post-2018 journals.
