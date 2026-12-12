# Everybody Is a Manager Now

- **Source:** [Notion — Tiago’s Scratchpad](https://app.notion.com/p/Blog-Post-Outline-Everybody-Is-a-Manager-Now-3cb9f52e6e7b81588f7bda5a04f32e98) (`3cb9f52e-6e7b-8158-8f7b-da5a04f32e98`)
- **Series / Group:** Standalone (Aug 2026)
- **Last edited in Notion:** 2026-08-29
- **Imported:** 2026-12-12

---

**Working titles (pick one):**

- "Everybody Is a Manager Now: Trust, Identity, and the Agent Org Chart"
- "The Secretary Cycle: Why Agents Are Forcing Us to Redraw the Org Chart"
- "Your Next Direct Report Isn't a Person"

**Thesis:** Every wave of workplace technology doesn't eliminate work — it redistributes it and quietly changes everyone's job description. The personal computer abolished the secretary as a role and made everyone their own secretary. AI agents are abolishing the last excuse not to delegate — and making everyone a manager. The organizations that thrive will be the ones that learn to draw trust, identity, and delegation into their structure explicitly, instead of pretending the org chart still only contains people.

**Audience:** engineering leaders, founders, operators adopting agentic workflows.

**Tone:** first-person, practitioner voice, opinionated, a few war stories, no hype.

---

## 1. Cold open — the proxy problem (the hook)

- Anecdote: an automated agent posts code reviews and Slack messages under a real engineer's name. Within days, teammates start ignoring *everything* under that name — including the messages the human actually wrote.
- The moment of realization: "it looks like I did the review. I never did the review."
- Pose the central question: when software acts *as someone*, who owns the consequences?

## 2. The org chart was always a trust map

- The classic org chart: people in boxes, lines for reporting relationships. We pretend the lines mean "reports to." They actually encode trust.
- Trust is never total, even between humans. Your closest collaborator? Maybe 98% shared context. Your spouse? Still not 100%. That's normal — the lines differ in *strength*, not in kind.
- Delegated trust / vouching: hiring or sponsoring someone is lending them your social capital. When they fail, you pay. When an engineer vouches for three hires who don't work out, the damage is to *their* reputation, not just the hires'.
  - Sidebar anecdote: the "sick face" reaction when someone says "I just whipped this up real quick" and ships it under shared credibility.
- Key claim: organizations have always run on delegated trust. Agents don't introduce the problem — they industrialize it.

## 3. Everybody is a secretary — the first cycle

- The 1980s: the secretary is the organizational lifeline. Nothing happens without them — scheduling, correspondence, filtering, gatekeeping.
- The personal computer arrives with a promise: the secretary will disappear.
- The role did largely disappear. **The work did not.** It was distributed to everyone. Typing your own memos, managing your own calendar, booking your own travel — everybody became a secretary.
- The forgotten detail: the secretary was also a *proxy*. You pressed the intercom button and said "set up a call with Alan" — and a human placed that call *in your name*, with their judgment and your authority, and everyone understood the convention.
- The PC era killed the proxy. You send the invite yourself now. Delegation-with-identity vanished from daily work.

## 4. Everybody is a manager — the second cycle

- Agents bring the proxy back. Except now everyone has the intercom button, the "secretary" is software, and it acts at machine speed.
- The new daily questions are management questions:
  - Which bots do I trust, and for what?
  - Who may speak in my name, and under what scopes?
  - What do I review before it goes out, and what do I let run?
- Everyone now runs a small fleet. Fleet management *is* management: hiring (choosing tools), delegation (scopes), performance review (auditing output), firing (deleting the bot).
- The skills that used to separate good managers from bad ones — trust calibration, explicit delegation, review gates — are becoming universal job requirements for individual contributors.

## 5. Two kinds of automated flows (the practical framework)

- **Class A — collectively-owned agents:** the bot has its own name and identity; the team is its boss; anyone can PR its behavior; its failures cost *its* reputation, and deleting it is a redeploy away. (Example: a team PR-review dashboard bot.)
- **Class B — personal delegates:** the agent acts in a person's name; that person's social capital backs every action; requires explicit opt-in scopes, approval gates, and revocability. (Example: a personal review agent posting as you.)
- The anti-pattern: a shared tool acting under personal identities — no collective ownership, personal reputational risk, ambiguous signal. This is what trains teams to ignore each other.
- Design rules: every flow declares its class; shared bots never wear a human name; delegates never act outside declared scopes; identity is unambiguous in every channel.

## 6. Why this cycle runs faster — and where it jams

- The PC revolution *felt* instant and took decades: it needed the internet, social media, e-commerce, and enterprise process change before the promise landed.
- This cycle has no such dependencies — the infrastructure is already in everyone's pocket. The constraint is no longer distribution; it's *legibility*.
- The friction points don't have names yet:
  - The attribute cluster of models: not "smart," not "dumb" — sometimes wrong in ways that are explicable after the fact. "Devious, but in a serviceable manner." We have no word for it, and each model has a different personality of it.
  - The trust relationship between a person and *their* delegate agent — not employment, not authorship, not quite tool-use.
  - The collective governance of team-owned bots — somewhere between a service, a teammate, and a codebase.
- Gibson's line as the section's anchor: the future is already here, it's just not evenly distributed — and this time the lag isn't adoption, it's vocabulary.

---

## Optional sidebars / cut material

- Box: "A field guide to naming your bots" — why identity clarity beats personality (no cute human names needed; clarity about *what it does* is what builds calibrated trust).
- Box: "The 98% rule" — nobody has full context on anyone; delegation has always been lossy; agents just make the loss visible.
- Box: speed-of-adoption data points from the PC era vs. the AI era.
- Cut if too long: the unnamed-attributes section can become its own follow-up post ("We Don't Have a Word for What Models Are").

## Open questions to resolve before drafting

- How much internal detail (the actual bot incident) can be shared publicly? Anonymize or keep generic?
- Do we name the two classes with catchier terms for the post? ("Team bots vs. named delegates"?)
- Is this one post or a two-part series (org/trust first, model-attributes second)?
