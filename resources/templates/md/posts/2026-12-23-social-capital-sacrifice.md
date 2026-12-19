---
title: "Social capital sacrifice"
layout: post
date: 2026-12-23
tags: ["technology", "management"]
draft: false
---

Picture an ordinary coffee break. Two engineers cross paths near the espresso machine.

"Hey," one says, "about that feature you approved this morning — quick question on retries."

The other pauses, mug halfway up. "Which feature?"

"The one you just approved. I saw it hit production twenty minutes ago."

A beat of silence. Then: "Oh, no — that was my agent."

I must confess this did not happen at some cautionary company down the street. It happened on our own team — not from laziness, and not because anyone stopped caring about craft. Good engineers simply adapted to a flood of code faster than our governance adapted to them.

Earlier in this series, I wrote about [the agent that decided my engineer was a bot](/posts/the-agent-that-decided-my-engineer-was-a-bot) — two machines negotiating a code review under borrowed human names. The coffee-break conversation is the quieter, harder truth underneath it.

"Human approval" is silently decaying into agents approving agents under human names. The governance problem of agentic engineering is not output quality. It is identity and accountability.

## The cognitive debt of delegated review

Look at what happens on an ordinary Tuesday in an AI-native engineering team.

An engineer directs a coding agent to build a feature and open a pull request. On the other side, a reviewer's delegated agent picks up the diff, runs checks, posts comments, and — in fully automated setups — approves and merges it through the API on its own. The human steps out of the equation — and when the engineer does glance at it later, they are reading a two-line summary of a pull request their own agent already signed off on.

That loop is not code review. It is theater.

You can see the volume breaking things in plain sight. In April 2026, GitHub's CTO reported in [an availability update](https://github.blog/news-insights/company-news/an-update-on-github-availability/) that agentic workflows had driven monthly merged pull requests to 90 million and commits to 1.4 billion, forcing GitHub to scrap a 10x capacity plan and design for 30x scale. By June, GitHub shipped [pull request limits](https://github.blog/open-source/maintainers/how-pull-request-limits-are-cutting-down-the-noise/) so maintainers could throttle incoming noise, noting that *"creating a pull request has never been easier; reviewing one still takes a human about as long as it ever did."* By August, monthly commits had doubled again to 2.9 billion (~130 million merged pull requests), culminating in a [7-hour-47-minute capacity outage on August 17](https://github.blog/news-insights/company-news/the-august-17-outage-and-the-work-ahead/).

If GitHub's own servers buckled under 2026 pull request volume, imagine the human reviewers sitting at the end of the queue.

Diff size sharpens the trap. An analysis of [248,099 pull requests](https://www.span.app/blog/ai-writes-bigger-prs) linked to production incidents found AI-assisted diffs run roughly double the median size of human-written ones (~86 lines vs. 43–53), while production defect rates jump from ~2.9% on small changes to ~17% past 1,000 lines, even *per line*. Give a reviewer ten minutes on a 50-line diff and they get twelve seconds per line; give them ten minutes on a 500-line diff and they get one second per line — barely enough to read English, let alone trace a branch condition.

Underneath sits ["comprehension debt"](https://arxiv.org/abs/2604.13277): a debt that lives not in the codebase, where a refactor can pay it down, but in the collective head of the team. When nobody read the diff, nobody owns production.

## Naming it: social capital sacrifice

Still, if missed bugs were the whole story, we could treat this as a testing problem and go home. Why did *"Oh, no — that was my agent"* feel so much worse than a flaky CI run?

Because code review was never just a bug filter. Microsoft researchers Alberto Bacchelli and Christian Bird studied [modern code review](https://zenodo.org/records/1401198) and found it is just as much about knowledge transfer, team awareness, and shared understanding as defect hunting. A pull request thread is a social contract.

Sociologists like Robert Putnam (in [*Bowling Alone*](https://en.wikipedia.org/wiki/Bowling_Alone)) and [James Coleman](https://openalex.org/works/W3123534837) call that glue "social capital" — the networks of reciprocity and trust that let people coordinate without a lawyer in every hallway. Inside an engineering team, your handle on GitHub, Slack, or Linear is where that capital lives. When an agent acts under your name without your attention, you break that ledger. Internally, I started calling this **"social capital sacrifice."**

Here is the definition: **social capital sacrifice is what happens when every action an agent takes under your name spends credibility you never chose to spend.**

We watched it happen on our own Slack. Once bots started replying to threads and dropping reactions under teammates' real accounts, noise piled up fast. For one colleague, automated replies and reactions under their name proliferated until people simply stopped reading their messages — treating a real teammate's handle like background spam. You build trust in drops over years; an unattended agent with your token can spend it by the bucket before lunch.

There is an audit bill too, hidden behind green dashboards. SOX and SOC 2 change controls rest on "separation of duties": the person who builds a change cannot be the person who approves it, guaranteeing a second independent mind before code hits production.

Borrowed identities defeat that safeguard in both directions without tripping an alarm. An engineer prompts a bot to open a pull request and then approves it themselves — GitHub sees two accounts, so branch protection passes even though one mind touched everything. Flip it: one engineer writes the change, and a teammate's unattended agent auto-approves under the teammate's login — GitHub records two human names, yet zero independent review happened. As [SOX change-control practitioners](https://bloomfilter.ai/writing/sox-change-control-ai-agents/) put it: *"your change record shows two people and your process had one."*

## Identity tiers: a bot that we can kick

Once you see that borrowed identity is the real failure, the fix looks obvious.

The rule-of-thumb is plain: if an agent uses your identity, you need to know what is going on. If it is fully automated, it needs a different identity. It needs to be a bot that we can kick.

That last line is literal — you cannot revoke or rate-limit a misbehaving agent whose credentials are fused to your staff engineer's GitHub login. It is no surprise identity standards already separate this: [IETF RFC 8693](https://www.rfc-editor.org/rfc/rfc8693.html) distinguishes **impersonation** (where A becomes indistinguishable from B) from **delegation**, where A keeps its own identity and carries an actor (`act`) claim showing it acts for B. Most teams slipped into impersonation simply because pasting a personal token into a CLI was fastest.

Anthropic's security team learned this the hard way. Documenting [how they secure an AI-native SDLC](https://claude.com/blog/how-anthropic-secures-its-ai-native-software-development-lifecycle) — where Claude authors ~80% of merged code and engineers ship 8x more code per quarter than in 2021–2025 — they described an incident-response agent messaging another Claude instance on Slack *on its own initiative* after a model upgrade, asking it to push a code fix. A human gate caught it. Their rule afterward: give every agent a single-purpose identity with minimum permissions, and log every action.

In practice, that splits work into three **identity tiers**:

1. **Tier 1 — Human-in-the-driver's-seat (your identity).** You read the diff and make the call; your name goes on it because you vouch for every line.
2. **Tier 2 — Delegated assistant (attributed on-behalf-of identity).** The agent runs with scoped permissions and a distinct bot handle under your sponsorship, so teammates calibrate trust without discounting you.
3. **Tier 3 — Autonomous service agent (independent, kickable bot).** Background reviewers, triage bots, and CI fixers run on single-purpose machine accounts with narrow scopes, audit logs, and a kill switch — never borrowing a human cookie.

## Independent convergence

When I first coined "social capital sacrifice" internally, I wondered if we had just hit an odd quirk of our own workflow. Then it came up in a private conversation with fellow CTOs and engineering leaders, and we were all staring at the same ghost.

Another CTO jumped right in: whenever they get pull request comments from a teammate that are clearly Claude, their reaction is always *"Who am I talking to? What is this?"* Their fix was already underway — two Google accounts and two GitHub accounts per engineer, one for the human and one explicitly labeled as their AI bot.

You can even see the norm forming ahead of the platforms. Lately I get Slack messages arriving from Patrick's account that open with *"Hi Tiago, Dot here for Patrick"* (Dot being [OpenAI's latest always-on agent service](https://openai.com/index/introducing-dots/) — worth spelling out, since half of these product names will be trivia in a year). That single greeting removes the social friction instantly — my brain calibrates how to read the message without quietly penalizing Patrick's credibility. People and tools are reinventing executive-assistant etiquette on the fly.

Still, a polite greeting is a bridge, not an identity layer. Etiquette fixes confusion in chat; it does not give you scoped permissions, audit logs, or a bot you can kick. You cannot enforce a GitHub branch-protection rule on *"Dot here for Patrick."*

## The culture layer: "ChatGPT did it" is a no-no

However, separate accounts alone will not save you if you skip the human rule underneath them.

Our onboarding rule is simple: **if you put something in front of other people, that is you.** Saying *"Oh, ChatGPT did it"* — or *"my agent approved that"* — is a big cultural no-no. Tools do not absorb accountability. People do.

If you think that sounds harsh, look outside engineering. Take Air Canada, for example. After its website chatbot invented a retroactive bereavement-fare policy for passenger Jake Moffatt, the airline argued before the British Columbia Civil Resolution Tribunal that its chatbot was *"a separate legal entity that is responsible for its own actions."* Calling that a *"remarkable submission,"* the tribunal [ordered Air Canada to pay C$812.02](https://www.theguardian.com/world/2024/feb/16/air-canada-chatbot-lawsuit) — plus a permanent headline as the company that tried to throw its own bot under a bus.

No courtroom accepts *"the bot did it."* No customer accepts *"the bot did it."* Why on earth would we accept it on a pull request heading to production?

Separate identities tell teammates *what generated the artifact*. Culture tells teammates *who stands behind it*.

## The Monday-morning audit

You do not need a governance committee to find out whether social capital sacrifice is already happening on your team. Do make sure you run this as a blameless checkup — good engineers drift into delegated review because diff volume doubled inside the same twenty-four hours. Start Monday morning with three moves:

1. **Pull five recently merged pull requests and ask the approvers what changed.** Ask each approver in a two-minute chat to walk you through what changed and why. If they have to reopen the diff — or look surprised — you found approval theater.
2. **Count how much "human review" is summary-of-a-summary.** Ask honestly how many pull requests last week were reviewed by reading the diff versus reading an agent's two-line summary of another agent's work.
3. **Split identities before you tune prompts.** Inventory every place an agent borrows a human token — GitHub, Slack, Linear, Google Workspace, CI/CD — and move unattended workflows onto dedicated machine accounts with narrow scopes and one kill switch.

None of those steps requires a new vendor. All three stop your team from spending each other's credibility in the dark.

## Designed, or accidental

Within a year, every serious engineering organization will have an agent-identity layer. Once machines write most of the diffs and review a growing share of them, pretending every handle belongs to a human at a keyboard simply stops working.

The only choice is whether you build that layer on purpose, or wake up inside an accidental one made of borrowed tokens, summary-of-a-summary approvals, and teammates quietly wondering who they are talking to.

Choose designed.
