---
title: "12 things I learned evangelizing Clojure at work"
layout: post
date: 2018-03-07
tags: ["technology", "clojure", "management", "software"]
draft: false
updated: 2026-12-11
---

*Written in March 2018 — back when Atom was still alive (GitHub [retired it in December 2022](https://blog.github.com/news-insights/product-news/sunsetting-atom/)). Updated in December 2026: swap "Clojure" for "AI coding agents" and nearly every lesson still holds.*

## Background

A few days ago I stumbled on Didier's [observations from evangelizing Clojure at work for the last year](https://www.rubberducking.com/2018/03/my-observations-from-evangelizing.html). It's worth reading. His metaphors are graphical, down-to-earth, and beautifully accurate.

During last year I was on a similar mission and, to build on Didier's points, here's a list of 12 things I learned broken down into 4 things that worked and I would do again, 4 things that didn't work but could easily be fixed, and 4 things that didn't work I wouldn't do again.

## Four things that worked and I would do again

### 1) Create a community of passionate developers

A core group of passionate Clojure enthusiasts (even a tiny one) was a big win.

Do make sure this group has easy ways to connect. We used a dedicated Slack channel and went to a few meetups and conferences together, which helped the team a lot. In retrospect, recurring internal sessions to share experiences and concerns would have surfaced issues even earlier.

### 2) Hammer down the learning nature of Clojure

Our little Clojure community quickly turned out to be very learner-oriented. Maybe Clojure is one of those languages where one is always learning. Maybe it was just us.

We openly shared questions, doubts, and potential solutions. There was no stupid question. That judgment-free attitude helped establish an atmosphere of friendliness - particularly around beginners.

Hammer down this learner-friendly mentality and make sure the rest of your organization sees it too. Starting Clojure has enough practical barriers without your internal community becoming another one.

### 3) Cursive and Parinfer

Using [IntelliJ's Cursive](https://cursive-ide.com/) and Shaun's [Parinfer](https://shaunlebron.github.io/parinfer/) as our main setup definitely helped pave the way.

Developers used to lightweight editors like Atom and Sublime struggled a bit at first, but Cursive is a well-designed powerhouse. Parens do get in the way of Lisp beginners, and Parinfer brought welcome familiarity by translating indentation into intended parens. For first-time Lisp developers, Parinfer out-shined Paredit (which in turn out-shined nothing at all).

### 4) Bake in time for learning

Our successful Clojure cases allocated time for learning either before or in the very early stages of the project.

One caveat: don't let the learning process drag on too long or too loosely. Make sure you have targets and guidelines driven by experienced developers, or you risk making it morose and fruitless.

## Four things that did not work (but could be easily fixed)

### 1) Reloaded Workflow and Stuart Sierra's Components

We came across the [Reloaded workflow](https://www.cognitect.com/blog/2013/06/04/clojure-workflow-reloaded) and [Stuart Sierra's Components](https://github.com/stuartsierra/component) only once our Clojure projects were already at full speed. In retrospect, everyone needed to understand and use them much earlier. Reloaded is a life-changer for the REPL and a clean way to manage dependencies, and we didn't "preach the gospel" well enough.

Components' apparent object-like approach also scared some of the more junior developers and made the functional purists frown. Recently we have been enjoying [mount](https://github.com/tolitius/mount) instead, and adoption is going very smoothly.

### 2) Being too "free" on the IDE side

We should have made Cursive and Parinfer the recommended combo from day one. Instead we let developers experiment broadly - Emacs, Atom, VSCode, and Cursive in the mix (if I'm not mistaken someone tried Vim).

It was a fascinating journey, but we couldn't support each other efficiently. We even had developers understandably loathing Clojure after struggling with a totally bare Atom for weeks.

### 3) The "cool kids" effect

Even in a learner-friendly community, there is still an aura of "those brainy, know-it-all, cool kids coding in this esoteric language." It's somewhat unavoidable, and Didier's article points to why.

In retrospect I would have watched for this effect and demystified it openly. Just because functional paradigms and Lisp-like dialects click for you doesn't mean they do for everyone else.

### 4) Functional programming is harder than Clojure

Once you get past Clojure's syntax, there's a much bigger barrier: functional programming. All of us struggled - to one extent or another - with Clojure's purely functional nature early on, and some didn't get past it because thinking functionally is much harder than learning Clojure itself.

In retrospect we should have trained our team in functional programming (via Clojure, of course) and not Clojure alone. It would have been a much smoother ride.

## Four things that did not work (and I won't do again)

### 1) Not training on the REPL strongly enough

Using an IDE-embedded REPL is one of the most productive setups possible, but it does not come naturally to developers raised on traditional _code -> compile -> debug_ cycles. We have inculcated that slower loop for so long that we have to rediscover the REPL.

We erred by not training anyone - anyone at all!! - on the REPL itself. We assumed it would be a natural stepping stone, and I was flabbergasted to learn that one project rarely even used it.

Never assume the REPL will be used just because. Train people on [the workflow](https://x.com/chrishouser/status/971540956724908032).

### 2) Clojure plus ClojureScript too soon

The full-stack promise of Clojure and ClojureScript is tempting, but we brought the whole shebang too soon - barely prepared for Clojure and already making concessions to ClojureScript.

Start with Clojure or ClojureScript, make that solid, then move to the next. Trying both at once adds too many target environments, cross-compilation headaches, and problem domains. The team will feel overwhelmed - justifiably so.

### 3) Om Next for an uninitiated team

Some of us fell in love with [Om Next](https://github.com/omcljs/om/wiki/Quick-Start-%28om.next%29)'s ideas: queries close to components, the reconciler, remotes coordinating data flow, simple optimistic updates... straight from our wildest dreams.

It's not a simple framework, though. It has wrinkles, documentation is far from beginner-friendly, and it leans on mid-to-advanced Clojure features. We should have started with something simpler so developers had an enjoyable ride first.

### 4) Pushing too many things in parallel

This was by far our biggest mistake. Clojure failed abysmally whenever we pushed too many new things at once while getting people up to speed on Clojure itself.

If your team has never touched AWS and is learning Clojure at the same time, things will be rough and Clojure will take most of the blame. It's simply much easier to copy and paste a JavaScript AWS example than to feel stranded with this "alien Clojure" you haven't even grasped yet.

## What still holds in the AI era

Rereading this list in 2026, a funny thing jumps out: it was never really about Clojure.

Swap "Clojure" for "AI coding agents" and nearly every win and mistake from 2018 is repeating inside engineering organizations today. Only the stakes — and the noise — got bigger.

**Standardize the defaults and keep it judgment-free.** [DORA's 2025 report](https://blog.google/innovation-and-ai/technology/developers-tools/dora-report-2025/) found 90% of technology professionals already use AI at work, yet in [Stack Overflow's 2026 survey](https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional) only 24% say their organization publishes approved tools or official guidance. That is the 2026 version of leaving engineers stranded in bare Atom — what [DORA's 2026 study of 1,110 Google engineers](https://dora.dev/insights/balancing-ai-tensions/) calls tool sprawl. Pick a sensible default setup early, state your stance plainly (DORA's [AI Capabilities Model](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model) puts a clear AI stance at #1), and protect a channel where beginners can ask anything.

**Manage the new "cool kids" divide.** In that same [Stack Overflow survey](https://stackoverflow.co/company/press/archive/stack-overflow-annual-developer-survey-ai-trust-conditional), 31% of daily AI users spend four or more hours a day with these tools, while 17.2% do not use them at all — mostly out of fear of losing skills (17%). When power users sound like an elite club lecturing everyone else, you get the exact resentment we saw around Lisp. Demystify the workflow openly. Nobody becomes a convert because someone made them feel slow.

**Train explicitly on the new feedback loop.** In 2018 we assumed people would discover the REPL on their own. Today companies hand out AI licenses and assume speed will follow. It does not.

In [METR's July 2025 trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), experienced developers on mature codebases took 19% longer with AI — while believing they had been 20% faster. (By [early 2026](https://metr.org/blog/2026-02-24-uplift-update/), as agentic workflows matured, METR saw signs of that flipping.)

Why does the loop matter so much? [Anthropic's 2026 research](https://claude.com/resources/articles/eight-trends-defining-how-software-gets-built-in-2026) found developers use AI in ~60% of their work, yet can "fully delegate" only 0–20% of tasks, and [Stack Overflow](https://survey.stackoverflow.co/2026/ai) shows 48% trust AI only when they can easily validate its output. Without small batches and fast tests, generation speed vanishes into DORA's "verification tax."

**Teach the paradigm, not just the prompts.** In 2018 the real hurdle was functional thinking, not parentheses. In 2026 it is problem decomposition, clear specs, and verification rigor, not clever prompts. DORA calls the trap the "expertise paradox": easy code generation can bypass the struggle that builds judgment, leaving teams in "the blind leading the blind."

**Above all, do not push too many paradigm shifts in parallel.** Still the biggest mistake on the list. [DORA's 2025 report](https://dora.dev/research/2025/dora-report/) calls AI an amplifier of whatever habits you already have. Roll out coding agents while migrating infrastructure and rewriting your architecture, and what happens? Nobody knows what broke — so AI either takes the blame or ships fragile debt twice as fast. (Tellingly, [Stack Overflow](https://survey.stackoverflow.co/2026/ai) finds 69% use AI in familiar code, versus 56% in unfamiliar territory.)

## Final words

Not everyone will pick up Clojure for one reason or another. And that's OK. Removing as many of the barriers as possible makes the conversion easier but not absolutely certain.

The same goes for AI today. The tools changed; the human side of adopting them did not.
