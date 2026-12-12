# Research: The unhealthy love for multitasking

- Planned post: `2010-06-16-the-unhealthy-love-for-multitasking`
- Archetype guess: Argument / Lesson (management & life repost)
- Status: published
- Started: 2026-12-11

Every linked source below was fetched and read on 2026-12-11.

## Research questions

1. Did **Dave Crenshaw** (*The Myth of Multitasking*, 2008) actually write the quote attributed to `"David Crenshaw"` (`"The great irony of multitasking [is] that its overall goal..."`), and what is his exact published name and verbatim quote?
2. Is the 2010 NYT interactive link (`http://www.nytimes.com/interactive/2010/06/07/technology/20100607-task-switching-demo.htm`) dead, and what is the cleanest working replacement or archive reference?
3. What are the primary peer-reviewed studies behind the 2010 draft's vague references ("recent scientific studies" on heavy multitaskers, the "University of California" e-mail/stress study, and "stress hormones... reduce short-term memory")?
4. What is **uniquely 2026** about everyday multitasking / switchtasking — without overlapping the companion post [`2026-12-10-your-brain-is-still-vibrating`](/posts/your-brain-is-still-vibrating) (which already covers BCG's "AI brain fry", UC Berkeley Haas AI intensification, IBM "vibing fatigue", and active parallel agent-orchestration migraines)?

## Findings

### 1. Forensic check: Dave Crenshaw vs. Walter Kirn (major factual catch)

- **Author name & book title:** The author of *The Myth of Multitasking: How "Doing It All" Gets Nothing Done* (Jossey-Bass, 2008) publishes as **Dave Crenshaw**, not "David Crenshaw", and the title spells *Multitasking* without a hyphen — [Dave Crenshaw's site](https://davecrenshaw.com/myth-of-multitasking-exercise/).
- **Where "switchtasking" came from:** Paragraph 6 of the 2010 draft (`"when referring to multitasking, people are really talking about switchtasking. It doesn't matter how multitaskers do it, but switching rapidly between two or more tasks is just not very efficient or effective"`) is a direct paraphrase of Dave Crenshaw's core definition of *switchtasking* (contrasted with *background tasking*, such as listening to music while exercising) — [Dave Crenshaw](https://davecrenshaw.com/myth-of-multitasking-exercise/).
- **Misattributed quote in paragraph 8:** The quote in the 2010 draft (`"The great irony of multitasking [is] that its overall goal, getting more done in less time, turns out to be chimerical. In reality, multitasking slows our thinking... A brain attempting to perform two tasks simultaneously will, because of all the back- and-forth stress, exhibit a substantial lag in information processing."`) is **NOT** by Dave Crenshaw. It was written by **Walter Kirn** in ["The Autumn of the Multitaskers"](https://www.theatlantic.com/magazine/archive/2007/11/the-autumn-of-the-multitaskers/306342/) (*The Atlantic*, November 2007).
- **Exact verbatim passage in Walter Kirn (Nov 2007):**
  > "This is the great irony of multitasking—that its overall goal, getting more done in less time, turns out to be chimerical. In reality, multitasking slows our thinking. It forces us to chop competing tasks into pieces, set them in different piles, then hunt for the pile we’re interested in, pick up its pieces, review the rules for putting the pieces back together, and then attempt to do so, often quite awkwardly. (Fact, and one more reason the bubble will pop: A brain attempting to perform two tasks simultaneously will, because of all the back-and-forth stress, exhibit a substantial lag in information processing.)"
- **How the 2010 mix-up happened:** J.D. Roth's August 21, 2008 *Get Rich Slowly* review ([The myth of multitasking: How doing it all gets nothing done](https://www.getrichslowly.org/the-myth-of-multitasking-how-doing-it-all-gets-nothing-done/)) misprinted Dave Crenshaw's name as `"David Crenshaw"`, quoted Crenshaw's `"switchtasking"` sentence, and then quoted Walter Kirn immediately underneath using the exact edited `[is]` and ellipsis wording that appeared in the 2010 draft (plus a stray space in `back- and-forth` introduced in the draft).
- **Recommended fix in the post:** Credit **Dave Crenshaw** (*The Myth of Multitasking*) where *switchtasking* appears in paragraph 6, and accurately credit **Walter Kirn** in [*The Atlantic*](https://www.theatlantic.com/magazine/archive/2007/11/the-autumn-of-the-multitaskers/306342/) for the `"great irony of multitasking"` quote with the stray space fixed (`back-and-forth`).

### 2. Dead NYT interactive link check

- **Original link:** `http://www.nytimes.com/interactive/2010/06/07/technology/20100607-task-switching-demo.htm` returns **HTTP 404** (missing final `l`, plain HTTP, and moved to NYT archive).
- **Archive URL:** `https://archive.nytimes.com/www.nytimes.com/interactive/2010/06/07/technology/20100607-task-switching-demo.html` returns **HTTP 200** ("Test How Fast You Juggle Tasks", published June 6, 2010, based on Eyal Ophir and Clifford Nass's Stanford study), **but the interactive itself was built in Adobe Flash**, which browsers retired at the end of 2020 — so the test can no longer be played.
- **Working modern replacement:** Link the archived NYT page with an honest parenthetical that the 2010 Flash demo died with Flash, and offer Dave Crenshaw's live pen-and-paper [switchtasking exercise](https://davecrenshaw.com/myth-of-multitasking-exercise/) (writing a phrase and a number sequence separately vs. interleaved), which still works with a pen and a stopwatch.

### 3. Primary studies behind the 2010 draft's claims

The 2010 draft drew directly from Matt Richtel's June 6, 2010 *New York Times* "Your Brain on Computers" piece, *"Attached to Technology and Paying a Price"* (syndicated text verified in full via [Deseret News / NYT News Service](https://www.deseret.com/2010/6/6/20119681/attached-to-technology-and-paying-a-price-in-concentration/)). The underlying primary studies are:

- **Stanford media-multitasking study (2009):** Eyal Ophir, Clifford Nass, and Anthony D. Wagner, *"Cognitive control in media multitaskers"*, *Proceedings of the National Academy of Sciences (PNAS)*, Vol. 106, No. 37, Sept 15, 2009, pp. 15583–15587 — open-access full text on [PubMed Central (PMC2747164)](https://pmc.ncbi.nlm.nih.gov/articles/PMC2747164/) (DOI: `10.1073/pnas.0903620106`).
  - Verified findings: Heavy media multitaskers (HMMs) were significantly worse than light media multitaskers (LMMs) at filtering out irrelevant environmental distractors (red/blue rectangle orientation task), less able to ignore irrelevant representations in working memory (2- and 3-back tasks), and slower at switching between task sets (number-letter task-switching).
  - Caveat (also noted by Melina Uncapher in Richtel 2010 and in subsequent replication literature): Cross-sectional design — it shows cognitive-control deficits in heavy multitaskers even when *not* actively multitasking, but does not by itself prove direction of causality.
- **UC Irvine interruption & stress study (2008):** Gloria Mark (UC Irvine), Daniela Gudith, and Ulrich Klocke (Humboldt University Berlin), *"The Cost of Interrupted Work: More Speed and Stress"*, *CHI 2008*, pp. 107–110 — open PDF hosted at [UC Irvine (ics.uci.edu)](https://ics.uci.edu/~gmark/chi08-mark.pdf) (DOI: `10.1145/1357054.1357072`).
  - Verified findings: In a simulated office email task (n = 48), participants interrupted every two minutes (via phone or IM) compensated by working faster, but reported significantly higher stress, frustration, time pressure, and mental effort.
  - Note: Richtel's June 6, 2010 NYT article compressed UC Irvine's interruption work to *"people interrupted by e-mail reported significantly increased stress compared with those left to focus"*. Mark's subsequent *CHI 2012* field study ("A Pace Not Dictated by Electrons") later cut off email for five days and measured lower heart-rate stress directly ([UC Irvine PDF](https://ics.uci.edu/~gmark/Home_page/Publications_files/CHI%202012.pdf)). Because the 2010 post predates 2012, the 2008 CHI paper is the right primary link for the 2010 sentence.
- **Stress hormones & short-term / working memory:** In Richtel (2010), UCLA psychiatrist Dr. Gary Small noted that stress hormones reduce short-term memory. In peer-reviewed neuroendocrinology, elevated glucocorticoids (cortisol) act on Type II receptors in the prefrontal cortex and impair working memory — the system that holds a limited amount of information online for a short time — even more sensitively than declarative memory: Juliana Nery de Souza-Talarico et al., *"Effects of stress hormones on the brain and cognition"*, [PubMed Central (PMC5619133)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5619133/) (citing Lupien et al., 1999; Oei et al., 2006).

### 4. What is uniquely 2026 about everyday switchtasking (non-overlapping with `2026-12-10-your-brain-is-still-vibrating`)

*Boundary check:* [`/posts/your-brain-is-still-vibrating`](/posts/your-brain-is-still-vibrating) already covers BCG's "AI brain fry" (March 2026), UC Berkeley Haas AI work intensification (Feb 2026), IBM "vibing fatigue", and active parallel coding-agent orchestration. Link back to it once as a companion, and keep this post focused on **ambient, everyday, cross-device switchtasking at work and at home**:

#### A. Longitudinal attention-span collapse on screens (Gloria Mark, UC Irvine)

- In an official [University of California interview](https://www.universityofcalifornia.edu/news/cant-pay-attention-youre-not-alone) discussing her two decades of "living laboratory" computer-logging studies (*Attention Span*, 2023), UC Irvine professor **Gloria Mark** reported how long information workers stay on a single screen before switching:
  - **2004** (first tracked 2003, CHI 2004): average of **2.5 minutes** (150 seconds).
  - **2012**: dropped to **75 seconds**.
  - **Recent years** (2016–2023): averaged **47 seconds** — with a **median of 40 seconds** (meaning half of all screen episodes last 40 seconds or less; independent replications found 44 seconds and 50 seconds).
- Refocusing cost: when interrupted from a project (working ~10.5 minutes on a project before switching), people typically cycle through other tasks and take roughly **25 and a half minutes** to return to the original interrupted project — and we are **just as likely to interrupt ourselves** as to be interrupted externally ([UC interview](https://www.universityofcalifornia.edu/news/cant-pay-attention-youre-not-alone)).
- Important nuance: "attention span" here means *average continuous time on a single screen before switching*, not a biological hard cap on human concentration.

#### B. Ambient multi-device & workplace interruption ("the infinite workday")

- Microsoft's June 17, 2025 Work Trend Index Special Report, [*"Breaking down the infinite workday"*](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday/) (trillions of anonymized Microsoft 365 signals ending Feb 15, 2025, plus a 31,000-worker survey across 31 markets):
  - Average worker receives **117 emails** and **153 Teams messages** per weekday.
  - Among the **top 20% heaviest-pinged users**, interruptions arrive **every 2 minutes** during an eight-hour workday — **275 times across a 24-hour day** (meetings, emails, or chats). *Always state the top-20% caveat clearly — do not misrepresent it as the median worker.*
  - Nearly half of employees (**48%**) and more than half of leaders (**52%**) say their work feels chaotic and fragmented.
  - Spillover into home life: the average employee sends or receives **more than 50 messages** outside core business hours (methodology: 58 chats outside 9–5, up 15% YoY), **29%** of active workers are back in their inbox by 10 pm, and meetings after 8 pm rose **16%** year over year.
- **Multi-device notifications (phones, laptops, wearables):** A 2023 field experiment (*N* = 247; 124 disabled automatic communication notifications across notebooks, mobile phones, and wearables for one workday) published in *Journal of Occupational Health Psychology* / [PubMed Central (PMC10244611)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10244611/) noted an average baseline of roughly **65 notifications per day** across visual, auditory, and haptic channels, and found that disabling automatic notifications significantly **reduced strain and improved task performance** (moderated by FoMO and workplace "telepressure" — the felt obligation to reply instantly).

#### C. Everyday home-life switchtasking: short-form feeds & "second-screen" TV

- **Short-form algorithmic feeds (TikTok, Instagram Reels, YouTube Shorts):**
  - A November 2025 *Psychological Bulletin* systematic review and meta-analysis by Lan Nguyen et al. (71 studies, **98,299 participants**, DOI `10.1037/bul0000498`, summarized in [PsyPost](https://www.psypost.org/large-meta-analysis-links-tiktok-and-instagram-reels-to-poorer-cognitive-and-mental-health/)) found a moderate negative association between heavier short-form video use and cognitive performance — most consistently **poorer attention and weaker inhibitory control** — alongside higher stress, anxiety, and sleep disruption. Crucially, *compulsive* checking/addiction scores predicted harm far more strongly than raw duration alone.
  - A **September 2026** open-access systematic review in [*BMJ Public Health*](https://bmjpublichealth.bmj.com/content/4/3/e004086) (Sara Arouch et al., Vol. 4, Issue 3, Sept 21, 2026) focusing on young adults aged 18–29 reached a converging conclusion: heavier short-form video use is associated with attentional fragmentation and markers of lower executive control, while candidly noting that most existing studies are cross-sectional and likely bidirectional.
- **"Second-screen shows" — television rewritten for divided attention:**
  - In 2010, the post described teenagers texting while watching TV. By 2025–2026, streaming platforms started *scriptwriting around* the assumption that nobody is looking at the TV anymore.
  - Will Tavlin's January 2025 *n+1* essay [*"Casual Viewing"*](https://www.nplusonemag.com/issue-49/essays/casual-viewing/) reported that multiple Netflix screenwriters received executive notes to `"have this character announce what they're doing so that viewers who have this program on in the background can follow along"`.
  - Media researcher Daphne Rena Idiz documented the same directive in interviews with European Netflix creators — executives explicitly referring to `"second-screen shows"` where plot points must land `"even though kids are watching TikTok while they watch it"` — [The Conversation](https://theconversation.com/too-distracted-to-watch-netflix-has-the-perfect-second-screen-show-for-you-249012) (Feb 17, 2025).
  - *Nuance / pushback:* In [*The Guardian*](https://www.theguardian.com/tv-and-radio/2025/jan/17/not-second-screen-enough-is-netflix-deliberately-dumbing-down-tv-so-people-can-watch-while-scrolling) (Jan 17, 2025), several Netflix writers pushed back that not every team gets such notes — it is one strand of strategy, not a blanket mandate across all prestige dramas.

#### D. Causal proof that unplugging still works (2025 RCT)

- One of the cleanest causal experiments in the field: Noah Castelo, Kostadin Kushlev, Adrian F. Ward et al., *"Blocking mobile internet on smartphones improves sustained attention, mental health, and subjective well-being"*, *PNAS Nexus*, Feb 18, 2025 — open-access full text on [PubMed Central (PMC11834938)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11834938/).
  - **Design:** Month-long crossover randomized controlled trial (*n* = 467). Participants used the Freedom app to block all mobile internet (Wi-Fi and mobile data) on their smartphones for **two weeks**, while keeping phone calls, SMS texts, and laptop/desktop internet — effectively turning a 2025 smartphone back into a 2010 phone!
  - **Results:** **91%** of participants improved on at least one preregistered outcome (sustained attention, mental health, or subjective well-being). Objectively measured sustained attention improved by **the equivalent of reversing roughly 10 years of age-related cognitive decline**!
  - **Honest caveat (also a great human detail):** Compliance was brutal — only **25.5%** (119 of 467) kept the block active for at least 10 of 14 days — yet the significant gains held in full **intention-to-treat** analysis across everyone, meaning even *partial* unplugging moved the needle.

## Yardstick candidates

- **47 seconds** average continuous screen focus (median **40 seconds**) vs. **2.5 minutes** in 2004 — less time than a single red traffic light, or a microwave heating a mug of coffee — [UC interview with Gloria Mark](https://www.universityofcalifornia.edu/news/cant-pay-attention-youre-not-alone).
- **275 pings a day** (one every **2 minutes** during an 8-hour workday) for the top 20% heaviest-pinged Microsoft 365 users — roughly **153 Teams messages + 117 emails** for the average weekday worker — [Microsoft Work Trend Index Special Report](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday/) (June 2025).
- Blocking mobile internet on a smartphone for just **2 weeks** improved sustained attention by the equivalent of **10 years of age-related decline** — [Castelo et al., PNAS Nexus 2025 (PMC11834938)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11834938/).
- In 2010, the teenager texted 6 friends on SMS and 4 on IM while watching TV; in 2025–2026, streaming executives literally ask writers to have characters narrate their actions out loud so viewers scrolling TikTok can follow the plot without looking up — [n+1](https://www.nplusonemag.com/issue-49/essays/casual-viewing/) / [The Conversation](https://theconversation.com/too-distracted-to-watch-netflix-has-the-perfect-second-screen-show-for-you-249012).

## Disagreements and caveats

- **Causality in media-multitasking & short-form video studies:** Both Ophir et al. (2009) and the 2025–2026 short-form video reviews (Nguyen et al., 2025; Arouch et al., 2026) rely heavily on cross-sectional studies; causality may run both ways (distractible people seek rapid feeds, and rapid feeds train shorter focus). Contrast this cleanly with Castelo et al. (2025), which *is* a randomized controlled trial showing causal improvement when mobile internet is removed.
- **Microsoft's "every 2 minutes / 275 times" stat:** Applies specifically to the **top 20% of Microsoft 365 users by ping volume** (not the average worker). Quote it accurately with that qualifier, alongside the all-worker weekday averages (117 emails, 153 Teams messages).
- **Netflix "second-screen" notes:** Not universal across all Netflix dramas (*The Guardian*, Jan 2025); describe it accurately as a documented industry trend / executive note pattern rather than a universal law for every show.
- **Gloria Mark's "47 seconds":** Measures continuous time on one screen before switching, not an innate biological limit on human attention.

## Personal-evidence asks for the author

- Does Tiago have a specific everyday 2026 personal observation he wants to add (e.g., his own phone/watch notification setup, catching himself second-screening at home, or how his own kids' screen habits compare to the 2010 teenager opening)? Do **not** invent any personal anecdotes about his family, kids, watch, or home routines — keep the 2026 update grounded in verified research and shared "we" / practitioner observations, and flag optional spots where Tiago could drop in a personal detail if he wants.

## Open questions

- Confirm whether Tiago wants to keep the attribution correction in the original 2010 body silent (per the repost convention for mechanical factual fixes: crediting Dave Crenshaw for *switchtasking* and Walter Kirn for the `"great irony of multitasking"` quote) or add a brief cheeky parenthesis noting he misattributed Kirn's quote to Crenshaw back in 2010.
- Note for repo housekeeping later: `docs/writing-style/voice-and-tone.md` currently lists `"David Crenshaw"` under named people he cites (inherited from this draft). Leave untouched in this branch unless Tiago wants it updated separately.

## Handoff summary (fill last)

- **Thesis the evidence supports:** In 2010, multitasking felt like a teenager's quirk and a workplace badge of honor; by 2026, switchtasking became ambient infrastructure — engineered into our pockets, wrists, chat tools, vertical feeds, and even the scripts of the television shows playing in our living rooms. Yet the 2010 remedy ("unplugging unnecessary sources of data") now has randomized-controlled proof behind it.
- **Best facts (3–5, with links):**
  1. Gloria Mark's 20-year screen-tracking drop: 2.5 minutes (2004) → 75 seconds (2012) → **47 seconds** average / **40 seconds** median, plus ~25.5 minutes to return to an interrupted project ([UC interview](https://www.universityofcalifornia.edu/news/cant-pay-attention-youre-not-alone)).
  2. Microsoft's June 2025 telemetry ("infinite workday"): average worker gets **117 emails** and **153 Teams messages** per weekday, the top 20% heaviest-pinged get interrupted **every 2 minutes** (275/day), and **29%** of active workers are back in their inbox at 10 pm ([Microsoft Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday/)).
  3. Short-form feeds & "second-screen" TV: 2025 *Psychological Bulletin* meta-analysis of 98,299 participants ([PsyPost summary](https://www.psypost.org/large-meta-analysis-links-tiktok-and-instagram-reels-to-poorer-cognitive-and-mental-health/)) + Sept 2026 [*BMJ Public Health* review](https://bmjpublichealth.bmj.com/content/4/3/e004086) linking heavy short-form video use to attentional fragmentation; Netflix executives asking for `"second-screen shows"` where characters narrate what they are doing for phone-scrolling viewers ([n+1](https://www.nplusonemag.com/issue-49/essays/casual-viewing/), [The Conversation](https://theconversation.com/too-distracted-to-watch-netflix-has-the-perfect-second-screen-show-for-you-249012)).
  4. Castelo et al. (2025) *PNAS Nexus* RCT: blocking mobile internet on smartphones for two weeks (essentially turning them back into 2010 phones) improved sustained attention by the equivalent of **10 years of age-related decline**, with 91% improving on at least one outcome ([PMC11834938](https://pmc.ncbi.nlm.nih.gov/articles/PMC11834938/)).
  5. Primary 2010 citations verified & linked: Ophir, Nass & Wagner (2009) ([PMC2747164](https://pmc.ncbi.nlm.nih.gov/articles/PMC2747164/)), Mark, Gudith & Klocke (2008) ([UC Irvine PDF](https://ics.uci.edu/~gmark/chi08-mark.pdf)), stress hormones & working memory ([PMC5619133](https://pmc.ncbi.nlm.nih.gov/articles/PMC5619133/)), Walter Kirn's *Atlantic* quote ([The Atlantic](https://www.theatlantic.com/magazine/archive/2007/11/the-autumn-of-the-multitaskers/306342/)), and Dave Crenshaw's live exercise ([davecrenshaw.com](https://davecrenshaw.com/myth-of-multitasking-exercise/)).
- **Yardstick candidates:** 47 seconds (shorter than a red light), 10 years of age-related cognitive decline reversed in 2 weeks of "2010-mode" phone use, TV scripts rewritten so characters narrate the plot for viewers who aren't looking up.
- **Still missing:** Optional personal 2026 anecdote from Tiago if he wants to weave one in during review.
