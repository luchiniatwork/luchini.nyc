---
title: "Adversarial agents are our product"
layout: post
date: 2026-12-25
tags: ["technology", "management"]
draft: false
---

Everyone in software engineering is having the same argument: how on earth do you verify all the code AI agents are writing?

Teams went from complaining engineering was too slow to complaining pull requests arrive faster than any human can read them. Every week a new tool promises to review your AI code with AI, and senior engineers wonder if they are just moving the pile from one desk to another.

At our company, we did not hit this wall in our own codebases first. We hit it because adversarial verification *is* our product.

We build AI for litigation defense, helping enterprise legal teams evaluate live lawsuits, exposure signals, and settle-versus-fight calls where being wrong has courtroom consequences. Break a line of CSS and a button looks crooked for ten minutes. Misread a key fact in a lawsuit and a company walks into a settlement blind.

On a founder roundtable earlier this year, listening to other CTOs describe their code-review bottlenecks, something clicked. Everything we learned verifying agent-written judgments on lawsuits transfers directly to verifying agent-written software — and it is not what the industry is converging on.

## Invisible agents, courtroom stakes

When people hear "AI agents in a product," they picture a chat sidebar and a cheerful bot narrating its own thoughts.

We made a very different bet. On that roundtable, I put it plainly: we are rolling out agents across our product, even though our customers never really see them.

They never see them.

At the mechanism level (without giving away the kitchen recipe), here is what happens when a complex case enters the system. Instead of asking one model to read the record and write a neat summary, multiple agents work adversarially, testing the case from opposing angles. Depending on the matter, that runs from several hours to several days — investing millions, and sometimes billions, of tokens before anything reaches a human attorney.

For a quick yardstick: Tolstoy's *War and Peace* runs about 561,000 words, or roughly [750,000 to 1,000,000 tokens](https://howmanytokens.io/how-many-tokens-in-a-book/). A complex case means agents arguing through a shelf of books, and sometimes an entire small library. Exact token prices move every quarter, so any dollar figure I print today will age fast. What does not age is the ratio: cost per verified outcome versus the cost of being wrong.

Running that pipeline every day forced four hard lessons onto us.

## Lesson 1: verification is not approval

On that same roundtable, a fellow panelist who has spent his career building code-quality tools named the exact fracture inside engineering orgs.

"I think most people have kind of conflated verification and approval," he said, "but they're really two different things."

A minute later he described the consequence: "Things are just getting jammed at the final step … their most senior engineers are just kind of getting fire hosed with all these changes, and so they're actually losing senior engineer capacity."

Earlier in this series, I wrote about how that flood turns human review into [social capital sacrifice](/posts/social-capital-sacrifice). Underneath sits an even simpler design mistake: we glued two separate jobs onto the same green merge button.

**Verification** builds evidence: does this artifact survive the facts, tests, invariants, and edge cases? **Approval** takes accountability: given that evidence, are we willing to accept the risk and ship?

When humans wrote code slowly, one senior engineer could do both in twenty minutes. At agent speed, conflating them decays into "approval theater" — a tired reviewer skimming a 600-line diff, typing "LGTM," and clicking merge so the queue stops blinking.

Litigation never confuses those two jobs. A trial partner does not approve a settlement by reading 40,000 raw discovery pages the night before court. A verification apparatus builds the evidentiary record first; the partner approves the *decision*.

Stop asking human approval to do the work of automated verification. Separate the engine that builds evidence from the human who accepts the risk.

## Lesson 2: adversarial beats consensual

Once teams separate verification from approval, their first instinct is predictable: point a polite AI reviewer at the pull request, or drop three agents into a group chat to collaborate toward consensus.

Wrong.

I must confess we underestimated how politely wrong language models want to be. If you read my earlier post on [each AI agent's *mētis*](/posts/we-dont-have-a-word-for-what-models-are), you already know why: the same eager-to-please character that shines in brainstorming quietly papers over a fatal flaw in review. Dropping multiple agents into a polite chat does not fix it either — researchers proved generic multi-agent debate drifts into a [martingale](https://arxiv.org/abs/2508.17536) where back-and-forth does not raise expected accuracy, while [inter-agent sycophancy](https://aclanthology.org/2025.findings-acl.1141/) leaves agents reinforcing each other's mistakes.

Why does *adversarial* verification work where polite review stalls? Because the incentives are wired to dismantle the artifact, not flatter it.

Common-law courts figured this out centuries ago. Legal scholar John Henry Wigmore called cross-examination ["beyond any doubt the greatest legal engine ever invented for the discovery of truth"](https://en.wikipedia.org/wiki/Adversarial_system). You do not ask one lawyer to write a balanced essay about both sides; you assign opposing mandates, tie every claim to evidence, and let a separate judge decide what survived.

Machine learning has measured that exact asymmetry. In an ICML 2024 Best Paper, [Khan et al.](https://arxiv.org/abs/2402.06782) compared two competing LLM debaters against a single expert questioned by a judge. Non-expert human judges jumped from 60% (naive) and 78% (single expert) to **88% with adversarial debate** — and making a lone expert *more persuasive* actually **lowered** accuracy, while making adversarial debaters more persuasive **raised** it, provided every claim cited verified quotes from the source text.

Without grounding, two adversarial agents are just two eloquent fabulists yelling in an empty room. In litigation, grounding is the case record; in software, we have compilers, type checkers, tests, and static analyzers.

In our litigation work, the most common catch is **factual contradictions** — the exact "needle in a haystack" tired humans (and polite single-pass summaries) simply blaze straight through. A timeline detail in one document quietly contradicts testimony hundreds of pages away. In software, it is the same bug class: an assumption in one module violating a state transition or permission check three files over.

Look at [Faros AI's 28-PR experiment](https://www.faros.ai/blog/what-ai-caught-in-prs-our-human-reviewers-had-approved): they replayed 28 merged pull requests humans had stamped "LGTM" through two independent models (one Anthropic, one OpenAI, no shared context). Every single one returned 3 to 14 critical findings, including a live billing bug double-counting savings ($5.15 instead of $1.15).

Not one came back clean. The fact is that a reviewer rewarded for harmony gives you harmony; a verifier rewarded for finding cracks, with receipts, gives you the truth.

## Lesson 3: verification depth scales with blast radius

When engineers hear "adversarial verification running for hours or days," they jump to the wrong takeaway: *let us run five adversarial models on every pull request!*

No. Verification depth is not a virtue. It is a budget decision.

I pack for this the way I pack for a race. Heading into a 50-mile mountain ultra, I carry headlamps, backup batteries, extra calories, and rain gear. Strap that same pack on for a four-mile neighborhood jog before breakfast, and people will rightly question your sanity.

The same rule-of-thumb governs verification compute — scale depth and cost to blast radius:

- **Low blast radius** (copy tweaks, docs, isolated CSS): deterministic CI only (typecheck, linter, unit tests). Zero adversarial LLM rounds; pennies of CI time.
- **Medium blast radius** (standard features, routine refactors): deterministic checks plus a single bounded adversarial pass across one or two independent models — a few dollars per pull request at most.
- **High blast radius** (auth, billing, permissions, migrations, core logic): deterministic checks, integration tests, multi-round adversarial verification attacking stated invariants across independent model families, plus explicit human sign-off — tens of dollars per change, cheap beside one outage or leaked tenant record.

Forget that verification is a budget and look what happens. In the other half of [Faros AI's 28-PR experiment](https://www.faros.ai/blog/what-ai-caught-in-prs-our-human-reviewers-had-approved), their merge gate only blocked on P0 and P1 bugs, yet an auto-fix helper kept looping on P2 and P3 nits. One engineer's review ran all night until a VPN disconnect killed it, and a *documentation pull request* went through **13 review rounds**.

Their lesson belongs on every manager's wall: *"Without a severity cutoff, an AI reviewer will keep finding things to fix and keep charging you for it."*

Do make sure your stopping rule matches your blast radius. Every verification loop needs a severity floor, a budget cap, and an exit condition — otherwise you have not built a safety net, just a polite meter that never stops ticking.

## Lesson 4: humans own boundary judgment, not exhaustive inspection

If verification is separated from approval, wired adversarially, and budgeted by blast radius, what are the humans supposed to do?

Not read 800-line AI diffs line by line for six hours a day.

Forty years ago, psychologist Lisanne Bainbridge published [*Ironies of Automation*](https://doi.org/10.1016/0005-1098%2883%2990046-8) in *Automatica*. Summarizing vigilance studies ([reviewed here](https://www.nitros-ejd.org/ironies-of-automation-by-daniel-friesen-esr11/index.html)), she wrote: **"it is impossible for even a highly motivated human being to maintain effective visual attention towards a source of information on which very little happens, for more than about half an hour."**

When 90% of an agent-written diff is clean boilerplate and one subtle bug hides on line 412, turning a senior engineer into a human linter guarantees failure. Past thirty minutes, vigilance collapses and we are straight back to approval theater. Yet Bainbridge also warned of the flip side: remove humans altogether, and their mental model erodes until they cannot intervene when something novel breaks.

Where does human attention win? At the boundaries.

In 1957, English judge Lord Denning framed the courtroom division of labor in one sentence ([via Duke Law](https://judicialstudies.duke.edu/2025/12/adversarial-vs-inquisitorial-systems-explained/)): *"Let the advocates one after the other put the weights into the scales — the 'nicely calculated less or more' — but the judge at the end decides which way the balance tilts, be it ever so slightly."*

In litigation, adversarial agents scour the record and surface contradictions; the attorney owns risk tolerance, strategy, and the settle-or-fight call. In software, deterministic checks and adversarial verifiers scour the diff; the senior engineer defines invariants, sets blast-radius tiers, guards architecture, and adjudicates the hard calls when verifiers disagree.

## Verification is a process, not a vibe

Most teams still treat verification as either a **role** ("senior engineers will catch it in review") or a **vibe** ("we turned on an AI review bot, so we're covered"). One burns out your best people; the other fills pull requests with polite noise nobody trusts.

Running adversarial agents on real lawsuits taught us that verification is neither. It is a designed process: separate evidence-gathering from sign-off, wire verifiers to challenge with receipts, budget depth against blast radius with clear stopping rules, and put humans at the boundaries.

The agents are already writing the code, and they are not slowing down for our review queues. Are we going to keep throwing human approval theater at a machine-speed firehose — or are we finally going to design verification like we mean it?
