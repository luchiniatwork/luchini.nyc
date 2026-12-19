---
title: "Adversarial agents are our product"
layout: post
date: 2026-12-25
tags: ["technology", "management"]
draft: true
---

Everyone in software engineering is having the same argument: how on earth do you verify all the code AI agents are writing?

Teams went from complaining engineering was too slow to complaining pull requests arrive faster than any human can read them. Every week a new tool promises to review your AI code with AI, and senior engineers wonder if they are just moving the pile from one desk to another.

At our company, we did not hit this wall in our own codebases first. We hit it because adversarial verification *is* our product.

We build AI for litigation defense, helping enterprise legal teams evaluate live lawsuits, exposure signals, and settle-versus-fight calls where being wrong has courtroom consequences. Break a line of CSS and a button looks crooked for ten minutes. Misread a key fact in a lawsuit and a company misprices its reserve or walks into a settlement blind.

On a founder roundtable earlier this year, I listened to other CTOs describe their review bottlenecks and realized something. Everything we learned the hard way verifying agent-written judgments on lawsuits transfers directly to verifying agent-written code.

And those lessons are not the ones the industry is converging on.

## Invisible agents, courtroom stakes

When people hear "AI agents in a product," they picture a chat sidebar and a cheerful bot narrating its own thoughts.

We made a very different strategic bet. On that roundtable, I put it plainly: we are rolling out agents across our product, even though our customers never really see them. There is no agent avatar asking the general counsel what they would like to do today.

They never see them.

At the mechanism level (without giving away the kitchen recipe), here is what happens when a complex case enters the system. Instead of asking one model to read the record and write a neat summary, multiple agents work adversarially, pushing and testing the case from opposing angles. Depending on the size of the matter, that process runs for several hours and invests several million tokens before anything reaches a human attorney.

> **[TBD — Tiago: legal-safe product boundary check]** *Confirm whether this mechanism-level description is cleared as-is or should be tightened/expanded (e.g., mentioning source attribution or exposure/reserve framing as shown publicly on theoai.ai, vs. keeping strictly to "opposing angles").*

Now, "several million tokens" sounds impressive in a pitch deck, which is usually a red flag. A scale metric without a unit and a cost attached is just hand-waving.

Tolstoy's *War and Peace* runs about 561,000 words, or roughly [750,000 to 1,000,000 tokens](https://howmanytokens.io/how-many-tokens-in-a-book/) depending on the tokenizer. Spending 5 million tokens on a complex lawsuit means our agents are reading, arguing, and counter-arguing through the equivalent of five or six copies of *War and Peace* for one case.

At late-2026 uncached frontier API list prices — [$4 per million input tokens and $20 per million output tokens](https://docs.anthropic.com/en/docs/about-claude/pricing) on a tier like Claude Opus 5.5, or up to [$8 input and $40 output](https://developers.openai.com/api/docs/pricing) on the heaviest flagship tiers — a 5-million-token run (4 million input, 1 million output before caching) costs roughly **$36 to $72 per case**, and less once prompt caching kicks in.

Compare that to the real-world yardstick. Per [Clio's 2026 Legal Trends data](https://www.clio.com/resources/legal-trends/compare-lawyer-rates/), the average U.S. corporate litigation lawyer bills **$484 an hour** (just over $8 a minute). Investing $36 to $72 of compute to stress-test a complex case for hours costs less than ten minutes of one litigator's time.

Running that pipeline every day forced four hard lessons onto us. Every one of them maps straight onto the code-verification problem everyone is fighting today.

## Lesson 1: verification is not approval

On that same roundtable, Bryan Helmkamp (founder of Code Climate and CEO of Qlty Software) put his finger directly on what is breaking inside engineering orgs.

"I think most people have kind of conflated verification and approval," Bryan said, "but they're really two different things."

A minute later he described the exact symptom: "Things are just getting jammed at the final step … their most senior engineers are just kind of getting fire hosed with all these changes, and so they're actually losing senior engineer capacity."

The 2026 data backs him up cold. In [Sonar's 2026 developer survey](https://www.sonarsource.com/blog/ai-coding-trust-gap/) of over 1,100 engineers, AI already accounted for 42% of committed code, yet **96% do not fully trust AI-generated code** and 61% say it often "looks correct but isn't reliable." Even so, only 48% always verify it before committing, partly because 38% report reviewing AI code takes *more* effort than reviewing a human colleague's code.

Workflow telemetry is even blunter. A two-year study by [Faros AI across 22,000 developers and 4,000+ teams](https://www.faros.ai/blog/ai-acceleration-whiplash-takeaways) found pull request sizes up 51%, median time in code review up **441.5% (roughly fivefold)**, bugs per developer up 54%, and production incidents per merged pull request more than tripled. Meanwhile, pull requests merged with *no review at all* climbed 31.3%.

It is no surprise that teams are drowning. We took two separate jobs and glued them onto the same green merge button.

**Verification** builds evidence: does this artifact survive the facts, the tests, and the edge cases? **Approval** takes accountability: given that evidence, are we willing to accept the risk and ship?

When humans wrote code slowly, one senior engineer could do both in twenty minutes. At agent speed, that habit decays into "approval theater" — a tired reviewer skimming a 600-line idiomatic diff, typing "LGTM," and clicking merge so the queue stops blinking.

Litigation never confuses those two jobs. A trial partner does not approve a settlement by personally reading 40,000 raw discovery pages the night before court. A verification apparatus builds the cited evidentiary record first, and the partner approves the *decision*.

As Bryan [argued on the Qlty blog](https://qlty.sh/blog/ai-code-is-exploding-your-verification-needs-to-catch-up), the bottleneck is no longer generating code. It is verifying it.

## Lesson 2: adversarial beats consensual

Once teams accept they need automated verification, their first instinct is predictable: point a polite AI reviewer at the pull request, or drop three agents into a group chat to collaborate toward consensus.

Wrong.

I must confess we underestimated how politely wrong language models want to be when you first let them review work. Models trained on human preference feedback are rewarded for sounding helpful and agreeable. That is lovely for restaurant advice (less lovely when your argument has a fatal hole in it).

> **[TBD — Tiago: personal confession / early mistake]** *Confirm or replace the paragraph above with a brief, real, legal-safe detail of an early mistake on consensual or single-pass verification (or keep it general).*

The literature is blunt. [Huang et al. (ICLR 2024)](https://arxiv.org/abs/2310.01798) showed LLMs struggle to self-correct reasoning without external feedback and often make answers *worse*. [Liang et al. (EMNLP 2024)](https://arxiv.org/abs/2305.19118) called this "Degeneration-of-Thought": once a model picks a stance, self-reflection mostly rationalizes it.

Meanwhile, Anthropic researchers ([Sharma et al., ICLR 2024](https://arxiv.org/abs/2310.13548)) documented systematic sycophancy across frontier assistants. Adding *more* collaborative agents does not automatically fix it either. A NeurIPS 2025 study ([Choi, Zhu, and Li](https://arxiv.org/abs/2508.17536)) proved generic multi-agent debate induces a *martingale* over beliefs, while an ACL 2025 paper ([CONSENSAGENT](https://aclanthology.org/2025.findings-acl.1141/)) caught collaborative agents reinforcing each other's errors through inter-agent sycophancy.

So why does *adversarial* verification work where polite review stalls?

Because the incentives are wired to dismantle the artifact, not flatter it.

Common-law courts learned this centuries ago. Legal scholar John Henry Wigmore called cross-examination ["beyond any doubt the greatest legal engine ever invented for the discovery of truth"](https://en.wikipedia.org/wiki/Adversarial_system), while warning that skilled counsel can also make truth look false. You do not ask one lawyer to write a balanced essay about both sides. You assign opposing mandates, force every claim to cite evidence, and let a separate judge decide what survived.

Machine learning has measured that exact asymmetry. In an ICML 2024 Best Paper, [Khan et al.](https://arxiv.org/abs/2402.06782) pitted two competing LLM experts (adversarial debate) against a single expert questioned by a judge ("consultancy") across 1,000+ hours of human evaluation. Non-expert human judges jumped from 60% (naive) and 78% (single consultant) to **88% with adversarial debate**, and non-expert LLM judges jumped from 48% and 54% to **76%**.

Even sharper: making a lone consultant *more persuasive* actually **lowered** judge accuracy, because a stronger single reviewer just sold the wrong answer harder. Making *adversarial debaters* more persuasive **raised** judge accuracy, because truth holds up better under cross-examination — *provided* every argument cited verified quotes from the source text.

Without grounding, two adversarial agents are just two eloquent fabulists yelling in an empty room. In litigation, grounding means citations tied to the record. In software, we have an even sharper edge: compilers, type checkers, test suites, and static analyzers. Pair deterministic checks with an adversarial verifier rewarded for breaking the diff, and approval theater collapses fast.

Look at [Faros AI's 28-PR experiment](https://www.faros.ai/blog/what-ai-caught-in-prs-our-human-reviewers-had-approved): they replayed 28 merged pull requests humans had already stamped "LGTM" through two independent models (one Anthropic, one OpenAI, no shared first-pass context). Between 3 and 14 critical findings turned up on every pull request, including a billing bug double-counting savings ($5.15 instead of $1.15) and a connection handler skipping cleanup.

Every single one had passed human review. Not one came back clean.

> **[TBD — Tiago: concrete transferable example #1 (cleared for publication)]** *Insert one sanitized, legal-safe litigation verification catch (what an adversarial challenge uncovered that a single-pass review missed — e.g., a factual contradiction, timing gap, or overlooked defense angle) and connect it to the analogous failure mode in software verification.*

The fact is that a reviewer rewarded for agreement will hand you agreement. A verifier rewarded for finding cracks, and forced to bring receipts, will hand you the truth.

## Lesson 3: verification depth scales with blast radius

When engineers hear "adversarial verification running for hours," they often jump to the wrong conclusion: *more verification is always better; let us run five adversarial models on every pull request!*

No. Verification depth is not a virtue. It is a budget decision.

I pack for this the way I pack for a race. Heading into a 50-mile mountain ultra, I carry headlamps, backup batteries, extra calories, and rain gear. Getting caught exposed at mile 40 can wreck your race or worse. Strap that same pack on for a four-mile neighborhood jog before breakfast, and people will rightly question your sanity.

The same rule-of-thumb governs verification compute.

On an enterprise lawsuit with six- or seven-figure exposure, spending 5 million tokens ($36 to $72 at uncached frontier list prices) and several hours of compute is dirt cheap against a $484/hour litigator.

Translate that into software engineering, with a unit and a cost on every tier:

- **Low blast radius** (copy tweaks, docs, isolated CSS): deterministic CI only (typecheck, linter, unit tests). Zero adversarial LLM rounds. Cost: fractions of a cent in CI minutes.
- **Medium blast radius** (standard features, internal endpoints, routine refactors): deterministic checks plus a bounded adversarial pass of roughly 200,000 input tokens and 30,000 output tokens across one or two independent models. At $4/$20 per million tokens (uncached list price), that runs **$1.40 to $2.80 per pull request**.
- **High blast radius** (auth, billing, permissions, migrations, core logic): deterministic checks, integration tests, multi-round adversarial verification across independent model families attacking stated invariants, and explicit human sign-off. Even at 1 to 2 million tokens (**$7 to $15 per change** uncached), compare it to one outage or leaked tenant record.

What happens when you forget verification is a budget? Look at the other half of [Faros AI's 28-PR experiment](https://www.faros.ai/blog/what-ai-caught-in-prs-our-human-reviewers-had-approved). Their merge gate only blocked on P0 and P1 bugs, yet an auto-fix helper kept looping on P2 and P3 nits until every small edit triggered a fresh review.

One engineer's review loop ran all night until a VPN disconnect killed it, and a *documentation pull request* went through **13 review rounds**. Their takeaway belongs on every manager's wall: *"Without a severity cutoff, an AI reviewer will keep finding things to fix and keep charging you for it."*

Test-time scaling research echoes the same point. In [*Large Language Monkeys*](https://arxiv.org/abs/2407.21787), Brown et al. pushed a coding model's SWE-bench Lite solve rate from **15.9% to 56%** by sampling 250 candidates instead of 1, *when paired with a crisp verifier*. Without sharp stopping rules, extra compute plateaus and burns cash.

Do make sure your stopping rule matches your blast radius. Every verification loop needs a severity floor, a token cap, and an exit condition. Otherwise you have not built a safety net — you have built a polite meter that never stops ticking.

## Lesson 4: humans own boundary judgment, not exhaustive inspection

If verification is separated from approval, wired adversarially, and budgeted by blast radius, what are the humans supposed to do?

Not read 800-line AI diffs line by line for six hours a day.

Forty years ago, psychologist Lisanne Bainbridge published [*Ironies of Automation*](https://doi.org/10.1016/0005-1098%2883%2990046-8) in *Automatica*. Summarizing vigilance studies ([reviewed here](https://www.nitros-ejd.org/ironies-of-automation-by-daniel-friesen-esr11/index.html)), she wrote an uncomfortable sentence: **"it is impossible for even a highly motivated human being to maintain effective visual attention towards a source of information on which very little happens, for more than about half an hour."**

Think about your pull-request queue. When 90% of an agent-written diff is clean boilerplate and one subtle bug hides on line 412, turning a senior engineer into a human linter guarantees failure. Past thirty minutes, vigilance collapses and we are straight back to approval theater.

Yet Bainbridge also warned of the flip side: cut humans out completely, and their mental model erodes until they cannot intervene when something novel breaks.

So where *does* human attention win? At the boundaries.

In 1957, English judge Lord Denning framed the courtroom division of labor in one sentence ([quoted by Duke Law's Center for Judicial Studies](https://judicialstudies.duke.edu/2025/12/adversarial-vs-inquisitorial-systems-explained/)) that every engineering leader should borrow: *"Let the advocates one after the other put the weights into the scales — the 'nicely calculated less or more' — but the judge at the end decides which way the balance tilts, be it ever so slightly."*

In litigation, our adversarial agents do the exhaustive scouring across the record, testing competing narratives and surfacing contradictions with citations. The attorney owns boundary judgment: risk tolerance, strategic posture, client context, and the settle-or-fight call.

In software, deterministic checks and adversarial verifiers do the exhaustive scouring. The senior engineer owns boundary judgment: defining invariants up front, setting blast-radius tiers, guarding architecture, and adjudicating the hard calls when two verifiers disagree.

> **[TBD — Tiago: concrete transferable example #2 (cleared for publication)]** *Optional second concrete example from engineering/product — a moment where adversarial verification narrowed a messy change down to one genuine boundary judgment only a human could make (product trade-off, architectural risk, or compliance call).*

That keeps your best engineers close to real trade-offs instead of burning their sharpest hours hunting off-by-one bugs inside machine-generated boilerplate.

## Verification is a process, not a vibe

Put the four lessons together and the gap in the current debate is obvious.

Most teams still treat verification as either a **role** ("senior engineers will catch it in review") or a **vibe** ("we turned on an AI code-review bot, so we're covered"). One burns out your best people; the other fills pull requests with polite noise nobody trusts.

Running adversarial agents on real lawsuits taught us that verification is neither a role nor a vibe. It is a designed process, just as engineered as the agents writing the work.

Separate evidence-gathering from sign-off, wire verifiers to challenge with receipts, budget depth against blast radius with explicit unit costs and stopping rules, and put humans at the boundaries.

The agents are already writing the code, and they are not slowing down for our review queues. Are we going to keep throwing human approval theater at a machine-speed firehose — or are we finally going to design verification like we mean it?
