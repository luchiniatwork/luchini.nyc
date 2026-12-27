---
title: "What our inference bill actually looks like"
layout: post
date: 2027-01-21
tags: ["technology", "business", "management"]
draft: true
---

<!--
WORKING DRAFT — GATED ON FINANCE / BOARD CLEARANCE
Series: NextView Panel Series — Priority 7 of 8 (target: 1,500–2,000 words)
Archetype: Argument (confessional hook → spend anatomy → unit economics → engineering decisions → COGS discipline → corrected record)
Standing rule: NO scale metric without a unit and a cost attached.
Every internal figure below uses [TBD — pending finance/board clearance].
Fallback if raw dollars stay private: anchor a baseline quarter at 1.00x and publish normalized indices + percentage splits.
-->

Earlier this year, I sat on a founder roundtable about engineering leadership in the AI era. Midway through, a fellow panelist shared a number that made the whole room sit up: his team was pushing roughly 10 billion tokens a week across input, cache, and output. Better yet, he did the honest thing right away — he told us he had asked his own bot what that volume would cost at raw API rates. About $10,000 a week, though their actual cash spend was lower because they combined flat-rate subscriptions with API usage.

When my turn came, I jumped right in. I told the room we were in the same neighborhood — around five billion tokens per developer per week. And then I smiled, nodded, and moved straight on to the next topic without attaching a single dollar to it.

I must confess that bothered me the moment I walked out of the room.

It sounds impressive at a roundtable, does it not? For scale, the entire English Wikipedia holds [over five billion words](https://www.pewresearch.org/short-reads/2026/01/13/wikipedia-at-25-what-the-data-tells-us/) — enough text to take one human roughly 38 years to read. Five billion tokens is close to three-quarters of English Wikipedia, pushed through a model by a single engineer every week.

Yet as a business or engineering metric, "five billion tokens" tells you almost nothing.

Look at a live rate card and do the math. On Anthropic's [published pricing](https://platform.claude.com/docs/en/about-claude/pricing), Claude Opus 5.5 charges $0.20 per million tokens for a prompt-cache read and $20 per million for output; OpenAI's [`gpt-6.2-sol`](https://developers.openai.com/api/docs/pricing) has the same 100× spread ($0.10 cached vs. $10 output). Five billion tokens of cached reads on Opus 5.5 is $1,000, while five billion tokens of output is $100,000. Across one provider's full catalog — from small-model cache hits at $0.01 to frontier output at $40 — the same headline spans $50 to $200,000.

Four thousand times apart, for the exact same sentence on a panel.

That is what I have started calling "token theater": bragging about raw token volume with no unit of work and no dollar figure attached. On that panel, I fell straight into it. So here is the corrected record — and what our inference bill actually looks like once you open the ledger.

## Two very different bills

The first mistake founders make when talking about "our inference spend" is lumping two completely different P&L lines into one bucket.

The five-billion-tokens-a-week number I quoted on the panel is **internal R&D spend** — engineers running coding agents to build software. Like my fellow panelist, our cash out the door on developer tooling is nowhere near raw list API rates, because `[TBD — pending finance/board clearance: subscription vs. API split and actual weekly/monthly spend per developer, or % of engineering OpEx]`. That bill matters (especially as providers tighten flat-rate limits), yet it behaves like developer tooling. It scales with headcount.

The bill that actually decides whether you have a durable business sits on a different line: **production inference**. Every time our product runs for a customer, it burns real compute straight out of gross margin.

In our product, that workload is inference-heavy by design. Customers do not see a chat box; behind the scenes, multiple agents work adversarially to examine a litigation case from every angle — sometimes for several hours, investing millions of tokens on a single case. On our P&L today, internal developer inference and production customer inference split roughly `[TBD — pending finance/board clearance: X% R&D / Y% production COGS, or ratio]`.

Once you separate those two lines, the real shape of the spend comes into focus.

## What actually eats the money

Ask an engineer who has not studied their own inference invoice where the bill goes, and they will almost always point at output tokens. Output tokens cost five times more than base input tokens on most frontier models, so intuition says the model's writing is the culprit.

Wrong.

In a multi-turn agent loop, every step re-sends the growing history, tools, and retrieved context back into the model. A [2026 study of agent token consumption](https://arxiv.org/abs/2604.22750) across twelve frontier models found that **input tokens account for 97% to 99% of all tokens consumed** — even in short runs averaging under six turns. TikTok saw the same in its production QA agent: [input tokens drove roughly 78% of total dollar cost](https://developers.tiktok.com/blog/tiktok-saves-50-percent-with-prompt-caching), and adding prompt caching cut daily spend by 40% to 50% in about fifty lines of code.

Our own production bill behaves the same way, amplified by multi-hour adversarial runs.

In a typical production month, our raw tokens split `[TBD — pending finance/board clearance: X% cache reads, Y% uncached input & cache writes, Z% output]`. Converted into dollars, the mix flips: `[TBD — pending finance/board clearance: dollar share — e.g. uncached input/writes A%, output B%, cache reads C%]`.

That makes prompt-cache hit rate a gross-margin lever, not a backend detail. At our current cache hit rate of `[TBD — pending finance/board clearance: X%]`, our blended rate lands at `[TBD — pending finance/board clearance: $X.XX per million tokens, or normalized index]`. Break prefix stability with one careless dynamic timestamp or unsorted tool list (a mistake almost every agent team makes once), and your cost per run jumps overnight while product quality stays identical.

## Unit economics: the number that actually matters

A year ago, boards wanted to hear your AI strategy. Today, as [ICONIQ's July 2026 survey of over 300 software executives](https://www.iconiq.com/growth/reports/state-of-ai-2026) put it, they want AI unit economics.

It is no surprise why. Back in 2020, Andreessen Horowitz warned that [AI companies sit awkwardly between software and services](https://a16z.com/the-new-business-of-ai-and-how-its-different-from-traditional-software/), running at 50% to 60% gross margins instead of SaaS's 60% to 80%+. In 2025, [Bessemer Venture Partners](https://www.bvp.com/atlas/the-state-of-ai-2025) measured the gap across twenty breakout AI startups: hypergrowth "Supernovas" averaged **25% gross margins** (often negative), while durable "Shooting Stars" averaged **60%**. By mid-2026, ICONIQ found AI product gross margins climbing from **45% to a projected 53%**, with one structural shift every founder should notice: as products scale past beta, talent's share of cost falls while model inference rises.

To be fair, low early margins are not fatal on their own. Sarah Wang and Martin Casado rightly argue that [questioning early margins can be a lazy cliché](https://a16z.com/questioning-margins-is-a-boring-cliche/) — introductory tiers always look ugly before you route traffic and cache prefixes. The danger is not starting at 55% margin; it is flying blind when a heavy customer doubles their usage.

So to honor the rule I broke on that panel — no scale metric without a unit and a cost — here is our production ledger anchored to the unit our customers actually buy (one case):

- **Tokens per case:** `[TBD — pending finance/board clearance: median X million / p95 Y million tokens per case]`
- **Cost per case:** `[TBD — pending finance/board clearance: $X median / $Y p95 — or normalized index: baseline quarter 1.00x → current 0.XXx]`
- **Gross margin & COGS share:** `[TBD — pending finance/board clearance: inference as X% of revenue or Y% of COGS; gross margin band/trajectory]`
- **Cost trajectory:** `[TBD — pending finance/board clearance: change over the last N quarters on comparable case complexity]`

Wait — did our cost per case fall simply because model prices dropped?

Only partly. [Epoch AI's 2026 analysis](https://epoch.ai/publications/the-plunging-price-of-thought) found that hitting a fixed capability level has gotten **47% cheaper per quarter** since 2023 — roughly **13× per year** (a16z previously dubbed the trend ["LLMflation"](https://a16z.com/llmflation-llm-inference-cost/) at ~10× per year). Scoring 75% on PhD-level science questions dropped 725-fold in under eighteen months, like a $50,000 car dropping to $69.

Here is the catch: **your monthly bill does not drop 13× just because yesterday's model got cheaper.** Every time unit prices fall, your team finds a deeper adversarial check or a larger document set that was unaffordable six months ago. If you wait for model deflation to rescue your margins, your own product ambition will spend the savings first.

What actually moved our cost-per-case curve was deliberate engineering across three levers:

1. **Model routing:** `[TBD — pending finance/board clearance: frontier vs. mid-tier vs. fast-model split, and which sub-tasks moved down a tier without hurting quality]`
2. **Caching and context hygiene:** `[TBD — pending finance/board clearance: measured cost reduction from prompt caching and trimming context bloat]`
3. **Async execution and depth caps:** OpenAI discounts background completion windows by [30% to 40%](https://developers.openai.com/api/docs/pricing) for two- to eight-hour jobs — and multi-hour litigation runs do not need sub-second latency. `[TBD — pending finance/board clearance: impact of batch/async tiers and adversarial loop caps]`

## How the bill changes engineering decisions

Anyone who has run an ultra-marathon knows that going out too fast at mile five feels heroic and wrecks you at mile fifty. You do not get extra credit for burning matches on the flats.

Agent depth works the exact same way.

The sharpest finding in [that 2026 agent-cost paper](https://arxiv.org/abs/2604.22750) is about variance: on the **exact same task**, the costliest run typically burned **twice as many tokens** as the cheapest — without reliably improving accuracy. Costlier runs mostly thrashed, re-reading and re-editing the same files. Even better, letting an agent inspect the task first and trigger a pre-execution budget alert avoided roughly **31% of execution cost**.

The fact is that more inference is not automatically more rigor. Sometimes it is just an expensive loop arguing with itself.

Once we put a dollar figure next to every case run, our engineering debates changed overnight. Before, proposing another adversarial pass was philosophical: *might this catch one more edge case?* After, it became concrete: *is that extra pass worth `[TBD — pending finance/board clearance: $X / Y% more cost per case]` on this kind of case?*

Take `[TBD — pending finance/board clearance / author input: one sanitized example where the team said NO to extra agent depth — what was cut, capped, or routed down, and what happened to cost and quality]`, for example.

Knowing the bill also tells you when to spend *more*. We do not want a flat budget across every case. A `[TBD — pending finance/board clearance / author input: routine case type]` has a clear ceiling (`[TBD — pending finance/board clearance: target cost/depth band]`). A `[TBD — pending finance/board clearance / author input: complex, high-stakes litigation case]` earns multi-hour frontier runs at `[TBD — pending finance/board clearance: higher cost/depth band]` because catching one buried contradiction dwarfs the inference cost.

Depth stopped being a badge of honor. It became an engineering budget tied to stakes.

## For founders: manage inference like COGS, not like an API key

In traditional SaaS, you wrote the code once, hosted it for pennies, and priced by the seat. If a power user lived inside your product twelve hours a day, you popped champagne.

AI flips that equation. As a16z's pricing team noted, [selling flat seats for a generative AI product can put you in the position of hoping your customers do not use it](https://a16z.com/pricing-packaging-ai-b2b-prosumer/). One enthusiastic customer running deep agent loops all day can quietly turn a healthy account upside down.

That is why pricing is being rebuilt. In ICONIQ's 2026 survey, consumption pricing jumped from 35% to 42% in six months, outcome pricing rose from 18% to 23%, and companies now blend 1.7 pricing models. Look at [Intercom's Fin](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes): $0.99 per resolved conversation, $0 for failed or escalated attempts — so every wasted loop comes straight out of Intercom's gross margin.

As a December 2026 a16z piece on [AI revenue](https://a16z.com/whose-revenue-is-it-tokens-credits-and-revenue-recognition-in-the-age-of-ai/) put it: **a token is the provider's unit** (like a kilowatt-hour on an electric bill); **your unit** is the case, resolution, or credit your customer buys. When revenue is flat and kilowatt-hours are uncapped, finance cannot fix your margin in a spreadsheet. Engineering has to build the meter into the product.

Rule-of-thumb, treat inference like a factory treats raw steel — not like a developer's credit card on an API console:

- **Do make sure every token dashboard has a dollar column and a business unit next to it.** Separate R&D tooling from production COGS on day one, and retire token theater.
- **Track the distribution, not just the mean.** Agentic cost has a nasty right tail — your p95 runs and failed loops are where margins bleed.
- **Put COGS levers in engineers' hands.** Model routing, cache hit rates, async windows, and loop caps are product decisions, not quarterly procurement exercises.
- **Set worth-it thresholds before volume scales.** Decide which workflows earn frontier depth and which get capped before your best customers become your worst-margin cohort.

## Correcting the record

So let me return to that roundtable and finish the sentence I left hanging.

Yes, our engineers push around five billion tokens per developer per week — at an actual cost of `[TBD — pending finance/board clearance: $X per developer per week/month, or normalized equivalent]`, cushioned by how we combine subscriptions and API usage. And on the production side, where inference is real COGS, our product runs `[TBD — pending finance/board clearance: tokens per case and cost per case / normalized index]`, yielding `[TBD — pending finance/board clearance: gross margin reality / trajectory]` — not by hoping model prices fall faster than our ambition, but by managing every run like the cost of goods it is.

The token count was never the story. The unit and the bill were.

Next time someone on a panel — or inside your own company — tells you how many billion tokens they burned last week, will you ask them what it cost and what it bought?
