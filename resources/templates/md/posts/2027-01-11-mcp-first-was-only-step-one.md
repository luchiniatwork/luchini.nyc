---
title: "MCP-first was only step one"
layout: post
date: 2027-01-11
tags: ["technology", "software"]
draft: true
---

A few days ago I was working inside [T3 Code](https://t3.codes/docs/faq) — an open-source control plane for coding agents that our team genuinely loves and uses every day — and asked my agent to change a small setting. The agent paused and confidently told me that the feature did not exist.

I stared at the screen. The button was sitting right there in front of me. *Of course it exists*, I thought — *I can literally see it.*

You expect that sort of disconnect from legacy apps with an AI sidebar taped onto the corner. What makes this moment telling is that T3 Code belongs to the new breed of AI-native meta-tools — the exact kind of product you would expect to nail this cleanly from day one. Even there, the UI and the agent layer evolved on separate tracks: one for human clicks, the other bolted on as a list of tools. Because the agent could only see its own tool list, a feature sitting in plain sight on my screen simply did not exist to it.

## Agent-friendly is not agent-first

A while back, in [MCP-first — the agent is just another device](/posts/mcp-first-the-agent-is-just-another-device), I argued that we needed to move from "mobile-first" to "MCP-first". Inspired by the debate over whether a [Model Context Protocol (MCP)](https://www.anthropic.com/news/model-context-protocol) server should do everything a dashboard can, the idea was simple: treat the agent as just another device class — much like [Luke Wroblewski's 2009 "Mobile First" push](https://www.lukew.com/ff/933/mobile-first) used the 320-by-480-pixel screen to strip out interface debris — and aim for full functional coverage through a tight, composable toolset instead of mapping every UI button to its own tool.

The numbers still back that discipline up. When [SixDegree tested six frontier models across 150 realistic MCP tools](https://sixdegree.ai/blog/mcp-tool-overload), accuracy slid between 25 and 50 tools, Claude Sonnet 4.6 latency climbed nearly six-fold from 4.7 seconds to 27.9 seconds, and OpenAI's models hit a hard 128-tool API wall and failed outright. A [May 2026 retrieval study](https://arxiv.org/abs/2605.24660) confirmed the flip side: an adaptive shortlist averaging 7 tools matched the coverage of dumping 50, lifting Claude Sonnet's accuracy on medium-difficulty queries from 60.9% to 76.8%.

Back then, "MCP-first" felt like a solid destination.

Then earlier this week, during our internal *AI Sharing is Caring* session, another engineer demoed a meta-harness he has been building to orchestrate agents, workflows, and live boards. Every control in the app — from workflow actions down to model settings — was exposed as a tool. Someone remarked that it made the app remarkably "agent-friendly".

He stopped us immediately: *"It is not even agent-friendly. It is agent-first."*

That distinction matters. "Agent-friendly" means building a human app and bolting an MCP onto the side, hoping both stay in sync (they never do). "Agent-first" flips the order of construction: every capability begins as a tool definition, and a human clicking a button invokes the exact same code path an agent's tool call invokes.

Have we not learned this exact lesson before? Back in 2011, recounting Amazon's early-2000s services mandate in his [Google Platforms Rant](https://yegge.ai/essays/platforms-rant/), Steve Yegge stated the Golden Rule of Platforms plainly: *"Start with a Platform, and Then Use it for Everything. You can't just bolt it on later... You can't have secret back doors for internal apps."* Even browsers are moving this way with specs like [WebMCP](https://webmachinelearning.github.io/webmcp/), which lets [web pages register client-side JavaScript tools](https://developer.chrome.com/docs/modern-web-guidance/guides/webmcp/agentic-javascript-tools) so humans and agents share one set of capabilities.

MCP-first was thinking about humans talking to our product through an agent. Agent-first means there are no secret back doors for humans anymore.

## I must confess I thought declarative agent UIs were "meh"

What actually changed my mind — after I resisted it for two weeks — was the UI layer.

When that same engineer first showed me [OpenUI](https://github.com/thesysdev/openui/blob/main/spec/overview.md) and we compared it with Google's [A2UI protocol](https://github.com/a2ui-project/a2ui/blob/main/specification/v1_0/docs/a2ui_protocol.md), I must confess I found both underwhelming. Both let an agent compose interfaces from your own trusted component catalog instead of emitting raw HTML. My first reaction was blunt: *you still have to build the entire component library anyway — where is the magic? All you delegated is choosing which card to show.*

That felt very... meh.

Pushing back during the demo forced out what I had missed. Letting an agent generate raw HTML works fine for a disposable one-off artifact. It breaks down the moment a UI belongs to a daily workflow. Nobody wants an agent reinventing the layout of their build board differently every Tuesday morning.

Constrained declarative syntax buys consistency, speed, and concise incremental updates. In [OpenUI's own benchmark](https://github.com/thesysdev/openui/blob/main/benchmarks/README.md) across seven common screens, its line-oriented format cut token counts roughly in half compared to YAML and JSON patch streams — 540 tokens versus 1,244 for a settings panel, and 294 versus 893 for a contact form.

Even better, when the entire interface draws from one composable component kit, the agent does not have to choose between silently overwriting your config and telling you to go hunt through menus. During the demo, the engineer asked his agent in chat to change a model fallback in Settings; instead of mutating state blindly (my immediate security dread), the agent rendered the exact same Settings component inline inside a `Drop`/`Save` approval card. The agent proposed the change through the real UI and literally could not commit it until a human clicked `Save`.

That was the moment it clicked for me. The point was never a clever UI library. The point was the discipline of architecting *everything* — from the get-go — assuming an agent is in the driver's seat.

## Turtles all the way down — and no silver bullets

Look closely at what separates those two mindsets. "MCP-first" still quietly assumed a human was at the wheel, simply talking to your product through an agent instead of a mouse.

"Agent-first" drops that assumption altogether. You design capabilities, permissions, state, and even the rendering layer assuming an agent will drive them from day one. Not necessarily a human driving an agent, either — an agent driving another agent, driving another agent.

Step back and the recursion gets wild fast. Control planes orchestrating harnesses. Agents acting as the primary users of other agents' tools. Interfaces composed on demand from curated components only at the exact moments a human needs to inspect, approve, or decide — whether that is a settings card inside a developer tool or a customer's analysis dashboard assembled against live data instead of hand-coded from scratch every quarter.

During our wrap-up, I joked that we had entered a "turtles all the way down" era — that [old cosmology anecdote](https://quoteinvestigator.com/2021/08/22/turtles-down/) where the earth sits on a turtle, resting on another turtle, into infinity (though William James's 1882 version actually used rocks). It really is MCP-first of MCP-first.

And yet that is precisely where we need to stay grounded. Whenever a new stack arrives, our industry turns it into a silver bullet, making it sound as if adopting MCP, OpenUI, or the next model release solves architecture for you.

Think again.

No protocol or UI specification gives you permission boundaries, sensible tool scoping, or composability for free. A smarter model will not stop two disconnected code paths — one for human clicks, one for agent calls — from drifting apart every sprint until your agent tells you a button sitting right on your screen does not exist.

What makes an agent-first system actually work is the same unglamorous thing that made good software work twenty years ago: engineering discipline. Making tools the single source of truth from line one. Investing in a curated component registry instead of hoping one-off HTML holds together. Designing every layer assuming an agent is in the driver's seat — and refusing to build secret back doors for humans.

We spent a decade learning why bolting mobile onto a desktop app never worked. How many disconnected UIs and tool layers are we going to maintain before we stop bolting agents onto our apps and start designing for an agent in the driver's seat from day one?
