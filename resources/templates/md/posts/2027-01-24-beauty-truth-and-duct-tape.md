---
title: "Beauty, truth, and duct tape"
layout: post
date: 2027-01-24
tags: ["technology", "software", "management"]
draft: false
---

Last summer, I sat down with a group of CTOs I had met with just one year earlier.

Back in the summer of 2025, the mood around AI had been light, almost playful. AI was this cool new thing — an API you could query, wire into a prototype, and use to build fun features on a Friday afternoon.

Twelve months later, the exact same room felt unrecognizable. Everyone was stressed. Several people were openly talking about leaving the industry, and nearly everyone around the table was questioning their role, their own capacity, and what their teams should or should not be doing anymore.

I must confess I walked out of that gathering feeling a little disillusioned myself. Not because the tools had failed, and not because I think we can turn the clock back to 2024. The changes of 2026 are here to stay. What rattled that room — and what has been sitting quietly in the back of my own head — is that our industry did not just change how we ship software. It disrupted the reasons most of us fell in love with software in the first place.

## Three reasons we fell in love with code

Over the years, I came to believe that software engineers are drawn into this craft — and kept in it — by three distinct motivations. They are not rigid tribes where you pick one badge for life. All three poles are always in the room, and most of us lean harder on one or another as our careers evolve.

First comes **beauty**. For decades, chasing the best algorithm, the cleanest abstraction, or the most expressive language was an aesthetic pursuit. Good code communicated clearly; great code felt closer to poetry than plumbing. In his 1974 Turing Award lecture, [Donald Knuth](https://www.paulgraham.com/knuth.html) put it plainly: preparing a program can feel like "composing poetry or music," and reading someone else's great program can feel like standing in front of a genuine work of art. (Cornell's librarians took his book title so literally that they shelved *The Art of Computer Programming* in the Fine Arts Library.)

Second comes **truth**. This is the mathematical pole — the search for precision, certainty, and proof. Two plus two equals four, and you can verify why. Type theory, proof theory, invariants, formal correctness: they carry a beauty of their own, not artistic or poetic, but rooted in going deeper into the actual structure of an algorithm and the universe it models. As [Edsger Dijkstra](https://www.cs.utexas.edu/~EWD/transcriptions/EWD03xx/EWD340.html) argued in 1972, testing can only expose the presence of bugs; real confidence comes when "correctness proof and program grow hand in hand."

Third — and last only in order, never in worth — comes **duct tape**. Just make it work. Wrap duct tape around the pipes, keep the house of cards standing, and deliver something useful to real human beings. There is zero shame here. [Richard Gabriel](https://www.cs.utexas.edu/~witchel/380L/papers/worse-is-better.html) made this uncomfortable point famous in *Worse is Better*, and [Joel Spolsky](https://www.joelonsoftware.com/2009/09/23/the-duct-tape-programmer/) later celebrated it through Jamie Zawinski's "duct tape programmer": a messy go-cart that flies down the hill beats a titanium blueprint still sitting at the starting line.

Long before software existed, the Roman architect [Vitruvius](https://plato.stanford.edu/entries/architecture/tradition.html) named the exact same three demands for any good building: *firmitas, utilitas, venustas* — firmness, commodity, and delight. Software engineers did not invent that triangle. We simply lived inside it.

My own career bounced across all three corners. Early on, I lived firmly in duct-tape territory: I wanted things to work so they could serve people. When I stepped into leadership, beauty reappeared at a much wider altitude — architectures, processes, people, and the delicate interactions between real components and meta-components. Then I discovered functional programming, Lisp, and [Clojure](/posts/12-things-i-learned-evangelizing-clojure-at-work), and something clicked: a language could be both beautiful and precise, offer a safe space for exploration, and still get real work done in production.

## The year the triangle collapsed

Now look at what 2026 did to that triangle.

AI did not kill software engineering. What it did — slowly at first, and then all at once — was collapse a three-legged stool onto a single leg: duct tape.

With vibe coding and autonomous agents giving anyone the power to generate working software in minutes, the first two poles quietly started starving. Even seasoned engineers increasingly neither write nor read the code their systems run on. You still hear plenty of people insist, "Oh no, we review every line," or "We still write thirty percent of our code by hand." Those rituals are dying in plain sight.

Take Robert "Uncle Bob" Martin, for example — the man who wrote *Clean Code* and taught an entire generation that source code is literature written for humans to read. In November 2026, he told [*The New Stack*](https://thenewstack.io/ai-agent-code-review/) that he never sees **95%** of the code his agents write, adding that line-level code is "probably out of our domain now." Earlier in the year, [OpenAI's Harness Engineering team](https://openai.com/index/harness-engineering/) published an experiment where a small team of three to seven engineers shipped roughly **one million lines of code** across 1,500 pull requests with **zero lines written by hand**.

I do not even have to look outside my own company to see it. At Theo Ai, we shipped north of **1,500 pull requests** in Q4 2026 — and not a single line was written, read, or reviewed by a human.

You can see the exact same tilt inside ordinary repositories. In its 2026 [*Write-Only Mode* study](https://www.gitclear.com/write_only_mode_ai_research), GitClear tracked codebases from 2022 through 2026 and watched refactored ("moved") code collapse from **21% to 3.8%** of changed lines, while copy-paste climbed from **9.4% to 15.7%**. In four years, the industry flipped from a 2-to-1 preference for refactoring to roughly a **5-to-1** tilt toward duplication — with long-term legacy maintenance plunging **74%**.

Just make it work. Close the ticket. Move on.

Is it any wonder so many engineers feel strangely hollow even while shipping faster than ever?

Researchers studying this shift longitudinally gave the feeling a sharp name: the **"productivity-experience paradox."** In a 2026 study accepted by *ACM TOSEM*, [Kelly Blincoe and colleagues](https://arxiv.org/abs/2605.23135) found that **82%** of surveyed engineers were spending less time writing code, shifting into what they call "supervisory engineering work" — and watching their enjoyment of the job erode even as perceived productivity stayed high.

In *The Unicorn Project*, [Gene Kim](https://itrevolution.com/articles/five-ideals-of-devops/) made **"Focus, Flow, and Joy"** one of his Five Ideals of software engineering — treating joy not as a soft perk, but as a structural requirement born of challenge, discovery, and mastering your domain (even in his later [book on vibe coding](https://thenewstack.io/devops-pioneer-vibe-coding-100x-bigger-than-devops-revolution/) with Steve Yegge, "Fun" sits right beside speed). Meanwhile, in [Anthropic's own randomized study](https://www.anthropic.com/research/AI-assistance-coding-skills), engineers who delegated coding tasks to AI scored **17 percentage points lower** on comprehension and debugging quizzes minutes later (50% versus 67% — nearly two full letter grades).

None of this would have surprised psychologist [Lisanne Bainbridge](http://www.complexcognition.co.uk/2021/06/ironies-of-automation.html), who studied automated factories and flight decks back in 1983. Take people who used to run the controls with their own hands and reduce them to watching machines run, she warned, and you create one of the worst jobs a human can hold: "very boring but very responsible, yet there is no opportunity to acquire or maintain the qualities required to handle the responsibilities."

To be fair, not everyone is miserable. [Stack Overflow's 2026 Developer Survey](https://survey.stackoverflow.co/2026/ai.md) shows favorable attitudes toward AI outnumbering unfavorable ones nearly three to one — especially among builders who always felt most at home on the duct-tape corner, thrilled to turn ideas into working products at ten times the speed. That split makes complete sense. Yet if your love for the craft came from beauty or truth, the stress in that CTO room was not nostalgia. It was grief for a real skill.

## Craft rarely dies — it relocates

If you think this means beauty and truth are finished in software, think again.

Whenever automation commoditizes the "make it work" layer of a discipline, people write the obituary a little too early. History tells a quieter, more interesting story.

When cheap Japanese quartz movements defeated mechanical watches on basic accuracy for ten dollars, Swiss watchmaking looked doomed. Between 1970 and 1988, the industry lost two-thirds of its workforce, plunging from **90,000 jobs down to 30,000**. Yet by separating pure horological craft from cheap utility, Swiss watchmaking reinvented itself — and by 2022 employment had [rebounded past 60,800](https://www.kmu.admin.ch/en/boom-in-watchmaking-industry-employment) skilled artisans.

Painting went through the same panic. When [Louis Daguerre's daguerreotype](https://albert.rct.uk/explore/themes/photographic-technologies/daguerreotype) was announced in France on January 6, 1839 — prompting Daguerre to boast that "the sun himself in the future shall draw my pictures!" — a machine could suddenly capture an accurate likeness faster than any human brush. Photorealistic portraiture lost its monopoly overnight. Yet painting did not die; freed from the utility of copying appearances, painters stopped hiding their brushstrokes and, as the [National Gallery of Art](https://www.nga.gov/stories/articles/what-impressionism-4-things-know) puts it, stopped "seeking an illusion of reality," giving birth to Impressionism and modern art.

Even inside our own field, when [John Backus delivered FORTRAN in 1957](https://www.centerconsulting.com/code-library/papers/backus-fortran-1957), assembly programmers swore no compiler could ever match the elegance of hand-tuned machine code. Beauty and truth did not vanish when compilers won.

They climbed a floor up the stack.

## Where beauty and truth go in 2027

The fact is that complaining about 2026 will not build 2027. Once you stop mourning the exact lines of syntax we used to type by hand, two massive openings come into focus — one for beauty, and one for truth. Both of them are going to be huge.

**First, beauty is moving up.**

Syntax is becoming what assembly became after FORTRAN: an intermediate layer that machines generate and optimize. The aesthetic canvas is shifting upward to the exact altitude I fell in love with when I first moved into leadership — **architectures, processes, people, and the interplay between real components and meta-components**.

Even Uncle Bob, after admitting he skips 95% of his agents' source lines, did not give up on design. He moved "just above the code level," using dynamic diagrams and structural metrics to inspect partitioning, coupling, and dependency direction. Look also at the blind spot hiding inside [Stack Overflow's 2026 data](https://survey.stackoverflow.co/2026/ai.md): more than 70% of developers find AI useful for checkable implementation, while human communication and design lag far behind in what the report bluntly calls "slop" territory. Taste, system coherence, organizational design, and whether a product actually feels clear and humane to use — none of that has been commoditized. In a world drowning in cheap generated code, beauty at the system level becomes *more* valuable, not less.

**Second, truth is about to have its biggest moment in decades — through verification.**

Here is the twist almost nobody saw coming. For fifty years, formal verification stayed trapped in university labs and aerospace budgets because writing mathematical proofs was brutally expensive. Take the formally verified seL4 microkernel in 2009: as [Martin Kleppmann](https://martin.kleppmann.com/2025/12/08/ai-formal-verification.html) points out, proving just **8,700 lines of C** correct required **20 person-years** and **200,000 lines of Isabelle proof** — **23 lines of proof and half a person-day for every single line of implementation**. Almost no commercial team could afford that math.

AI flips the economics upside down *and* creates the urgent need for it at the exact same moment. In Stack Overflow's 2026 survey, [48% of developers](https://survey.stackoverflow.co/2026/ai/data/ai-trust) say they trust AI output only when they can easily verify it — and only **6.6%** trust it with important work decisions. Yet you cannot verify a million lines of generated code by squinting at pull requests.

That is why Kleppmann predicts AI will finally push formal verification into the mainstream — and why MIT and Beneficial AI Foundation researchers coined the term ["vericoding"](https://arxiv.org/abs/2509.22908) in deliberate contrast to vibe coding, watching automated verification rates on Dafny benchmarks jump from **68% to 96%** in a single year. Proof generation is one of the best jobs you can hand a language model: hallucinations do not matter, because a tiny, deterministic proof checker rejects every invalid step and forces the agent to try again until the math holds.

Better yet, it does not eliminate the human — it puts the truth-seeker right back at the center. As [Emergence AI](https://www.emergence.ai/blog/proof-compilation-is-not-correctness-end-to-end-evaluation-of-agents-that-generate-verifiable-code/) demonstrated, a theorem prover can guarantee that code satisfies a specification, never that the specification captures what you actually meant. Tell an agent to return the maximum element of an array, and it can formally prove the output is *an* element of the array while quietly forgetting to prove it is the *largest* one. Stating invariants, contracts, and formal specifications with crystal precision — deciding what must be true — becomes the irreducible human craft.

I have already caught that bug myself: I have been having a lot of fun playing with [Lean](https://lean-lang.org/) lately, and I will certainly be rolling out further experiments with it next year.

## Walking into 2027

I am not going to pretend nothing was lost this year. Something real was lost: the quiet, tactile pleasure of shaping a small function by hand until every symbol earns its place, the way Knuth once marveled at squeezing a whole compiler into 4,096 words of memory. It is healthy to miss that, and healthy to keep our minds sharp by refusing blind delegation — remember that in Anthropic's study, the engineers who used AI for conceptual inquiry instead of handing over their thinking kept their mastery intact.

Still, stepping back from that tense room of CTOs last summer, I no longer feel gloomy about where this road leads. Duct tape got cheap in 2026. That shook the ground under our feet, yet it is also pushing beauty up to the whole-system canvas and pulling truth out of the ivory tower into everyday engineering.

The old canvas is shrinking, not the impulse to build things that are true and beautiful. Heading into 2027, are we going to spend the year mourning the lines of code we no longer type, or are we going to start mastering the floor above them?
