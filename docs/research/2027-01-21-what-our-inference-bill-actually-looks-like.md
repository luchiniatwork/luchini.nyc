# Research: What Our Inference Bill Actually Looks Like

- Planned post: `2027-01-21-what-our-inference-bill-actually-looks-like` (planned launch `2027-01-21`; review wake-up `2027-01-18`)
- Archetype guess: Argument (confession/phenomenon → anatomy of spend & unit economics → product/engineering decisions → founder refocus on COGS)
- Status: ready to draft (externally verified; **GATED** on finance/board clearance for internal numbers)
- Started: 2026-12-12
- Series: NextView Panel Series — Priority 7 of 8 (standing rule: **no scale metric without a unit and a cost attached**)

## Research questions

1. Why is a raw token headline ("5 billion tokens per developer per week") economically meaningless without the token-type breakdown (input vs. cache vs. output), model tier, and dollar figure? What do live published API rate cards show about the spread?
2. How do real production AI agents actually spend tokens — input vs. output share, variance across runs, wasted/failed trajectories, and the impact of prompt caching and harnesses?
3. What do credible benchmarks show about AI-native gross margins and COGS compared with traditional SaaS — and how is that margin profile evolving?
4. If per-token inference prices are collapsing ("LLMflation"), why are total inference bills still high or rising for agentic products?
5. How does inference-as-COGS reshape pricing models (flat seats vs. usage/credits/outcomes) and engineering decisions?

## Findings

### The panel quotes (primary internal assets from outline)

- **[00:13:23 — Tiago]:** *"I did like, Brian, your metric on billion tokens per developer per week and we are very close to you guys as well. We are around five billion tokens per developer per week as well. Which has been a very interesting case in terms of inference cost as a whole."* — the unanchored claim this post redeems (source: `docs/outlines/what-our-inference-bill-actually-looks-like.md`).
- **[00:05:07 — Bryan Helmkamp]:** *"On a weekly basis, we generally push about 10 billion tokens. That includes input, cache, output … I asked the bot how much it would cost if we were paying API rates on everything, and it's about $10,000 a week. That's not what our actual spend, because we use a combination of subscriptions and API usage."* — the honest contrast: tokens with dollars attached, plus the subscription-vs-API nuance (source: `docs/outlines/what-our-inference-bill-actually-looks-like.md`).
- **[00:10:16 — Tiago]** (from companion outline `docs/outlines/adversarial-agents-are-our-product.md`): *"We are basically rolling out agents, even though our customers don't really see them, which is a very strategic take that we had. … Lots of agents working in adversarial manners and trying to really understand the case from every single angle sometimes for several hours. So we do invest several million tokens every now and again, depending on the size of the case."* — confirms the two distinct inference buckets: internal engineering agents vs. customer-facing (COGS) adversarial case runs.

### Q1: Why raw token counts are meaningless — published API pricing spreads (fetched live Dec 2026)

- **Anthropic official API pricing** — [Claude Platform Docs](https://platform.claude.com/docs/en/about-claude/pricing) (Anthropic, fetched Dec 12, 2026):
  - Output tokens cost **5×** base input tokens across the Claude catalog.
  - Prompt caching flips the math dramatically: 5-minute cache writes cost **1.25×** base input (1-hour writes cost **2×**), while cache hits/refreshes cost **0.1×** (90% off) on standard models, **0.05×** (95% off) on Claude Opus 5.5 and Sonnet 5.5, and **0.025×** (97.5% off) on Claude Fable/Mythos 5.1–5.2.
  - Concrete rates per million tokens (MTok):
    - **Claude Opus 5.5:** $4 base input / $0.20 cache hit / $20 output → **100× spread** between a cached read and an output token on the *same* model.
    - **Claude Sonnet 5.5:** $2 base input / $0.10 cache hit / $10 output → **100× spread** on one model.
    - **Claude Haiku 5.5 (<100K prompt):** $0.10 base input / $0.01 cache hit / $0.50 output.
    - **Claude Fable 5.2:** $8 base input / $0.20 cache hit / $40 output → **200× spread** on one model.
  - **What this does to "5 billion tokens":** On Claude Opus 5.5 alone, 5 billion tokens costs **$1,000** if it is cached reads or **$100,000** if it is output tokens. Across Anthropic's lineup (Haiku 5.5 cache reads at $0.01/MTok to Fable 5.2 output at $40/MTok), 5 billion tokens spans **$50 to $200,000** — a **4,000×** range for the exact same headline number.
- **OpenAI official API pricing** — [OpenAI API Docs](https://developers.openai.com/api/docs/pricing) (OpenAI, fetched Dec 12, 2026):
  - Same structural asymmetry: **gpt-6.3-astra** is $8.00 input / $0.40 cached input / $40.00 output (long-context doubles input to $16.00 and pushes output to $60.00); **gpt-6.2-sol** is $2.00 input / $0.10 cached input / $10.00 output (**100×** cached-to-output spread); **gpt-6-luna** is $0.10 input / $0.01 cached input / $0.50 output.
  - **Async/background latency discount:** OpenAI discounts standard token rates by **30%** for a 2-hour completion window and **40%** for an 8-hour completion window on eligible models — directly relevant to multi-hour batch/adversarial case runs where latency is not interactive.

### Q2: How AI agents actually spend tokens in production

- **Systematic empirical study of agent token economics** — Longju Bai et al. (University of Michigan, Stanford, MIT, UT Austin, UIUC, UCLA, Google DeepMind, Microsoft AI, All Hands AI), *"How Do AI Agents Spend Your Money? Analyzing and Predicting Token Consumption in Agentic Coding Tasks"*, [arXiv:2604.22750](https://arxiv.org/abs/2604.22750) (Apr 2026; v4 Dec 10, 2026):
  - Analyzed up to 12 frontier LLMs across two coding-agent harnesses and four agentic environments with repeated runs.
  - **Input tokens account for 97–99% of total token consumption** across every tested setting — even in short trajectories averaging fewer than six LLM turns — because every step resends the growing context history.
  - **2× variance on the exact same task:** on repeated runs of the same problem, the most expensive run typically consumes **twice as many tokens** as the cheapest.
  - **More tokens ≠ better outcomes:** higher token consumption on the same problem does not reliably improve accuracy; costlier runs primarily repeat file views and edits (thrashing).
  - **Model and harness matter enormously:** similarly accurate models differ by up to **3×** in token consumption, and switching the agent harness changes consumption **several-fold** and can even reorder which model is more efficient.
  - **Difficulty poorly predicts cost:** human-labeled task difficulty aligns only weakly with actual token expenditure.
  - **Budgeting works:** agents that explore first and predict usage before full execution enable budget alerts that flag over-budget runs early and avoid **~31% of execution cost**.
  - Quotable framing from the paper: *"the cost of an agentic task is better treated as a distribution than as a fixed price."*
- **Production prompt-caching case study** — [TikTok for Developers](https://developers.tiktok.com/blog/tiktok-saves-50-percent-with-prompt-caching) (TikTok engineering, 2025/2026):
  - In TikTok's internal QA AI agent, even though output tokens carry higher unit prices, **input tokens accounted for ~78% of total dollar cost**.
  - Adding prompt caching (~50 lines of code on AWS Bedrock) cut daily dollar costs by **~40–50%** (while end-to-end run latency improved by only ~5 seconds per test case).

### Q3: AI-native gross margins and COGS vs. traditional SaaS

- **The foundational diagnosis** — Martin Casado & Matt Bornstein, *"The New Business of AI (and How It's Different From Traditional Software)"*, [Andreessen Horowitz](https://a16z.com/the-new-business-of-ai-and-how-its-different-from-traditional-software/) (Feb 16, 2020):
  - Traditional SaaS is written once and sold many times at **60–80%+** gross margins; services businesses sell headcount once at **30–50%**. AI companies sit in between, consistently showing **50–60% gross margins** driven by cloud/inference compute and customer-specific edge-case work.
- **The 2025 high-growth startup split** — *"The State of AI 2025"*, [Bessemer Venture Partners](https://www.bvp.com/atlas/the-state-of-ai-2025) (Aug 13, 2025, study of 20 high-growth AI startups):
  - **"AI Supernovas"** (explosive top-line: ~$40M Year-1 ARR, ~$125M Year-2 ARR) averaged only **~25% gross margin (often negative)**, trading margin for distribution in the short term.
  - **"AI Shooting Stars"** (durable PMF: ~$3M Year-1 ARR → ~$103M Year-4 ARR) averaged **~60% gross margin** — still materially below classic SaaS norms because of model costs.
- **The 2026 executive shift from strategy to unit economics** — *"State of AI: The Builder's Economy"*, [ICONIQ](https://www.iconiq.com/growth/reports/state-of-ai-2026) (July 2026, survey of 300+ executives at software companies building AI products):
  - Opening thesis: *"A year ago, boards wanted to hear the AI strategy. Now they want AI unit economics."*
  - Average gross margin on AI products rose from **45% in 2025** to a projected **53% in 2026** and **59% in 2027**.
  - **Two-thirds** of respondents improved per-query unit economics via inference cost management and model routing.
  - **Cost mix shifts with scale:** as AI products move from beta to GA and scaling, **talent's share of product cost declines while model inference rises** — inference becomes the dominant variable COGS line as volume grows.
  - Multi-model is now the norm: surveyed builders run **~3.3 providers** on average.

### Q4: Inference deflation ("LLMflation") vs. why total bills still bite

- **a16z "LLMflation"** — Guido Appenzeller, *"Welcome to LLMflation"*, [Andreessen Horowitz](https://a16z.com/llmflation-llm-inference-cost/) (Nov 2024):
  - For an LLM of equivalent benchmark performance (MMLU), inference cost fell roughly **10× per year** — a **1,000× reduction in 3 years** (from $60/MTok for GPT-3 in Nov 2021 to $0.06/MTok for Llama 3.2 3B in late 2024).
- **Epoch AI longitudinal analysis** — *"The plunging price of thought"*, [Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought) (2026):
  - Across five benchmarks (math, hard sciences, games) since 2023, the cost to achieve a *fixed* level of AI performance has fallen **~47% per quarter (13× per year)** — 4× faster than DNA sequencing, 6× faster than compute, 18× faster than lithium batteries, and 54× faster than electricity (in the century up to 1973).
  - Prices fall fastest right after a capability debuts as SOTA (**66% per quarter / 75× per year** initially), slowing two years later to **32% per quarter (4.7× per year)**.
  - Concrete example: scoring 75% on GPQA Diamond (PhD-level science) dropped from **~$0.30/question** on OpenAI o3 (Jan 2025) to **$0.0004/question** less than 18 months later — a **725× drop**.
  - **Critical caveat (from Epoch AI itself):** this measures the cheapest way to hit *yesterday's* fixed benchmark score, not what a company's actual bill does when it keeps moving to frontier models, longer contexts, and multi-hour agent loops.

### Q5: How inference-as-COGS changes pricing and engineering

- **The flat-seat trap** — Sarah Wang, Tugce Erten, Alex Immerman, *"Pricing and Packaging Your B2B or Prosumer Generative AI Feature"*, [Andreessen Horowitz](https://a16z.com/pricing-packaging-ai-b2b-prosumer/) (Mar 22, 2024):
  - *"Selling seats for your genAI feature can actually put you in the position of hoping your customers don't use your products"* — because flat-rate power users consume disproportionate inference and erode gross margins.
- **Tokens vs. credits — and why engineering owns COGS now** — Ivan Makarov & David Borecky, *"Whose Revenue Is It? Tokens, Credits and Revenue Recognition in the Age of AI"*, [Andreessen Horowitz](https://a16z.com/whose-revenue-is-it-tokens-credits-and-revenue-recognition-in-the-age-of-ai/) (Dec 9, 2026):
  - Clean distinction: *"A token is the model provider's set unit... like a kilowatt-hour on your electricity bill... A credit is your unit."*
  - Notes that straight-line subscription revenue paired with usage-driven inference COGS creates month-to-month margin swings, and that metering/provisioning usage must be engineered into the product from the start rather than handed to finance after the fact.
- **Pricing model shift in practice:**
  - ICONIQ (July 2026): consumption-based pricing rose from **35% to 42%** in six months, outcome-based from **18% to 23%**, with companies blending **1.7 pricing models** on average — [ICONIQ](https://www.iconiq.com/growth/reports/state-of-ai-2026).
  - **Intercom Fin outcome pricing** — [Intercom Help](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes) (fetched Dec 12, 2026): **$0.99 per resolved conversation** ($1.99 voice, $9.99 full sales qualification), **$0 for failed or escalated attempts**. When you price on outcomes, every failed agent loop comes straight out of your own gross margin — making cost per *successful* unit the only metric that matters.

## Yardstick candidates

- **5 billion tokens vs. English Wikipedia:** English Wikipedia has **over 5 billion words** across ~7 million articles — enough text to take **one human about 38 years to read** — [Pew Research Center](https://www.pewresearch.org/short-reads/2026/01/13/wikipedia-at-25-what-the-data-tells-us/) (Jan 13, 2026). At ~1.3 tokens per word (~6.5B tokens), **5 billion tokens** is roughly **three-quarters of the entire English Wikipedia** — processed *per developer, every week* (and Bryan's 10B tokens/week is *more than all of English Wikipedia* every week).
- **The 100× single-model token spread:** On a single flagship model like Claude Opus 5.5 ($0.20/MTok cached input vs. $20/MTok output) or OpenAI's gpt-6.2-sol ($0.10 vs. $10), **5 billion tokens** is **$1,000** if cached reads and **$100,000** if output — a **100× difference** before you even change models (and **4,000×** across Anthropic's catalog from Haiku cache hits to Fable output) — [Anthropic Pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI Pricing](https://developers.openai.com/api/docs/pricing).
- **The 725× price collapse:** Reaching 75% on GPQA Diamond fell from $0.30 to $0.0004 per question in under 18 months — Epoch AI's own yardstick: *"like the sticker price on a new car falling from $50,000 to $69"* — [Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought).

## Disagreements and caveats

- **Low early margins are not automatically fatal:** Sarah Wang & Martin Casado (*"Questioning Margins is a Boring Cliche..."*, [a16z](https://a16z.com/questioning-margins-is-a-boring-cliche/), Aug 21, 2025) push back against blanket margin pessimism. Introductory unlimited tiers always compress early gross margins; rate-limiting the top ~5% of power users, routing routine queries to cheaper models, and moving upmarket to enterprise tiers routinely repair margins over time. Include this nuance so the post argues for *discipline and visibility*, not panic over early margins.
- **Internal developer tooling vs. production COGS are two different P&L lines:** The panel's "5 billion tokens per developer per week" is **R&D / engineering OpEx** (coding agents), whereas multi-hour adversarial case runs for customers are **COGS** (cost of revenue). Conflating them muddies the economics — the post should explicitly draw that line (the hook starts with the panel's dev-token quote, then pivots cleanly to the far more consequential production inference bill that sits inside gross margin!).
- **Subscription vs. API-equivalent pricing:** As Bryan Helmkamp pointed out on the panel, flat-rate developer coding subscriptions (e.g., Claude Max, Codex plans) heavily subsidize API-equivalent token spend today. Treating API-equivalent rates as actual cash out the door overstates current R&D spend — *and* hides future repricing risk when providers tighten rate limits or shift to metered tiers.
- **Epoch AI's caveat on falling prices:** The 13×/year drop tracks the cheapest model for a *fixed* older benchmark; companies running frontier models on harder, longer agentic tasks do not automatically see their monthly bill fall by 13×.
- **arXiv:2604.22750 scope:** Primarily studied coding agents (OpenHands / coding harnesses on SWE-bench + 4 agentic environments), not legal/litigation multi-agent systems. Cite its findings as empirical evidence for how multi-turn agent loops behave structurally (input dominance, run-to-run variance, thrashing), not as a direct measurement of legal workflows.

## Personal-evidence asks for the author

1. **Finance / board disclosure clearance (BLOCKER):** Which level of disclosure is cleared?
   - **Option A (Full transparency):** Exact or rounded dollar figures (weekly dev spend, cost-per-case range by case tier, inference as % of revenue or COGS, gross margin band).
   - **Option B (Range-bounded):** Order-of-magnitude bands (e.g., "$X–$Y per case", "low/mid/high tens of dollars", gross margin bracket).
   - **Option C (Normalized index fallback — from outline):** Anchor a baseline quarter as `1.0×` (or `100`) and publish exact *ratios* and *trajectory* (e.g., input/cache/output % mix, cost-per-case index down X% over N quarters, cache hit rate %, model-mix split, dev-OpEx vs. prod-COGS ratio) without exposing raw dollar totals or customer pricing.
2. **Naming Bryan Helmkamp (and his company):** In Priority 1 (*The Agent That Decided My Engineer Was a Bot*), Jeff Silver was anonymized as "a fellow panelist." Should this post name Bryan Helmkamp (with his permission for the 10B tokens / $10K API-equivalent quote) or anonymize him as "a fellow panelist" too?
3. **One concrete "we said no to agent depth" story:** What specific case type or workflow step did the team actually cap, downgrade to a cheaper model, or remove an adversarial pass from after seeing the bill — and what happened to quality?
4. **One concrete "worth-it threshold" example:** What separates a high-stakes case that gets multi-hour adversarial frontier runs from a routine case that gets a lighter pass? (Sanitized so it reveals no confidential pricing or legal IP.)
5. **The internal billing/visibility wake-up moment:** Was there a specific month, invoice, or runaway case run that forced the team to start tracking cost-per-case as a first-class engineering metric?

## Open questions

- Should the post explicitly name the company (Theo AI) and domain (litigation / legal cases), or keep it framed around "our product" / "litigation cases" consistent with the rest of the NextView series? (Note: the outline already references "case runs", "tokens-per-case", "cost-per-case", and "case type", and Priority 3 references "litigation".)
- Does Tiago prefer the working title *"What our inference bill actually looks like"*, *"5 billion tokens a week, and what it buys"*, or *"The real unit economics of an AI-native company"*?

## Handoff summary (fill last)

- **Thesis the evidence supports:** Quoting raw token counts without a unit, a mix, and a dollar figure is the new vanity metric — because the exact same 5 billion tokens can span a 100× price range on a single model (and 4,000× across a catalog). In an AI-native company, inference is not an engineering line item or a stray API key; it is **COGS**, and it splits cleanly into two realities (R&D coding tokens vs. production per-case inference). Treating inference like COGS changes architecture (prompt caching, model routing, async windows), product design (where to spend adversarial depth and where to cap it), and pricing (escaping the flat-seat trap where your best customers hurt your margin).
- **Best facts (5, with links):**
  1. On a single flagship model (e.g., Claude Opus 5.5 at $0.20 cached read vs. $20 output; OpenAI gpt-6.2-sol at $0.10 vs. $10), cached input and output tokens sit **100× apart** — [Anthropic Pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI Pricing](https://developers.openai.com/api/docs/pricing).
  2. In multi-turn agent loops, **input tokens are 97–99% of consumption**, the costliest run on the *same* task burns **2×** the cheapest without improving accuracy, and pre-execution budget checks avoid **~31%** of cost — [arXiv:2604.22750](https://arxiv.org/abs/2604.22750).
  3. Bessemer's 2025 AI benchmarks show **~25% gross margins (often negative)** for hypergrowth "Supernovas" vs. **~60%** for durable "Shooting Stars" — [Bessemer Venture Partners](https://www.bvp.com/atlas/the-state-of-ai-2025); ICONIQ's July 2026 survey shows AI product gross margins rising from **45% (2025) to 53% (2026)** while inference overtakes talent as products scale — [ICONIQ](https://www.iconiq.com/growth/reports/state-of-ai-2026).
  4. Per-token prices for a fixed capability fell **13× per year** since 2023 (725× on PhD-level science in under 18 months — like a $50,000 car dropping to $69), yet agentic depth keeps total spend high — [Epoch AI](https://epoch.ai/publications/the-plunging-price-of-thought).
  5. Flat-seat AI pricing puts vendors *"in the position of hoping your customers don't use your products"* — [a16z](https://a16z.com/pricing-packaging-ai-b2b-prosumer/); Intercom Fin's **$0.99/resolution** ($0 on failed attempts) shows why cost per *successful* unit is the real metric — [Intercom](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes).
- **Yardstick candidates:** 5 billion tokens ≈ three-quarters of English Wikipedia (~38 years of human reading for the full encyclopedia, per [Pew Research](https://www.pewresearch.org/short-reads/2026/01/13/wikipedia-at-25-what-the-data-tells-us/)); 100× cost spread on one model ($1,000 vs. $100,000 for 5B tokens on Opus 5.5); Epoch AI's $50,000-car-to-$69 comparison.
- **Still missing:** All internal metrics gated on finance/board clearance (or normalized index fallback), naming decision on Bryan Helmkamp, and 1–2 concrete internal stories (the billing wake-up moment + where the team said no to agent depth).
