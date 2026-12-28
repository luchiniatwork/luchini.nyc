---
title: "Pave the road, or graduate the rogue tool"
layout: post
date: 2027-02-08
tags: ["technology", "management"]
draft: true
---

Losing a week of team focus to an out-of-market demo is a cheap lesson. Leaking sensitive customer data from an unguarded AI prototype is not.

In [Celebrate, but capture](/posts/celebrate-but-capture), I wrote about the cultural and product side of bottom-up AI prototyping: how to celebrate curious teammates who build live prototypes for customers, and how Product owns the top of the funnel to separate genuine demand from one-off mirages.

Yet the moment you encourage everyone in the company to build, a much sharper engineering question lands on your desk. How do you let non-engineers move fast without handing your company a data breach?

## The real price tag of shadow AI

Look at the cost of ungoverned AI, with actual price tags attached. In [IBM's 2025 Cost of a Data Breach Report](https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls) (covering 600 real-world breaches), organizations with high shadow AI usage paid $670,000 *more* per breach on top of the $4.44 million global average — roughly the annual cost of two or three senior engineers, vaporized in a single preventable incident. Shadow AI breaches compromised personally identifiable information 65% of the time, and among organizations breached through AI models or applications, an astounding 97% lacked proper AI access controls.

The trend only sharpened the following year. By [IBM's 2026 report](https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average), organizations hit by breaches targeting AI models or apps jumped from 13% to more than 20%, driven largely by compromised APIs, plug-ins, and cloud misconfigurations around AI workloads.

For my company, this is not compliance theater. We handle sensitive information belonging to customers and plaintiffs, and [healthcare breaches remain the costliest in IBM's dataset](https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls) at $7.42 million per breach and 279 days — nine full months — to detect and contain.

You cannot defend against that with a forty-page wiki policy nobody reads.

## Proactive guardrails: pave the prototyping road

I must confess my first instinct years ago would have been a checklist. Checklists feel responsible, until you watch a busy teammate skip straight past them to hit a customer deadline.

So instead of policing people after the fact, we anchored prototyping on two engineering rules:

1. **Prototype on top of the platform's foundations, never in throwaway side projects.** We built facilities so anyone starting an experiment can say, "Copy the foundations of the platform, and let's build on top of it." That single rule solves two headaches at once: the prototype inherits real authentication, tenant boundaries, and deployment plumbing from minute one, and if Product sees genuine signal, engineering does not have to scrap a brittle external hack and rewrite it from scratch.
2. **Put automated PII checkers directly on the path.** Prototypes move through automated checks along the way, inspecting for customer and plaintiff PII and medical information before anything can escape a controlled sandbox or land in a shared demo. The guardrail is software, not willpower.

Platform engineering teams learned this lesson years ago — what Spotify calls a ["Golden Path"](https://engineering.atspotify.com/2020/08/how-we-use-golden-paths-to-solve-fragmentation-in-our-software-ecosystem) and Netflix calls a paved road. Take [Netflix's internal gateway, Wall-E](https://netflixtechblog.com/the-show-must-go-on-securing-netflix-studios-at-scale-19b801c86479), for example. Their security team realized developers skipped lengthy security questionnaires to ship product, so they baked single sign-on, firewall rules, headers, and logging into one shared gateway and collapsed the entire internet-facing security checklist into a single question ("Will you use Wall-E?"). Teams went from `git init` to an authenticated, production-ready app in under ten minutes, saving days or weeks of security review per application.

As Netflix's engineers put it, they ["hitched the security wagon to developer productivity."](https://netflixtechblog.com/the-show-must-go-on-securing-netflix-studios-at-scale-19b801c86479) That is the rule-of-thumb for AI prototyping too. Make the safe path the fastest path, and people will gladly take it.

## Reactive graduation: when a rogue tool becomes the spec

Let me be fair. Proactive guardrails are our preferred approach, yet they are not the only way an organization lands in the right place.

On a panel I sat on, a fellow founder told a story that had the room nodding and wincing at once. Someone inside his company built a clever, unsanctioned internal tool — complete with a playful pop-culture nickname — to speed up work across customer accounts.

People loved it. Teams started relying on it because it solved a painful workflow gap the core product had not fixed yet. There was just one minor architectural detail (if you can call a security crater minor): under the hood, the tool was essentially stealing the employee's session cookie from their browser to make requests.

Eventually, someone switched between customer accounts mid-workflow. The borrowed cookie carried the wrong context, and a PDF belonging to one customer landed inside a different customer's dashboard.

My fellow panelist pulled the plug immediately. "Okay. This tool ends today."

Now notice what he did next, because most executives stop at killing the tool and sending an all-hands scolding. He treated the rogue script as proven demand and a live specification. His team used it to build the first version of their official [Model Context Protocol (MCP)](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) server — replacing stolen browser cookies with explicit, scoped authorization boundaries — and evaluated that MCP server directly against the original tool to verify it matched what users actually needed.

Shadow IT researchers spotted this same pattern long before LLMs arrived. In a peer-reviewed study of [27 real-world shadow IT systems](https://link.springer.com/article/10.1007/s12599-020-00635-2), Daniel Fürstenau, Hannes Rothe, and Matthias Sandner found that a binary "ban it or adopt it" reflex misses how healthy organizations actually operate. Unsanctioned tools expose blind spots in central systems, and effective governance routes them into clear outcomes once they surface: retire them cleanly, replace them with an official capability, or continue them under explicit ownership.

## Kill the shortcut, keep the signal

Put those two paths side by side. Platform foundations and automated PII checkers are proactive guardrails; turning a rogue browser-cookie script into an official MCP server is reactive graduation. One catches the cliff before anyone drives off it; the other responds when reality forces your hand.

Yet both paths succeed for the exact same reason. Neither shames the builder who spotted a real gap, and neither pretends the demand was imaginary. Both retire the unsafe shortcut and institutionalize what proved its worth.

When the next unsanctioned AI tool surfaces inside your company, will you only kill the script — or will you pave the road it just showed you?
