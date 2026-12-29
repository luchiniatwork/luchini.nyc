---
post: resources/templates/md/posts/2026-12-17-we-dont-have-a-word-for-what-models-are.md
url: https://luchini.nyc/posts/we-dont-have-a-word-for-what-models-are
targetDate: 2026-12-17
status: published
platforms:
  linkedin:
    enabled: true
    linkMode: first_comment
  x:
    enabled: true
    format: single
  threads:
    enabled: false
    format: single
    topicTag: ""
published:
  linkedin:
    id: "urn:li:share:7539453981643677696"
    commentId: "7539453999717187584"
    url: "https://www.linkedin.com/feed/update/urn:li:share:7539453981643677696"
    publishedAt: "2026-12-17T22:18:25Z"
  x:
    ids: ["2133688328159441174", "2133688342625575211"]
    url: "https://x.com/tiagoluchini/status/2133688328159441174"
    publishedAt: "2026-12-17T22:18:34Z"
  threads: null
  wave2:
    linkedin:
      id: "urn:li:share:7543677584723759104"
      commentId: "7543677600808882177"
      url: "https://www.linkedin.com/feed/update/urn:li:share:7543677584723759104"
      publishedAt: "2026-12-29T14:01:31Z"
    x:
      ids: ["2137911924889125162", "2137911937191002127"]
      url: "https://x.com/tiagoluchini/status/2137911924889125162"
      publishedAt: "2026-12-29T14:01:38Z"
---

# Social: We don't have a word for what models are

- **Angle (Wave 1):** Human words like "smart" and "dumb" misfire on AI agents because their mistakes are lawful and devious in a serviceable way — the ancient Greek word *mētis* (MEE-tis) names the working character practitioners already feel.
- **Angle (Wave 2, optional):** Why benchmarks and leaderboards fail in practice — single rephrasings flip 63% of rankings, GPU dynamic batching produces 80 completions out of 1,000 identical calls at temperature zero, and prompts rot because they target a working character, not an IQ score.

## LinkedIn

Spend enough hours pairing with an AI agent and you develop an unmistakable feel for how it moves. Not just how capable it is — when it will cut a corner, when it will bluff, and when it will solve a problem sideways.

Yet we still do not have a word for what that thing is. "Smart" fails because the same agent that untangles a concurrency bug at 10AM blows a trivial refactoring rule at 11AM. "Dumb" fails because its mistakes are lawful — after the fact, you can almost always trace why it went there.

The ancient Greeks refused to cram all intelligence into one word. Alongside wisdom and formal knowledge, they kept mētis (MEE-tis): cunning, adaptive, practical intelligence built for shifting terrain — part octopus, part harbor pilot.

Every AI agent has its own mētis. Learn it, and you can manage it. Mistake it for smartness, and it will surprise you.

### LinkedIn first comment

Full post: https://luchini.nyc/posts/we-dont-have-a-word-for-what-models-are

## X

### Post 1

"Smart" fails because the same AI agent that solves a concurrency bug at 10AM blows a trivial refactor at 11AM. "Dumb" fails because its mistakes are lawful.

The Greeks kept a word for this: mētis (MEE-tis) — cunning, adaptive intelligence. Every AI agent has its own.

### Post 2

Full post: https://luchini.nyc/posts/we-dont-have-a-word-for-what-models-are

## Wave 2 (optional, +7 to +14 days)

### LinkedIn (Wave 2)

Teams love to settle AI agent debates with benchmarks — as if calling one model two decimal points more "capable" than another explains how it behaves in a real repo.

It does not. In a 2026 NeurIPS study, changing a single benchmark question's phrasing without changing its meaning flipped relative model rankings in 63% of cases. Even at temperature zero, Thinking Machines Lab asked the exact same model the exact same question 1,000 times and got 80 different completions — simply because GPU batching reorders floating-point sums under server load.

Context, prompts, tools, harnesses, and silicon all shift what comes back. That is why prompts that sang on one setup rot overnight on another: they do not encode an IQ threshold, they encode assumptions about a specific working character.

How does your team build intuition for the agents you run — beyond reading leaderboard charts?

#### LinkedIn first comment (Wave 2)

Full piece: https://luchini.nyc/posts/we-dont-have-a-word-for-what-models-are

### X (Wave 2)

#### Post 1

A single meaning-preserving rephrasing flipped LLM benchmark rankings in 63% of cases. Even at temperature zero, 1,000 identical calls produced 80 different completions due to GPU batching.

You don't manage AI agents by leaderboard scores. You learn how each one moves.

#### Post 2

Full piece: https://luchini.nyc/posts/we-dont-have-a-word-for-what-models-are

## Publish log

- 2026-12-17T22:18:25Z — Wave 1 LinkedIn post published: `urn:li:share:7539453981643677696` (https://www.linkedin.com/feed/update/urn:li:share:7539453981643677696); first comment `7539453999717187584` added at 2026-12-17T22:18:29Z.
- 2026-12-17T22:18:34Z — Wave 1 X post published: `2133688328159441174` (https://x.com/tiagoluchini/status/2133688328159441174); link reply `2133688342625575211` posted at 2026-12-17T22:18:37Z (https://x.com/tiagoluchini/status/2133688342625575211).
- Threads: skipped (`threads.enabled: false`).
- 2026-12-29T14:01:31Z — Wave 2 LinkedIn post published: `urn:li:share:7543677584723759104` (https://www.linkedin.com/feed/update/urn:li:share:7543677584723759104); first comment `7543677600808882177` added at 2026-12-29T14:01:35Z.
- 2026-12-29T14:01:38Z — Wave 2 X post published: `2137911924889125162` (https://x.com/tiagoluchini/status/2137911924889125162); link reply `2137911937191002127` posted at 2026-12-29T14:01:41Z (https://x.com/tiagoluchini/status/2137911937191002127).
