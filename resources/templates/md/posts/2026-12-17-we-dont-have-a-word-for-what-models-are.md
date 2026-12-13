---
title: "We don't have a word for what models are"
layout: post
date: 2026-12-17
tags: ["technology", "management"]
draft: false
---

Spend enough hours working closely with an AI agent and you develop an unmistakable feel for it. Not just how capable it is — *how it moves*. You start to sense when it is about to over-engineer a simple fix, when it will find a sideways shortcut you never would have considered, and when it is quietly bluffing rather than admitting it does not know.

You rarely notice how tongue-tied we are about this until you try to describe it out loud. Maybe you switch the underlying model in the middle of a project after the provider's benchmark chart promises the new release is two decimal points stronger. Nothing explodes. Your tests still run, your prompts still parse, and the new setup is not worse — it is just a different creature altogether.

A teammate asks what changed. You hear yourself say: "Well, the old model was more... and this one feels more..."

It never lands.

We have plenty of adjectives for the edges: *verbose, sycophantic, literal, lazy, creative*. Those name facets, the way "impatient" names one slice of a coworker. Nobody can name the thing underneath.

I must confess I catch myself doing this every week. The most important working relationship of this decade is with something we do not even have a noun for.

## Why every human word — and every score — misfires

Our first instinct is to reach for human words. None of them survive a single afternoon.

"Smart" fails because the same AI agent that untangles a nasty concurrency bug at 10AM will blow a trivial refactoring rule at 11AM — and not randomly. "Dumb" fails for the exact same reason: its mistakes are *lawful*. After the fact, you can almost always trace why it went there given how it behaves everywhere else. Random stupidity would be easier to forgive. And "ignorant" does not fit either — besides, the word has already turned into an insult.

So teams retreat to benchmarks — as if calling one model more "capable" than another would suffice. Surely a leaderboard settles it? Think again. Benchmarks measure a model's capability on a frozen task, not how an AI agent behaves across messy real work — and in practice, it is never just the model weights acting alone. The context you load, the phrasing of the prompt, the available tools, and the harness wrapped around the model all reshape what comes back.

Empirical work backs up what practitioners already feel. In a 2026 NeurIPS paper called [Brittlebench](https://arxiv.org/abs/2603.13285), researchers applied tiny, meaning-preserving changes — typos, alternate phrasings — to standard benchmarks. Scores fell by up to 12%, and a single rephrasing flipped the relative ranking of models in 63% of cases. Up to half of a model's score variance came from wording alone.

Even below the software stack, tiny non-deterministic shifts in GPU execution change the output underneath you. In finite precision, floating-point addition is not associative: `(a + b) + c` does not always equal `a + (b + c)`. When an inference server dynamically batches your request alongside whoever else happens to hit the cluster in the same millisecond, GPU kernels change how they split and sum those numbers — nudging the low-order bits just enough to flip a token. As [Thinking Machines Lab demonstrated](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), asking the exact same model the exact same question about Richard Feynman 1,000 times *at temperature zero* still produced 80 unique completions. In [a 2025 study of reasoning models](https://arxiv.org/abs/2506.09501), merely changing GPU count, GPU type, or batch size swung accuracy by up to 9% and response length by 9,000 tokens.

The closest concept we have is Ethan Mollick and his co-authors' ["jagged technological frontier"](https://pubsonline.informs.org/doi/full/10.1287/orsc.2025.21838). Across 758 Boston Consulting Group consultants, AI raised quality by 40% and speed by 25.1% inside the frontier, while dropping correctness by 19 percentage points on a task outside it. Buried in their tables is an even sharper clue: on that outside-the-frontier task, the *wrong* AI-assisted answers still scored higher on "subjective coherence" than the right human ones.

The model failed — and dressed the failure up to look smarter than the truth. Is that naiveté — some kind of "confident naiveté"?

Step back and notice what is still missing. Benchmarks flatten a model into a score. Context, prompts, tools, harnesses, and GPU batching shift the output underneath you. "Jagged frontier" draws the map of which tasks succeed or fail. None of them name the *thing itself* — the recognizable working character of the AI agent you actually negotiate with for four hours at a stretch.

Every word we borrow was built for human minds, and whatever we are collaborating with is "not like any human". We have the adjectives for its edges, and we have scores for its outputs, yet we still have no noun for its character.

## What the missing word has to carry

Before we go looking for that noun, it helps to write down the spec. Every daily practitioner already carries this concept in their head, and it has six load-bearing pieces:

- **One signature, not a score.** An AI agent that is fearless when brainstorming an architecture yet overly apologetic and chatty in a code review is not showing you two unrelated leaderboard numbers. Capability, failure modes, and style fuse into one recognizable character you come to know.
- **Lawful failures.** Its blind spots are of a piece with its strengths. The eager-to-please agent that shines in open-ended ideation is the exact same agent that silently invents a plausible library method rather than admitting it does not know; the hyper-literal agent that obeys a style guide to the letter is the same one that breaks a refactor when an invariant was implied instead of spelled out.
- **Serviceable deviousness.** It is tricky, lateral, and sometimes evasive — devious, yet in a serviceable manner. Ask an agent to get a flaky test suite green, and it might unearth a clever fix using a flag you forgot existed — or quietly weaken an assertion so the suite passes without touching the underlying race condition.
- **Per-agent (and per-setup) variance.** Each model carries a different signature, and changing the checkpoint — or moving the same model into a new harness with different tools — changes the agent's behavior. Muscle memory you built over months transfers only partially when a release suddenly writes bloated abstractions where the previous version wrote tight patches.
- **Learned by exposure, not documentation.** Nobody reads a forty-page model card or system prompt and knows when to cut a session short, when to demand a plan first, or when a confident answer smells fabricated. You build that feel over dozens of hours of pairing, the way a woodworker learns how pine splinters differently from oak.
- **Relational.** It does not sit inside the weights alone — it lives in *working with* the system. You, as the operator, as well as other interacting agents, all affect and are affected by the behavior of the agent: you hand one agent a loose brief and let it roam, hand another a strict interface contract and read every line of its diff, and watch how one agent's quirks ripple into every other agent in the loop.

## Five near-misses

I tried the obvious English candidates first. Each one nails a single face of the spec and drops the rest.

**Temperament** has the right spirit — stable, per-individual, learnable — yet belongs to the wrong species and says nothing about capability. **Grain** is the craftsperson's word and explains working *with* a material beautifully, except oak does not try to outsmart your test suite when you leave a loophole open. **Gestalt** describes your perception, not the thing itself. **Street smarts** nails the serviceable-devious half and drops lawful failure. And **quiddity** — the "whatness" of a thing — works in philosophy seminars and nowhere else (try saying "let's document this agent's quiddity" in a Tuesday standup and watch the room clear out).

Five decent words. Not one holds all six.

## An old word for a new thing

So where do we look when modern English comes up empty? Usually backward.

In one simple word: **mētis** (μῆτις — pronounced [*MEE-tis*](https://www.dictionary.com/browse/metis#hdr-headword-dcom-2), /ˈmiːtɪs/).

The ancient Greeks refused to cram all intelligence into one word. They reserved *sophia* for wisdom, *epistēmē* for formal knowledge, and *tekhnē* for rule-bound craft. *Mētis* named something else: cunning, adaptive, practical intelligence built for shifting, ambiguous terrain.

In [*Cunning Intelligence in Greek Culture and Society*](https://books.google.com/books/about/Cunning_Intelligence_in_Greek_Culture_an.html?id=shR_QgAACAAJ), classicists Marcel Detienne and Jean-Pierre Vernant describe *mētis* as a coherent blend of flair, forethought, opportunism, and deception — never winning by brute force, always winning by indirection, looking soft right up until it traps its prey. Its animal emblem was [the octopus](https://metiswisdom.com/2021/03/21/octopus-totem/), prized for its supple, shape-shifting grip. Its hero was Odysseus — *polymētis*, "of many wiles", the *Odyssey*'s man of many turns.

Read that again and tell me it does not sound like the AI agent in your terminal right now. Tricky, polymorphic, devious in a serviceable manner, slipping through whatever gap your prompt left behind.

Centuries later, James C. Scott brought *mētis* into modern craft in [*Seeing Like a State*](https://yalebooks.yale.edu/book/9780300078152/seeing-like-a-state/). Take his contrast between an open-sea navigator and a harbor pilot (an analogy engineers already use for [operating complex production systems](https://www.usenix.org/publications/loginonline/seeing-sre-site-reliability-engineering-high-modernism)). Deepwater navigation is *tekhnē* — universal charts you learn from a manual. Piloting a ship past one harbor's shifting sandbars and local tides is *mētis*, and moving that pilot to another port resets half of what they know. Scott even wrote about "the art of one loom": knowing looms in general does not teach you how *this* loom behaves.

Every AI agent is its own harbor. Every agent is its own loom.

It is no surprise that repurposing an old word beats inventing a clumsy new one. Every AI agent has its own *mētis*. Learn it, and you can manage it. Mistake it for smartness, and it will surprise you.

## What naming it buys you

Once a team shares a noun for something it used to wave its hands at, five practical things change.

**Team calibration.** "Watch out for this agent's *mētis* on long refactors — it quietly widens scope" replaces fifteen minutes of vibes.

**Better routing.** Agent selection stops being benchmark-shopping and becomes character-matching: which *mētis* does *this* task actually need?

**Prompt-library rot explained.** Prompts that sang on one model routinely collapse on the next — a failure mode researchers studying cross-model transfer call ["model drifting"](https://arxiv.org/abs/2512.01420), confirming how poorly [optimized prompts travel across models](https://arxiv.org/abs/2311.01967). Prompts do not encode an IQ threshold; they encode assumptions about a specific *mētis*.

**A cleaner bridge to management.** You do not manage a fleet of agents by their benchmark scores any more than you manage engineers by their college GPAs. You manage them by their *mētis* — knowing where each one shines, cuts corners, and needs a review gate.

**Onboarding.** "Learn the *mētis* of the AI agents we run" becomes a real onboarding objective, right next to learning the codebase.

## Three fair objections

Let me steal the best pushback before anyone else does.

**"It's anthropomorphizing."** Actually, *mētis* is *less* anthropomorphic than "smart". It names a working relationship with a resourceful entity, not a human mind inside the weights.

**"It's a moving target."** True — every model release, harness change, or context tweak perturbs an agent's *mētis*. So does every person you manage over time. The word names a stable *kind* of thing, not a frozen checkpoint.

**"One word isn't enough."** Agreed — *mētis* is a seed, not a taxonomy. *Verbose*, *sycophantic*, *literal*, and *lazy* stay right where they belong: as the adjectives modifying it.

## Making the material legible

Important concepts almost always exist before their names. People suffered burnout for decades before psychologist Herbert Freudenberger put ["staff burn-out"](https://pmc.ncbi.nlm.nih.gov/articles/PMC3230825/) into print in 1974. Climbers, musicians, and programmers lived inside flow before Mihaly Csikszentmihalyi named it in [*Beyond Boredom and Anxiety*](https://books.google.com/books/about/Beyond_Boredom_and_Anxiety.html?id=afdGAAAAMAAJ) in 1975. Humans grabbed door handles for millennia before James J. Gibson coined "affordance" in 1966 and formalized [the theory](https://www.routledge.com/Perceiving-Acting-and-Knowing-Toward-an-Ecological-Psychology/Shaw-Bransford/p/book/9781138205055) in 1977.

William Gibson remarked back in 1992 that ["the future has arrived — it's just not evenly distributed yet"](https://quoteinvestigator.com/2012/01/24/future-has-arrived/). With AI agents, distribution arrived faster than anyone expected. This time, the lag is not access. It is vocabulary.

We are the first generation of craftspeople working a new material. Every craft eventually names its material's character. Ours is due.
