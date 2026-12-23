---
title: "Celebrate, but capture"
layout: post
date: 2026-12-28
tags: ["management", "technology"]
draft: false
---

Imagine your go-to-market team walking out of a customer call beaming from ear to ear. They did not pitch from a slide deck. They showed a working, clickable prototype of a product that does not exist anywhere on your roadmap, and the customer loved it.

Two years ago, that scene meant an engineer had gone rogue for a month. Today, it means a sharp, resourceful teammate in sales or solutions engineering listened closely to a prospect, spent an afternoon with an AI coding agent, and built something that looked startlingly real.

This is now normal. Which leaves you with a practical Tuesday-morning problem: what do you do about it?

Most leaders reach for one of two bad reflexes. The first is to clamp down: write a stern policy, lock the tools, and tell non-engineers to stay in their lane. That is the fastest way to kill the exact curiosity and customer closeness every growing company begs for.

The second reflex is to chase every demo that earns applause on a sales call. Do that for a quarter, and your roadmap turns into a yard sale.

When anyone in the company can build a working prototype in hours, the organizational problem stops being permission. It becomes signal triage.

## Stand up a ritual for curiosity

We decided early on that pretending this was not happening would be foolish. People across go-to-market and operations no longer wait months for an engineering ticket when they can test an idea before lunch. So instead of pushing that energy underground, we gave it a stage.

Every month, we hold a company-wide all-hands meeting called AI Boost. Everyone joins — engineering, product, go-to-market, operations — and we spend the session talking AI. The invitation is deliberately open and low-ego: "I wanted to do X, could AI have helped?"

It has grown well past show-and-tell. Today we also build tools and agents *with* and *for* everyone across the organization — empowering *them* to do more on their own rather than making every team wait in line for engineering.

Sanctioning side quests in public produces uncommon pairings no org chart would ever draw. Someone from go-to-market brings a rough workflow from a prospect call, and an engineer jumps in to wire it cleanly. Someone in operations brings a manual chore they tried automating, and other teams walk away with ideas they can borrow.

The ritual makes curiosity part of the job rather than a secret hobby hidden until something catches fire. If you think this only matters for technical teams, think again. The people talking to customers every day usually hear product friction long before a feature request survives translation into a backlog.

## The "distraction of the week"

Encouraging everyone to build comes with a predictable side effect. I must confess we did not get the balance right immediately.

Not long ago, someone on our go-to-market side came back from an engagement in an adjacent legal practice area we do not actually serve. Listening closely to what the prospect wanted, they built a genuinely compelling AI-assisted prototype tailored to that conversation, showed it live, and got a strong reaction.

Pause right there, because this is where leaders usually tell the wrong moral. Our go-to-market teammate did *nothing* wrong. They listened to a customer problem, moved fast, and tested an idea with working software instead of hand-waving over slides.

The failure was not the builder. The failure was our system.

Because we had no crisp filter between "a prospect loved this demo" and "we should invest company cycles here," we chased the spark longer than we should have. Before we stepped back and looked honestly at our strategy, a full week of team focus was gone pursuing a market that was not even ours.

One week is survivable. Multiply that across enthusiastic teammates prototyping every month, however, and your core roadmap starves while the team sprints after what I now call the "distraction of the week."

Most probably, we are not going to pursue that distraction of the week. Yet it happens, and we celebrate the person who built it anyway.

Why? Because the moment you shame a teammate for showing initiative, you do not get better focus. You just get silence, or you push those prototypes back into the shadows where nobody can see them.

## Celebrate, and then capture

So how do you keep that energy alive without letting every exciting demo hijack the quarter?

You separate the cultural reward from the roadmap decision. Celebrate the experiment in public; capture the signal in a disciplined funnel.

In practice, that gives Product a new job: owning the top of the funnel for bottom-up experiments. Not as a gatekeeper handing out building permits (those days are over), but as an editor sorting durable demand from charming one-offs.

Whenever a prototype surfaces from AI Boost or a customer call, Product puts it through two blunt questions:

1. Do we really have a strong signal here that customers across our market want what this little experiment does?
2. Or was that just a mirage for that one specific engagement?

It sounds obvious on paper, yet in the glow of a great sales recap it is surprisingly hard to ask. As Figma's CPO Yuhki Yamashita noted in a [2026 essay](https://www.figma.com/blog/what-matters-when-anyone-can-build/), AI can build almost anything, which makes choosing what is worth building the real edge, especially when agreeable agents make it effortless to polish a first idea in isolation.

Shadow IT researchers saw this long before LLMs arrived. In a study of [27 real-world shadow IT systems](https://link.springer.com/article/10.1007/s12599-020-00635-2), Daniel Fürstenau, Hannes Rothe, and Matthias Sandner found that a binary "ban it or adopt it" reflex misses how healthy organizations work. Discovered tools expose blind spots in central systems, and good governance routes them into clear outcomes: retire them cleanly, replace them with an official capability, or continue them under explicit ownership.

Campus planners call this ["desire paths"](https://news.wisc.edu/desire-paths-the-unofficial-footpaths-that-frustrate-captivate-campus-planners/): the dirt trails students wear across lawns when sidewalks do not match where people walk. Good planners pave the busiest shortcuts later, while blocking trails across fragile ground or beside railroad tracks and building a safer route nearby. Bottom-up AI prototypes are organizational desire paths. Read the trail before you pour concrete.

## Pave the road before someone wanders into traffic

Losing a week of focus to an out-of-market mirage is a cheap lesson. Leaking sensitive customer data from an unguarded prototype is not.

Look at the cost of shadow AI, with price tags attached. In [IBM's 2025 Cost of a Data Breach Report](https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls) (covering 600 breaches), organizations with high shadow AI usage paid $670,000 *more* per breach on top of the $4.44 million global average — roughly the annual cost of two or three senior engineers, gone in one preventable incident. Shadow AI breaches exposed personally identifiable information 65% of the time, and 97% of organizations breached through AI apps lacked proper access controls. By [IBM's 2026 report](https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average), organizations hit by breaches targeting AI models or apps jumped from 13% to more than 20%, driven by compromised APIs, plug-ins, and cloud misconfigurations.

For my company, this is not compliance theater. We handle sensitive medical information belonging to customers and plaintiffs, and [healthcare breaches remain the costliest in IBM's dataset](https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls) at $7.42 million per breach and 279 days — nine full months — to detect and contain.

You cannot defend against that with a wiki policy nobody reads. So we anchored prototyping on two engineering rules.

First: **prototype on top of the platform's foundations, never in throwaway side projects.** We built facilities so anyone starting an experiment can say, "Copy the foundations of the platform, and let's build on top of it." The prototype inherits real authentication, tenant boundaries, and deployment plumbing from minute one, and if Product sees genuine signal, engineering does not have to scrap a brittle side project and rewrite it from scratch.

Second: **put automated PII checkers directly on the path.** Prototypes move through automated checks along the way, inspecting for customer and plaintiff PII and medical information before anything can escape a controlled sandbox or land in a shared demo. The guardrail is software, not willpower.

Platform teams learned this years ago — what Spotify calls a ["Golden Path"](https://engineering.atspotify.com/2020/08/how-we-use-golden-paths-to-solve-fragmentation-in-our-software-ecosystem) and Netflix calls a paved road. Take [Netflix's internal gateway, Wall-E](https://netflixtechblog.com/the-show-must-go-on-securing-netflix-studios-at-scale-19b801c86479), for example: their security team baked single sign-on, firewall rules, and logging into one gateway and collapsed their security checklist to a single question ("Will you use Wall-E?"). Teams went from `git init` to an authenticated, production-ready app in under ten minutes, saving days or weeks of review per application.

As Netflix's engineers put it, they ["hitched the security wagon to developer productivity."](https://netflixtechblog.com/the-show-must-go-on-securing-netflix-studios-at-scale-19b801c86479) That is the rule-of-thumb for AI prototyping too. Make the safe path the fastest path, and people will gladly take it.

## The other path: when a rogue tool becomes the spec

Let me be fair. Proactive guardrails are our approach, yet they are not the only way an organization lands in the right place.

On a panel I sat on earlier this year, a fellow founder told a story that had the room nodding and wincing at once. Someone inside his company built a clever, unsanctioned internal tool — complete with a playful pop-culture nickname — to speed up work across customer accounts.

People loved it. Teams started relying on it because it solved a painful workflow gap the core product had not fixed yet. There was just one minor architectural detail (if you can call a security crater minor): under the hood, the tool was essentially stealing the employee's session cookie from their browser to make requests.

Eventually, someone switched between customer accounts mid-workflow. The borrowed cookie carried the wrong context, and a PDF belonging to one customer landed inside a different customer's dashboard.

My fellow panelist pulled the plug immediately. "Okay. This tool ends today."

Now notice what he did next, because most executives stop at killing the tool and sending a stern memo. He treated the rogue script as proven demand and a live specification. His team used it to build the first version of their official [Model Context Protocol (MCP)](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) server — replacing stolen browser cookies with explicit, scoped authorization boundaries — and evaluated that MCP server directly against the original tool to verify it matched what users actually needed.

Put those two paths side by side. Platform foundations and PII checkers are proactive guardrails; turning a rogue tool into an MCP spec is reactive graduation. Yet both succeed for the same reason: neither shames the builder, neither pretends the demand was imaginary, and both retire the unsafe shortcut to institutionalize what proved its worth.

## Your Monday morning list

If your team is already prototyping with AI — and trust me, they are, whether you have a meeting for it or not — you do not need a six-month governance committee. You need four concrete moves this week:

- **Stand up a recurring ritual.** Put a monthly hour on the calendar for the whole company, not just engineering, with one open prompt: "I wanted to do X, could AI have helped?" Celebrate the builders publicly, even when you pass on the feature, and use it to build tools and agents that help them do more.
- **Name the funnel owner.** Put Product explicitly in charge of triaging bottom-up prototypes against two questions: durable market signal, or one-engagement mirage?
- **Pave the prototyping road.** Do make sure anyone spinning up a prototype builds on top of your platform's foundations, with automated PII and access-control checks built into the path so that safe and fast are the same button.
- **Write down the graduation and sunset rules.** Decide ahead of time how a validated experiment becomes a real feature (or an official MCP tool), and how a "distraction of the week" gets thanked, archived, and cleanly retired before it burns a sprint — or leaks a file.
