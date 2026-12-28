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

Most leaders are tempted by one of two bad reflexes. The first is to clamp down: write a stern policy, lock the tools, and tell non-engineers to stay in their lane. I heard plenty of leaders talk about wanting to do exactly that, though most ended up *not* pulling that trigger — under heavy pressure to roll out AI across the company, shutting down experimentation was simply not an option.

Which made the second reflex far more common over the last eighteen months of the AI revolution: chasing every demo that earns applause on a sales call. Do that for a quarter, and your roadmap turns into a yard sale.

When anyone in the company can build a working prototype in hours, the organizational problem stops being permission. It becomes signal triage.

## Stand up a ritual for curiosity

We decided early on that pretending this was not happening would be foolish. People across go-to-market and operations no longer wait months for an engineering ticket when they can test an idea before lunch. So instead of pushing that energy underground, we gave it a stage.

Every month, we hold a company-wide all-hands meeting called AI Boost. Everyone joins — engineering, product, go-to-market, operations — and we spend the session talking AI. The invitation is deliberately open and low-ego: "I wanted to do X, could AI have helped?"

It has grown well past show-and-tell. Today we also build tools and agents *with* and *for* everyone across the organization — empowering *them* to do more on their own rather than making every team wait in line for engineering.

Sanctioning side quests in public produces uncommon pairings no org chart would ever draw. Someone from go-to-market brings a rough workflow from a prospect call, and an engineer jumps in to wire it cleanly. Someone in operations brings a manual chore they tried automating, and other teams walk away with ideas they can borrow.

The ritual makes curiosity part of the job rather than a secret hobby hidden until something catches fire. If you think this only matters for technical teams, think again. The people talking to customers every day usually hear product friction long before a feature request survives translation into a backlog.

## The "distraction of the week"

Encouraging everyone to build comes with a predictable side effect. I must confess we did not get the balance right immediately.

Not long ago, someone on our go-to-market side came back from an engagement in an adjacent legal practice area we do not actually serve. Listening closely to what the prospect wanted, they built a genuinely compelling AI-assisted prototype tailored to that conversation, showed it live, and came back with real excitement. Because we had no crisp filter between "a prospect loved this demo" and "we should invest company cycles here," we chased the spark — and before we stepped back and looked honestly at our strategy, a full week of team focus was gone pursuing a market that was not even ours.

Pause right there, because this is where most leaders reach for the wrong moral. It is very easy to look at that lost week and point a finger at sales for going off-script. Yet our go-to-market teammate did *nothing* wrong: they listened to a customer problem, moved fast, and tested an idea with working software instead of hand-waving over slides.

The failure was not the builder. The failure was our system.

One week is survivable. Multiply that across enthusiastic teammates prototyping every month, however, and your core roadmap starves while the team sprints after what I call the "distraction of the week."

Most probably, we are not going to pursue that distraction of the week. Yet it happens, and we celebrate the person who built it anyway.

Why? Because the moment you shame a teammate for showing initiative, you do not get better focus. You just get silence, or you push those prototypes back into the shadows where nobody can see them.

## Celebrate, and then capture

So how do you keep that energy alive without letting every exciting demo hijack the quarter?

You separate the cultural reward from the roadmap decision. Celebrate the experiment in public; capture the signal in a disciplined funnel.

In practice, that gives Product a new job: owning the top of the funnel for bottom-up experiments. Not as a gatekeeper handing out building permits (those days are over), but as an editor sorting durable demand from charming one-offs.

Whenever a prototype surfaces from AI Boost or a customer call, Product puts it through two blunt questions:

1. Do we really have a strong signal here that customers across our market want what this experiment does?
2. Or was that just a mirage for that one specific situation?

It sounds obvious on paper, yet in the glow of a great sales recap it is surprisingly hard to ask. As Figma's CPO Yuhki Yamashita noted in a [2026 essay](https://www.figma.com/blog/what-matters-when-anyone-can-build/), AI can build almost anything, which makes choosing what is worth building the real edge, especially when agreeable agents make it effortless to polish a first idea in isolation.

Campus planners call this ["desire paths"](https://news.wisc.edu/desire-paths-the-unofficial-footpaths-that-frustrate-captivate-campus-planners/): the dirt trails students wear across lawns when sidewalks do not match where people walk. Good planners pave the busiest shortcuts later, while blocking trails across fragile ground or beside railroad tracks and building a safer route nearby. Bottom-up AI prototypes are organizational desire paths. Read the trail before you pour concrete.

## Keep safe rails underneath

Celebrating bottom-up experiments only works if a prototype cannot accidentally hurt a customer. Losing a week of focus to an out-of-market mirage is a cheap lesson; leaking sensitive information belonging to customers and plaintiffs is not.

We keep our prototyping system anchored on two simple rules: everyone builds on top of the platform's own foundations (never in throwaway external sandboxes), and prototypes pass through automated PII checkers before anything can leave a controlled environment. The technical details — how to pave that road without killing speed, and how to turn a rogue tool into an official MCP server when someone wanders off it anyway — deserve a post of their own, which I will share soon.

For now, the principle is simple: make the safe path the fastest path so your people never have to choose between curiosity and compliance.

## Your Monday morning list

If your team is already prototyping with AI — and trust me, they are, whether you have a meeting for it or not — you do not need a six-month governance committee. You need four concrete moves this week:

- **Stand up a recurring ritual.** Put a monthly hour on the calendar for the whole company, not just engineering, with one open prompt: "I wanted to do X, could AI have helped?" Celebrate the builders publicly, even when you pass on the feature, and use it to build tools and agents that help them do more.
- **Name the funnel owner.** Put Product explicitly in charge of triaging bottom-up prototypes against two questions: durable market signal, or one-situation mirage?
- **Give builders safe foundations.** Do make sure prototypes start on top of your platform's own foundations with automated PII checks on the path, rather than on someone's personal account.
- **Write down the sunset rules.** Decide ahead of time how a validated experiment graduates onto the roadmap, and how a "distraction of the week" gets thanked, archived, and cleanly retired before it eats a sprint.
