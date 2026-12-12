---
title: "The email to everybody"
layout: post
date: 2007-11-09
tags: ["management", "life"]
draft: false
updated: 2026-12-11
---

*Written in 2007. Updated in December 2026 — we replaced "Reply to All" with `@channel`, and then invited the bots in.*

I come from the dinosaur era when email did not exist — yep, such an era existed — and I can tell you: it sucked. Email is a great communication tool.

But great tools have this annoying problem of empowering us to use them wrongly. If you have ever hammered your own finger while nailing something, you are not alone. Email can also hammer our own fingers.

One of the big communication mistakes email easily promotes is what I call the "email to everybody" issue. You know the drill: an email pops up in your inbox and there are more people on the recipient list than there are people in your neighborhood.

When these emails are top-down, rather unidirectional communications, they are fine. The problem arises when there are open questions or needs for discussions. If a question or action point has been "assigned" to 57 different recipients by the sender of this email, who is really responsible for doing it or answering it?

Some people will probably wing it. "Someone else will take action anyway", they may say. Others will try to interact by pressing the evil "Reply to All" button. After a couple of iterations and multiple recipients being active, a printout of the conversation would result in a pile of papers taller than the Eiffel Tower.

It is no surprise that the "email to everybody" practice has led some people to react with what I call the "black hole" behavior. People with the "black hole" syndrome are those to whom you send emails and they never reply; nor acknowledge their content; nor have any recollection of ever having received anything you have ever sent to them. Another name for this condition is "send-it-to-me-again-next-week" syndrome.

One starts to develop the "black hole" syndrome after many years of exposure to the "email to everybody" approach. After so much wasted energy our bodies learn that emails are not important and, if they are, someone else will take care of those issues.

I had a friend with severe "black hole" syndrome. He used to say that he organized his received emails in two folders: "Time alone will solve" and "Time alone has solved". It must be highlighted that he acted on none of those.

Coming back to our analogy of using a hammer wrongly, sometimes our behavior with emails would be comparable to a man who has been hammering all his fingers to exhaustion but has managed to put only two frames onto the walls (out of the 300 he intended to).

## Nearly twenty years later, we upgraded the megaphone

Back in 2007, I thought I was just describing bad office etiquette. Psychology already had a sharper name for it: *diffusion of responsibility*. In a [2022 email experiment in *Frontiers in Psychology*](https://pmc.ncbi.nlm.nih.gov/articles/PMC9413050/), 36% of recipients replied to a request for help when addressed alone; put 14 other names in the `To:` line, and replies fell to 12.5%. Adding people does not multiply accountability — it divides it.

We all convinced ourselves that moving out of email into real-time chat would cure this. It did not. We just made the broadcast louder.

Microsoft's June 2025 [Work Trend Index telemetry](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday/) — drawn from trillions of workplace signals — found that mass emails with 20 or more recipients actually *grew* 7% in a year while one-on-one threads shrank 5%, stacked on top of 117 emails and 153 Teams messages per weekday for the average worker. Over in Slack, `@channel` and `@here` turned the "email to everybody" into a live push notification on every pocket in the room. The reflex got so common that Slack had to bolt a [confirmation warning onto any channel with six or more people](https://slack.com/help/articles/202009646-Notify-a-channel-or-workspace) — you no longer need 57 recipients to trigger a broadcast storm.

And then we wired automated bots and AI agents into those same shared channels. Build alerts, monitoring pings, webhook summaries, and agent updates now pour into group rooms where nobody's name sits on the action. The "black hole" syndrome graduated from ignored emails to production outages.

In Splunk's *State of Observability 2025* survey (reported by [Computer Weekly](https://www.computerweekly.com/news/366637587/Three-quarters-of-UK-IT-teams-beset-by-outages-due-to-missing-alerts)), only 21% of IT teams regularly isolate an incident to one specific team, and 13% globally admit to deliberately ignoring or suppressing alerts. A separate [April 2026 survey](https://neubird.ai/blog/state-of-production-reliability-report) of more than 1,000 reliability and IT operations engineers found that 44% of organizations suffered an outage in the past year tied directly to an ignored or suppressed alert. My friend with his two email folders would feel right at home — except now the folder is a muted `#alerts` channel.

Even the platforms are waving red flags. Slack's own [agent design guidelines](https://docs.slack.dev/concepts/agent-design) explicitly warn builders to keep agent replies in threads, batch updates so five issues do not become five pings, and guard against two agents replying to each other in an infinite loop. When Slack launched dedicated channels for coding agents in August 2026, a product VP told [The New Stack](https://thenewstack.io/slack-code-agent-channels/) the goal was to keep workspaces from turning into "crazy bot land".

The punchline came in December 2026, when [Anthropic published research on multi-agent governance](https://www.anthropic.com/research/multi-agent-governance). Researchers dropped teams of AI assistants into a shared Slack channel with no named owner: alone, an assistant acted on a request 97% of the time on the first turn, whereas in a group of eight that fell to 45%. Without an assigned owner, only 20% of requests were handled cleanly once — 69% got duplicated by agents piling on, and 11% were left undone (the silicon version of "Reply to All" meets "someone else will take care of it"). What took clean, first-turn completion straight to 100%? Assigning one clear owner.

The fact is that broadcast is not delegation. Whether the room is full of colleagues or AI agents, assigning an action to everybody is still the fastest way to assign it to nobody — and to train the entire group to tune out. Name one owner, keep routine noise out of shared rooms, and save the megaphone for actual announcements.

Shall we start hammering better? Our fingers will be pleased.
