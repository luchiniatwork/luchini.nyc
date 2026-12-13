# Social Capital Sacrifice

- **Source:** [Notion — Tiago’s Scratchpad](https://app.notion.com/p/Blog-Post-Outline-Social-Capital-Sacrifice-3e69f52e6e7b818aa8e6de6b5e17f7df) (`3e69f52e-6e7b-818a-a8e6-de6b5e17f7df`)
- **Series / Group:** NextView Panel Series — Priority 2 of 8 (Flagship)
- **Last edited in Notion:** 2026-09-25
- **Imported:** 2026-12-12

---

> 👑 Priority 2 of 8 — flagship. Coin the term while the panel is fresh. Target: 1,800–2,500 words · Medium effort · Needs internal policy specifics.

### Thesis

"Human approval" silently decays into agents approving agents under human names. The governance problem of agentic engineering is identity and accountability — not output quality. Definition: social capital sacrifice = every action an agent takes under your name spends credibility you never chose to spend.

### Outline

- 1. Cold open — the coffee break. "That feature you approved this morning?" — "Which feature?" — "I saw it hit production." — "Oh no, that was my agent."
- 2. Name the phenomenon: the cognitive debt of delegated review. Engineers read an agent's two-line summary of a PR their own agent already approved. The loop is theater.
- 3. Define the term and why it is social: approvals, comments, and disagreements all carry a name; borrowed names spend borrowed credibility.
- 4. The policy: identity tiers. [00:43:12 — Tiago] "If it's using your identity, you need to know what's going on. If it's fully automated, you need to have a different identity. It needs to be a bot that we can kick."
- 5. Independent convergence: Jeff Silver's dual accounts ("Jeff Silver / Jeff Silver AI") — cite the panel. Universal problem, not idiosyncratic.
- 6. Culture layer: the onboarding rule — "if you put it in front of people, that's you. 'ChatGPT did it' is a no-no."
- 7. Monday-morning audit: pull 5 recent approvals and ask each approver what changed; count how much of your "human review" is summary-of-summary; split identities.
- 8. Close: within a year every org has an agent-identity layer — designed or accidental. Choose designed.

### Assets & evidence — verbatim quotes (auto-generated captions; … = elision; names/ASR garbles corrected in brackets)

- [00:41:10–00:42:11 — Tiago] "My developers or my engineers who are literally approving PRs are not actually reading the PRs because they're only reading a summary, a two-line summary that another agent did about that PR that just got approved by their delegated agent anyway. … 'Oh, that one feature that you approved,' and they were like, 'Which feature?' Like, 'You just approved just this morning. I saw it hitting production.' And they're like, 'Oh, no, that was my agent.' … Which I internally am calling … social capital sacrifice … Because you are sacrificing your social capital, your name … but like you don't as a person."
- [00:43:12 — Jeff Silver] "We're seeing the same exact thing. When I get comments from someone on my team on a PR, and it's clearly Claude, it's like, 'Who am I talking to? What is this?' … Every engineer at Opus is going to have two Google accounts, two GitHub accounts … It'll be Jeff Silver and Jeff Silver AI. Bot." — independent validation of the same problem.
- [00:44:15 — Tiago] "The reason why he pushed back was like, those are small, mechanical, repetitive, and very bot-like comments. So I don't think that Alan is a human. Maybe Alan is a bot, and I don't think we should actually do it." — the failure mode taken further: a bot judging another bot under human names.
- [00:56:57 — Tiago] "If you are putting something in front of other people, that's you. Don't say like, 'Oh, ChatGPT did it,' right? That is a big cultural no-no moving forward."

### To develop

- Theo's actual identity policy — the panel left the prescription at "we have to have a conversation"; the post must close that loop.
- 1–2 internal examples cleared for publication.

### Risks

- Describes our own rubber-stamping — keep the confession→fix frame (proven voice).
- Quote Jeff only from the public recording, or give him a heads-up.
- **Anonymization rule (confirmed 2026-12-12):** Keep internal engineers/incidents fully anonymous (consistent with `2026-09-25-the-agent-that-decided-my-engineer-was-a-bot.md` and `2026-12-12-everybody-is-a-manager-now.md`).

### Folded-in Trust & Identity material (from *Everybody Is a Manager Now*, 2026-12-12)

Tiago split the Trust & Identity half out of *Everybody Is a Manager Now* so that post stays focused on the secretary→manager cycle while this post owns trust, identity, and agent governance. Incorporate these beats and Tiago's exact review feedback when drafting:

- **The forgotten proxy history (moved from *Everybody Is a Manager Now*, 2026-12-12):** In the 1980s office, the secretary was also a *proxy*: you pressed the intercom button and said *"Set up a call with the client,"* and a human placed that call in your name with their own judgment and your authority — and everyone on the other end understood the social contract. The PC era killed the proxy (you sent the calendar invite yourself, and delegation-with-identity quietly disappeared from daily work). AI agents bring the proxy back, except now everyone has the intercom button on their desk, the proxy is software, and it acts at machine speed — forcing daily decisions about which bots to trust, who may speak in your name, and under what scopes.
- **Expanded proxy-corrosion scene (Tiago review feedback):** Do not dive too quickly into "an automated agent starts posting under an engineer's name and teammates tune them out." Give readers enough setup and context to feel how a fast, polite, unannounced agent posting reviews and Slack messages under a real person's account gradually trains teammates to ignore *everything* under that name — including messages the human actually wrote — culminating in *"It looks like I did the review. I never did the review."* (Cross-link `/posts/the-agent-that-decided-my-engineer-was-a-bot` cleanly.)
- **The org chart as a trust map (Tiago review feedback):**
  - Even though direct/solid lines on an org chart *should* encode trust, there are often informal **"dotted" lines** that carry even more of that trust.
  - Verified source: [Krackhardt & Hanson, *Informal Networks: The Company Behind the Chart*](https://hbr.org/1993/07/informal-networks-the-company-behind-the-chart) (*Harvard Business Review*, July–Aug 1993) — formal org chart = skeleton; informal trust, advice, and communication networks = central nervous system.
  - **Shared context cap (Tiago review feedback):** Trust is never total — even with your closest collaborator, shared context is **max 90% at best** (and still not 100% with your spouse). Lines differ in strength, not in kind.
  - **Delegated trust & the shortcut dread (Tiago review feedback):** Sponsoring hires or letting someone ship under shared credibility lends them your social capital. The "sick face" / sinking-stomach reaction when someone says *"I just whipped this up real quick"* is **not** about speed ("real quick") — it is the assumption that **shortcuts were taken** and that something wrong and unchecked is now sitting under your team's shared reputation.
- **Settled naming for the two identity classes (Tiago choice, 2026-12-12):**
  - **"Named team bots"** — collectively owned agents with their own standalone identity and reputation. The team is its boss; anyone can PR its behavior; noise spends *its* credibility, not a human's; deleting it is one redeploy away.
  - **"Personal proxies"** — agents acting in a person's name. Your social capital backs every comment, message, and approval; requires explicit opt-in scopes, approval gates for high-stakes actions, and instant revocability.
  - **Anti-pattern:** Blurring the two (shared or lightly supervised automation posting under personal human accounts).
  - **Verified standards convergence:** [NIST NCCoE, *Design Tenets for Agent Identity Management Systems*](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems) (Oct 27, 2026) and [*Back to the Future: Why Agentic AI Needs a Strong Identity Foundation*](https://www.nist.gov/blogs/cybersecurity-insights/back-future-why-agentic-ai-needs-strong-identity-foundation) (Aug 27, 2026) — independently separate distinct agent identities (Tenet 01) from human-linked delegation with attenuated, short-lived, revocable scopes (Tenets 02 & 04) and human-in-the-loop triggers (Tenet 05).
