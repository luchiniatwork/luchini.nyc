# MCP-First — The Agent Is Just Another Device

- **Source:** [Notion — Tiago’s Scratchpad](https://app.notion.com/p/Blog-Outline-MCP-First-The-Agent-Is-Just-Another-Device-3e69f52e6e7b817a8e68c6a07c162059) (`3e69f52e-6e7b-817a-8e68-c6a07c162059`)
- **Series / Group:** Standalone (Sep 2026)
- **Last edited in Notion:** 2026-09-25
- **Imported:** 2026-12-12

---

> 💡 Outline based on an internal Slack thread sparked by Rhys Sullivan's guide to shipping an MCP users actually want: “Your MCP should be able to do everything your dashboard can.” (https://x.com/RhysSullivan/status/2103280866084708510)

## Working title options

- MCP-First: The Agent Is Just Another Device
- Your MCP Should Do Everything Your Dashboard Can — But Not the Way You Think
- From Mobile-First to MCP-First

## 1. Hook — the bold claim

- Open with Rhys' line: “Your MCP should be able to do everything your dashboard can” — including deleting resources, with deep links back into the product for safety.
- Why it resonates: agents are becoming a real user surface, not a novelty. Notifications, comments, full CRUD — all agent-accessible.
- Pose the question the post will answer: does parity mean one tool per dashboard feature?

## 2. The nuance — functional coverage, not 1:1 tool mapping

- Agree with the principle, but the delivery method matters: parity of capability ≠ parity of interface.
- A huge tool set degrades model performance — tool selection gets noisy, context bloats, the experience suffers.
- The goal is functional coverage through a tight, strategically designed, agent-friendly tool set — fewer, more composable tools that map to agent intent rather than UI structure.

## 3. Framing — the agent is just another device

- Brian's framing: we've done this before — Web, Mobile, iPad, SmartWatch. Each platform got an adapted feature set, never a 100% mirror.
- Now add “AI Agent” to the list of supported devices. Same drill: full functional coverage, form-factor-appropriate interface.
- Implication for product teams: agent support stops being a side project and becomes a platform-support decision with its own design discipline.

## 4. The forcing function — dogfood your own MCP

- Alan's idea: rewrite the dashboard using only the MCP. The ultimate coverage test.
- What this would reveal: gaps in coverage, awkward abstractions, tools designed for humans-through-UI rather than agents.
- Cheaper approximations: build one real agent workflow end-to-end against your own MCP; audit every dashboard action against available tools.

## 5. The movement — from “mobile-first” to “MCP-first”

- Remember the mobile-first years: designing for the constrained platform first forced clarity and better APIs for everyone.
- Proposal: start an “MCP-first” movement — design the agent interface early, let the dashboard become a consumer of the same capabilities.
- Closing thought: the winners won't be the products with the most tools, but the ones with the most thoughtfully designed ones.

## Open questions / to develop

- Where's the practical sweet spot for tool count? (Evidence/anecdotes on model degradation with large tool sets.)
- Safety model: deep links and human-in-the-loop confirmation for destructive actions — what patterns are emerging?
- Concrete example from our own stack: which 3 dashboard flows would we expose first, and what would the agent-friendly version look like?
