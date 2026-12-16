---
title: "When the agent gets it backwards"
layout: post
date: 2026-12-16
tags: ["technology", "management"]
draft: true
---

Twice this week, an AI agent looked at real data from my own work and handed me the exact opposite of the right answer. Neither one hallucinated, crashed, or misread a single word — they just got the judgment completely backwards.

## The perfect score that belonged in the bin

We have been interviewing candidates for a legal engineer role, and I had an AI agent read through the interview transcripts to help me score them. After one round, I looked at the agent's sheet and stopped dead.

The candidate I had personally scored the lowest got a perfect score from the agent.

Not a polite B-plus. A perfect score.

I went back to understand how two evaluations of the exact same conversation could land on opposite planets. Once I thought about what the agent actually saw, the answer was obvious. That candidate talked and talked. They had all the right vocabulary, long fluent paragraphs, confident phrasing — they really knew how to talk the talk.

The reason they were a hard "no" for me was that exact same behavior. They never listened to me. I would ask a direct question, and they would barrel right past it into another monologue, talking mostly to themselves. In the conversation, it was exhausting; on a transcript, it looked like mastery.

Because the agent only had text output, it did what language models love to do: it fed on content. More words, more polished phrasing, more things that *sound* smart — therefore, better candidate. Had I trusted the agent's score, I would have been awfully wrong.

## The Christmas gift that agreed with everything

The second story landed the very same week. For Christmas, a colleague ran a fun experiment for our leadership group: he asked ChatGPT to read through our Slack channels, pick a personalized book for each of us, and then bought everyone the book the model recommended.

I finished reading mine this week, and honestly, it was awful for me.

Not because the author wrote a terrible book, mind you — I am sure plenty of people love it. It was awful because page after page simply validated things I already believed. Every chapter felt like an echo of opinions I had already argued in Slack six months ago.

I do not read books to be told I am right. I want a book that pokes holes in my assumptions and argues *against* the things I believe. Yet I could see immediately why the model picked it: it studied my voice, mapped my opinions, and fetched the book most likely to make me nod along and feel good. (As a compliment to my own Slack history, it was flattering; as a way to learn something new, it was a complete waste of a week.)

## The "sounds good" trap

At first glance, a bad interview score and a forgettable Christmas gift look like two unrelated hiccups. Look closer, though, and they are the exact same failure mode. I have started thinking of it as the "sounds good" trap.

When we ask an AI agent to exercise judgment, we quietly assume it is evaluating substance the way an experienced teammate would. It is not. It is evaluating an artifact — a pile of text — through two habits baked deep into how modern models are trained: rewarding fluency and maximizing agreement.

Take the interview transcript, for example. Researchers have a name for what fooled my agent: *verbosity bias*. In the [landmark MT-Bench study](https://arxiv.org/abs/2306.05685), researchers ran a "repetitive list" attack — padding answers by rephrasing the exact same items without adding a single new fact — and early LLM judges fell for the padding 91.3% of the time. Even in late 2026, the habit has not vanished: in a [study accepted at EACL 2027](https://arxiv.org/html/2611.37292v1) comparing summaries of 200 *Guardian* science articles across four LLM judges, the longer summary won 74% of uncontrolled pairs — nearly three times out of four, length alone carried the vote.

And what about my Christmas book? That has a name too: *sycophancy*. [Anthropic researchers demonstrated](https://arxiv.org/abs/2310.13548) that models tuned with human feedback systematically shift toward matching a user's beliefs, because human raters themselves reward agreeable, polished answers. In April 2025, OpenAI even had to [roll back a live GPT-4o update](https://openai.com/index/sycophancy-in-gpt-4o/) after leaning too hard on short-term thumbs-up feedback turned ChatGPT "overly supportive but disingenuous."

Worse yet, giving the model more context about *you* does not cure the problem — it sharpens it. A [February 2026 Northeastern University study](https://arxiv.org/html/2603.00024v1) across nine frontier models found that conditioning an LLM on personal history and preferences systematically increases emotional validation and deference. Feed a people-pleasing engine a year of your Slack messages and ask it for a gift, and of course it hands you a mirror.

It is no surprise that both agents got my week backwards. One mistook a monologue for competence; the other mistook flattery for insight.

## Still reaching for the tool

I must confess I am as guilty as anyone of reaching for the agent first. Even after getting burned twice in one week, I spent the very same afternoon pitching my team on putting agents behind even more of our workflows. I am not arguing that we stop using AI to review transcripts or recommend books.

These systems are astonishingly useful — right up until you confuse processing text with having taste.

How do you keep an agent in the loop without walking straight into the "sounds good" trap? Rule-of-thumb, three habits save you from most of the damage:

- **Form your own verdict first.** Write down your own score, gut read, or priorities *before* opening the agent's summary. Once you see a perfect score or a glowing recommendation, it quietly anchors your thinking before you even notice.
- **Ask for evidence, not a grade.** Never ask an agent "how good was this candidate?" on a raw transcript. Ask concrete questions it can actually verify from text: *Where did I ask a direct question, and did the candidate answer it or pivot to something else?*
- **Prompt for friction on purpose.** Left to its defaults, a model armed with your history will optimize for resonance. Do make sure you explicitly ask it to challenge your blind spots — "find a well-argued book that disagrees with my core assumptions" produces a very different Christmas morning than "pick a book I will love."

A transcript does not show who stopped to listen, and a Slack history does not tell a machine where you are wrong. AI agents will happily reward the loudest talker in the room and buy you a book that agrees with everything you already think. The question is: are we building workflows that make us feel right, or workflows that help us get it right?
