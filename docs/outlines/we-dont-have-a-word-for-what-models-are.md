# We Don't Have a Word for What Models Are

- **Source:** [Notion — Tiago’s Scratchpad](https://app.notion.com/p/Blog-Post-Outline-We-Don-t-Have-a-Word-for-What-Models-Are-3cb9f52e6e7b816289e3f9903e4b6cb0) (`3cb9f52e-6e7b-8162-89e3-f9903e4b6cb0`)
- **Series / Group:** Standalone (Aug 2026)
- **Last edited in Notion:** 2026-08-29
- **Imported:** 2026-12-12

---

**Working titles (pick one):**

- "We Don't Have a Word for What Models Are"
- "Mētis: Naming the Character of Machine Intelligence"
- "Not Smart, Not Dumb: In Search of a Word for How Models Behave"

**Thesis:** Everyone who works closely with LLMs develops a feel for each model — a combination of capability, failure modes, and style that is learnable, explicable, and practically essential — yet our vocabulary for it is empty. We borrow human words ("smart," "dumb," "ignorant") and they all fail. The concept already exists in every practitioner's head; it just hasn't been named. Naming it — and there is a 2,500-year-old candidate — would make one of the most important working relationships of this decade legible.

**Audience:** practitioners who work with models daily; engineering leaders making model-routing decisions; anyone who's ever said "this model is just... different."

**Tone:** first-person, practitioner-philosophical, confident, a little playful. Companion piece to "Everybody Is a Manager Now."

---

## 1. Cold open — the practitioner moment

- Anecdote: you switch models mid-project and your whole workflow subtly breaks. A colleague asks what's different. You say: "that model was more... this one is more..." and the sentence never lands.
- We name the edges constantly — *verbose, sycophantic, literal, lazy, creative* — but these are adjectives for facets. Nobody can name the core.
- The hook line: the most important working relationship of this decade is with something we cannot describe.

## 2. Why every existing word fails

- **"Smart" / "intelligent"**: fails because the same entity that solves a hard problem will, an hour later, fail a trivial one — and not randomly.
- **"Dumb"**: fails because the failures are *lawful*. After the fact you can always explain why it went that way, given its other attributes. Randomness would be easier to forgive.
- **"Ignorant"**: fails — and the word has acquired a different meaning anyway.
- **Benchmarks**: measure capability at a task, not character across tasks. Two models with identical scores behave nothing alike.
- **"Jagged frontier"** (Mollick): closest existing concept — but jaggedness describes the *terrain* of capability, not the *personality* of the traveler.
- The pattern: every word we reach for was built for humans, and this thing is — in a phrase worth keeping — **"not like any human."**

## 3. The spec — what the missing word must cover

- **One signature, not a score.** Capability *and* failure modes *and* style, as a single coherent thing you come to know.
- **Lawful failures.** It is never dumb at random; its mistakes are of a piece with its strengths.
- **Serviceable deviousness.** It is tricky, lateral, sometimes evasive — *devious, but in a serviceable manner.* It finds a way, and the way is not always the one you'd have chosen.
- **Per-model variance.** Each model has a different one; each model *version* perturbs it. Skill with one transfers only partially to another.
- **Learnable by exposure, not by documentation.** Nobody reads their way into it; you develop the feel the way a craftsperson learns a material.
- **Relational.** It is not just a property of the model — it is a property of *working with* the model. It changes how you delegate, prompt, verify, and trust.

## 4. A tour of near-misses

- **Temperament** — right spirit, wrong species: stable tendencies, learnable, per-individual; but too anthropomorphic and says nothing about capability.
- **Grain** — the craftsperson's word; you work *with* the grain of each model; beautifully explains partial skill transfer; but mute on the deviousness.
- **Gestalt** — technically accurate (a whole beyond its attributes) but describes perception, not the thing.
- **Street smarts** — nails the serviceable-devious half; loses the lawful-dumb half.
- **Quiddity** — the "whatness" of a thing; philosophically apt, practically unusable in a standup.
- Verdict: each candidate covers exactly one face of the spec. The word we need covers all six.

## 5. Mētis — the old word for the new thing

- The Greeks had a word for this: **mētis (μῆτις)** — cunning, adaptive, practical intelligence. Not wisdom (sophia), not knowledge (epistēmē), not craft (tekhnē).
- Detienne & Vernant, *Cunning Intelligence*: mētis is supple, many-turning, opportunistic; its emblem is the octopus; its hero is Odysseus, *polumētis* — the man of many turns.
- The dictionary gloss of mētis is almost verbatim the practitioner's description of a model: tricky, devious, but in a serviceable manner; never straightforwardly strong; wins by indirection; looks weak until it wins.
- Why an old word instead of a coinage: new concepts rarely get good neologisms — they get *repurposed* ones ("flow," "burnout," "affordance" — all named decades after they existed). We don't need to invent; we need to adopt.
- The move: "every model has its own mētis. Learn it, and you can manage it. Mistake it for smartness, and it will surprise you."

## 6. What naming buys us (the practical payoff)

- **Calibration language for teams.** "Watch out for this model's mētis on long refactors" replaces fifteen minutes of vibes.
- **Better routing decisions.** Model selection stops being benchmark-shopping and becomes character-matching: which mētis does *this* task need?
- **Explains prompt-library rot.** Prompts transfer poorly across models because they encode assumptions about a mētis, not about a capability level.
- **Closes the loop with management** (bridge to the companion post): you don't manage a fleet of agents by their benchmark scores — you manage them by their mētis, the way a good manager knows each person's working style.
- **Onboarding.** "Learn the mētis of the models we use" becomes a real, nameable onboarding objective — like learning a codebase.

## 7. Steel-manning the objections

- **"It's anthropomorphizing."** Response: mētis is *less* anthropomorphic than "smart" — it's a word for a working relationship with an entity, not a claim about its mind.
- **"It's a moving target."** Every model version perturbs the mētis — fine; so does every person you manage. The word names a stable *kind* of thing, not a fixed instance.
- **"Marketing will ruin it."** Inevitable; "AI" was ruined too. Practitioners need the word anyway.
- **"One word can't do it."** Agreed it's a seed, not a taxonomy — the facet-words (sycophantic, literal, lazy) remain the adjectives; mētis is the noun they modify.

## 8. Close — naming as an act of making legible

- Concepts exist before their names: burnout was suffered for decades before 1974; flow was lived before 1975; affordances were used before Gibson named them in 1977.
- Callback to the companion post's Gibson line: the future is already here — but this part of it isn't evenly *named* yet.
- Final beat: we are the first generation of craftspeople working a new material. Every craft eventually names its material's character. Ours is due.

---

## Optional sidebars / cut material

- Box: "The octopus emblem" — why the Greeks chose the most shape-shifting animal for mētis.
- Box: "A field guide to the edges" — a table of facet-words practitioners already use (verbose, sycophantic, literal, lazy, hallucinatory, eager) and what each reveals.
- Box: model-version whiplash — the update that changed the mētis overnight and broke everyone's muscle memory.
- Cut if too long: the full Detienne & Vernant backstory (one paragraph may be enough Greek for one blog post).

## Open questions to resolve before drafting

- Commit to **mētis**, or keep the word contest open in the post itself (present the candidates and let mētis win on merits)?
- How much Greek is too much — one anecdote (Odysseus) or the full treatment?
- Which internal anecdotes are shareable? (The review-agent incident from the companion post doubles as a mētis story.)
- Standalone post, or explicit "Part 2" of Everybody Is a Manager Now?
