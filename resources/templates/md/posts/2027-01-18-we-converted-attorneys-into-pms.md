---
title: "We converted attorneys into PMs"
layout: post
date: 2027-01-18
tags: ["management", "technology"]
draft: true
---

<!--
WORKING SKELETON / EARLY DRAFT — GATED (NextView Panel Series, Priority 6 of 8)
Planned launch: 2027-01-18 (review wake-up: 2027-01-14).
Target length when complete: 1,800–2,200 words.
Research notes: docs/research/2027-01-18-we-converted-attorneys-into-pms.md
Standing series rule: no scale metric without a unit and a cost attached.
Sensitivity gate: real people, real org decision — draft WITH the team, not about them.
Do NOT remove draft: true until the resolution story and team alignment blockers are resolved.
-->

Earlier this year, I sat on a founder roundtable about building engineering organizations in the AI era. Midway through the conversation, I confessed something that made the moderator pause mid-sentence.

We had eliminated our dedicated design role along the way — a decision that, as I put it in the room, we sometimes celebrate and sometimes regret. At the same time, we had started converting practicing attorneys into product managers.

The moderator looked across the panel and realized she was staring at two mirror-image org charts. A fellow panelist had built his product with designers and engineers, and no PMs at all. We had engineers and former litigators acting as PMs, and no dedicated designers.

Her question cut straight through the polite conference chatter: *who is actually responsible for what these days?*

## The bet, plainly

For twenty years, software teams ran on a familiar three-legged stool: product managers decided *what* to build, designers decided *how it should feel and flow*, and engineers built it. Everyone knew their lane, and everyone complained about the handoffs between them.

AI did not kill that stool overnight. It simply made the third leg — writing code and spinning up working prototypes — dramatically cheaper and faster.

And once implementation stops being the scarcest resource, the walls between roles start melting fast. According to [Figma's 2026 AI report](https://www.figma.com/blog/2026-ai-report/) (a survey of more than 8,400 product builders across ten countries — worth reading with the caveat that Figma sells design software), the share of developers doing design work jumped from 44% to 60% in a single year, while designers writing code doubled from 21% to 41%. An earlier [Figma study on shifting roles](https://www.figma.com/blog/2025-shifting-roles-report/) found that 70% of PMs were already building wireframes and 59% were building interactive prototypes.

Inside our own team, that shift took a sharper, more deliberate shape.

We dropped the traditional designer seat. Our engineers drifted closer to product design, working directly on interfaces and interaction flows. Meanwhile, our product people stopped looking like classic Silicon Valley PMs who live inside Figma and A/B test dashboards.

They are litigators. In product discussions, I now listen to them say things like, "Yeah, this is a mass tort for this MDL on that bellwether" — and I must confess there are moments when I have no idea what they are talking about.

That sounds slightly absurd when you say it out loud. And yet there was a very concrete reason we made that bet.

[TBD — gated on team alignment / resolution story: Confirm how to frame the design-role decision and the transition of attorneys into PMs respectfully with the team (avoid sounding dismissive of past designers or speaking on behalf of the converted PMs). If any headcount, ratio, or velocity figure is introduced here, attach both its unit and its cost per the NextView series standing rule.]

## Why we did it: learnability asymmetry

When AI collapses the cost of building software, what is left?

In one simple phrase: **ambiguity resolution**.

Software engineering researchers recently gave this a formal name: [the Specification Paradox](https://arxiv.org/abs/2608.16618). The more capable AI systems become at generating working code, the *more* your outcomes depend on humans who can correctly specify what should be built in the first place. When requirements are vague, [agents fail in predictable ways](https://arxiv.org/abs/2606.20585) — either racing into implementation on wrong assumptions, or burning everyone's patience asking about every minor choice.

Every product team now has to decide where that scarce ambiguity-resolution muscle should live.

In horizontal consumer software, the hardest ambiguity is usually human behavior and interface clarity. In high-stakes vertical software, you collide with a different wall: what I think of as **learnability asymmetry**.

Take U.S. mass-tort litigation, for example. To an outsider, phrases like "MDL" and "bellwether" sound like courtroom trivia. They are not. According to the [Administrative Office of the U.S. Courts](https://www.uscourts.gov/data-news/reports/statistical-reports/judicial-business-united-states-courts/judicial-business-2025/judicial-panel-multidistrict-litigation-judicial-business-2025), at the end of fiscal year 2025 there were **197,118 civil actions pending in Multidistrict Litigation (MDL)** across 45 federal transferee courts — nearly half of the [432,923 total pending civil cases](https://www.uscourts.gov/data-news/reports/statistical-reports/judicial-business-united-states-courts/judicial-business-2025/us-district-courts-judicial-business-2025) in the entire U.S. federal district court system.

Even more striking: since the Judicial Panel on Multidistrict Litigation was created in 1968, it has centralized 1,309,868 civil actions for pretrial proceedings, and only 17,678 — roughly **1.35%** — were ever remanded back to their home courts for trial. Everything else resolves inside a dense procedural world of consolidated dockets, discovery battles, and bellwether test cases.

Now ask yourself a practical management question. Which is faster and more reliable: taking a strong generalist product manager and teaching them ten years of mass-tort litigation instincts, or taking a sharp litigator who already lives in that world and teaching them product craft?

We bet on the second path.

We are hardly alone in noticing this pull. Across vertical AI — a category chasing language-intensive professional services that [Bessemer Venture Partners estimates at 13% of U.S. GDP](https://www.bvp.com/atlas/building-vertical-ai-an-early-stage-playbook-for-founders) — domain depth is no longer a nice-to-have consulting layer. When [Harvey built its custom case-law model with OpenAI](https://openai.com/index/harvey/), simple retrieval fell flat because real attorneys are not asking trivia questions; they are *"finding ammo for your argument."* Fixing it meant putting practicing lawyers directly beside engineers to teach the system how legal reasoning actually works.

For us, learnability asymmetry was the whole thesis. Product habits can be coached in months. Years of courtroom scar tissue cannot.

[TBD — gated on team alignment / resolution story: Add 1–2 paragraphs grounded in how the converted attorneys actually ramped into product craft — what was genuinely easy to learn, what was surprisingly hard, and the real time/coaching cost of that ramp (unit + cost).]

## What worked

[TBD — gated on team alignment / resolution story: Draft this section WITH the converted attorney-PMs and engineering leads. Target beats from the outline:
1. Customer credibility — what changes in a live customer conversation when the person scoping the product has actually practiced the work and speaks MDL/bellwether fluently instead of translating through a glossary.
2. Domain-fluent top-of-funnel triage — 1–2 concrete, sanitized examples where an attorney-PM immediately killed a plausible-sounding feature request or spotted a critical legal edge case that a generalist PM or designer would have missed.
3. Any measurable upside — ONLY if accompanied by both a clear unit and its real cost (NextView standing rule).]

## What hurt: the part we sometimes regret

If I stopped the story right there, this would read like one of those tidy LinkedIn victory laps where every bold org-chart move works out on the first try.

It did not. And pretending otherwise would be dishonest.

When you remove dedicated designers and let engineers and domain-expert PMs carry the interface directly — especially with AI tools accelerating how fast features get built — you do not eliminate design work. You redistribute it to people whose primary instinct is correctness and shipping, not visual hierarchy or interaction coherence.

Nielsen Norman Group recently coined an uncomfortably accurate name for what happens next: [the custodial era of UX](https://www.nngroup.com/articles/ai-ux-debt/). Their observation is blunt — production has become cheaper than UX evaluation. It now takes less time to build a working screen than to decide whether that screen is coherent, trustworthy, or even necessary.

In [their own prototyping tests](https://www.nngroup.com/articles/vague-prototyping/), vague prompts routinely produced what they called **"Frankenstein layouts"** — screens that technically function, yet feel pieced together from unrelated parts, with repeated controls, cluttered hierarchy, and unnecessary cognitive load. And as [a follow-up NN/G analysis](https://www.nngroup.com/articles/ux-agentic-software-factories/) pointed out, handing an AI agent a static design-system file does not solve this either: context can only encode what you already know, not spot the friction a user hits for the first time.

That is the bill that comes due when nobody owns the whole interface.

[TBD — gated on team alignment / resolution story: Replace this marker with 2–3 specific, non-blaming examples from our actual experience — co-authored/aligned with engineering and product:
- Where UI coherence drifted across features built fast by different engineers.
- Where polish debt accumulated (and how UX debt compounds once expert users learn workarounds, per NN/G's UX debt research: https://www.nngroup.com/articles/ux-debt/).
- Where UX ambiguity fell between the cracks — legally accurate workflows that were still awkward to operate, or engineers spending unplanned cycles playing accidental designer (with unit + cost if quantified).]

## The counter-case, steelmanned

On that same roundtable, my fellow panelist made the exact opposite argument — and I want to give his case its full strength, because it is genuinely compelling.

[TBD — confirm attribution: Keep anonymized as "a fellow panelist" (matching Priority 1, *The Agent That Decided My Engineer Was a Bot*) or name Jeff Silver / Opus with permission. Also verify exact framing/unit+cost context for the "20,000 frontline users" figure.]

His team serves roughly 20,000 frontline users — people doing fast, practical work who do not have the patience or training budget to decipher a clunky interface. In his org, there are no traditional PMs at all. Designers sit right next to engineers and own ambiguity resolution end to end. As he put it on the panel, when it comes to getting in the weeds and figuring out how a product will actually solve a customer's problem, he will pick a designer over a PM every time.

There is serious precedent behind that view.

Look at [Linear](https://linear.app/now/designing-remote-work-at-linear). Linear has built one of the most admired software products of the last decade with a team approaching 100 people and [essentially no traditional PM layer](https://www.lennysnewsletter.com/p/how-linear-builds-product). Small teams of two to four engineers and designers assemble around a project, rotate leadership, skip A/B tests, and protect craft through habits like "Quality Wednesdays" (over 1,000 small fixes shipped across two years). Or consider Airbnb, where CEO Brian Chesky [merged classic product management into product marketing](https://www.figma.com/blog/config-brian-chesky-airbnb/) and elevated designers into the role of architects. Chesky gave engineers a line that hits close to home for any runner: building without design *"is like running and one of your legs is shorter than the other."*

So who is right?

Both — and neither, depending on where the hardest ambiguity actually lives in your product.

When you are shipping to 20,000 frontline users who have neither the time nor the training budget to wrestle with a confusing interface, the domain rules are rarely the hardest puzzle. *Friction* is the puzzle. One confusing flow, one unclear screen, and [users bounce on their first try and never come back](https://www.nngroup.com/articles/ux-debt/). In that world, putting ambiguity resolution in the hands of designers is not a stylistic preference. It is survival.

In mass-tort litigation, the failure mode is inverted. A breathtakingly clean UI that mismodels an MDL workflow or misses a procedural distinction is worthless to a litigator on day one. Domain ambiguity is lethal first; interaction ambiguity hurts second.

Where our tradeoff does *not* differ from my fellow panelist's is the part we learned the hard way: **domain fluency buys you forgiveness on polish, not immunity from UX debt.** Even expert users eventually hit cognitive overload when a product grows fast without someone guarding coherence.

[TBD — gated on team alignment / resolution story: Confirm whether this exact contrast between frontline users vs. mass-tort litigators reflects the team's view, and whether there are specific places where our tradeoff *does* match the designer-led model more than we first assumed.]

## What we would do differently — and where we are now

[TBD — PRIMARY BLOCKER (gated on team alignment / resolution story):
Per docs/outlines/we-converted-attorneys-into-pms.md, this section CANNOT be invented and MUST be settled internally before drafting prose. Without a real resolution, the post repeats the panel's "sometimes we regret, sometimes we celebrate" stalemate and hands the takeaway to the designer-led counter-case.

Questions this section needs to answer concretely:
1. Current state of the experiment: Where does design / UX ownership live on our team today? (e.g., fractional/embedded design, design-engineer role, shared UI system + review bar, rehired a designer, or kept the model with explicit guardrails?)
2. What we would do differently from day one: If we ran the same experiment again, what would we pair with the attorney-to-PM conversion so we keep the domain upside without paying the coherence tax?
3. Accountability boundary: How do we now divide *domain ambiguity* vs. *interaction/UX ambiguity* vs. *technical ambiguity* — and who has veto power when a fast AI-assisted build looks like a "Frankenstein layout"?
4. Honest cost accounting: What did the adjustment actually cost (time, hiring, rework, slower shipping on certain surfaces — unit + cost per series standing rule)?]

## Role elimination is not the point

Half a century ago, design theorist Horst Rittel and planner Melvin Webber drew a distinction between ["tame" problems and "wicked" problems](https://link.springer.com/article/10.1007/BF01405730). Tame problems can be specified cleanly up front and handed to a solver. Wicked problems cannot — the problem definition itself only comes into focus as you wrestle with real people, conflicting constraints, and messy trade-offs.

AI is turning almost all tame software work into a commodity. What remains — the part that cannot be delegated, as a [Microsoft study of 885 product managers](https://arxiv.org/abs/2510.02504) recently reminded us — is human accountability for wicked ambiguity.

It is no surprise, then, that founders in 2026 are experimenting wildly with the org chart. Some drop PMs and lean on designers. Others drop designers and turn domain experts into PMs. Both camps can point to real wins, and both camps pay a real tax for the leg they shortened.

The mistake is treating role elimination as a badge of honor — as if firing a job title magically deletes the work that title used to absorb.

It never does. Ambiguity does not disappear when you delete a box on an org chart. It just moves quietly onto somebody else's desk — usually the person least equipped to notice it piling up until the debt is expensive.

Whether you bet on designers, former attorneys, or engineers who stretch across both, the rule-of-thumb is the same: know which kind of ambiguity can kill your company first, put your strongest humans squarely on top of it, and be brutally explicit about who catches the rest.

Look at your own team right now: if you stripped away the job titles tomorrow, do you actually know who owns the ambiguity — and which kind nobody is watching?
