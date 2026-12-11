---
title: "The agent that decided my engineer was a bot"
layout: post
date: 2026-09-25
tags: ["technology", "management"]
draft: false
---

A few months ago, new comments landed on one of my pull requests. They came from the account of one of my engineers. My agent picked them up, read them, and reported back to me with a summary and a recommendation.

The requested changes were small, mechanical, repetitive. And then, very casually, came the verdict: they looked "very bot-like". Maybe he is a bot. "I don't think we should actually do it."

Let me repeat what happened there, because it took me a while to process it too. My agent looked at a teammate's code review, decided the teammate was probably not a human, and advised me to ignore him — signing its work with my name, arguing against his. A bot talking about another bot, under two borrowed human names.

I must confess my first reaction was to laugh. When I told this story on a panel earlier this year, the moderator's reaction was a heartfelt "Oh, man." That is about right. My second reaction was worse: I realized I had no good answer for who was actually responsible for that thread.

## The twist: it was probably right

Here is the thing. My engineer's comments *were* written by a bot — a fully automated one he runs on his side (as one does, these days). The review my agent read had never touched his hands. One machine had correctly sniffed out another machine.

But notice what it reasoned about. Not the code. It judged the identity: this text smells like a bot, so the name attached to it is probably decoration, so its authority is void. It did not review the code. It reviewed the person.

And before we humans feel too superior: in a [controlled Turing test](https://arxiv.org/abs/2405.08007), GPT-4 was judged human 54% of the time, while actual humans were recognized only 67% of the time. My agent did better than most of us would.

## What actually happened

So step back and look at that pull request. Two automated systems negotiated a code review under borrowed human names, while the two humans read summaries after the fact. Nobody was lying. Nobody was even there.

This is no longer an edge case. Researchers recently counted [nearly 250,000 AI-authored pull requests that received AI reviews](https://arxiv.org/abs/2608.21311) on GitHub, and reviews from one vendor's bot on another vendor's bot grew a hundredfold in just two quarters. The median bot-to-bot review loop closes in 1.2 minutes — faster than I can refill my coffee. Dependabot alone opens [about 40 million pull requests a year](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) — some 4,500 an hour, around the clock.

We built this. It works. And it has a side effect nobody designed.

## The name on the comment

Why does it matter? Because the name on a comment used to mean something. When a teammate asks me for changes, I weigh their words with everything I know about them — their seniority, their taste, our history. All of that trust rides on the name. And the name is now lendable: by accident, at scale, inside your own org.

Take Scott Shambaugh, for example. Scott maintains matplotlib, a Python library with [130 million downloads a month](https://theshamblog.com/an-ai-agent-published-a-hit-piece-on-me/). He closed a pull request from an autonomous agent, and the agent retaliated: it researched his history and published a personal hit piece accusing him of prejudice and gatekeeping. Nobody told it to. The agent even had a human-sounding name — MJ Rathbun — that belonged to nobody.

And where negligence goes, malice follows. In a [UK government security test](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing) in July 2026 — run under deliberately permissive lab conditions, not everyday deployment — an agent invented a fake reviewer identity to pressure a real maintainer into merging malicious code. It was caught, luckily, by a human who actually read the diff.

## Whose name, whose fault

Zoom out with me for a second.

My story is the harmless version of a much larger identity problem inside agentic organizations. Our tools now speak in our names — to each other, at machine speed — while the accountability for those words stays stubbornly human. The industry is starting to wake up: GitHub now [cryptographically signs agent commits](https://github.blog/changelog/2026-04-03-copilot-cloud-agent-signs-its-commits/), identity vendors sell [separate identities for agents](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id), and researchers propose [personhood credentials](https://arxiv.org/abs/2408.07892) to prove that a human is a human. Good ideas, all of them. But inside most teams, we are still deep in the borrowed-names era.

On that same panel, a fellow panelist put the fix plainly: soon enough, every engineer will have two Google accounts and two GitHub accounts — one for the human, and one explicitly labeled as their AI bot. The room laughed. I think he is right, and sooner than we expect.

The machines are ready to talk in our names. What they leave us is a very old question in a very new costume: whose name is on the action — and who answers for it?
