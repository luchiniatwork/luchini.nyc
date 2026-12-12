# Research: Imagination

- Planned post: `2007-08-03-imagination`
- Archetype guess: Personal essay
- Status: ready to draft
- Started: 2026-12-11

## Research questions

1. What is NetHack's actual release history and current status in 2026, and is `https://www.nethack.org/` live?
2. Do both local images (`2007-08-03-imagination/icon_quake_big.jpg` and `2007-08-03-imagination/gnomishbig.gif`) exist, render cleanly, and match the blog's asset routing?
3. What does primary peer-reviewed research (2024–2026) say about cognitive offloading, creative homogenization, generative media, algorithmic feeds, and reading for pleasure?
4. What concrete, verifiable evidence supports the ironic 2026 resurgence of text-first interfaces — both in games (NetHack, Dwarf Fortress, Caves of Qud) and in software engineering (terminal-first coding agents)?

## Findings

### NetHack history, current status, and original link

- **Original link verified & upgraded to HTTPS:** `https://www.nethack.org/` (fetched 2026-12-11) is live and actively maintained by the NetHack DevTeam.
- **Origin & age:** Per the official [Guidebook for NetHack 5.0](https://www.nethack.org/v500/Guidebook.html) (June 23, 2026), NetHack descends from Berkeley UNIX *Rogue* (Toy & Arnold) and Jay Fenlason's *Hack* (rewritten and posted to Usenet by Andries Brouwer in 1985). Mike Stephenson merged the MS-DOS and Atari ST forks and released NetHack in **1987** (first release July 1987; Guidebook explicitly documents version 1.4 in 1987).
  - In August 2007, NetHack was already **20 years old** — so the original draft's "more than 15 years" was strictly true if slightly understated.
  - In December 2026, NetHack is **39 years old** — approaching its 40th anniversary.
- **2026 major release:** On **May 2, 2026**, the NetHack DevTeam released [NetHack 5.0.0](https://www.nethack.org/v500/release.html) with **over 3,100 fixes and changes**, C99 compliance, Lua-based dungeon/level definitions, and official binaries for Windows, **MS-DOS**, and **Amiga** (updated through June 9, 2026 per [nethack.org](https://www.nethack.org/)).
- **FAQ gem:** On [nethack.org/common/info.html](https://www.nethack.org/common/info.html), under "Things we are NOT doing", the DevTeam still answers *"Hey, how about a first-person shooter version (like Doom)?"* with *"Sorry, that would be a very different game, and we like working on this one."*
- **Minor detail note on `'F'`:** In NetHack's ASCII map, `'F'` actually denotes fungi and molds (lichens, shriekers, violet fungi), not a giant dog-faced beast — the draft says "probably represented by a single character like 'F'", which is phrased playfully and hypothetically, so it is not a factual error worth disturbing.

### Local images verification

- Both local assets exist under `resources/templates/md/posts/2007-08-03-imagination/` and were visually inspected (2026-12-11):
  - `icon_quake_big.jpg` — valid progressive JPEG, 1300×768, 218 KB. Screenshot from *Quake 4* (2005; shows Viper Squad: Medic Hayes, Cpl. Mahler, Tech Li in 3D first-person perspective).
  - `gnomishbig.gif` — valid GIF89a, 952×484, 11 KB. Classic NetHack ASCII/line-drawing screenshot in the Gnomish Mines (`Dlvl:3`, prompt `"Really attack the dwarf? [yn] (n)"`, character `"Narf the Aborigine"`).
- Routing confirmed in `index.ts`: `postAssetMatch` serves `/posts/<YYYY-MM-DD-slug>/<file>` directly from `./resources/templates/md/posts/`, so relative paths `2007-08-03-imagination/icon_quake_big.jpg` and `2007-08-03-imagination/gnomishbig.gif` resolve cleanly on `/posts/imagination`.

### Reading decline, algorithmic feeds, and photorealistic AI media (2025–2026)

- **Reading for pleasure fell >40% in 20 years:** A University of Florida and University College London study published in *iScience* (Aug 2025; Bone, Bu, Sonke, & Fancourt, DOI `10.1016/j.isci.2025.113288`) analyzed **over 236,000 Americans** in the American Time Use Survey (2003–2023). The share reading for pleasure on an average day dropped from **28% in 2004 to 16% in 2023** — a decline of more than 40%, or roughly 3% per year, even counting e-books, audiobooks, magazines, and newspapers — [UCL News](https://www.ucl.ac.uk/news/2025/aug/proportion-americans-reading-pleasure-fell-40-over-20-years) (Aug 20, 2025) and [UF News](https://news.ufl.edu/2025/08/reading-for-pleasure-study/) (Aug 21, 2025). Note: the direct Cell/iScience page entered a redirect loop for automated fetchers, so both university press releases (authored with direct quotes from the lead and senior authors) were fetched and verified.
- **Algorithmic video feeds:** In Pew Research Center's survey of **1,458 U.S. teens** (ages 13–17), published December 9, 2025 — [Teens, Social Media and AI Chatbots 2025](https://www.pewresearch.org/internet/2025/12/09/teens-social-media-and-ai-chatbots-2025/) — roughly three-quarters visit YouTube daily, 61% visit TikTok daily, and **36% say they are on at least one major social platform "almost constantly"** (including ~1 in 5 on TikTok and ~1 in 5 on YouTube). Meanwhile, **64%** of teens report using AI chatbots, with roughly three in ten using them daily.
- **Photorealistic AI video with synchronized audio:** In May 2025, Google DeepMind introduced [Veo 3 and Imagen 4](https://blog.google/innovation-and-ai/products/generative-media-models-io-2025/) (May 20, 2025), generating photorealistic video clips complete with synchronized ambient noise, sound effects, and character dialogue straight from a short text prompt. (Note for accuracy: OpenAI also launched Sora 2 in Sept 2025, then discontinued the consumer Sora product on April 26, 2026 — do not reference Sora as currently active.)

### Cognitive offloading and creative homogenization (peer-reviewed primary studies)

- **Individual polish vs. collective sameness:** In a preregistered experiment published in *Science Advances* (July 12, 2024), Anil R. Doshi and Oliver P. Hauser studied **293 writers** producing short stories with or without LLM ideas — [Science Advances](https://www.science.org/doi/10.1126/sciadv.adn5290). Access to five AI ideas raised individual story novelty by **8.1%** (and up to 10.7% for less-creative writers), *but* made stories significantly more similar to one another (**10.7%** and **8.9%** of the human-only range for one and five AI ideas, respectively) because writers anchored on the AI's suggestions.
- **Confirmed across studies (2026 meta-analysis):** A systematic review and three-level meta-analysis published in *Behaviour & Information Technology* (Aug 31, 2026; Alwin de Rooij & Michael Mose Biskjaer) pooled **19 empirical studies (61 effect sizes)** on human–AI co-creation — [Taylor & Francis](https://www.tandfonline.com/doi/full/10.1080/0144929X.2026.2726451) — confirming a statistically significant homogenization effect (reduced diversity of meanings across users) that can persist beyond a single session.
- **Brainstorming diversity:** Meincke et al. (*Nature Human Behaviour*, May 14, 2025) — [Nature Human Behaviour](https://www.nature.com/articles/s41562-025-02173-x) — similarly showed that ChatGPT-assisted brainstorming raises average single-idea scores while shrinking the diversity of the overall idea pool.
- **Cognitive offloading and reduced mental effort:**
  - **Microsoft Research & CMU (CHI '25):** Hao-Ping (Hank) Lee et al. surveyed **319 knowledge workers** across **936 real work tasks** — [Microsoft Research](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/) (DOI `10.1145/3706598.3713778`). Higher confidence in generative AI predicted **less critical thinking** and lower cognitive effort, shifting human work from generating to verifying.
  - **Gerlich (*Societies*, Jan 3, 2025):** Mixed-methods study of **666 participants** — [MDPI Societies](https://www.mdpi.com/2075-4698/15/1/6) — found a strong positive correlation (`r = +0.72`) between frequent AI tool use and cognitive offloading, mediating lower critical-thinking scores. (Caveat: observational/correlational design; Table 4 corrected Sept 2025.)
  - **MIT Media Lab EEG preprint (Kosmyna et al., arXiv June 2025 / v2 Dec 2025):** [arXiv:2506.08872](https://arxiv.org/abs/2506.08872) studied 54 participants (18 in session 4) writing essays and coined **"cognitive debt"**: LLM users showed the weakest EEG connectivity, lowest sense of ownership, and struggled to quote their own work. (Caveat: preprint, small sample size — treat cautiously or omit in favor of peer-reviewed papers.)

### The ironic 2026 resurgence of text-first interfaces

- **Dwarf Fortress (ASCII & text-simulation giant):** Created by brothers Tarn and Zach Adams (Bay 12 Games) in **2006** using pure ASCII graphics, purposefully forgoing 3D realism to simulate deep worlds with over 200 rocks and minerals and multi-level civilizations — acquired into the **Museum of Modern Art's (MoMA) permanent collection** in 2012 ([MoMA](https://www.moma.org/collection/works/164920)). After launching a commercial Steam edition in December 2022 (while still offering classic ASCII mode), it crossed **1 million copies sold on Steam** by April 2025 ([Game Developer](https://www.gamedeveloper.com/business/dwarf-fortress-has-topped-1-million-sales-on-steam), citing publisher Kitfox Games).
- **Caves of Qud wins the 2025 Hugo Award:** In August 2025, the deeply simulated, text-heavy retro roguelike *Caves of Qud* (Freehold Games / Kitfox Games) won the **2025 Hugo Award for Best Game or Interactive Work** — beating major big-budget titles including *Dragon Age: The Veilguard* and *The Legend of Zelda: Echoes of Wisdom* ([The Hugo Awards](https://www.thehugoawards.org/hugo-history/2025-hugo-awards/)).
- **Terminal-first coding agents in 2025–2026:** After four decades of graphical interfaces, the leading edge of software engineering in 2025–2026 walked straight back into a plain black terminal window.
  - Anthropic launched **Claude Code** on February 24, 2025 as a command-line agent that delegates engineering tasks directly from the terminal ([Anthropic](https://www.anthropic.com/news/claude-3-7-sonnet)). OpenAI followed with its open-source terminal coding agent **Codex CLI** ([github.com/openai/codex](https://github.com/openai/codex)).
  - In the **2026 Stack Overflow Developer Survey** (>30,000 respondents, published October 2026), coding assistants and agents became the #1 AI use case (66%, ahead of general chatbots at 63%), with **Claude Code leading at 66%** among coding-agent users ahead of GitHub Copilot at 59% ([Stack Overflow 2026 AI](https://survey.stackoverflow.co/2026/ai), [Stack Overflow Blog](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here)).
  - Bonus irony from the same Stack Overflow 2026 survey: developers rate AI useful/very useful for technical tasks like implementation and debugging (70%+), while human communication and design lag sharply behind in what Stack Overflow itself calls **"slop" territory** (35% and 49%).

## Yardstick candidates

- **NetHack lifespan:** Launched in 1987 and still shipping **NetHack 5.0.0** in May 2026 (with 3,100+ changes and fresh **MS-DOS and Amiga** binaries) — a 39-year-old black-screen ASCII game outliving almost every 3D graphics engine ever built to replace it — [NetHack 5.0.0 Release Notes](https://www.nethack.org/v500/release.html).
- **Reading decline:** Daily reading for pleasure in the U.S. fell from **28% (2004) to 16% (2023)** across 236,000+ Americans — from nearly one in three people to roughly one in six in a single generation — [UCL News](https://www.ucl.ac.uk/news/2025/aug/proportion-americans-reading-pleasure-fell-40-over-20-years).
- **Dwarf Fortress vs. AAA graphics:** A two-brother ASCII world simulator acquired by **MoMA** and selling **1 million copies on Steam** (hitting its two-month forecast of 160,000 copies in its first **24 hours**) — [MoMA](https://www.moma.org/collection/works/164920), [Game Developer](https://www.gamedeveloper.com/business/dwarf-fortress-has-topped-1-million-sales-on-steam).
- **Stack Overflow 2026:** After 40 years of GUIs, **Claude Code** (born as a command-line tool in a black terminal window) led coding agents at **66%** among agent users — [Stack Overflow 2026 AI](https://survey.stackoverflow.co/2026/ai).

## Disagreements and caveats

- **Cognitive offloading is not a simple doom story:** While Gerlich (2025) and Lee et al. (CHI 2025) document reduced cognitive effort and critical thinking when users over-rely on AI, a 2026 meta-analysis by Wang, Guo & Gong (*Smart Learning Environments*) noted competing pathways where AI can boost motivation even while dependence harms critical thinking; and Doshi & Hauser (2024) found AI *raised* individual story ratings even as it *compressed* collective originality. The accurate, honest thesis is not "AI destroys all brains" — it is that **outsourcing the imagining produces slicker averages and narrower worlds** (the exact same trade-off Tiago noticed in 2007 between pre-rendered 3D monsters and a single letter on a black screen).
- **Stack Overflow 2026 nuance:** The 66% figure for Claude Code is among coding-agent users and reflects adoption of Claude Code across surfaces (it later added an IDE extension alongside the CLI), so frame it accurately as a tool born in the terminal rather than claiming 66% of all developers only use a CLI.
- **MIT Media Lab EEG study:** Still an arXiv preprint (`2506.08872`) with small sample size (`n=54`, `18` in session 4); better to lean on the peer-reviewed *Science Advances* (2024), *iScience* (2025), CHI '25 (2025), and *Behaviour & Information Technology* (2026) studies in the post.

## Personal-evidence asks for the author

- **The childhood horror book:** The 2007 original mentions "my first horror book a long time ago" without naming it. Fine to leave unnamed (preserves original prose), unless Tiago wants to mention what book it was or keep it mysterious.
- **Did Tiago ever escape that bear trap / finish NetHack?** The playful NetHack dungeon sign-off at the end of the 2007 original is a gem — confirm whether to keep the NetHack sign-off as the final closing beat of the original section (followed by the 2026 update) or relocate/echo it at the very end. (See editorial note in handoff.)
- **Personal 2026 terminal/coding-agent habit:** Because Tiago uses terminal coding tools in his own work, he may want to add a one-line personal detail in the 2026 section (e.g. staring into a black terminal window all day again in 2026) — kept generic ("many of us spend our workdays...") so no unverified biographical fact is invented.

## Open questions

- None blocking. All cited URLs fetched and verified live on 2026-12-11.

## Handoff summary (fill last)

- **Thesis the evidence supports:** In 2007, Tiago worried that photorealistic 3D graphics and constant sensory inputs were doing our imagining for us while a black-screen text game called NetHack kept imagination alive. Nineteen years later, the stakes escalated dramatically: daily reading for pleasure dropped over 40%, algorithmic video feeds and text-to-video AI models can now render entire realities (sound included) on demand, and peer-reviewed studies show that outsourcing creation to AI yields slicker averages at the cost of collective originality and cognitive effort. Yet — in a twist nobody in 2007 would have bet on — text refused to die: NetHack shipped version 5.0.0 in May 2026 (at 39 years old, with fresh Amiga and MS-DOS binaries), *Dwarf Fortress* crossed a million sales on Steam, *Caves of Qud* won the 2025 Hugo Award, and the cutting edge of software engineering walked right back into a plain black terminal window.
- **Best facts (3–5, with links):**
  1. NetHack (born 1987) shipped [version 5.0.0](https://www.nethack.org/v500/release.html) on May 2, 2026 — 39 years on, over 3,100 changes, with binaries for Windows, MS-DOS, and Amiga.
  2. Daily reading for pleasure in the U.S. fell by over 40% from 2004 to 2023 (28% → 16%, across 236,000+ Americans in *iScience*) — [UCL News](https://www.ucl.ac.uk/news/2025/aug/proportion-americans-reading-pleasure-fell-40-over-20-years).
  3. Generative AI boosts individual polish while compressing collective originality: [Doshi & Hauser, *Science Advances* 2024](https://www.science.org/doi/10.1126/sciadv.adn5290) and [de Rooij & Biskjaer, 2026 meta-analysis](https://www.tandfonline.com/doi/full/10.1080/0144929X.2026.2726451) (19 studies, 61 effect sizes); higher confidence in AI also lowers critical thinking effort in [Lee et al., Microsoft Research CHI '25](https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/).
  4. Text-first worlds thriving: [Dwarf Fortress](https://www.moma.org/collection/works/164920) (MoMA permanent collection, [1M+ Steam sales](https://www.gamedeveloper.com/business/dwarf-fortress-has-topped-1-million-sales-on-steam)) and *Caves of Qud* winning the [2025 Hugo Award](https://www.thehugoawards.org/hugo-history/2025-hugo-awards/).
  5. Text-first work returning to the black screen: [Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet) (launched in the terminal, leading coding agents at 66% in the [2026 Stack Overflow Developer Survey](https://survey.stackoverflow.co/2026/ai)) and [OpenAI Codex CLI](https://github.com/openai/codex).
- **Yardstick candidates:** NetHack's 39-year lifespan + Amiga/MS-DOS binaries in 2026; U.S. reading falling from nearly 1 in 3 to 1 in 6; Dwarf Fortress hitting its 2-month forecast in 24 hours; terminal-born Claude Code leading at 66%.
- **Still missing:** Optional author confirmation on whether to keep the NetHack bear-trap/sign-off paragraph at the end of the 2007 body or close the entire updated post with a callback to it.
