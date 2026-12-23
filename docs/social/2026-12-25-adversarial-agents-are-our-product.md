---
post: resources/templates/md/posts/2026-12-25-adversarial-agents-are-our-product.md
url: https://luchini.nyc/posts/adversarial-agents-are-our-product
targetDate: 2026-12-25
status: approved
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
  linkedin: null
  x: null
  threads: null
  wave2: null
---

# Social: Adversarial agents are our product

- **Angle (Wave 1):** Invisible adversarial agents running from hours to days on real lawsuits (millions, sometimes billions, of tokens catching "needle in a haystack" factual contradictions) transfer directly to agent-built software: separate verification from approval, and wire verifiers to dismantle the work instead of flattering it.
- **Angle (Wave 2, optional):** Verification depth is a budget decision, not a moral virtue — Faros AI found 3 to 14 critical bugs in every one of 28 human-"LGTM" PRs, yet without a severity cutoff their own AI reviewer ran 13 rounds on a docs PR and once looped all night until a VPN disconnect stopped it.

## LinkedIn

We run AI agents across our product from hours to days per case, and our customers never see a single one of them.

We build AI for litigation defense, where misreading a lawsuit costs real money in a real courtroom. On a complex matter, adversarial agents burn millions — sometimes billions — of tokens arguing the case from opposing angles. The most common catch? Factual contradictions buried across thousands of pages: the exact "needle in a haystack" tired humans and polite summaries blaze straight through.

Running that pipeline taught us four lessons that map straight onto verifying AI-written code. Separate verification from approval. Wire verifiers to dismantle the work with hard evidence instead of producing "approval theater." Budget depth against blast radius. And keep humans on boundary judgment, not skimming 800-line diffs.

Is your team designing verification as a system, or still throwing tired human "LGTM" clicks at a machine-speed firehose?

### LinkedIn first comment

Full post: https://luchini.nyc/posts/adversarial-agents-are-our-product

## X

### Post 1

We run adversarial agents from hours to days on real lawsuits (millions, sometimes billions, of tokens), and our customers never see them.

The code-review transfer is blunt: verification ≠ approval, and a verifier wired to break your diff beats a polite reviewer every time.

### Post 2

Full post: https://luchini.nyc/posts/adversarial-agents-are-our-product

## Wave 2 (optional, +7 to +14 days)

### LinkedIn (Wave 2)

Two findings from the same Faros AI experiment tell the whole story of AI code verification right now.

First, they replayed 28 merged pull requests that human reviewers had already stamped "LGTM" through two independent AI models. Every single one came back with 3 to 14 critical issues, including a live billing bug double-counting savings.

Then they hit the opposite failure mode. Without a severity cutoff matching the loop to the gate, an AI reviewer kept finding low-severity nits: a documentation PR went through 13 review rounds, and one review ran all night until a VPN disconnect finally killed it.

Verification depth is not a virtue. It is a budget decision scaled to blast radius — pennies in CI for a docs tweak, a few dollars for a bounded adversarial PR pass, and deep multi-round verification where auth, billing, or data integrity is on the line.

Where does your verification budget stop?

#### LinkedIn first comment (Wave 2)

Full piece: https://luchini.nyc/posts/adversarial-agents-are-our-product

### X (Wave 2)

#### Post 1

Faros AI replayed 28 human-"LGTM" PRs through two independent models: every single one had 3–14 critical bugs.

Yet without a severity cutoff, a docs PR looped 13 rounds and one review ran all night until a VPN dropped.

Verification depth is a budget decision, not a virtue.

#### Post 2

Full piece: https://luchini.nyc/posts/adversarial-agents-are-our-product

## Publish log

- Not yet published.
