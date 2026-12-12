# Babysitting Agents Is the New Manual Testing

- **Source:** [Notion — Tiago’s Scratchpad](https://app.notion.com/p/Blog-Post-Outline-Babysitting-Agents-Is-the-New-Manual-Testing-3e69f52e6e7b819993ccf3dee63be4d5) (`3e69f52e-6e7b-8199-93cc-f3dee63be4d5`)
- **Series / Group:** NextView Panel Series — Priority 5 of 8
- **Last edited in Notion:** 2026-09-25
- **Imported:** 2026-12-12

---

> 🧪 Priority 5 of 8 — candor piece. Target: 1,200–1,600 words · Low effort · No blockers.

### Thesis

Persona-driven post-deploy smoke agents work — and babysitting them quietly reintroduces the manual QA they replaced. An honest cost accounting nobody puts in talks.

### Outline

- 1. The pitch we are sold: agents test everything; QA is solved.
- 2. What we actually run: post-deploy smoke tests where agents role-play customers — "you are customer X, you want to achieve Y, here's your password."
- 3. The honest ledger: flaky; sometimes misses obvious interaction bugs; misses get fixed by expanding instructions or spawning specialist agents (the comments/notifications agent).
- 4. The twist: babysitting and debugging the agents brought back manual testing — we hit preview environments more, and humans find what the agents miss.
- 5. Why we keep it anyway: every miss teaches the suite; it is a layer, not the answer.
- 6. Close: budget for the babysitting. The glamorous story is agents testing; the real story is a new kind of QA job.

### Assets & evidence — verbatim quotes (auto-generated captions; … = elision; names/ASR garbles corrected in brackets)

- [00:49:34 — Tiago] "We also have a very late smoke test that actually runs after deployment. And this smoke test is driven by a set of agents. So it's basically agents where it's like, 'No, you are a customer like this and this, and you want to achieve X, Y, and Z. Here's your password.' … They are a little bit flaky, because again, it's an agent." · [00:50:37] "I almost felt like we were also bringing back a little bit of manual testing … those of us who babysit and debug these agents end up doing a lot of manual testing as well." · [00:51:41] "Oh, this is a clear interaction bug that not a single agent picked up. … It's not the most glamorous layer that we have added and that people are really happy to work with, but it helped."

### To develop

- 1–2 concrete flake→fix examples; optional screenshot of a smoke run.

### Risks

- None material — pure candor play; consistent with how the org actually runs.
