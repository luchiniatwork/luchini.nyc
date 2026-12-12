# Research: Timeboxing requires a brave mentality and the guts to compromise

- Planned post: `2008-01-10-timeboxing-requires-brave-mentality-and-guts`
- Archetype guess: Lesson (with a strong Argument / retrospective epilogue)
- Status: published
- Started: 2026-12-11

## Research questions

1. When and where did Nokia CEO Stephen Elop talk about stopping public product release announcements (or announcing products closer to availability) to deal with delays, and what were his exact words?
2. How does that timeline explain the `2008-01-10` frontmatter date vs. Elop's tenure at Nokia (starting September 2010)?
3. What happened to Nokia's smartphone business after Elop's announcement policy — did Nokia's subsequent trajectory vindicate the post's warning?
4. What primary sources document modern fixed-time, variable-scope shipping cadences (Basecamp's *Shape Up*, Linear Cycles, software release trains)?
5. What 2025–2026 empirical evidence shows how AI-assisted development changes the bottleneck from *writing features* to *cutting unpolished scope, reviewing diffs, and maintaining delivery stability*?

## Findings

### Stephen Elop's Nokia release-announcement remarks (2010–2011)

- **Timeline mismatch confirmed:** Stephen Elop became President and CEO of Nokia on **September 21, 2010** (following his appointment earlier that month). His very first day coincided with Nokia delaying pre-order deliveries of its flagship N8 handset. The post's `2008-01-10` frontmatter date therefore cannot be when the Elop paragraph was written — like `2008-05-06-are-you-part-of-a-cargo-cult.md`, the draft was started in 2008 and completed/edited in late 2010 or spring 2011.
- **October 21, 2010 (Nokia Q3 2010 earnings call):** Elop told analysts that Nokia's first MeeGo device "will be a 2011 event" and signaled that communications about new Nokia products would be made "far closer to product availability" — [Engadget](https://www.engadget.com/2010-10-21-stephen-elop-first-meego-device-is-a-2011-event.html) (Oct 21, 2010). Days later, Nokia EVP Niklas Savander confirmed Nokia was moving away from announcing devices months before shipping.
- **February 15, 2011 (Mobile World Congress interview with Chris Ziegler / Engadget):** Asked when Nokia's Windows Phone would ship, Elop said: *"when the public will know? Very close to when the device will ship... We want those dates to be quite a bit closer."* — [All About Symbian](https://allaboutsymbian.com/news/item/12599_Stephen_Elop_takes_some_questi.php) (Feb 15, 2011). At the Feb 13 MWC press event, Elop similarly said he wanted to make sure that when Nokia announced a date, it was sure of it, shortening the gap between announcement and launch.
- **April 27, 2011 (Yle Finnish public television, *A-plus*):** Elop stated on Finnish TV: *"Our pattern now is to announce launch dates of products very close to availability. In the past, there have been longer lead times and that hasn't always worked out."* — [Yle News](https://yle.fi/a/3-5349694) (Apr 27, 2011).
- **Accuracy nuance:** Tiago's original prose paraphrases Elop sharply ("by not publicly announcing releases anymore"). Strictly speaking, Elop's stated policy was not to abolish launch announcements altogether, but to stop pre-announcing release dates far in advance and wait until products were nearly ready to ship. In practice, refusing to commit to public dates while delays persisted was a classic symptom of hiding slippage instead of fixing shipping cadence.

### Nokia's subsequent trajectory (2011–2015)

- **"Burning platform" memo (Feb 2011):** Just months into his tenure, Elop's internal memo leaked — confirmed genuine by BBC News — warning employees that Nokia was "standing on a burning platform": *"The first iPhone shipped in 2007, and we still don't have a product that is close to their experience."* — [BBC News](https://www.bbc.com/news/technology-12403466) (Feb 9, 2011); full text archived by [The Guardian](https://www.theguardian.com/technology/blog/2011/feb/09/nokia-burning-platform-memo-elop) (Feb 9, 2011).
- **Smartphone market share collapse:** According to Gartner data cited by [BBC News](https://www.bbc.com/news/technology-23947212) (Sep 3, 2013), Nokia's global smartphone market share dropped from **49.4% in 2007** to **43.7% (2008)**, **41.1% (2009)**, **34.2% (2010)**, and **just 3% in the first half of 2013**.
- **Sale of Devices & Services to Microsoft (Sep 2013 / Apr 2014):** On September 3, 2013, Microsoft agreed to buy substantially all of Nokia's Devices & Services business (€3.79 billion) and license its patents (€1.65 billion) for **€5.44 billion in cash** (~$7.2 billion at announcement; ~$7.5 billion at close) — [Microsoft News](https://news.microsoft.com/source/2013/09/03/microsoft-to-acquire-nokias-devices-services-business-license-nokias-patents-and-mapping-services) (Sep 3, 2013) and [Nokia Form 6-K SEC filing](https://www.sec.gov/Archives/edgar/data/924613/000110465913067659/a13-20077_16k.htm) (Sep 3, 2013). The acquisition closed on **April 25, 2014** — [Microsoft News](https://news.microsoft.com/source/2014/04/25/microsoft-officially-welcomes-the-nokia-devices-and-services-business-2/) (Apr 25, 2014) and [BBC News](https://www.bbc.com/news/business-27163667) (Apr 25, 2014).
- **The $7.6 billion write-down (Jul 2015):** Barely 14 months after closing, Microsoft announced a restructuring cutting up to **7,800 jobs** and recording an impairment charge of approximately **$7.6 billion** on the Nokia Devices & Services acquisition — more than the purchase price — plus $750–$850 million in restructuring charges — [Microsoft News](https://news.microsoft.com/source/2015/07/08/microsoft-announces-restructuring-of-phone-hardware-business) (Jul 8, 2015).

### Modern fixed-time, variable-scope shipping cadences (2014–2026)

- **Basecamp / 37signals *Shape Up* (Ryan Singer, 2019):**
  - Codifies **"fixed time, variable scope"** using an **appetite** rather than open-ended estimates: *"Estimates start with a design and end with a number. Appetites start with a number and end with a design."* — [Set Boundaries | Shape Up](https://basecamp.com/shapeup/1.2-chapter-03) (Basecamp).
  - Runs on **six-week cycles** (big batch) or 1–2 week small batches, backed by a **circuit breaker**: if a project doesn't ship inside its six-week box, it doesn't automatically roll over — [The Betting Table | Shape Up](https://basecamp.com/shapeup/2.2-chapter-08) (Basecamp).
  - Coins **"scope hammering"** to describe the active discipline of cutting peripheral work (`nice-to-haves`, marked `~`) so the core ships on time: *"Cutting scope isn't lowering quality... Shipping on time means shipping something imperfect."* — [Decide When to Stop | Shape Up](https://basecamp.com/shapeup/3.5-chapter-14) (Basecamp).
- **Linear Method & Linear Cycles:**
  - Uses repeating fixed-length **cycles** (1–8 weeks, most commonly **2 weeks**) to *"create momentum – don't sprint"*, paired with scoping projects down to **1–3 weeks with 1–3 people** and keeping pull requests small and reviewable — [Linear Method: Principles & Practices](https://linear.app/method/introduction), [Scope projects down](https://linear.app/method/scope-projects), and [Linear Docs: Cycles](https://linear.app/docs/use-cycles).
- **Software release trains (browsers & languages):**
  - **Rust** adopted a strict **6-week release train** (nightly → beta → stable) starting with 1.0: unfinished features stay behind unstable feature gates on nightly while the stable train departs on schedule every six weeks — [Stability as a Deliverable | Rust Blog](https://blog.rust-lang.org/2014/10/30/Stability/) (Oct 30, 2014).
  - **Google Chrome** ran a 6-week release train for over a decade before tightening to a **4-week stable release cycle** in 2021 — [Chrome for Developers](https://developer.chrome.com/blog/faster-release-cycle) (Mar 2021).

### AI-assisted development, code volume, and cutting scope (2025–2026)

- **DORA 2025 Report (*State of AI-assisted Software Development*):** Based on survey data from nearly 5,000 technology professionals and 100+ hours of qualitative interviews. 90% of respondents use AI at work and over 80% believe it improves productivity, yet 30% report little or no trust in AI-generated code. While AI adoption shifted to a **positive relationship with delivery throughput** in 2025, it **continued to have a negative relationship with software delivery stability**. DORA's core thesis: AI acts as an *amplifier* — without small batches, strong tests, and fast feedback loops, greater change volume magnifies instability — [Google Cloud Blog](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) (2025) and [DORA 2025 Report landing page](https://dora.dev/research/2025/dora-report/).
- **DX Research cohort analysis (June 17, 2026):** Across 400+ companies, self-reported AI-authored code nearly doubled from 27.4% in Q1 2026 to **51.9% in Q2 2026**. Over the same 12-month telemetry window (July 2025–June 2026), **median pull request size nearly doubled from 44 lines to 72 lines** — raising review burden and creating what DX calls *"compounding cognitive debt"* — [DX Research](https://getdx.com/blog/ai-authored-code-has-nearly-doubled/) (Jun 17, 2026). (Caveat: the 51.9% share is self-reported by developers; the 44→72 line PR size shift is observed telemetry.)
- **Empirical study of 33,000 agent-authored GitHub PRs (January 2026):** Large-scale analysis of 33k pull requests from five AI coding agents on GitHub found that **unmerged PRs systematically involved larger code changes, touched more files, and more often failed CI**. Qualitative inspection of 600 rejected PRs surfaced **unwanted feature implementations**, duplicate PRs, and agent misalignment among the key rejection causes — [arXiv:2601.15195](https://arxiv.org/abs/2601.15195) (Jan 2026).
- **METR randomized controlled trial (July 2025):** 16 experienced open-source developers completing 246 tasks on mature repositories they knew well took **19% longer** when early-2025 AI tools (primarily Cursor Pro with Claude 3.5/3.7 Sonnet) were allowed — even though afterward the developers *estimated* AI had sped them up by **20%** — [arXiv:2507.09089](https://arxiv.org/abs/2507.09089) (Jul 2025). (Caveat: specific to early-2025 models and deeply familiar mature repos; still a sharp warning that feeling faster while generating code is not the same as shipping faster.)

## Yardstick candidates

- **Nokia's market share collapse:** From **49.4% of global smartphones in 2007** (nearly every second smartphone sold on earth) to **3% in the first half of 2013** — [BBC News / Gartner](https://www.bbc.com/news/technology-23947212).
- **The write-down yardstick:** Microsoft bought Nokia's handset business and patent licenses for **€5.44 billion** (~$7.2B at announcement) in 2013–2014 and wrote off **$7.6 billion** just 14 months after closing — writing off more than it paid — [Microsoft News 2013](https://news.microsoft.com/source/2013/09/03/microsoft-to-acquire-nokias-devices-services-business-license-nokias-patents-and-mapping-services) / [Microsoft News 2015](https://news.microsoft.com/source/2015/07/08/microsoft-announces-restructuring-of-phone-hardware-business).
- **AI PR bloat:** Median PR size jumped from **44 lines to 72 lines** in a single year (July 2025–June 2026) as AI-authored code crossed **51.9%** across 400+ companies — [DX Research](https://getdx.com/blog/ai-authored-code-has-nearly-doubled/).
- **Release train discipline:** Rust ships a new stable release every **six weeks** (and Chrome every **four weeks**) — unfinished work stays gated until the next train, just like a story held for tomorrow's paper — [Rust Blog](https://blog.rust-lang.org/2014/10/30/Stability/), [Chrome for Developers](https://developer.chrome.com/blog/faster-release-cycle).

## Disagreements and caveats

- **Elop's policy was subtler than "never announce":** Elop told Yle (Apr 2011) and Engadget (Feb 2011) that Nokia would announce launch dates *very close to availability* rather than months in advance — a move Apple itself famously used. The real failure at Nokia wasn't secrecy per se; it was failing to ship competitive software on a predictable cadence while using quieter announcements to avoid the embarrassment of repeated delays (like the N8 and E7). Keep the original paragraph intact per repost convention, and frame the epilogue fairly: hiding the deadline didn't fix the pressroom.
- **DX's 51.9% AI-code metric is self-reported** (though the 44→72 line PR growth is telemetry from the same 400+ company cohort); cite it accurately without overclaiming.
- **METR's 19% slowdown** tested early-2025 models (Claude 3.5/3.7 Sonnet in Cursor) on mature repos; models improved through 2025–2026, so don't present METR as proof that AI always slows teams down — use DORA 2025 + DX 2026 + the 33k agent PR study as the load-bearing 2026 evidence.

## Personal-evidence asks for the author

- **Optional Finland / Nokia memory:** Tiago lived in Finland around this period — if he remembers watching Elop's Yle *A-plus* interview (April 2011) or following the Nokia delays firsthand from Helsinki/Espoo, a one-sentence personal aside could make the Nokia epilogue even sharper. (Not invented here; left clean without claiming he watched it.)
- **Optional personal timeboxing / scope-cutting war story:** The original post relies on the newspaper analogy and Nokia rather than a personal anecdote from one of Tiago's own teams. If he wants to add a brief 2026 practitioner example (e.g., cutting an AI-built feature before a release deadline on a current team), that would strengthen the Lesson archetype.

## Open questions

- None blocking. All URLs below were fetched and verified live on 2026-12-11.

## Handoff summary

- **Thesis the evidence supports:** Hiding deadlines never fixes shipping delays — Nokia's post-2010 collapse proved that. Over the last decade and a half, the best software teams converged on the newspaper rule ("fixed time, variable scope"). In 2026, AI coding tools made producing features nearly free — which ironically makes the editor's job harder, not easier. Generating code no longer takes guts; cutting unpolished AI-generated scope so the 3:00 a.m. edition goes out clean still does.
- **Best facts (with verified links):**
  1. Elop's April 27, 2011 Yle interview: *"Our pattern now is to announce launch dates of products very close to availability. In the past, there have been longer lead times and that hasn't always worked out."* — [Yle News](https://yle.fi/a/3-5349694)
  2. Nokia smartphone share dropped from 49.4% (2007) to 34.2% (2010) to 3% (H1 2013) ([BBC News](https://www.bbc.com/news/technology-23947212)); sold Devices & Services + patent licenses to Microsoft for €5.44B in 2013–2014 ([Microsoft News](https://news.microsoft.com/source/2013/09/03/microsoft-to-acquire-nokias-devices-services-business-license-nokias-patents-and-mapping-services)), followed by Microsoft's $7.6B write-down 14 months later ([Microsoft News](https://news.microsoft.com/source/2015/07/08/microsoft-announces-restructuring-of-phone-hardware-business)).
  3. Basecamp's *Shape Up* ("fixed time, variable scope", six-week cycles, circuit breaker, "scope hammering") — [Set Boundaries](https://basecamp.com/shapeup/1.2-chapter-03) and [Decide When to Stop](https://basecamp.com/shapeup/3.5-chapter-14); Linear's repeating cycles and small 1–3 week project scopes — [Linear Method](https://linear.app/method/introduction); Rust's 6-week release train — [Rust Blog](https://blog.rust-lang.org/2014/10/30/Stability/).
  4. DORA 2025 (*State of AI-assisted Software Development*): AI adoption correlates with higher throughput, yet still correlates negatively with delivery stability — [Google Cloud / DORA](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report).
  5. DX Research (June 2026, 400+ companies): AI-authored code reached 51.9% while median PR size nearly doubled from 44 to 72 lines ([DX Research](https://getdx.com/blog/ai-authored-code-has-nearly-doubled/)); January 2026 study of 33,000 agent-authored GitHub PRs found unmerged PRs were larger, touched more files, and suffered from unwanted feature implementations ([arXiv:2601.15195](https://arxiv.org/abs/2601.15195)).
- **Yardstick candidates:** 49.4% → 3% smartphone share; €5.44B purchase → $7.6B write-down in 14 months; 44 → 72 line median PR jump in one year; 6-week Rust / 4-week Chrome release trains alongside the 3:00 a.m. newspaper.
- **Still missing:** Optional personal anecdote from Tiago (see Personal-evidence asks above); nothing load-bearing missing.
