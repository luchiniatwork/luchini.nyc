# MCP-First Was Only Step One

- **Source:** Cross-check of [`mcp-first-the-agent-is-just-another-device.md`](mcp-first-the-agent-is-just-another-device.md) (Sep 25, 2026) with the *AI Sharing is Caring* team meeting transcript (Dec 15, 2026, Fireflies `01M9BGYQF7PX1ECRMZYM212DDJ`) and the Dec 4, 2026 OpenUI/A2UI prototype discussion.
- **Series / Group:** Standalone / Companion to *MCP-First — The Agent Is Just Another Device* (Dec 2026)
- **Archetype:** Argument (phenomenon & frustration → distinction → honest skepticism → what lives behind the layer → turtles all the way down → discipline closing)
- **Naming policy:** Name public tools only (MCP, OpenUI, A2UI, WebMCP, T3 Code, React, GitHub, Slack). Keep the internal meta-harness (Tend/Tendi) and teammates generic ("an engineer on my team", "an internal meta-harness") until Tend is publicly released.
- **Target length:** ~1,100–1,400 words

---

## Thesis

Three months ago, "MCP-first" — treating the AI agent as just another device alongside web and mobile — felt like the destination. It was only step one. *Agent-friendly* bolts tools onto a human app and inevitably leaves even a new-breed AI-native meta-tool's agent confidently telling you a feature sitting right on your screen does not exist. *Agent-first* is the architectural discipline of designing *everything* from the get-go assuming an agent is in the driver's seat — not just a human driving an agent, but an agent driving another agent, driving another agent ("turtles all the way down"). Every action starts as a tool, human clicks run the exact same code path, and curated declarative UI kits render inline approval surfaces when a human needs to step in. None of it is a silver bullet — it is engineering discipline applied one layer higher.

## Outline

1. **Hook — the moment "agent-friendly" breaks down, even in AI-native meta-tools.**
   - You are working inside a new-breed AI-native meta-tool (like T3 Code, which our team loves and uses every day), you ask the agent to change a small setting, and it confidently tells you the feature *does not exist* — meanwhile the button is sitting right there on screen.
   - You expect that disconnect from legacy apps with an AI sidebar taped on; seeing it inside the exact breed of AI-native meta-tools you'd expect to nail this shows the fault line: UI and agent tools evolved on separate tracks.
2. **Where "MCP-first" stopped short (agent-friendly vs. agent-first).**
   - Explicit link back to Part 1 (`/posts/mcp-first-the-agent-is-just-another-device`, which will already be published before this post goes live): *"The agent is just another device"* — functional coverage via a tight toolset, moving from "mobile-first" to "MCP-first."
   - What an engineer on my team demonstrated in our weekly *AI Sharing is Caring* session pushed past that: *"It's not even agent-friendly. It's agent-first."*
   - Tool-first architecture: every capability — including settings, boards, and workflow actions — begins as a tool definition. When a human clicks a button in the UI, it triggers the exact same code path an agent's tool call triggers. No parallel universe of UI-only controls.
3. **Confession — why I initially thought declarative agent UIs were "meh."**
   - Honest fallibility: when I first looked at OpenUI (and Google's A2UI), my reaction was flat-out underwhelming. *"You still have to build the component library anyway — where is the magic?"*
   - What changed my mind: consistency, low-token declarative updates, and the single composable UI layer (one concrete moment: asking the agent in chat to change Settings renders the real Settings widget inline in a `Drop`/`Save` approval card — safety by construction).
   - Pivot: the point was never a clever UI library; the point was the discipline of building everything from the get-go assuming an agent is in the driver's seat.
4. **Turtles all the way down — and no silver bullets.**
   - "MCP-first" still quietly assumed a human at the wheel talking through an agent. "Agent-first" drops that assumption: an agent driving another agent, driving another agent — control planes over harnesses, tools calling tools, interfaces composed on demand only when a human needs to inspect, approve, or decide (including customer-facing dashboards/charts).
   - "Turtles all the way down" — MCP-first of MCP-first.
   - Closing punchline: no protocol or UI spec stops two disconnected code paths from drifting apart; what makes agent-first work is old-fashioned engineering discipline — tools as the single source of truth, curated registries, no secret back doors for humans.

## Assets & evidence — internal verbatim quotes (Dec 15, 2026 transcript, `01M9BGYQF7PX1ECRMZYM212DDJ`)

> Note: All internal names are anonymized in the draft per naming policy; verbatim quotes are preserved here for accuracy.

- **T3 UI-vs-agent split:** `[27:59 — Alan]` *"That's one of the things that annoys me. In T3 Code, you have parts that the agent cannot do directly and says, 'you have to go to UI and do this now.'"* · `[28:28 — Tiago]` *"T3 the other day was like, 'oh, I can't do this.' I'm like, 'of course you can, I can see it on the UI.' So my feeling is they were built separately."*
- **Agent-first vs. agent-friendly:** `[28:10 — Brian]` *"Yeah, it's not even agent-friendly. It's agent-first. ... Everything in the UI is a tool. ... Me clicking this button triggers the same code that the tool call triggers."*
- **Tiago's initial skepticism on OpenUI:** `[31:01 — Tiago]` *"When I saw this, I thought this was so underwhelming... we still have to build the component library anyway. So there is no magic."* (Also Dec 4 DM: *"the components have to come from catalogs so, in practice, we still need to create all possible components... that's very... meh."*)
- **Why declarative updates & registries win:** `[34:48 — Alan]` *"Because it is so concise and you use less tokens... there is a lot less room for mistakes and it becomes super fast for the agents — especially updates, not the first rendering."* · `[32:05 — Brian]` *"You gain speed and consistency... I don't want the agent to do this differently every day."*
- **Safety via inline Settings component:** `[41:00 — Brian]` *"The agent cannot change settings on its own. It can only change if I save it."* · `[38:17 — Tiago]` *"This opens so many security questions — who can access what."*
- **Deterministic listeners without waking an agent:** `[42:53 — Brian]` *"There's this super common pattern... the monitor will wake up the agent and the agent will run the code and I'm like no, why would you do that?"* · `[44:08 — Brian]` *"The UI just uses the same tools that the agent would, but the agent is never woken up."* · `[48:28 — Brian]` *"A listener is code that is two functions and a number. ... The important part is that this other function that runs when the condition is met can update the UI without the agent."*
- **Proxying Slack MCP:** `[51:05 — Brian]` *"I can proxy MCPs because the Slack MCP sucks and I want better tools... every time the agent has to send a message, it is forced to read the context around the message... and if it needs a response, it will set up a listener automatically without the agent knowing."*
- **Discipline, not silver bullets:** `[49:30 — Tiago]` *"People start describing it like that and if we're not very clear, it looks like we have silver bullets... But this is a lot more about the discipline and the practice of actually having something like listener as part of the infrastructure that you have behind it."*
- **Turtles all the way down:** `[54:28 — Tiago]` *"MCP-first... is really thinking in terms of building applications thinking that users are going to be using through MCP. This is taking one step further because it's basically saying, oh, it's not about users, it's about other agents using everything. ... It's MCP-first of MCP-first, like a turtles all the way down kind of situation."*

## To develop (research before drafting)

- Verify exact facts and primary URLs for **OpenUI** (`thesysdev/openui`), **Google's A2UI**, **WebMCP** (W3C / Chrome / Microsoft spec status), **MCP** spec / tool-count degradation evidence, and **T3 Code** (public repo/docs for its architecture / HTML rendering tool if public).
- Verify exact provenance of **"turtles all the way down"** (classic anecdote: William James / Bertrand Russell / Stephen Hawking) so any brief nod is factually airtight.
- Find one crisp **yardstick** for token/latency savings of structured/declarative UI specs vs. raw HTML/JSON or for unnecessary LLM wakeups vs. deterministic polling.

## Risks

- **Keep Tend/Tendi unnamed for now** until public release clears Apple approval; revisit if Tend ships before this post publishes (easy upgrade later to name and link it!).
- **Do not sound like a hit piece on T3 Code** — Tiago and Alan love T3 Code and actively use it; frame the UI-vs-agent gap as an honest illustration of what happens in *every* tool when UI and agent controls evolve on separate tracks.
- **Avoid hype or "UI is dead" bravado** — the entire point is that deterministic code, curated component libraries, and human approval gates matter *more* in an agent-first world, not less.
