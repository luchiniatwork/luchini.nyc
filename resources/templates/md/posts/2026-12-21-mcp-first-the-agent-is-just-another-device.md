---
title: "MCP-first: the agent is just another device"
layout: post
date: 2026-12-21
tags: ["technology", "software architecture", "software", "mcp", "management"]
draft: false
---

A few months ago, a single line from Rhys Sullivan sparked a great Slack thread on my team. In his [practical guide to shipping an MCP your users want](https://x.com/RhysSullivan/status/2103280866084708510), he put it bluntly: "Your MCP should be able to do everything your dashboard can."

Yes, he added, including things like deleting resources.

To me, that is a no-brainer. Agents are no longer a novelty clicking around the edges of your product. Notifications, comments, full CRUD — people want to drive all of it from their agent, and early paranoia already showed what happens when you hold back (Rhys himself [pointed out](https://executor.sh/blog/why-mcp-had-growing-pains) that Vercel's launch MCP shipped with just seven tools).

Which raises the real question: does parity with your dashboard mean shipping one MCP tool for every button and endpoint you already have?

Not necessarily.

## Functional coverage is not a 1:1 mirror

Parity of capability and parity of interface are two very different things. An agent should be able to finish every job a human can do in your dashboard, yet mirroring your UI or OpenAPI spec 1:1 runs straight into five separate problems:

1. **Context bloat — and the over-consolidation trap.** Anthropic measured [58 MCP tools eating ~55,000 tokens](https://www.anthropic.com/research/advanced-tool-use) before anyone typed "hello" (about the length of *The Great Gatsby*); moving them to on-demand discovery cut tokens 85% and lifted Opus 4 accuracy from 49% to 74%, mirroring GitHub's gains [trimming Copilot from 40 built-in tools to 13](https://github.blog/ai-and-ml/github-copilot/how-were-making-github-copilot-smarter-with-fewer-tools/). Some players in our industry still launch MCPs whose main selling point is raw tool count — often 100-plus — while we deliberately kept our tooling short and sweet, and it delivers well on what users actually need. Newer models with deferred loading have softened the old "20-tool cliff," yet an [October 2026 benchmark](https://dev.to/yahhi/how-many-tools-should-an-mcp-server-have-i-measured-5-to-100-in-claude-code-codex-and-gemini-3hap) also watched Gemini drop to 89% when 50 operations were lazily crammed into 7 catch-all tools.
2. **Semantic navigation.** Under deferred loading, tool *names* are the first thing a model reads. Some of our own systems sit on heavy abstractions because we reuse components across domains — depending on context, our processing unit might be a case, a plaintiff, a document, or something else altogether. That is fine for an internal API; for our MCP, once we noticed models burning several cycles to get to an answer, we designed semantically explicit interfaces instead. In that [same benchmark](https://dev.to/yahhi/how-many-tools-should-an-mcp-server-have-i-measured-5-to-100-in-claude-code-codex-and-gemini-3hap), clear action-object names let Claude load the right schema first try in 69 of 72 runs, while vague generic names dropped that to 7 of 72 and inflated input tokens 21% to 38%.
3. **Chaining and payload glue.** Developers read REST docs once and save the wiring in code; an LLM starts every session fresh. Raw endpoint wrappers turn an agent into what FastMCP's [Jeremiah Lowin](https://jlowin.dev/blog/stop-converting-rest-apis-to-mcp) calls an "obsessive API librarian" (echoing [Anthropic](https://www.anthropic.com/research/writing-tools-for-agents) and [Vercel](https://vercel.com/blog/the-second-wave-of-mcp-building-for-llms-not-developers)), while standard tool calling bounces every intermediate payload — say, a 10,000-row table — back through the model just to feed the next step. [Cloudflare's Code Mode](https://blog.cloudflare.com/code-mode/) and [Anthropic's code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp) fix this by letting the agent write one short script to loop, filter, and glue calls in a sandbox — letting Cloudflare [collapse 2,500-plus endpoints from 1.17 million tokens to roughly 1,000](https://blog.cloudflare.com/code-mode-mcp/).
4. **Progressive discovery.** Not every capability even belongs upfront in the prompt. [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) load only a short name and description at startup (~100 tokens) and pull playbooks or scripts on demand — lean enough that builders like [Armin Ronacher](https://lucumr.pocoo.org/2025/12/13/skills-vs-mcp/) have replaced whole MCP servers with skills, while [Anthropic](https://claude.com/resources/articles/extending-claude-capabilities-with-skills-mcp-servers) pairs them (MCP opens the hardware store aisles; skills supply the employee's playbook).
5. **Natural-language tools — and who owns the intelligence.** Some MCP servers sidestep rigid schemas by accepting free-form, human-style queries and running NLP, an LLM, or an embedded sub-agent behind the scenes — [Sentry's MCP server](https://github.com/getsentry/sentry-mcp/blob/HEAD/docs/operations/embedded-agents.md), for example, ships embedded agents behind its search tools. We did this to one of our own key endpoints, and the results have been phenomenal. It keeps the caller's tool surface tiny, at the cost of a second inference layer (added latency, server-side model billing, and a potential game of telephone between two LLMs). MCP even introduced a "reverse LLM" feature called [Sampling](https://modelcontextprotocol.io/specification/2026-07-28/client/sampling) (`sampling/createMessage`) so a server could delegate inference back to the requester's model without carrying its own API keys — only to [officially deprecate it in July 2026](https://modelcontextprotocol.io/specification/2026-07-28/changelog) after thin client adoption, advising server authors to call model provider APIs directly instead.

I must confess nobody has the final formula yet for where a curated MCP tool should end, a skill should take over, code mode should glue things together, or an embedded agent should interpret free-form intent. Notice, though, what all five points share: none of them look like a 1:1 copy of a dashboard.

## The agent is just another device — with its own "mind" and opinions

In that discussion, one of my colleagues framed this in a way that made everything click.

We have done this before. Desktop Web, Mobile, iPad, SmartWatch — every time a new form factor arrived, teams tried to shove the desktop onto smaller glass, and it was always awful. Eventually we learned the discipline: full access to the jobs that matter, delivered through an interface built for the device's constraints. Even with 5G and giant phones, nobody wants a 1998 desktop ERP on an iPhone.

Now add "AI Agent" to that list — except this device has its own "mind" and opinions.

Same drill on coverage, higher stakes on interface. A phone waits for your thumb; an agent interprets, decides, and acts.

That is what clarifies safety, too. How do you let an agent delete a production resource without turning one bad prompt into an outage? You let it do what it is good at, and hand off where human eyes are still the better interface.

The safety patterns are converging fast. The MCP spec treats `destructiveHint` as an [untrusted hint](https://modelcontextprotocol.io/specification/2026-07-28/schema) rather than a security boundary, expecting the host client to keep a [human in the loop with confirmations](https://modelcontextprotocol.io/specification/2026-07-28/server/tools), while [URL-mode elicitation](https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation) lets a server pause a sensitive action and send the user out-of-band to a web page (with explicit consent) so secrets and high-stakes approvals never pass through model context. That meets Rhys's deep-link idea right in the middle: let the agent do 95% of the prep, then return a deep link where a human inspects the blast radius and clicks the red button.

## The forcing function: dogfood your own MCP

In a follow-up architecture conversation sparked by that thread, another engineer on my team floated an idea that sounded crazy for two seconds and brilliant the second after: *rewrite the dashboard using only the MCP.*

Think about what that forces into the open on day one: every missing capability, every awkward abstraction, and every tool that only works when a human is staring at a screen filling in the gaps. You stop guessing whether your MCP covers the product, because your own dashboard breaks wherever it does not.

You do not need to rebuild your frontend to steal the forcing function. Run one real workflow end-to-end through your MCP without touching the browser, or audit every dashboard action against your tool catalog. Whenever the answer is "technically yes, if it chains nine calls and guesses the right parameters," you just found an MCP-design bug.

## From "mobile-first" to "MCP-first"

Back in 2009, Luke Wroblewski wrote ["Mobile First"](https://www.lukew.com/ff/933/mobile-first) with an insight that aged remarkably well: constraint is a gift. "There simply isn't room in a 320 by 480 pixel screen for extraneous, unnecessary elements," he wrote. Stripping out what he called "interface debris" did not just make better phone apps — it made desktop apps cleaner too.

It is time for the same shift with agents. Call it "MCP-first."

Design the agent's capability surface early, while the ideas are still crisp, instead of bolting a wrapper onto a sprawling UI two years later. Let your dashboard and your agent draw from the same clean, intent-shaped capabilities — each built for its own form factor.

The fact is that the winners of the agent era will not be the products bragging about 200 MCP tools. They will be the ones with the tightest, clearest set of tools that can still do the whole job.

The next time your team specs a new feature, are you going to design it for the browser first and bolt an agent on later — or are you going to build MCP-first?
