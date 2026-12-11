# Draft Blog Posts — Consolidated Catalog

Master inventory of every unpublished post in `resources/templates/md/posts/` (`draft: true`), consolidated as of 2026-12-11.

## Current Snapshot

- **Published (5):**
  - `2026-12-10-your-brain-is-still-vibrating.md`
  - `2026-09-25-the-agent-that-decided-my-engineer-was-a-bot.md`
  - `2009-10-09-disconnect-urgency-from-importance.md` (updated 2026-09-18)
  - `2009-05-20-west-meets-east-why-does-my-redbull-taste-like-tea.md` (updated 2026-09-18)
  - `2008-05-06-are-you-part-of-a-cargo-cult.md` (updated 2026-09-18)
- **Scheduled test fixture (1):** `2099-01-01-scheduled-test-fixture.md`
- **Drafts (43):** cataloged below across five tiers.

### Consolidation Actions Completed (2026-12-11)

- Imported the 3 orphaned 2018 drafts (and 5 PNG diagrams) from `origin/posts-in-progress` onto `main` as YAML `draft: true`:
  - `2018-03-05-how-to-avoid-headaches-when-integrating-service-providers-and-consumers.md` (+ 5 diagrams)
  - `2018-03-21-language-comparison.md`
  - `2018-04-05-georgia-death-race-2018-recap.md`
- Removed superseded duplicate `2018-03-05-testing-the-data-layer-of-applications.md` (its earlier 687-word outline was folded into and expanded by `2018-03-05-how-to-avoid-headaches-when-integrating-service-providers-and-consumers.md`).
- Retired superseded duplicate `2009-12-14-key-to-success-in-china.md` (all 9 paragraphs overlapped verbatim or near-verbatim with the published `2009-05-20-west-meets-east-why-does-my-redbull-taste-like-tea.md`, with no unique ideas lost).
- Fixed the `planning-is-a-guessing-game` slug collision by renaming `2007-08-11-planning-is-a-guessing-game.md` (*"Whose side are IT managers?"*) to `2007-08-11-whose-side-are-it-managers.md` (matching the existing cross-link in `2007-08-13-custom-code-the-source-of-all-evil.md`).
- Verified all 49 post files parse cleanly with zero slug collisions, zero date/filename mismatches, and zero broken local image links.

### Workflow When Picking One Up

1. Research first (if adding 2026 updates or verifying facts): `.agents/skills/luchini-writing-research/SKILL.md` → `docs/research/YYYY-MM-DD-slug.md`.
2. Edit/update in voice: `.agents/skills/luchini-writing-style/SKILL.md` + `docs/writing-style/`.
3. Follow the repost convention for 2007–2018 posts (keep original date/filename/title, add `updated: YYYY-MM-DD`, italic editor's note, preserve original prose, add modern section at the end).
4. Flip `draft: false` (or schedule with a future date), update `tests/blog.spec.ts` when publishing live, and remove the post from this catalog.

---

## Tier 1 — Strong 2026 Refresh Candidates (11)

Complete 2007–2010 posts with strong hooks and timeless theses that map naturally onto 2026 tech, AI, and engineering leadership (same mold as the Sept 2026 batch of 3).

| File | Words | Tags | Notes / 2026 Angle |
| --- | ---: | --- | --- |
| `2010-06-16-the-unhealthy-love-for-multitasking.md` | ~465 | `management`, `life` | Natural companion to *Your brain is still vibrating* (multitasking → parallel agent orchestration). |
| `2009-11-24-delegation-should-be-a-sign-of-trust.md` | ~390 | `management`, `business` | Direct follow-up to published *Disconnect urgency from importance*. Fix legacy relative link `[1]: ../../posts/2009-10-09-disconnect-urgency-from-importance/` → `/posts/disconnect-urgency-from-importance`. |
| `2008-04-10-start-believing-the-unbelievable.md` | ~709 | `management`, `life` | Rick Cavallaro downwind-faster-than-the-wind story; strong hook + concrete yardstick; great 2026 epilogue (Blackbird physics bet & vindication). |
| `2008-11-08-psychopaths-next-door.md` | ~674 | `management`, `life` | Corporate psychopathy; strong hook, needs fresh citation/stats verification. |
| `2007-11-09-the-email-to-everybody.md` | ~432 | `management`, `life` | Coins the "black hole" syndrome; maps directly to Slack/Teams/AI notification overload. |
| `2008-02-20-the-art-of-decision-making.md` | ~605 | `management`, `life` | Hesitation vs. timely decisions; pairs well with fast-moving teams & AI-assisted decisions. |
| `2008-01-10-timeboxing-requires-brave-mentality-and-guts.md` | ~534 | `management` | Magazine/newspaper deadline analogy for cutting scope and shipping. |
| `2008-11-16-planning-is-a-guessing-game.md` | ~536 | `management`, `life` | Planning vs. adapting under uncertainty. |
| `2007-08-03-imagination.md` | ~590 | `technology`, `life` | NetHack vs. photorealistic 3D graphics (2 local images); strong AI-generated-media / imagination angle. |
| `2009-07-06-creative-survival.md` | ~488 | `management`, `business` | Resourcefulness under constraints (Brazil / creative survival). |
| `2008-10-10-there-are-no-geniuses.md` | ~489 | `finland`, `life` | Continuous learning and Finland's education model. |

---

## Tier 2 — Complete 2018 Posts (2)

Structurally complete 2018 posts that mainly need light copy-editing, link checks, and an optional retrospective note before publishing.

| File | Words | Tags | Notes |
| --- | ---: | --- | --- |
| `2018-03-07-12-things-i-learned-evangelizing-clojure-at-work.md` | ~1,345 | `technology`, `clojure` | Complete long-form practitioner list. Fix title typo (`"12 thing"` → `"12 things"`). |
| `2018-03-04-digital-archeology.md` | ~574 | `technology`, `life` | Personal essay on recovering old writing/digital artifacts; charming meta-piece for the revitalized blog. |

---

## Tier 3 — Unfinished 2018 WIP Drafts (5)

Drafts with explicit `TBD:` markers, placeholders, or unfinished endings that need author input/finishing before publishing.

| File | Words | Tags | What's Missing |
| --- | ---: | --- | --- |
| `2018-08-10-delivering-software-is-an-ultra-marathon-not-a-series-of-dashes.md` | ~1,027 | `management`, `software`, `running` | Strong voice + signature running metaphor. 4 empty `##` sections + raw scratch notes at end; fix "Grady Brooch" → "Grady Booch". |
| `2018-04-05-georgia-death-race-2018-recap.md` | ~1,389 | `ultra running`, `running`, `trail running`, `race recap` | Imported from `origin/posts-in-progress`. Vivid narrative through mile 54 Tabata intervals; needs final ~20 miles / finish section, `Sean XXX` filled in, and copy-edit. |
| `2018-07-12-we-gotta-stop-calling-it-community.md` | ~614 | `open source` | Strong premise on open-source "community"; 6 `TBD:` sections to flesh out. |
| `2018-03-05-how-to-avoid-headaches-when-integrating-service-providers-and-consumers.md` | ~1,076 | `technology`, `clojure` | Imported from `origin/posts-in-progress` (+ 5 PNG diagrams); supersedes `testing-the-data-layer-of-applications.md`. Solid GraphQL/Umlaut first half; 4 `TBD:` sections on `clojure.spec` and proxying. |
| `2018-03-21-language-comparison.md` | ~429 | `technology`, `python`, `clojure`, `ocaml` | Imported from `origin/posts-in-progress`. Code snippets only (1M iterated `sin()` sum); missing benchmark timings and narrative conclusion. |

---

## Tier 4 — Secondary Legacy Pool (18)

Complete 2007–2009 management, leadership, and software craft posts. Solid archive material to curate opportunistically after Tiers 1–3.

| File | Words | Tags | Title |
| --- | ---: | --- | --- |
| `2007-05-10-scrum-everywhere.md` | ~620 | `management`, `life` | Scrum everywhere |
| `2007-07-27-falling-in-love-with-lisp.md` | ~788 | `technology`, `lisp` | Falling in love... with LISP |
| `2007-07-28-strategy-pattern-comparing-java-x-lisp.md` | ~1,820 | `technology`, `java`, `lisp` | Strategy Pattern: comparing Java vs. LISP |
| `2007-08-11-whose-side-are-it-managers.md` | ~277 | `technology`, `management` | Whose side are IT managers? *(renamed from `planning-is-a-guessing-game`)* |
| `2007-08-13-custom-code-the-source-of-all-evil.md` | ~390 | `technology`, `management` | Custom code - the source of all evil? *(links to `whose-side-are-it-managers`; update relative URL when publishing)* |
| `2007-09-11-getting-the-job-done.md` | ~600 | `technology` | Getting the job done |
| `2007-12-18-usability-really-matters.md` | ~302 | `usability`, `technology` | Usability really matters *(1 local image)* |
| `2008-03-13-no-one-said-it-would-be-easy-fixing-the-world.md` | ~588 | `management`, `life` | No one said it would be easy, fixing the world |
| `2008-06-02-why-everything-should-be-in-version-control.md` | ~339 | `technology` | Why everything should be in version control |
| `2008-08-13-agile-does-not-mean-chaotic.md` | ~505 | `management`, `technology` | Agile does not mean chaotic, so long as you don't lose product vision |
| `2008-09-10-are-you-married-to-your-company.md` | ~418 | `management`, `life` | Are you married to your company? |
| `2008-10-06-coping-with-change.md` | ~414 | `management`, `technology`, `life` | Coping with Change – keep pushing the barriers forward |
| `2009-01-13-what-the-force-of-proper-motivation-can-achieve.md` | ~475 | `management`, `life` | What the force of proper motivation can achieve? |
| `2009-02-23-how-to-tap-into-the-spring-of-motivation.md` | ~294 | `management`, `life` | How to tap into the spring of motivation? |
| `2009-06-12-leading-by-inspiration.md` | ~433 | `management` | Leading by inspiration |
| `2009-08-16-dare-to-think-differently.md` | ~348 | `management`, `business` | Dare to think differently |
| `2009-09-10-make-yourself-available.md` | ~338 | `management`, `business` | Make yourself available – The first step to being a better leader |
| `2009-09-21-hidden-simplicity.md` | ~429 | `technology` | Hidden simplicity |

---

## Tier 5 — Archive-Only / Dated Tech & Micro-Posts (7)

Time-capsule posts, obsolete 2007–2008 tutorials, and two photo captions. Fine to leave as `draft: true` indefinitely (or retire later).

| File | Words | Tags | Notes |
| --- | ---: | --- | --- |
| `2007-06-11-10-things-i-learned-after-a-long-ejb3-project.md` | ~994 | `technology`, `java` | EJB3 / JBoss 5 Beta era notes. |
| `2007-08-15-internet-tablet-what-is-the-point.md` | ~390 | `technology` | Nokia N800 review (1 local image) — fun pre-iPad time capsule. |
| `2007-10-17-flex-chart-high-low-and-dashed-lines.md` | ~576 | `technology`, `actionscript` | Adobe Flex / ActionScript charting workaround (3 local images). |
| `2008-08-31-extracting-mp3-from-youtube-videos.md` | ~193 | `technology` | 2008 Linux shell tip for extracting MP3s from YouTube. |
| `2009-08-15-district-9-in-china.md` | ~220 | `movies`, `china` | Short note on waiting for *District 9* in China. |
| `2009-06-17-gaming-with-children.md` | ~25 | `life`, `board games`, `humor` | One-liner photo post (1 local image). |
| `2009-12-17-nursery-gaming.md` | ~17 | `life`, `board games`, `humor` | One-liner photo post (1 local image). |
