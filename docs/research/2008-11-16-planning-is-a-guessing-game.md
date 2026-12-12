# Research: Planning for the future is a guessing game

- Planned post: `2008-11-16-planning-is-a-guessing-game`
- Archetype guess: Argument / Lesson (management series)
- Status: published
- Started: 2026-12-11

Deep validation dossier for the December 2026 republication of the `2008-11-16`
draft. Every URL listed below was fetched and read on 2026-12-11 (with exact
HTTP verification noted where relevant).

## Research questions

1. Did Jason Fried and David Heinemeier Hansson's "planning is guessing" quote
   originate on Signal vs. Noise before November 16, 2008, or later (2009
   Signal v. Noise / March 2010 *Rework*)? Is there a date mismatch like
   *Are you part of a cargo cult*?
2. Does the post's description of Scrum dominance and early Kanban
   experimentation match the real 2008–2010 software industry timeline?
3. What do primary empirical studies say about the planning fallacy, project
   overruns, and forecast-horizon decay (Kahneman & Tversky, Buehler et al.,
   Bent Flyvbjerg, Philip Tetlock)?
4. What primary evidence from 2025–2026 explains why multi-year — and even
   six-month — roadmaps expire rapidly in the AI era, and how coding agents
   and continuous shipping challenge Scrum's two-week iteration horizon?

## Findings

### Attribution and date mismatch: Fried & Heinemeier Hansson ("Planning is guessing")

- **Date mismatch confirmed.** The draft is dated `2008-11-16`, yet credits
  both "Jason Fried and David Heinemeir Hansson" (misspelling `Heinemeier`)
  for saying planning should be called guessing. Neither the joint book
  chapter nor the earliest 37signals blog post using that exact framing
  existed in November 2008:
  - **January 30, 2006 (earlier related idea, different phrasing):** Jason
    Fried wrote ["Product roadmaps are dangerous"](https://signalvnoise.com/archives2/product_roadmaps_are_dangerous)
    (Signal vs. Noise, Jan 30, 2006), arguing that "when you let a product
    roadmap guide you you let the past drive the future" and advising teams to
    "just look out a few weeks at a time." Notably, that 2006 post never uses
    the "planning is guessing" / "call plans guesses" coinage.
  - **May 5, 2009:** Matt Linderman posted ["The only plan is to learn as you
    go"](https://signalvnoise.com/posts/1707-the-only-plan-is-to-learn-as-you-go)
    (Signal v. Noise, May 5, 2009), opening with the draft text later used in
    *Rework*: *"Why don't we just call plans what they really are: guesses.
    Unless you're a fortune teller, long-term business planning is a fantasy."*
  - **July 14, 2009:** Jason Fried published ["Let's just call plans what they
    are: guesses"](https://signalvnoise.com/posts/1805-lets-just-call-plans-what-they-are-guesses)
    (Signal v. Noise, Jul 14, 2009): *"Replace 'plan' with 'guess' and take it
    easy. That's all plans really are anyway: guesses... 5 year plan? You mean
    5 year guess."*
  - **March 9, 2010:** Jason Fried and David Heinemeier Hansson jointly
    published [*Rework*](https://www.penguinrandomhouse.com/books/56502/rework-by-jason-fried-and-david-heinemeier-hansson/)
    (Crown Business / Random House, Mar 9, 2010), which popularized the
    chapter **"Planning is guessing"** under both authors' names.
- **Implication for the repost:** Because the draft cites *both* Jason Fried
  and David Heinemeier Hansson specifically for calling plans "guesses", the
  post — exactly like `2008-05-06-are-you-part-of-a-cargo-cult.md` — was
  likely first drafted in late 2008 and revised or finished around 2009–2010
  (or backdated when ported). Flag this transparently in the opening italic
  editor's note (Cargo-Cult style), fix `Heinemeir` → `Heinemeier`, and link
  the verified primary source ([Jason Fried's July 2009 Signal v. Noise post](https://signalvnoise.com/posts/1805-lets-just-call-plans-what-they-are-guesses)
  and/or [*Rework* at Penguin Random House](https://www.penguinrandomhouse.com/books/56502/rework-by-jason-fried-and-david-heinemeier-hansson/)).
- Later 37signals evolution (context): in 2019 Basecamp codified their
  no-backlog, anti-roadmap process in Ryan Singer's *Shape Up*
  (["The Betting Table"](https://basecamp.com/shapeup/2.2-chapter-08)),
  explicitly calling upcoming six-week commitments "bets" rather than plans.

### Scrum and Kanban adoption context (2008–2010)

- **Scrum was already dominant in Agile by 2008–2010:**
  - VersionOne's 3rd Annual State of Agile survey (2,319 respondents across 80
    countries) reported Scrum as the most widely used Agile methodology, with
    86% using iteration planning and 93% citing "enhanced ability to manage
    changing priorities" as the top benefit —
    [InfoQ coverage](https://www.infoq.com/news/2008/09/state-of-agile-results/)
    (Sep 8, 2008).
  - By VersionOne's 5th Annual State of Agile survey (4,694 respondents),
    Scrum alone stood at 58% of respondents, plus 18% using a Scrum/XP hybrid
    — [SD Times coverage](https://sdtimes.com/agile/versionone-survey-finds-agile-knowledge-and-use-on-the-rise/)
    (Nov 17, 2010).
- **Kanban for software was genuinely nascent in 2008–2010:**
  - David J. Anderson implemented the first software Kanban board at Corbis in
    late 2006 / early 2007 and presented it in an open-space session to ~25
    people at Agile 2007 (Aug 2007), which birthed the `kanbandev` Yahoo group
    — [David J. Anderson, "A Brief History of Kanban for Knowledge Work"](https://djaa.com/brief-history-kanban-knowledge-work/).
  - Corey Ladas presented applying Kanban to Scrum teams ("Scrumban") at Agile
    2008 (Aug 2008) and published *Scrumban* in Jan 2009; the first Lean
    Kanban conference took place in Miami in May 2009; Anderson's landmark
    book *Kanban: Successful Evolutionary Change for Your Technology Business*
    was published in May 2010 — same source ([djaa.com](https://djaa.com/brief-history-kanban-knowledge-work/)).
  - Henrik Kniberg and Mattias Skarin published the widely read InfoQ minibook
    [*Kanban and Scrum - Making the Most of Both*](https://www.infoq.com/minibooks/kanban-scrum-minibook/)
    on Dec 21, 2009 (print 2010), explicitly comparing Scrum's timeboxed
    iterations against Kanban's continuous flow.
- **Takeaway:** Saying "some teams have started to experiment with Kanban"
  fits the 2008–2010 window accurately — and fits 2009–2010 even more
  naturally, reinforcing the Cargo-Cult-style `2008 → 2010` completion note.

### Planning fallacy, project overruns, and forecast decay

- **Coining of the planning fallacy (Kahneman & Tversky, 1979):** Daniel
  Kahneman and Amos Tversky introduced the term "planning fallacy" in
  *"Intuitive prediction: Biases and corrective procedures"*, *TIMS Studies in
  the Management Sciences*, Vol. 12 (1979), pp. 313–327 (originally a June
  1977 technical report, [DTIC ADA047747 on Internet Archive](https://archive.org/details/DTIC_ADA047747),
  listed on [Kahneman's Princeton publications page](https://kahneman.scholar.princeton.edu/publications)
  and reprinted in *Judgment under Uncertainty*, Cambridge University Press,
  1982). They diagnosed why planners get it wrong: we take the *inside view*
  (imagining a smooth, best-case narrative for our specific project) and
  neglect the *outside view* (distributional base rates of how similar
  projects actually turned out).
- **Empirical laboratory & field proof (Buehler, Griffin, & Ross, 1994):**
  In *"Exploring the 'Planning Fallacy': Why People Underestimate Their Task
  Completion Times"*, *Journal of Personality and Social Psychology*, Vol. 67,
  No. 3 (1994), pp. 366–381 — [MIT-hosted full PDF](https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366,_1994.pdf)
  (DOI `10.1037/0022-3514.67.3.366`, APA/DOI endpoint 403s automated fetchers,
  full PDF read directly from MIT):
  - **Study 1 (University of Waterloo honors theses, n = 37; 33 finished
    within two semesters, 4 still unfinished):** Students' "best estimate"
    averaged **33.9 days**, their worst-case estimate ("if everything went as
    poorly as it possibly could") averaged **48.6 days**, and their actual
    average completion time was **55.5 days** — worse than their own
    worst-case scenario. Only **29.7%** finished within their realistic
    estimate, and only **48.7%** finished even by their worst-case estimate.
  - **Study 2 (everyday 1-week tasks, n = 101):** Even for routine tasks
    students planned to complete within a week, they predicted 5.8 days
    (academic) and 5.0 days (non-academic) with ~70–74% confidence, and
    actually took **10.7 days** and **9.2 days**.
- **IT project black swans (Flyvbjerg & Budzier, 2011):** In ["Why Your IT
  Project May Be Riskier Than You Think"](https://hbr.org/2011/09/why-your-it-project-may-be-riskier-than-you-think)
  (*Harvard Business Review*, Sep 2011), Bent Flyvbjerg and Alexander Budzier
  analyzed **1,471 IT projects** (average cost $167 million). The average cost
  overrun was **27%**, but the distribution had a brutal fat tail: **one in
  six** projects was a "black swan" with an average **200% cost overrun** and
  nearly **70% schedule overrun**.
- **The 16,000-project base rate (Flyvbjerg & Gardner, 2023):** Drawing on
  Flyvbjerg's Oxford database of **more than 16,000 major projects** (bridges,
  dams, buildings, IT systems, Olympic Games, etc.), Flyvbjerg and Dan Gardner
  reported in ["How Frank Gehry Delivers On Time and On Budget"](https://hbr.org/2023/01/how-frank-gehry-delivers-on-time-and-on-budget)
  (*Harvard Business Review*, Jan–Feb 2023) and [*How Big Things Get Done*](https://www.penguinrandomhouse.com/books/672118/how-big-things-get-done-by-bent-flyvbjerg-and-dan-gardner/)
  (Crown Currency, Feb 7, 2023):
  - Only **8.5%** of major projects were delivered on time and on budget.
  - A mere **0.5%** were completed on time, on budget, *and* delivered the
    expected benefits — meaning **99.5%** failed to deliver as promised.
- **Forecast-horizon decay (Philip Tetlock):** Across decades of geopolitical
  forecasting tournaments (*Expert Political Judgment*, 2005; Good Judgment
  Project, 2011–2015), Philip Tetlock summarized the horizon cliff in
  ["A Short Course in Superforecasting"](https://www.edge.org/conversation/philip_tetlock-a-short-course-in-superforecasting)
  (Edge.org): *"it's very hard for political analysts to do appreciably better
  than chance when you move beyond about one year,"* and when experts express
  80–90% confidence, they are often right only 60–70% of the time. Even in
  domains far slower than software, prediction accuracy collapses past ~12
  months.

### Why roadmaps expire faster in the AI era — and pressure on the two-week sprint

- **AI agent task-completion horizons doubling every few months (METR,
  2025–2026):**
  - In March 2025, METR (Kwa et al., ["Measuring AI Ability to Complete Long
    Tasks"](https://arxiv.org/abs/2503.14499); [METR blog](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/))
    measured the length of software tasks AI agents can complete autonomously
    with 50% reliability (measured in human expert time) and found it had been
    doubling roughly every **7 months** since 2019 — reaching ~1 hour for
    Claude 3.7 Sonnet in early 2025.
  - In January 2026, METR's [Time Horizon 1.1 update](https://metr.org/blog/2026-01-29-time-horizon-1-1/)
    (Jan 29, 2026) found the post-2023 doubling time had tightened to **131
    days (~4.3 months)** (and ~89 days since 2024 on TH1.1).
  - By November 20, 2026, METR's [Q4 2026 capability update](https://metr.substack.com/p/2026-11-20-q4-2026-capability-update)
    reported that within a year of March 2025, public models had saturated the
    TH1.1 suite (which includes tasks up to 30 hours), and across the combined
    harder TH1.1 + TH2 suite, 50% time horizons were doubling roughly every
    **3.6 months**.
  - **Planning implication:** A 12-month software roadmap written in 2026 assumes
    a capability floor that will double roughly three times (about 8×) before
    the roadmap finishes; even a six-month roadmap spans nearly two doublings.
    The "view from the past" goes stale in quarters, not years.
- **Multi-year roadmaps and relocating rigor (Thoughtworks / Martin Fowler,
  Oct 2026):**
  - In ["Quality is speed: Where engineering discipline moves in the AI era"](https://www.thoughtworks.com/en-us/insights/articles/quality-is-speed-AI-era)
    (Thoughtworks, Oct 6, 2026), Joe Murray and Chief Scientist Martin Fowler
    note that multi-year roadmaps and 12-to-18-month modernization programs
    made sense *"when the tools, the market and the assumptions underneath a
    project stayed stable long enough to plan around them. They don't
    anymore."* AI is changing *"what's buildable and what 'done' even means,
    often faster than a typical planning cycle can keep up with."*
  - Fowler emphasizes that discipline does not vanish when cycles compress —
    it *relocates* closer to working software and real evidence, using short
    checkpoints (like Thoughtworks' 3-day shaping / 3-week prototype / 3-month
    MLP cadence) where teams are forced to stop and look at reality instead of
    speculative status reports.
- **Continuous shipping, coding agents, and small batches (DORA 2025):**
  - The 2025 DORA Report (*State of AI-assisted Software Development*, nearly
    5,000 technology professionals globally; [Google Cloud announcement](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report),
    Sep 23, 2025) found **90%** of respondents use AI at work and observed a
    positive link between AI adoption and delivery throughput/product
    performance — *but a continuing negative link with delivery stability*
    unless teams have fast feedback loops, automated tests, and small batches.
  - DORA's companion guidance on ["Working in small batches"](https://dora.dev/capabilities/working-in-small-batches/)
    and the [DORA AI Capabilities Model](https://cloud.google.com/blog/products/ai-machine-learning/from-adoption-to-impact-putting-the-dora-ai-capabilities-model-to-work)
    (Dec 10, 2025) makes the connection explicit: AI makes generating huge
    chunks of code trivial, which makes big batches *more* dangerous, not
    less. High-performing AI-era teams work in small, independently verifiable
    slices — hours to a couple of days, integrated daily — turning AI speed
    into rapid learning rather than two-week-buffered instability.
  - That directly validates the draft's 2008–2010 hunch about Scrum's
    two-week buffer: when coding agents turn an afternoon into a working
    prototype or merged change, locking scope for 14 days can itself become a
    "view from the past" — pushing teams toward continuous flow (Kanban's
    legacy) with short, evidence-driven checkpoints.

## Yardstick candidates

- **33.9 days predicted vs. 55.5 days actual** (and 48.6 days *worst-case*) in
  Buehler, Griffin, & Ross (1994) — honors students beat neither their
  realistic guess nor their own disaster scenario — [MIT PDF](https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366,_1994.pdf).
- **8.5% on time & on budget; 0.5% on time, on budget, and on benefits**
  across 16,000+ major projects (1 in 200!) — [Flyvbjerg & Gardner, HBR Jan–Feb 2023](https://hbr.org/2023/01/how-frank-gehry-delivers-on-time-and-on-budget).
- **1 in 6 IT projects is a "black swan"** averaging **200% cost overrun** and
  nearly **70% schedule overrun** (1,471 projects) — [Flyvbjerg & Budzier, HBR Sep 2011](https://hbr.org/2011/09/why-your-it-project-may-be-riskier-than-you-think).
- **~3.6-to-7-month doubling time** for autonomous AI software task horizons
  (from ~1 hour in March 2025 to saturating a 30-hour benchmark suite within a
  year) — meaning a 12-month roadmap spans ~2–3 capability doublings (4×–8×)
  before it finishes — [METR Mar 2025](https://arxiv.org/abs/2503.14499),
  [METR Jan 2026](https://metr.org/blog/2026-01-29-time-horizon-1-1/),
  [METR Nov 2026](https://metr.substack.com/p/2026-11-20-q4-2026-capability-update).
- **90% developer AI adoption** in DORA 2025, yet delivery stability *drops*
  without small batches (hours to a couple of days) and fast feedback loops —
  [Google Cloud / DORA 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report),
  [DORA Working in small batches](https://dora.dev/capabilities/working-in-small-batches/).

## Disagreements and caveats

- **Planning fallacy nuance:** Flyvbjerg's 0.5% / 8.5% database covers *major*
  capital and IT projects (megaprojects and large enterprise initiatives,
  average IT project $167M in the 2011 study), not two-day software tickets.
  Frame the 16,000-project and 1,471-IT-project statistics accurately as
  "major projects" / "large IT projects", not all software tasks. Also note
  Flyvbjerg's own caveat: some overruns stem from *strategic misrepresentation*
  (deliberate low-balling to win approval) as well as pure cognitive bias.
- **METR time-horizon caveats:** METR's own [limitations note](https://metr.org/notes/2026-01-22-time-horizon-limitations/)
  and Q4 2026 update emphasize that TH1.1 and TH2 are not apples-to-apples,
  and benchmark tasks are more self-contained and verifiable than messy
  production engineering. Cite the trend accurately ("verifiable software
  tasks" / "roughly every four months on recent benchmarks") without claiming
  agents replace entire engineering orgs on 30-hour open-ended projects.
- **Scrum vs. Kanban nuance:** Neither Scrum nor Kanban is dead in 2026;
  DORA's finding is about *batch size* and *feedback loops*, not banning
  cadence. Teams still need periodic product/outcome reviews even when code
  ships continuously.
- **Buehler et al. (1994) URL:** The APA DOI (`doi.org/10.1037/0022-3514.67.3.366`)
  returns HTTP 403 to automated fetchers; the MIT-hosted PDF returns HTTP 200
  and was read directly. Decide whether to link the MIT PDF or keep the
  citation clean alongside HBR (which returns 200 and cites Kahneman & Tversky
  directly).

## Personal-evidence asks for the author

- **Original dating (`2008-11-16` vs. 2009–2010):** Can Tiago confirm whether
  this post was originally drafted in November 2008 and later revised after
  reading Signal v. Noise (July 2009) or *Rework* (March 2010) — just like
  *Are you part of a cargo cult* — so the editor's note phrasing is 100%
  faithful?
- **Optional 2026 practitioner anecdote:** The 2026 section works cleanly on
  industry evidence + Tiago's original thesis, without inventing any
  biographical facts. If Tiago wants to add a brief real anecdote (e.g., a
  six-month roadmap he had to tear up recently, or how his own team's sprint
  cadence compressed once coding agents entered the loop), that would give the
  2026 section even stronger lived texture.

## Open questions

- None blocking for drafting the republication. (No 2026 DORA annual report
  had been published as of 2026-12-11; the September/December 2025 DORA State
  of AI-assisted Software Development & AI Capabilities Model are the latest
  official DORA releases.)

## Handoff summary (fill last)

- **Thesis the evidence supports:** Plans really are "views from the past" —
  psychology (Kahneman & Tversky; Buehler et al.), empirical project data
  (Flyvbjerg's 16,000 projects and 1,471 IT projects), and forecasting
  tournaments (Tetlock) all proved the 2008–2010 intuition right. In 2026,
  AI-driven capability acceleration (METR's ~4-month doubling horizon) and
  coding-agent speed (DORA 2025, Thoughtworks/Fowler 2026) have compressed the
  half-life of plans even further: multi-year and even six-month roadmaps
  expire mid-flight, and continuous small-batch shipping puts pressure even on
  Scrum's two-week sprint. The cure is still the same: keep plans short,
  treat them as hypotheses to test against reality, and shorten the loop back
  to the present.
- **Best facts (3–5, with links):**
  1. Jason Fried's July 14, 2009 Signal v. Noise post
     (["Let's just call plans what they are: guesses"](https://signalvnoise.com/posts/1805-lets-just-call-plans-what-they-are-guesses))
     and Fried & Heinemeier Hansson's March 9, 2010 book
     [*Rework*](https://www.penguinrandomhouse.com/books/56502/rework-by-jason-fried-and-david-heinemeier-hansson/)
     confirm the post's `2008-11-16` date precedes the joint citation by ~16
     months.
  2. Buehler, Griffin, & Ross (1994, [MIT PDF](https://web.mit.edu/curhan/www/docs/Articles/biases/67_J_Personality_and_Social_Psychology_366,_1994.pdf)):
     honors students predicted 33.9 days (worst case 48.6 days) and took 55.5
     days; only 29.7% beat their realistic guess.
  3. Flyvbjerg & Gardner ([HBR Jan–Feb 2023](https://hbr.org/2023/01/how-frank-gehry-delivers-on-time-and-on-budget))
     on 16,000+ major projects: 8.5% on time and on budget, 0.5% on time, on
     budget, and on benefits; Flyvbjerg & Budzier ([HBR Sep 2011](https://hbr.org/2011/09/why-your-it-project-may-be-riskier-than-you-think))
     on 1,471 IT projects: 1 in 6 is a black swan averaging 200% cost overrun.
  4. METR ([arXiv Mar 2025](https://arxiv.org/abs/2503.14499),
     [Jan 2026](https://metr.org/blog/2026-01-29-time-horizon-1-1/),
     [Nov 2026](https://metr.substack.com/p/2026-11-20-q4-2026-capability-update)):
     AI software task-completion horizons doubled every ~7 months since 2019
     and accelerated to ~3.6–4.3 months on recent 2026 benchmarks — saturating
     30-hour tasks within a year of March 2025.
  5. DORA 2025 ([Google Cloud announcement](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report),
     [Working in small batches](https://dora.dev/capabilities/working-in-small-batches/))
     and Martin Fowler / Thoughtworks ([Oct 6, 2026](https://www.thoughtworks.com/en-us/insights/articles/quality-is-speed-AI-era)):
     90% AI adoption amplifies speed *and* instability unless work stays in
     small, verifiable batches; multi-year roadmaps no longer outlast the
     assumptions beneath them.
- **Yardstick candidates:** 1 in 200 major projects hitting all three targets
  (0.5%); worst-case estimate of 48.6 days vs. 55.5 days actual; 3 doublings
  (8×) inside a single 12-month roadmap; 14-day sprint buffer vs.
  afternoon-prototype coding-agent speed.
- **Still missing:** Author confirmation of the `2008 → 2010` editing timeline
  and optional personal 2026 anecdote.
