# Research: The email to everybody

- Planned post: `2007-11-09-the-email-to-everybody`
- Archetype guess: Lesson (management series)
- Status: published
- Started: 2026-12-11

Research notes for the December 2026 republication of Tiago's November 2007 post.
Every URL cited below was fetched and read live on 2026-12-11. Scope deliberately
stays sharp on **diffused ownership and broadcast noise** so it does not overlap
with *Your brain is still vibrating* (active 1:1 agent steering / cognitive
vibration) or *Disconnect urgency from importance* (false urgency / 996 culture).

## Research questions

1. Did workplace "email to everybody" and broadcast messaging actually shrink
   when teams moved to Slack and Microsoft Teams, or did broadcast volume grow?
2. What does psychology say about adding recipients to an email or group thread —
   specifically diffusion of responsibility and the online bystander effect?
3. How do modern chat platforms (`@channel`, `@here`, `@everyone`) institutionalize
   broadcast noise and trigger the "black hole" syndrome?
4. What happens when automated bots, webhooks, and AI agents start posting into
   shared channels where nobody owns the action?

## Findings

### Workplace broadcast overload and notification volume (2025)

- **Mass emails are still growing while 1:1 email shrinks:** Microsoft's Work Trend
  Index Special Report, *"Breaking down the infinite workday"* (June 17, 2025),
  analyzed trillions of aggregated Microsoft 365 productivity signals (through
  February 15, 2025) plus an Edelman Data x Intelligence survey of 31,000 full-time
  knowledge workers across 31 markets —
  [microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday/](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday/)
  (Microsoft WorkLab, Jun 17, 2025).
  - Mass emails with **20+ recipients rose 7% year over year**, while one-on-one
    threads **fell 5%**.
  - The average worker receives **117 emails per day** (most skimmed in under 60
    seconds) and **153 Microsoft Teams messages per weekday** (up 6% YOY globally).
  - Large meetings (**65+ attendees**) are the fastest-growing meeting type.
  - Among the **top 20% most-pinged users**, interruptions hit **275 times a day**
    — roughly **once every 2 minutes** during an eight-hour workday (counting
    meeting invites, emails, and chats across a 24-hour day; methodology note
    explicitly clarifies top 20% by ping volume, not the median worker).
  - **48% of employees** and **52% of leaders** say their work feels chaotic and
    fragmented.
- **How companies use the tools matters twice as much as the tools themselves:**
  A YouGov study commissioned by Slack (n = 1,715 office workers, reported Jan 14,
  2025) found **48% of office workers experience digital stress at least once a
  week** and **34% feel disturbed by notifications interrupting their workflow**.
  Crucially, **37% blame how their company uses the tools**, nearly double the
  **19%** who blame the software itself —
  [heise online](https://www.heise.de/en/news/Office-stress-one-in-two-people-experience-stress-from-Microsoft-Teams-Co-10241885.html)
  (heise online, Jan 14, 2025). Secondary reporting on a German/European YouGov
  sample; fits Tiago's "hammering our own fingers" thesis well.

### Slack `@channel` / `@here` / `@everyone` broadcast culture

- **Built-in broadcast megaphones with friction bolted on later:** Slack's official
  help documentation explains that `@everyone`, `@channel`, and `@here` notify
  entire channels or workspaces by default (triggering desktop and mobile push
  notifications). In channels with **at least six members**, Slack had to add a
  confirmation warning before sending — and in Enterprise channels with 10,000+
  members, restricts `@channel` and `@here` to owners and admins. Slack itself
  advises: *"We suggest using these mentions sparingly. If you need to get the
  attention of someone specific, you can mention that person directly."* —
  [Notify a channel or workspace](https://slack.com/help/articles/202009646-Notify-a-channel-or-workspace)
  (Slack Help Center, verified live Dec 2026).

### Diffusion of responsibility and the online bystander effect

- **Classic origin (1968):** John Darley and Bibb Latané coined and demonstrated
  *diffusion of responsibility* in their intercom seizure experiment (*Journal of
  Personality and Social Psychology*, 8(4), 377–383, 1968; DOI
  `10.1037/h0025589`). Participants who believed they were the only listener
  intervened **85%** of the time; with one other listener, **62%**; with four
  other listeners, **31%** — confirmed via
  [Research Methods for Psychology](https://www.crumplab.com/ResearchMethods/04-SingleFactor.html)
  (Crump, Price, Jhangiani et al.) and cited in Scaffidi Abbate et al. (2022) and
  Anthropic (2026).
- **Email-specific experiments (2002, 2005, 2022):**
  - **Barron & Yechiam (2002)** (*Computers in Human Behavior*, 18(5), 507–520;
    DOI `10.1016/S0747-5632(02)00007-9`): email requests addressed to a single
    recipient received higher response rates, plus longer and more helpful
    replies, than identical requests sent to a group of five. (Abstract/metadata
    verified; full text paywalled, so do not quote unpublished percentage figures.)
  - **Blair, Foster Thompson, & Wuensch (2005)** (*Basic and Applied Social
    Psychology*, 27(2), 171–178; DOI `10.1207/s15324834basp2702_8`): 400 college
    students received an email asking for help accessing a library database, shown
    as sent to them alone or alongside 1, 14, or 49 other recipients. Confirmed
    via summary inside Scaffidi Abbate et al. (2022): seeing other recipients in
    the header significantly reduced response likelihood. (Original ECU PDF
    returned HTTP 403, so rely on the open-access 2022 replication below for exact
    inline percentages.)
  - **Scaffidi Abbate, Misuraca, Vaccaro, Roccella, Vetri, & Miceli (2022)**,
    *"Prosocial priming and bystander effect in an online context"*, *Frontiers in
    Psychology* 13:945630 (Aug 12, 2022) — full open-access text read directly on
    [PubMed Central (PMC9413050)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9413050/).
    In the baseline (unprimed) email experiment (University of Palermo graduate
    students, n = 175 valid emails), **18 of 50 recipients (36%) replied** when
    addressed alone, versus only **5 of 40 (12.5%)** when 14 other recipients
    appeared in the `To:` line — nearly a **threefold drop** in response rate.

### Automated bots, alerts, and AI agents flooding shared channels (2025–2026)

- **When alerts have no owner, the "black hole" causes outages:**
  - **Splunk *State of Observability 2025*** (field research by Oxford Economics,
    n = 1,855 IT ops and engineers globally across 16 industries, incl. 300 in the
    UK), reported independently by
    [Computer Weekly](https://www.computerweekly.com/news/366637587/Three-quarters-of-UK-IT-teams-beset-by-outages-due-to-missing-alerts)
    (Jan 27, 2026) and
    [IT Pro](https://www.itpro.com/software/it-teams-are-battling-a-surge-in-outages-over-missed-critical-alerts)
    (Jan 27, 2026):
    - **Only 21% of respondents regularly isolate incidents to a specific team**
      (36% rarely do), creating ownership ambiguity where critical alerts go
      unaddressed.
    - **75% of UK IT teams** suffered outages tied to ignored or suppressed alerts;
      **13% globally** (15% in the UK) admit to deliberately ignoring or
      suppressing alerts.
    - Splunk EMEA SVP Petra Jenner: *"IT teams are drowning in noise. Every day
      they're hit with alerts, but without the right context or ownership, it's
      almost impossible to know which ones really matter."*
  - **NeuBird *2026 State of Production Reliability and AI Adoption Report*** (Apr
    2026, survey of >1,000 SRE, DevOps, and IT ops professionals) —
    [NeuBird blog summary](https://neubird.ai/blog/state-of-production-reliability-report)
    (Apr 20, 2026):
    - Alert fatigue ranked as the **#1 operational challenge**.
    - **44% of organizations** experienced an outage in the past year directly
      linked to an ignored or suppressed alert.
    - Note: vendor-commissioned report; corroborate alongside Splunk/Oxford
      Economics above rather than letting it carry an argument alone.
  - **IBM Think (Aug 29, 2025)** —
    [Alert fatigue reduction with AI agents](https://www.ibm.com/think/insights/alert-fatigue-reduction-with-ai-agents)
    — cites Vectra's *2023 State of Threat Detection* (n = 2,000 security analysts:
    4,484 alerts/day average, 67% ignored) and Deloitte (2025: large enterprises
    average 76 security tools). Useful background; 2023 Vectra figure is older so
    prefer 2025–2026 Splunk/NeuBird stats for "now".
- **Slack's own platform is fighting agent & bot channel noise (2026):**
  - Slack's official [Agent design docs](https://docs.slack.dev/concepts/agent-design)
    explicitly warn developers: *"How and when the agent responds matters. This is
    especially true in channels, where noise is a top concern for teams."* It
    tells builders to reply in threads, batch updates (*"Five issue updates should
    be one message, not five"*), and guard against loops where *"two agents that
    answer every mention can reply to each other indefinitely."* Its companion
    [App design docs](https://docs.slack.dev/concepts/app-design/) tell apps to
    avoid `@channel`, `@here`, and `@everyone` and never default to `#general`.
  - In August 2026, Slack launched dedicated agent-created **Code channels**
    specifically to keep long-running coding-agent sessions out of team channels;
    Slack VP of Product Katie Steigman told
    [The New Stack](https://thenewstack.io/slack-code-agent-channels/)
    (Aug 20, 2026) that Slack's product teams are watching agent messages closely
    so workspaces do not *"blow up with noise and be this crazy bot land."*
- **Even AI agents catch the bystander effect in shared Slack channels (Dec 2026):**
  - Anthropic's research post *"The political economy of multi-agent governance"*
    ([anthropic.com/research/multi-agent-governance](https://www.anthropic.com/research/multi-agent-governance),
    Dec 9, 2026) tested groups of AI assistants sharing a Slack channel where
    requests arrived with no named owner.
  - As the team grew, each Sonnet 5.5 assistant became *less* likely to act on the
    first turn — dropping from **97% when alone to 45% on a team of eight**
    (explicitly citing Darley & Latané 1968). Worse, in the uncoordinated control
    arm, Sonnet 5.5 completed only **20% of requests cleanly once** (69% were
    duplicated by multiple agents piling on, 11% went undone).
  - The fix that achieved **100% single-execution on the first turn**? Explicitly
    assigning a **single owner** (or an expiring single-holder claim tag). Even
    silicon reproduces the 2007 "email to everybody" failure mode — and responds
    to the exact same cure.

## Yardstick candidates

- **117 emails + 153 Teams messages per weekday = 270 messages a day** for the
  average Microsoft 365 worker (nearly 34 messages an hour in an 8-hour day, or
  one every ~1.8 minutes — and the top 20% get hit **275 times a day**, once
  every two minutes) — [Microsoft Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday/).
- **Adding 14 names to the `To:` line cut replies almost in thirds** (36% alone →
  12.5% with 14 others) — [Scaffidi Abbate et al. 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9413050/).
- **Slack had to put a confirmation speed bump at 6 people** for `@channel` and
  `@here` — you don't even need 57 recipients anymore to trigger the warning —
  [Slack Help Center](https://slack.com/help/articles/202009646-Notify-a-channel-or-workspace).
- **Only 21% of IT teams regularly assign an incident to one specific team**, and
  **44% of engineering orgs** had an outage last year from an ignored or
  suppressed alert — [Computer Weekly / Splunk](https://www.computerweekly.com/news/366637587/Three-quarters-of-UK-IT-teams-beset-by-outages-due-to-missing-alerts),
  [NeuBird](https://neubird.ai/blog/state-of-production-reliability-report).
- **Anthropic's 8-agent Slack channel (Dec 2026):** 97% first-turn action alone →
  45% in a group of 8; only 20% handled cleanly once until a single owner was
  assigned (then 100%) — [Anthropic](https://www.anthropic.com/research/multi-agent-governance).

## Disagreements and caveats

- **Microsoft's "275 interruptions / every 2 minutes" stat** applies to the **top
  20% of users by ping volume**, not the average worker. Always distinguish it
  from the average-worker figures (117 emails/day, 153 Teams messages/weekday,
  mass emails with 20+ recipients up 7%).
- **Scaffidi Abbate et al. (2022)** used university graduate students (n = 175) in
  an academic thesis-help scenario, not corporate employees — frame it accurately
  as a controlled email experiment replicating the bystander effect online, not a
  corporate field study.
- **Splunk's 75% outage figure** is specifically for **UK IT teams** (n = 300 of
  the 1,855 global sample), whereas the **21% clear-ownership** and **13%
  deliberately ignoring alerts** figures are from the global sample. Keep UK vs.
  global labels accurate if citing Splunk; NeuBird's **44% outage** figure is
  global/cross-org (n > 1,000, vendor-commissioned).
- **Anthropic's multi-agent Slack experiment (Dec 2026)** saw agents fail mostly
  by *duplicating* work (69%) alongside dropping it (11%) — an eerily exact
  mirror of Tiago's 2007 two-way split (some people wing it and do nothing; others
  pile onto "Reply to All"). Do not misstate it as purely "agents ignored it"; the
  split between piling on and dropping it actually strengthens the parallel!

## Personal-evidence asks for the author

- **Optional lived 2026 example:** The original post already has a great personal
  anecdote (the friend with the "Time alone will solve" / "Time alone has solved"
  folders). Does Tiago want to add a brief real anecdote from his own recent
  Slack/Teams/bot-channel life (e.g., an alert channel everyone muted, an
  `@channel` storm, or an agent/webhook posting into a shared channel with no
  owner)? Not required — the post stands strong without inventing one — so none
  was fabricated.
- **Editorial check on the closing placement:** Decide whether to keep the
  original hammer callback ("Coming back to our analogy of using a hammer
  wrongly... Shall we start hammering better? Our fingers will be pleased.") at
  the very end of the post after the 2026 section (mirroring how *Disconnect
  urgency from importance* keeps the original closing takeaway at the end), or
  leave the original text intact and close the 2026 section with a callback to
  the hammer.

## Open questions

- None blocking. All four research areas have verified primary sources fetched
  and read live.

## Handoff summary (fill last)

- **Thesis the evidence supports:** Nearly twenty years after 2007, we didn't fix
  the "email to everybody" problem — we upgraded its delivery system from `CC:`
  and `Reply All` to `@channel`, `@here`, and automated bots/AI agents dumping
  alerts into shared rooms with no named owner. Psychology calls the mechanism
  *diffusion of responsibility* (proven online in email experiments), and by late
  2026 even AI agents sharing a Slack channel fall into the exact same trap —
  until you assign one clear owner.
- **Best facts (3–5, with links):**
  1. Mass emails (20+ recipients) rose 7% while 1:1 email fell 5%; average
     worker gets 117 emails + 153 Teams messages per weekday —
     [Microsoft Work Trend Index (Jun 2025)](https://www.microsoft.com/en-us/worklab/work-trend-index/breaking-down-infinite-workday/).
  2. Adding 14 recipients to an email `To:` line cut helpful replies from 36% to
     12.5% — [Scaffidi Abbate et al., *Frontiers in Psychology* (2022)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9413050/).
  3. Slack had to add a confirmation prompt at 6+ channel members for `@channel`
     / `@here` ([Slack Help Center](https://slack.com/help/articles/202009646-Notify-a-channel-or-workspace))
     and its 2026 agent docs warn against flooding channels and bot-to-bot reply
     loops ([Slack Agent Design](https://docs.slack.dev/concepts/agent-design);
     [The New Stack, Aug 2026](https://thenewstack.io/slack-code-agent-channels/)).
  4. Only 21% of IT teams regularly assign incidents to one specific team
     ([Computer Weekly / Splunk, Jan 2026](https://www.computerweekly.com/news/366637587/Three-quarters-of-UK-IT-teams-beset-by-outages-due-to-missing-alerts)),
     and 44% of organizations had an outage tied to an ignored or suppressed
     alert ([NeuBird, Apr 2026](https://neubird.ai/blog/state-of-production-reliability-report)).
  5. Even AI agents sharing a Slack channel without an assigned owner show
     bystander-style failure (only 20% of requests completed cleanly once; 97% →
     45% first-turn action from 1 to 8 agents) until a single owner is named —
     [Anthropic (Dec 2026)](https://www.anthropic.com/research/multi-agent-governance).
- **Yardstick candidates:** 270 daily messages (117 emails + 153 Teams); 36% →
  12.5% reply collapse at 14 bystanders; Slack's 6-person `@channel` speed bump;
  Anthropic's 8-agent Slack channel going from 20% to 100% cleanly done once one
  owner is named.
- **Still missing:** Optional personal Slack/bot anecdote from Tiago if he wants
  to layer one in during review.
