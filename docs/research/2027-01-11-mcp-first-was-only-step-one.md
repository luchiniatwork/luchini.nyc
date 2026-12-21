# Research: MCP-First Was Only Step One

- Planned post: `2027-01-11-mcp-first-was-only-step-one` (pre-planned for Monday, January 11, 2027; companion to `2026-12-21-mcp-first-the-agent-is-just-another-device`)
- Archetype guess: **Argument** (frustration hook -> why "agent-friendly" and "MCP-first" stop short -> honest skepticism on declarative UI -> what lives behind an agent-first layer -> turtles all the way down -> architectural discipline closing)
- Status: handed off (draft written at `resources/templates/md/posts/2027-01-11-mcp-first-was-only-step-one.md`, `draft: true`)
- Started: 2026-12-15

## Research questions

1. What empirical evidence shows that dumping large numbers of MCP tools into an LLM degrades accuracy and latency (supporting why 1:1 dashboard-to-tool mapping fails)?
2. How do declarative agent-UI specifications — specifically **OpenUI** (`thesysdev/openui`) and Google's **A2UI** — actually work, and what hard numbers exist on token efficiency and client-side interactivity?
3. What is **WebMCP**'s current status as of December 2026, and how does it fit into the shift from bolted-on MCP servers to tool-first applications?
4. What are the verified historical precedents — **Mobile First** (2009) and **Amazon's platform dogfooding / Bezos API mandate** (recounted by Steve Yegge in 2011) — and how accurately can we cite them?
5. What is the accurate description of **T3 Code** (public positioning as a control plane over harnesses), and what is the verified provenance of **"turtles all the way down"**?

## Findings

### MCP & tool-overload degradation (Q1)

- **Model Context Protocol (MCP) launch:** Open-sourced by Anthropic (created by David Soria Parra and Justin Spahr-Summers) as an open standard for two-way connections between AI assistants and data/tools via MCP servers and clients. — [Anthropic, "Introducing the Model Context Protocol"](https://www.anthropic.com/news/model-context-protocol) (primary).
- **SixDegree Boundary Benchmark (March 22, 2026):** Tested 6 models across 3 providers (Claude Sonnet 4.6, Claude Haiku 4.5, GPT-4o, GPT-5.4 Mini, Grok 4, Grok 4.1 Fast Reasoning) against **150 realistic production MCP tool schemas** across 16 services (GitHub, GitLab, Jira, Confluence, Kubernetes, AWS, Datadog, Slack, PagerDuty, Okta, Snyk, Grafana, Terraform Cloud, Docker, Linear, Notion) at 25, 50, 75, 100, and 150 tools (60 prompts each). — [SixDegree, "We Gave LLMs 150 Tools: Here's What Broke"](https://sixdegree.ai/blog/mcp-tool-overload) (primary engineering benchmark, March 2026).
  - **Accuracy degradation starts early:** Every model degraded between 25 and 50 tools. Grok 4.1 Fast fell from 86.7% (25 tools) to 76.7% (150 tools). On ambiguous prompts at 100 tools, GPT-4o fell from 83% to 58%, and Grok 4 dropped to 50% (a coin flip).
  - **Hard API wall:** Both OpenAI models (GPT-4o and GPT-5.4 Mini) hit OpenAI's **128-tool API limit** and failed completely at 150 tools.
  - **Latency explosion:** Claude Sonnet 4.6 latency climbed roughly 6x — from **4.7 seconds (4,728 ms) at 25 tools to 27.9 seconds (27,935 ms) at 150 tools**; Claude Haiku 4.5 climbed from 2.5 s to 16.7 s.
  - **Cross-service confusion:** Loading overlapping services (Datadog vs. Grafana, Linear vs. Jira, Notion vs. Confluence, GitHub vs. GitLab) caused models to misroute calls across platforms entirely.
- **Repantis et al. — "How Many Tools Should an LLM Agent See? A Chance-Corrected Answer" (May–June 2026):** Evaluated tool shortlist depth across registries from 20 to 3,251 tools. On BFCL (370 tools), an adaptive shortlist averaging **7 tools** nearly matched the coverage of presenting **50 tools** (90.3% vs. 90.8%). Downstream testing with Claude Sonnet 4.6 showed shorter adaptive shortlists raised tool-selection accuracy from **87.1% to 93.1%**, widening to **76.8% vs. 60.9%** on medium-difficulty queries where the right tool was present but not ranked first. — [arXiv:2605.24660](https://arxiv.org/abs/2605.24660) (primary, May/June 2026).

### Declarative agent UIs: OpenUI & Google A2UI (Q2)

- **OpenUI (`thesysdev/openui`, v1.0):** Full-stack, framework-agnostic Generative UI framework built around **OpenUI Lang** — a compact, line-oriented DSL that a model writes to describe interfaces using positional arguments constrained to the host app's own component library (e.g., `root = Card([header, chart])`). — [OpenUI GitHub](https://github.com/thesysdev/openui); [OpenUI 1.0 Specification Overview](https://github.com/thesysdev/openui/blob/main/spec/overview.md) (primary).
  - **Key architectural properties:**
    - *Constrained to a trusted library:* Every component maps to your own design system / React (or Vue/Svelte/SwiftUI/etc.) implementation.
    - *Incremental declarative edits:* On an editing surface (board, canvas, dashboard), the model returns only the changed statements rather than re-emitting an entire UI tree.
    - *Interactive without the model:* State, expressions, and host actions execute client-side without a round trip to the LLM.
  - **Verified token benchmark (GPT-5.2 at temperature 0, `tiktoken` `gpt-5` encoder, 7 real UI scenarios):** Across `simple-table`, `chart-with-data`, `contact-form`, `dashboard`, `pricing-page`, `settings-panel`, and `e-commerce-product`, OpenUI Lang totaled **4,800 tokens** versus **9,122 for YAML (-47.4%)**, **9,948 for Thesys C1 JSON (-51.7%)**, and **10,180 for Vercel JSON-Render RFC 6902 patch streams (-52.8%)**. On a **settings panel**, OpenUI Lang took **540 tokens** vs. **1,244** for JSON-Render (-56.6%) and **1,205** for C1 JSON (-55.2%); on a **contact form**, **294 vs. 893 tokens (-67.1%)**. — [OpenUI Lang Benchmark](https://github.com/thesysdev/openui/blob/main/benchmarks/README.md) (primary, note: vendor benchmark, caveats noted below).
- **Google A2UI (Agent-to-User Interface, v1.0):** Open, JSON-based streaming UI protocol (created Nov 20, 2025; v1.0 updated June 8, 2026) separating UI structure from application data (`createSurface`, `updateComponents`, `updateDataModel`, `deleteSurface`). Agents never send arbitrary executable UI code; the host app renders exclusively from its own trusted component catalog, and v1.0 adds typed bidirectional function calls verified against runtime catalog definitions. — [A2UI v1.0 Protocol Specification](https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md) (primary, June 2026).

### WebMCP (Q3)

- **WebMCP (W3C Web Machine Learning Community Group):** Draft Community Group Report (updated Dec 14, 2026; not yet a W3C Standards Track recommendation), co-authored with Microsoft and available in early preview behind a Chrome flag (`chrome://flags/#enable-webmcp-testing`). — [WebMCP Draft Specification](https://webmachinelearning.github.io/webmcp/) (primary, Dec 14, 2026); [Chrome for Developers: Agentic JavaScript Tools](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/agentic-javascript-tools) (primary, Dec 11, 2026).
- **Core idea:** Lets web pages register client-side JavaScript functions as structured tools (`document.modelContext.registerTool()`) directly in the browser — turning web pages into client-side MCP-like tool providers so users and agents collaborate inside the same interface, reusing existing application logic and shared state instead of scraping the DOM.

### Historical precedents: Mobile First & Platform Dogfooding (Q4)

- **Mobile First — Luke Wroblewski (November 3, 2009):** Argued that mobile experiences were almost always bolted on *after* the PC version was complete. Designing for a **320 × 480 pixel screen** first forced teams to strip away "interface debris" and prioritize the core data and actions, while unlocking native capabilities desktop browsers lacked. — [Luke Wroblewski, "Mobile First"](https://www.lukew.com/ff/933/mobile-first) (primary, Nov 3, 2009).
- **Platform Dogfooding / Bezos Mandate — Steve Yegge (October 11, 2011):** In his famous "Google Platforms Rant" recounting Amazon's ~2002 services mandate (remembering that Yegge framed the wording as approximate recollection rather than verbatim transcript), Yegge distilled what he called the Golden Rule of Platforms: *"Start with a Platform, and Then Use it for Everything. You can't just bolt it on later... If you delay it, it'll be ten times as much work as just doing it correctly up front. You can't cheat. You can't have secret back doors for internal apps."* — [Steve Yegge, "Stevey's Google Platforms Rant"](https://yegge.ai/essays/platforms-rant/) (primary, Oct 11, 2011).

### T3 Code & "Turtles all the way down" (Q5)

- **T3 Code:** Open-source (MIT) control plane for coding agents (`pingdotgg/t3code`) that drives existing agent harnesses — Claude Code, Codex, Pi, OpenCode, etc. — through one unified interface across desktop, web, and mobile. Notably, its own FAQ explicitly distinguishes a *harness* (which turns an LLM into an agent with tools and an execution loop) from the control plane sitting on top of it — what Tiago called a "meta-harness" in the Dec 15 meeting. — [T3 Code FAQ](https://t3.codes/docs/faq) (primary).
- **"Turtles all the way down":** Quote Investigator traces the modern infinite-regress joke through European retellings of Hindu cosmography. Philosopher **William James** published an 1882 version in *The Princeton Review* whose punchline was *"rocks all the way down"*; a 1917 New Jersey newspaper (*The Morning Call*) printed the plural *"turtles all the way down"*; **Bertrand Russell** referenced the elephant-and-tortoise stack in 1927 (without the infinite-regress punchline); and **Stephen Hawking** popularized the modern lecture version in *A Brief History of Time* (1988). — [Quote Investigator, "Tortoises All the Way Down"](https://quoteinvestigator.com/2021/08/22/turtles-down/) (primary citation research, Aug 2021).

## Yardstick candidates

- **25 tools → 150 tools = 4.7 s → 27.9 s latency (nearly 6x slower) and a hard 128-tool crash wall on OpenAI** ([SixDegree Boundary benchmark](https://sixdegree.ai/blog/mcp-tool-overload)) — concrete proof that bolting a 1:1 tool onto every UI button wrecks agent UX before you even finish wiring the dashboard.
- **7 adaptive tools ≈ 50 dumped tools in coverage, and +16 points on medium-difficulty accuracy (76.8% vs. 60.9%)** ([arXiv:2605.24660](https://arxiv.org/abs/2605.24660)) — tight, purposeful tool surfaces beat sprawling ones.
- **540 tokens vs. 1,244 tokens (-56.6%) for the exact same settings panel** ([OpenUI Lang Benchmark](https://github.com/thesysdev/openui/blob/main/benchmarks/README.md)) — more than half the tokens vanish when an agent writes against a curated declarative component registry instead of verbose JSON patches (and even more compared to generating raw HTML from scratch every turn).
- **320 × 480 pixels** ([Luke Wroblewski, 2009](https://www.lukew.com/ff/933/mobile-first)) — the tiny phone constraint that forced software teams to stop bolting mobile onto desktop apps and rethink their core actions from scratch.

## Disagreements and caveats

- **OpenUI benchmark is vendor-authored:** The 47–67% token savings come from Thesys's own `thesysdev/openui` benchmark repository (measuring OpenUI Lang against YAML, Vercel JSON-Render, and Thesys's earlier JSON format, not against raw HTML). Cite it transparently as OpenUI's own benchmark rather than an independent academic study.
- **SixDegree benchmark is single-turn and synthetic:** The authors explicitly note single-turn evaluation with random tool subsets and no parameter-accuracy check — still solid directional evidence, especially paired with the peer-reviewed/arXiv Repantis et al. (2026) study.
- **Yegge's 2002 Amazon mandate wording is recollection:** Yegge himself wrote it went "something along these lines." Cite his own *Golden Rule of Platforms* framing directly (which is verbatim in his 2011 essay) rather than quoting the reconstructed Bezos bullet points as verbatim memo text.
- **T3 Code tone:** Tiago and his team actively use and like T3 Code; mention the UI-vs-agent gap fairly as an everyday symptom of how almost every app today separates its UI from its agent layer — not as a knock on T3.
- **Internal naming policy:** Per author instruction, name public tools only (MCP, OpenUI, A2UI, WebMCP, T3 Code, React, GitHub, Slack) and keep the internal meta-harness (Tend/Tendi) and teammates generic until Tend ships publicly.

## Personal-evidence asks for the author

- **T3 Code example detail:** In the Dec 15 meeting you mentioned *"T3 the other day was like, 'oh, I can't do this.' I'm like, 'of course you can, I can see it on the UI.'"* Do you want to name the exact action you asked T3 to do (or keep it general as "a setting / control sitting right there in the UI")?
- **Future naming update:** Once your engineer's meta-harness (Tend) clears Apple approval and releases publicly, do you want to drop its name and repo link into this draft before publishing?
- **Companion link to Part 1:** Should this post eventually link back to *MCP-First — The Agent Is Just Another Device* once both are drafted, or stay completely standalone?

## Open questions

- None blocking the draft. All factual claims have fetched primary sources.

## Handoff summary (fill last)

- **Thesis the evidence supports:** Treating an AI agent as "just another device" via an MCP server ("MCP-first") was only Step One. When UI and agent tools are built on separate tracks, you get *agent-friendly* software — apps that inevitably tell you *"I can't do that, go click it in the UI,"* or drown models in bloated tool lists (which measurably degrade accuracy past 25–50 tools and balloon latency nearly 6x). Real *agent-first* software applies Steve Yegge's old Golden Rule of Platforms ("start with a platform, use it for everything, no secret back doors") to tools: every capability starts as a tool definition, human clicks invoke the same code path, declarative component registries (like OpenUI and A2UI) turn UI rendering into a tight, composable, approval-gated layer (~50% fewer tokens than JSON specs), and deterministic listeners keep live state fresh behind the UI without waking an LLM. None of it is magic; it is architectural discipline applied one layer higher.
- **Best facts (3–5, with links):**
  1. **SixDegree Boundary benchmark (March 2026):** Tool accuracy degrades between 25 and 50 tools, OpenAI hits a hard 128-tool failure wall, and Claude Sonnet 4.6 latency rises from 4.7 s (25 tools) to 27.9 s (150 tools) — [SixDegree](https://sixdegree.ai/blog/mcp-tool-overload).
  2. **Repantis et al. (May 2026):** Adaptive 7-tool shortlists match 50-tool coverage and boost Claude Sonnet 4.6 accuracy from 87.1% to 93.1% (and 60.9% → 76.8% on medium-difficulty queries) — [arXiv:2605.24660](https://arxiv.org/abs/2605.24660).
  3. **OpenUI 1.0 & benchmark (2026) + Google A2UI 1.0 (June 2026):** Constrained declarative component languages cut tokens by 47–67% vs. YAML/JSON (e.g. 540 vs. 1,244 tokens for a settings panel in OpenUI's benchmark) while keeping rendering inside the host app's trusted component catalog — [OpenUI Spec](https://github.com/thesysdev/openui/blob/main/spec/overview.md), [OpenUI Benchmark](https://github.com/thesysdev/openui/blob/main/benchmarks/README.md), [A2UI Spec](https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md).
  4. **WebMCP (Dec 2026):** W3C Community Group draft + Chrome early preview letting web pages register client-side JS tools (`document.modelContext.registerTool()`) so humans and agents share one interface — [WebMCP Spec](https://webmachinelearning.github.io/webmcp/), [Chrome Docs](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/agentic-javascript-tools).
  5. **Historical anchors:** Luke Wroblewski's [Mobile First (Nov 2009)](https://www.lukew.com/ff/933/mobile-first) (320 × 480 px constraint forcing clarity) and Steve Yegge's [Google Platforms Rant (Oct 2011)](https://yegge.ai/essays/platforms-rant/) ("Start with a Platform, and Then Use it for Everything... You can't have secret back doors for internal apps").
- **Yardstick candidates:** 4.7 s → 27.9 s latency + 128-tool crash wall; 540 vs. 1,244 tokens on a settings panel; 320 × 480 px mobile screen constraint.
- **Still missing:** Optional author inputs before publishing (exact T3 action if desired, whether to name Tend once Apple approves it, and whether to link to the Part 1 MCP-First post).
