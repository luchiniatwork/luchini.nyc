# Research: 12 things I learned evangelizing Clojure at work

- Planned post: `2018-03-07-12-things-i-learned-evangelizing-clojure-at-work`
- Archetype guess: List (with a 2026 retrospective AI-era section)
- Status: handed off
- Started: 2026-12-11

Research and link-verification dossier for preparing the 2018 Clojure draft for
publication with a 2026 AI-era take. Every URL below was fetched and read on
2026-12-11 (with bot-wall notes where applicable).

## Research questions

1. Are all 7 external references (8 URLs) from the 2018 draft still live, and
   which ones need updated canonical URLs or archives?
2. When was Atom sunsetted, and what is the official primary source?
3. What does 2025–2026 empirical research say about engineering organizations
   adopting AI and agentic coding workflows — specifically around tooling
   standardization, governance/community, power-user divides, feedback-loop
   training, paradigm/foundational learning, and stacking too many changes at
   once?
4. What concrete, verifiable numbers serve as strong yardsticks for the 2026
   AI-era section without drifting into hype?

## Findings

### Verification of original 2018 links

1. **Didier's blog post** —
   `http://www.rubberducking.com/2018/03/my-observations-from-evangelizing.html`
   → **Live.** Redirects cleanly to HTTPS:
   [https://www.rubberducking.com/2018/03/my-observations-from-evangelizing.html](https://www.rubberducking.com/2018/03/my-observations-from-evangelizing.html)
   (HTTP 200). Title: *"My observations from evangelizing Clojure at work for
   the last year."* Safe to upgrade to `https://`.
2. **Cursive IDE** —
   [https://cursive-ide.com/](https://cursive-ide.com/)
   → **Live** (HTTP 200). Still actively positioned as the IntelliJ-based IDE
   for Clojure(Script).
3. **Parinfer** —
   [https://shaunlebron.github.io/parinfer/](https://shaunlebron.github.io/parinfer/)
   → **Live** (HTTP 200). Shaun LeBron's interactive Parinfer site still works.
4. **Reloaded Workflow** —
   `http://thinkrelevance.com/blog/2013/06/04/clojure-workflow-reloaded`
   → **Moved (legacy HTTP redirect).** Redirects to
   [https://www.cognitect.com/blog/2013/06/04/clojure-workflow-reloaded](https://www.cognitect.com/blog/2013/06/04/clojure-workflow-reloaded)
   (HTTP 200, published June 4, 2013). Update the link to the canonical HTTPS
   Cognitect URL. Note: the author byline on Cognitect's site now reads
   Alessandra Sierra (the post was originally published under Stuart Sierra;
   the Component repo still lives at `github.com/stuartsierra/component`).
5. **Component & mount** —
   [https://github.com/stuartsierra/component](https://github.com/stuartsierra/component)
   and [https://github.com/tolitius/mount](https://github.com/tolitius/mount)
   → **Both live** (HTTP 200).
6. **Chris Houser's REPL workflow tweet** —
   [https://twitter.com/chrishouser/status/971540956724908032](https://twitter.com/chrishouser/status/971540956724908032)
   → **Live (bot-walled to automated HTML fetchers, HTTP 403 on full scrape;
   HTTP 200 on HEAD and verified via `api.fxtwitter.com` HTTP 200).** Posted
   March 8, 2018 (00:19 UTC) by Chris Houser (`@chrishouser`, co-author of
   *The Joy of Clojure*). Exact text is an ASCII diagram of the REPL feedback
   loop:
   ```text
   read ← type
      ↓          ↑
   eval      think
      ↓          ↑
   print → read
   ```
   Wayback Machine backup also exists at
   [web.archive.org/web/20220422170258/...](https://web.archive.org/web/20220422170258/https://twitter.com/chrishouser/status/971540956724908032).
   Keeping the original link works in human browsers (redirecting to `x.com`),
   though see Open Questions below on `twitter.com` vs `x.com` vs Wayback.
7. **Om Next Quick Start** —
   [https://github.com/omcljs/om/wiki/Quick-Start-%28om.next%29](https://github.com/omcljs/om/wiki/Quick-Start-%28om.next%29)
   → **Live** (HTTP 200). Still opens with the banner *"DO NOT EDIT THIS PAGE:
   This page is under heavy active development."*

### Atom editor sunset (2022)

- GitHub announced on June 8, 2022 that it would archive Atom and all projects
  under the Atom organization, with the official sunset taking place on
  **December 15, 2022**, to focus on Visual Studio Code and GitHub Codespaces —
  [Sunsetting Atom](https://blog.github.com/news-insights/product-news/sunsetting-atom/)
  (The GitHub Blog, Jun 8, 2022; updated Jan 30, 2023).

### 2025–2026 AI & agentic coding adoption in engineering organizations

#### Organizational amplification, tooling, and governance

- **DORA 2025 State of AI-assisted Software Development** (survey of nearly
  5,000 technology professionals globally + 100+ hours of qualitative interviews):
  AI adoption among software professionals reached **90%** (up 14% year over
  year), with a median of **2 hours per day** spent working with AI and over
  80% reporting individual productivity gains — yet **30%** trust AI outputs
  "a little" (23%) or "not at all" (7%) —
  [Google Cloud / DORA 2025 summary](https://blog.google/innovation-and-ai/technology/developers-tools/dora-report-2025/)
  (Sep 23, 2025) and [DORA 2025 report page](https://dora.dev/research/2025/dora-report/).
- DORA's core thesis: **AI is an amplifier ("a mirror and a multiplier")**. It
  magnifies the strengths of cohesive organizations and the dysfunctions of
  fragmented ones; higher AI adoption correlates with both higher delivery
  throughput *and* higher delivery instability —
  [DORA 2025 report](https://dora.dev/research/2025/dora-report/),
  [DORA: Balancing AI tensions](https://dora.dev/insights/balancing-ai-tensions/)
  (Mar 10, 2026).
- **DORA AI Capabilities Model** identifies seven organizational levers that
  amplify AI's benefits, starting with #1: a **clear and communicated AI
  stance** (explicitly naming permitted tools and supporting experimentation to
  create psychological safety), alongside **working in small batches**, **strong
  version control**, **AI-accessible internal data**, and **quality internal
  platforms** —
  [Introducing DORA's inaugural AI Capabilities Model](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model)
  (Google Cloud Blog, Sep 23, 2025).
- **Stack Overflow 2026 Annual Developer Survey** (30,000+ respondents across
  169 countries): **only 24%** of developers say their organization publishes
  approved AI tools or an official AI policy/guidance, while **30%** say AI use
  at work is optional and left entirely to the individual —
  [Stack Overflow 2026 Developer Survey press release](https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional)
  (Oct 6, 2026).

#### The "cool kids" / power-user divide

- In the **Stack Overflow 2026 Developer Survey**, **66%** use coding
  assistants or agents (73% of users daily), and **31% of daily AI users spend
  four or more hours a day** with AI — while **17.2%** do not use AI tools at
  all, and among developers who avoid AI, fear of **losing skills (17%)** is
  the top stated reason, ahead of ethics (15%) and privacy/security (13%) —
  [Stack Overflow 2026 AI results](https://survey.stackoverflow.co/2026/ai) and
  [press release](https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional)
  (Oct 6, 2026).

#### Tool sprawl, feedback loops, and the "verification tax"

- **DORA's qualitative study of 1,110 Google software engineers** (Q3 2025
  responses, published March 10, 2026) highlights three tensions that mirror
  the 2018 Clojure lessons directly —
  [DORA: Balancing AI tensions](https://dora.dev/insights/balancing-ai-tensions/)
  (Mar 10, 2026):
  1. **Tool sprawl:** disconnected AI tools create decision-making toil that
     breaks developer flow (*"It's hard to know which AI tool to use for a
     given task and whether the AI will be able to complete the task..."*).
  2. **The verification tax:** time saved generating code is frequently
     re-spent auditing it, shifting cognitive load onto code reviewers. DORA's
     remedy is explicitly feedback-loop discipline: small batches, automated
     tests, and shifting verification back to the author during writing.
  3. **The expertise paradox:** lowering entry barriers risks bypassing the
     "productive struggle" needed for real understanding, leaving developers in
     *"the blind leading the blind"* when they use AI in domains they do not
     yet understand.
- **Stack Overflow 2026** confirms conditional trust anchored in verification:
  **48%** of developers trust AI only when they can easily validate its
  answers, and just **6.6%** trust it for important work decisions. Usage is
  highest in familiar code (**69%**) and debugging/refactoring (**64%**), and
  drops in unfamiliar areas (**56%**) —
  [Stack Overflow 2026 AI results](https://survey.stackoverflow.co/2026/ai) and
  [press release](https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional)
  (Oct 6, 2026).

#### Paradigm shift vs. prompt tricks & the learning curve

- **METR Randomized Controlled Trial** (July 10, 2025): 16 experienced
  open-source developers across 246 real tasks in mature (1M+ LOC) repositories
  took **19% longer** when allowed to use early-2025 AI tools (mostly Cursor
  Pro with Claude 3.5/3.7 Sonnet) — even though they expected a 24% speedup
  beforehand and *still believed* afterward they had been 20% faster —
  [METR Early-2025 Study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
  (Jul 10, 2025; arXiv:2507.09089).
- **METR Follow-up Update** (February 24, 2026): as models and agentic
  workflows (Claude Code, Codex) matured across late 2025 / early 2026, raw
  estimates shifted toward speedup (-18% time for returning devs, -4% for new
  devs across 57 developers / 800+ tasks), though selection bias became severe
  because **30% to 50%** of developers refused to submit tasks they no longer
  wanted to do without AI. One developer compared going back to *"trying to
  get across the city walking when all of a sudden I was more used to taking an
  Uber"* —
  [METR Experiment Design Update](https://metr.org/blog/2026-02-24-uplift-update/)
  (Feb 24, 2026).
- **Anthropic's 2026 Agentic Coding Trends Report** (Societal Impacts team
  research): developers use AI in roughly **60% of their work**, yet report
  being able to **"fully delegate" only 0–20% of tasks**. The shift is from
  writing code to supervising, architecting, and validating agents —
  [Eight trends defining how software gets built in 2026](https://claude.com/resources/articles/eight-trends-defining-how-software-gets-built-in-2026)
  (Anthropic / Claude, 2026).

## Yardstick candidates

- **90% individual adoption vs. 24% official organizational guidance** — nine
  out of ten developers already use AI at work (DORA 2025), yet fewer than one
  in four organizations publish approved tools or official guidance (Stack
  Overflow 2026): the 2026 version of letting everyone wrestle with bare Atom
  alone.
- **31% of daily AI users spending 4+ hours a day** (half a workday) vs.
  **17.2% not using AI at all** (Stack Overflow 2026) — the exact shape of the
  new "cool kids" gap inside engineering teams.
- **19% slower while feeling 20% faster** (METR, July 2025) — why handing
  people a new tool without changing the workflow can fool even seasoned
  engineers.
- **60% of work touched by AI, 0–20% fully delegable** (Anthropic, 2026) —
  concrete proof that agentic coding is an interactive loop (like the REPL),
  not fire-and-forget magic.

## Disagreements and caveats

- **METR 2025 vs. 2026:** Never cite the 19% slowdown as if it were the final
  word on 2026 coding agents; METR itself explicitly noted in July 2025 that it
  measured early-2025 tools on mature codebases and in February 2026 that
  later-generation agentic tools appear to be reversing the sign (even if
  selection bias muddies the exact magnitude). Using METR cleanly means framing
  it as what happens when you bolt AI onto an unchanged workflow (or early
  adoption without workflow retraining), not claiming AI never speeds people up.
- **Anthropic's 2026 report** is vendor-published; its customer case studies
  (Rakuten, TELUS, Zapier) are marketing-adjacent and should be skipped in
  favor of the sobering Societal Impacts finding (60% usage vs. 0–20% full
  delegation), which runs *against* vendor hype.
- **Stuart Sierra / Alessandra Sierra:** The 2018 draft refers to "Stuart
  Sierra's Components" (and the GitHub repo is still `stuartsierra/component`),
  while the Cognitect blog now carries the byline Alessandra Sierra. Flag in
  editorial notes for Tiago whether to keep the 2018 historical phrasing or
  update the reference.

## Personal-evidence asks for the author

- Resolved 2026-12-11 by Tiago:
  - Keep the 2026 section grounded in 2018 parallels + industry research (no personal 2025–2026 team anecdote).
  - Update Chris Houser's tweet link to `https://x.com/chrishouser/status/971540956724908032`.
  - Keep "Stuart Sierra's Components" and `https://github.com/stuartsierra/component`.
  - Add `"management"` and `"software"` to frontmatter `tags`.
  - Trim overall length, tightening the 2026 section more aggressively.

## Open questions

- None blocking drafting.

## Handoff summary (fill last)

- **Thesis the evidence supports:** Nearly nine years later, the 2018 Clojure
  adoption playbook turns out not to be about Clojure at all — it is a field
  manual for adopting any paradigm-shifting engineering tool, and every single
  win and mistake is repeating almost verbatim in 2026 as engineering
  organizations adopt AI and agentic coding workflows.
- **Best facts (3–5, with links):**
  1. DORA 2025: 90% of developers use AI at work, yet AI acts as an amplifier
     ("mirror and multiplier") — magnifying cohesive teams and exposing
     fragmented ones ([DORA 2025](https://dora.dev/research/2025/dora-report/),
     [Google Blog](https://blog.google/innovation-and-ai/technology/developers-tools/dora-report-2025/)).
  2. Stack Overflow 2026: only 24% of developers say their organization
     publishes approved tools or an official AI policy; 31% of daily AI users
     spend 4+ hours/day while 17.2% don't use AI at all; 48% trust AI only when
     they can easily validate its output
     ([Stack Overflow 2026 AI](https://survey.stackoverflow.co/2026/ai),
     [press release](https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional)).
  3. DORA March 2026 qualitative study of 1,110 Google engineers: names "tool
     sprawl", the "verification tax", and the "expertise paradox" (*"the blind
     leading the blind"* in unfamiliar domains)
     ([DORA: Balancing AI tensions](https://dora.dev/insights/balancing-ai-tensions/)).
  4. METR RCT (Jul 2025) & follow-up (Feb 2026): experienced developers on
     early-2025 tools were 19% slower while *feeling* 20% faster; by 2026, once
     agentic workflows clicked, 30–50% refused to go back on AI-suited tasks
     ([METR 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/),
     [METR 2026](https://metr.org/blog/2026-02-24-uplift-update/)).
  5. Anthropic 2026 Societal Impacts research: developers use AI in ~60% of
     their work, but can "fully delegate" only 0–20% of tasks — making the
     interactive verification loop the real skill
     ([Anthropic 2026](https://claude.com/resources/articles/eight-trends-defining-how-software-gets-built-in-2026)).
- **Yardstick candidates:** 90% individual adoption vs. 24% official guidance;
  31% at 4+ hours/day vs. 17.2% non-users; 19% slower while feeling 20% faster;
  60% touched vs. 0–20% fully delegable.
- **Still missing:** Optional personal 2025–2026 team anecdote from Tiago (left
  as an ask — no invented biography).

## Fixes applied 2026-12-11

- Frontmatter: fixed title typo (`"12 thing I learned..."` → `"12 things I learned..."`), added `updated: 2026-12-11`, added `"management"` and `"software"` tags (`["technology", "clojure", "management", "software"]`), flipped `draft: false`.
- Added one-line italic editor's note noting Atom's December 2022 sunset (linked to the official GitHub Blog post) and framing the December 2026 AI-era update.
- Updated links: `rubberducking.com` (`http://` → `https://`), `thinkrelevance.com` Reloaded Workflow post → `https://www.cognitect.com/blog/2013/06/04/clojure-workflow-reloaded`, and Chris Houser's tweet → `https://x.com/chrishouser/status/971540956724908032`. Kept "Stuart Sierra's Components" and `github.com/stuartsierra/component`.
- Copy-edited and tightened the 2018 prose lightly while preserving Tiago's voice and examples.
- Added a tight `## What still holds in the AI era` section grounded in verified 2025–2026 primary research, plus a closing bridge in `## Final words`.
