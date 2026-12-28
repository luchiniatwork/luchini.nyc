# Draft Blog Posts — Consolidated Catalog

Master inventory of every unpublished post in `resources/templates/md/posts/` (`draft: true`) and every imported post outline in `docs/outlines/`, consolidated as of 2026-12-12.

## Current Snapshot

- **Published (18):**
  - `2026-12-10-your-brain-is-still-vibrating.md`
  - `2026-09-25-the-agent-that-decided-my-engineer-was-a-bot.md`
  - `2018-03-07-12-things-i-learned-evangelizing-clojure-at-work.md` (updated 2026-12-11)
  - `2018-03-04-digital-archeology.md` (updated 2026-12-11)
  - `2010-06-16-the-unhealthy-love-for-multitasking.md` (updated 2026-12-11)
  - `2009-11-24-delegation-should-be-a-sign-of-trust.md` (updated 2026-12-11)
  - `2009-10-09-disconnect-urgency-from-importance.md` (updated 2026-09-18)
  - `2009-07-06-creative-survival.md` (updated 2026-12-11)
  - `2009-05-20-west-meets-east-why-does-my-redbull-taste-like-tea.md` (updated 2026-09-18)
  - `2008-11-16-planning-is-a-guessing-game.md` (updated 2026-12-11)
  - `2008-11-08-psychopaths-next-door.md` (updated 2026-12-11)
  - `2008-10-10-there-are-no-geniuses.md` (updated 2026-12-11)
  - `2008-05-06-are-you-part-of-a-cargo-cult.md` (updated 2026-09-18)
  - `2008-04-10-start-believing-the-unbelievable.md` (updated 2026-12-11)
  - `2008-02-20-the-art-of-decision-making.md` (updated 2026-12-11)
  - `2008-01-10-timeboxing-requires-brave-mentality-and-guts.md` (updated 2026-12-11)
  - `2007-11-09-the-email-to-everybody.md` (updated 2026-12-11)
  - `2007-08-03-imagination.md` (updated 2026-12-11)
- **Scheduled (6):**
  - `2026-12-14-everybody-is-a-manager-now.md`
  - `2026-12-17-we-dont-have-a-word-for-what-models-are.md`
  - `2026-12-21-mcp-first-the-agent-is-just-another-device.md`
  - `2026-12-23-social-capital-sacrifice.md`
  - `2026-12-25-adversarial-agents-are-our-product.md`
  - `2026-12-28-celebrate-but-capture.md`
- **Scheduled test fixture (1):** `2099-01-01-scheduled-test-fixture.md`
- **New Post Outlines (5):** 4 imported from Notion (*Tiago’s Scratchpad*) into `docs/outlines/` on 2026-12-12, plus 1 drafted from internal team sessions on 2026-12-15 (cataloged below).
- **Legacy Drafts (30):** cataloged below across five tiers.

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

## New Post Outlines (5)

Unpublished 2026 outlines — 4 imported from [Tiago’s Scratchpad](https://app.notion.com/p/Tiago-s-Scratchpad-1749f52e6e7b80d9896bf34f291a1e40) in Notion plus 1 added from internal engineering discussions into `docs/outlines/`. *(Seven outlines from that scratchpad are already scheduled or published: "The Agent That Decided My Engineer Was a Bot" is published as `resources/templates/md/posts/2026-09-25-the-agent-that-decided-my-engineer-was-a-bot.md`, "Everybody Is a Manager Now" is published as `resources/templates/md/posts/2026-12-14-everybody-is-a-manager-now.md`, "We Don't Have a Word for What Models Are" is published as `resources/templates/md/posts/2026-12-17-we-dont-have-a-word-for-what-models-are.md`, "MCP-first: the agent is just another device" is published as `resources/templates/md/posts/2026-12-21-mcp-first-the-agent-is-just-another-device.md`, "Social capital sacrifice" is published as `resources/templates/md/posts/2026-12-23-social-capital-sacrifice.md`, "Adversarial agents are our product" is scheduled for `2026-12-25` as `resources/templates/md/posts/2026-12-25-adversarial-agents-are-our-product.md`, and "Celebrate, but capture" is scheduled for `2026-12-28` as `resources/templates/md/posts/2026-12-28-celebrate-but-capture.md`.)*

### NextView Panel Series — Ranked by Priority (5 remaining, including Part 2 split)

Derived from the NextView Founder Roundtable *"Technical Leadership in the AI Era"*. Standing rule: **no scale metric without a unit and a cost attached.**

| Priority | Outline | Target | Status / Gate | Thesis |
| :---: | --- | --- | --- | --- |
| 4b | *(Split from [`celebrate-but-capture.md`](outlines/celebrate-but-capture.md))* | ~1,100–1,300w | Draft staged · Planned `2027-02-08` | Security and graduation half of bottom-up AI prototyping: shadow AI breach costs ($670K/breach), proactive paved roads (platform foundations + automated PII checkers), and reactive graduation (turning a rogue cookie-stealing tool into an MCP server's spec and eval). *(Draft in `resources/templates/md/posts/2027-02-08-pave-the-road-or-graduate-the-rogue-tool.md`, `draft: true`.)* |
| 5 | [`docs/outlines/babysitting-agents-is-the-new-manual-testing.md`](outlines/babysitting-agents-is-the-new-manual-testing.md) | 1,200–1,600w | Draft staged · Planned `2027-01-14` (review `2027-01-11`) | Persona-driven post-deploy smoke agents work, and babysitting them quietly reintroduces the manual QA they replaced. *(Draft in `resources/templates/md/posts/2027-01-14-babysitting-agents-is-the-new-manual-testing.md`, `draft: true`.)* |
| 6 | [`docs/outlines/we-converted-attorneys-into-pms.md`](outlines/we-converted-attorneys-into-pms.md) | 1,800–2,200w | ⛔ Gated · Draft staged · Planned `2027-01-18` (review `2027-01-14`) | Ambiguity resolution is the scarce human function in an AI-native org; locating it in domain experts (litigators) instead of designers. *(Gated on resolution story & internal alignment; draft in `resources/templates/md/posts/2027-01-18-we-converted-attorneys-into-pms.md`, `draft: true`.)* |
| 7 | [`docs/outlines/what-our-inference-bill-actually-looks-like.md`](outlines/what-our-inference-bill-actually-looks-like.md) | 1,500–2,000w | ⛔ Gated · Draft staged · Planned `2027-01-21` (review `2027-01-18`) | Radical transparency on inference economics — tokens per case, cost per case, margin reality, and inference-as-COGS. *(Gated on finance/board disclosure clearance; draft in `resources/templates/md/posts/2027-01-21-what-our-inference-bill-actually-looks-like.md`, `draft: true`.)* |
| 8 | [`docs/outlines/sell-me-your-harness.md`](outlines/sell-me-your-harness.md) | 1,000–1,400w | Optional · No blockers | The 2026 hiring bar for every role: bring a personalized AI setup, know where it breaks, and teach the team something. |

### Standalone 2026 Outlines (1)

| Outline | Words (outline) | Origin | Thesis |
| --- | ---: | --- | --- |
| [`docs/outlines/mcp-first-was-only-step-one.md`](outlines/mcp-first-was-only-step-one.md) | ~820 | Dec 2026 *AI Sharing is Caring* (companion to *MCP-First*) | *Agent-friendly* bolts tools onto a human app; *agent-first* is the discipline of architecting everything assuming an agent (driving another agent, driving another agent — "turtles all the way down") is in the driver's seat from day one. *(Draft in `resources/templates/md/posts/2027-01-11-mcp-first-was-only-step-one.md`, `draft: true`, planned review `2027-01-11`.)* |

---

## Tier 1 — Strong 2026 Refresh Candidates (0)

Complete 2007–2010 posts with strong hooks and timeless theses that map naturally onto 2026 tech, AI, and engineering leadership (same mold as the Sept 2026 batch of 3).

All Tier 1 candidates have been published or retired.

---

## Tier 2 — Complete 2018 Posts (0)

All Tier 2 drafts have been published.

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
