---
title: "Timeboxing requires a brave mentality and the guts to compromise"
layout: post
date: 2008-01-10
tags: ["management"]
draft: false
updated: 2026-12-11
---

*First drafted in 2008, completed around 2010–2011 — as the Stephen Elop reference gives away. Updated in December 2026: building features got cheap, cutting them still takes guts.*

One cannot help but be amazed by the editorial business. Take magazines, for example: those journalists, writers, editors, photographers, and a huge array of professionals I'm not even aware of, have a specified amount of time to deliver a full-blown magazine. For magazines this may be only a couple of months or a couple of weeks, but if you migrate to newspapers we are talking about a mere 24 hours! Some newspapers even have two daily issues: morning and evening.

It is just blissful to appreciate how these professionals work. Time is ticking and the whole production cycle has to be followed. No news is to be published without solid grounds or a great level of quality scrutiny. And they manage to pull it through, one issue after another despite technological ups-and-downs. Regular content creation is a valid and lucrative century-long business. The thing these guys got right since the very beginning is timeboxing. As a word, timeboxing is possibly not in their vocabulary – it is just the way they have always worked. We have a lot to learn from them.

## Deadlines set too far

In the IT industry, deadlines have always been too far away in the future. Our timeboxes – if they are even seen as such – are too big. Our minds can't fully wrap around the concept that a timebox is as long as three months, or six months, or even years. Things change too rapidly as well and our well-made plans blow up to smithereens; deadlines slip.

Short, limited and irrefutable timeboxes, as used in the editorial industry for so many decades, are simply ideal.

The newspaper has to be out on the streets every morning at 3:00 a.m. – no excuses. If you set up a business that must deliver a new version of a product every three months, the very same rules apply: the new version has to be out every three months – no excuses.

In order to avoid long timeboxes, a proper breakdown into multiple shorter, palpable timeboxes is needed. The mental commitment to timeboxes is crucial and affects how our business interacts with its environment.

If an article is not polished enough to be in tomorrow's newspaper, the editor will cut it out – no harm done. The article can be published in a later issue or be dropped totally. It is business as usual. If a feature is not polished enough to be in your next product's release, it should be cut out – no harm done; have it in a later product or drop it.

## Timeboxing requires guts

In the IT industry we have been trying to learn timeboxing for many years, but there is still a long way to go. It requires a brave mentality and guts for compromises.

Nokia's CEO, Stephen Elop, recently said in an interview that he intends to solve Nokia's constant product release delays by not publicly announcing releases anymore. This is comparable to a newspaper editor saying that tomorrow's newspaper won't be out and that he prefers not saying when it will ever be out – a very contrary example of what a dynamic, agile and timeboxed company should be doing.

## Hiding the deadline did not save Nokia

To be fair to Elop, what he actually told [Finnish public television in April 2011](https://yle.fi/a/3-5349694) – and repeated to analysts and reporters throughout that winter – was slightly more diplomatic: Nokia would start announcing launch dates "very close to availability," because longer lead times "hadn't always worked out." It sounded tidy. It solved nothing.

According to Gartner figures reported by [the BBC](https://www.bbc.com/news/technology-23947212), Nokia's share of the global smartphone market slid from 49.4% in 2007 to 34.2% in 2010 – and collapsed to 3% by the first half of 2013. Nearly half the planet's smartphones reduced to a rounding error in six years. In September 2013, Nokia agreed to sell its Devices & Services unit and license its patents to Microsoft for [€5.44 billion](https://news.microsoft.com/source/2013/09/03/microsoft-to-acquire-nokias-devices-services-business-license-nokias-patents-and-mapping-services) (roughly $7.2 billion at the time). Fourteen months after the deal closed, Microsoft [wrote off $7.6 billion](https://news.microsoft.com/source/2015/07/08/microsoft-announces-restructuring-of-phone-hardware-business) – more than it had paid – and cut up to 7,800 jobs.

Quieter press releases do not fix a broken pressroom.

Meanwhile, the teams that thrived over the next decade went in the opposite direction. Basecamp codified the newspaper rule in *Shape Up* as ["fixed time, variable scope"](https://basecamp.com/shapeup/1.2-chapter-03): six-week cycles with a hard circuit breaker and active ["scope hammering"](https://basecamp.com/shapeup/3.5-chapter-14) to cut nice-to-haves before the deadline arrives. [Linear built its workflow](https://linear.app/method/introduction) around short repeating cycles and [projects scoped to one to three weeks](https://linear.app/method/scope-projects) so teams keep momentum instead of dragging endless backlogs. Even core infrastructure went editorial: [Rust](https://blog.rust-lang.org/2014/10/30/Stability/) runs a strict six-week release train, and [Chrome ships a new stable release every four weeks](https://developer.chrome.com/blog/faster-release-cycle) – unfinished features stay behind a gate until the next train leaves the station.

## When code gets cheap, cutting gets harder

If AI coding tools can generate a new feature in an afternoon, does timeboxing even matter anymore?

It matters more than ever.

Imagine handing a daily newspaper 500 tireless junior reporters who can file ten stories before lunch. The 3:00 a.m. edition does not suddenly become easier to put to bed – it becomes harder. Every half-checked story now sits on the editor's desk begging for a spot on the front page.

That is precisely what happened to software teams in 2025 and 2026. The [2025 DORA Report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), drawing on nearly 5,000 technology professionals, found that AI adoption finally showed a positive link to delivery throughput – yet still showed a *negative* link to delivery stability. Across more than 400 organizations analyzed by [DX Research in June 2026](https://getdx.com/blog/ai-authored-code-has-nearly-doubled/), self-reported AI-authored code crossed 51.9% while median pull request size nearly doubled in a single year, from 44 lines to 72. And a [January 2026 study of 33,000 agent-authored GitHub pull requests](https://arxiv.org/abs/2601.15195) found that rejected PRs systematically touched more files, carried bigger diffs, and smuggled in unwanted features nobody asked for.

I must confess, even after preaching timeboxing for nearly twenty years, it still stings to cut something that already looks "90% done" on screen. When an agent can scaffold a tempting extra feature in ten minutes (complete with shiny tests that mostly test its own assumptions), the urge to sneak "just one more thing" into the release is far stronger than it used to be.

Back in 2008, shipping on time meant having the guts to cut features you did not have enough hands to finish. In 2026, it means having the guts to cut features you can generate for almost nothing – before they bloat the diff, exhaust your reviewers, and wreck the release.

The newspaper still has to hit the streets at 3:00 a.m. Are you willing to leave the half-baked story on the editor's floor?
