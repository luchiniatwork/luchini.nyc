# Social Distribution Playbook

Operational guide for turning a `luchini.nyc` blog post into platform-native
posts for LinkedIn and X (with Threads turned off by default for now) that
still sound like the author — never like content marketing.

Read `voice-and-tone.md` first for the core persona. This playbook covers what
changes (and what must stay intact) when compressing an essay to social scale.

---

## The golden rule: standalone first, link second

A social post is **not** a press release, a trailer, or a summary of the blog
post. Someone who scrolls past the link should still walk away with a real
story, a concrete detail, or one sharp thought. The link is for readers who
want the full piece.

If the post makes no sense without clicking the URL, rewrite it.

---

## Translating the voice to short form

Keep everything that makes the blog sound like him:

- **Story or sharp claim first.** Drop straight into the scene, mistake, or
  surprising number — never announce that you wrote a blog post.
- **Practitioner-teacher stance.** Confident, warm, fallible. Admitting a
  mistake or quoting a specific moment beats abstract advice every time.
- **The long-short heartbeat.** One or two 2–7 word punch lines land even
  harder in a feed than in an essay.
- **Yardstick precision.** One concrete figure paired with a familiar
  comparison ("55% of workers", "Nike China down 30% while the market grew
  51%") gives a short post real weight.
- **Clean US mechanics with his constructions.** Same keep-vs-fix fingerprint
  as `sentence-and-rhythm.md`: keep grammatical formal connectives ("It comes
  as no surprise", "The fact is that..."), fix errors, use US number formats.
- **Dosage adjustment:** A full blog post gets 3–6 phrasebook moves; a social
  post gets **at most 1–2**. In 150 words, three signature phrases read like
  parody.

Never invent biographical facts, quotes, or statistics that are not in the
post, its `docs/research/` note, or supplied by the author.

---

## Anti-slop rules (what he never sounds like on social)

Reject any draft that contains:

- **Announcement openers:** "Excited to share my new blog post!", "New post
  alert!", "I just published an article on…", "Check out my latest essay…"
- **Bro-etry formatting:** every single sentence on its own line separated by
  blank lines for artificial drama. Use real short paragraphs (2–3 sentences),
  saving one-sentence paragraphs for actual punch lines.
- **Emoji decoration:** rocket ships, pointing-down fingers, emoji bullet
  lists, or "A thread 🧵👇". Plain text wins.
- **Hype & LinkedIn-speak:** "game-changer", "hot take", "unpopular opinion:",
  "read that again", "let that sink in", "10x", "in today's fast-paced world".
- **Engagement-bait closings:** "Agree? Disagree? Drop a comment below!",
  "Bookmark this!", "Repost to help your network!". Ask a real question or
  end on a clean aphorism.
- **Hashtag clouds:** None on X; 0–3 understated lowercase tags at most on
  LinkedIn (default: none); when Threads is enabled, at most one `topic_tag`
  (no inline `#hashtag` clutter).

---

## Platform playbooks

### LinkedIn

- **Target length:** 100–160 words (~600–1,000 characters; hard API cap is
  3,000 characters). Keep it to 3–4 short paragraphs — one sharp contrast or
  story and one punch line. Do not cram every section of the blog post into a
  wall of text.
- **The fold (~first 210 characters):** LinkedIn truncates after ~2–3 lines
  behind "...see more". Put the hook — an anecdote opener, a stark contrast,
  or a yardstick fact — in those first two lines. No throat-clearing.
- **Structure:**
  1. **Opening beat (1–2 sentences):** Scene, tension, or stark contrast.
  2. **Middle (1–2 short paragraphs):** The single sharpest story, yardstick,
     or twist from the post.
  3. **Close (1 move):** Either a crisp takeaway or one genuine question back
     to the reader. Never both.
- **Link placement (two supported modes):**
  - `first_comment` (**default**): Keep the main post URL-free to preserve
    feed reach and drop the URL in a first comment immediately after
    publishing (`LINKEDIN_CREATE_COMMENT_ON_POST`, e.g.
    `Full post: https://luchini.nyc/posts/<slug>`).
  - `inline` (optional): A clean final line in the main post after the
    takeaway — use only when explicitly requested.
- **Media:** Optional. Attach the post's `cover:` image if it adds value; do
  not attach stock imagery.

### X (Twitter)

- **Hard limit:** 280 characters per post. Any URL counts as **23 characters**
  via `t.co` regardless of its actual length. Always verify character counts
  before publishing.
- **Choose the format per post:**
  - **Single post + link reply (`format: single`, default):** One standalone,
    URL-free post delivering the sharpest contrast or takeaway, followed by a
    single short reply underneath with the link (`Full post:
    https://luchini.nyc/posts/<slug>`). Minimal ceremony, still avoids
    outbound-link throttling on Post 1.
  - **Short thread (`format: thread`, 3–5 posts — rare fallback):** Use only
    when there is genuinely too much going on in the post to fit a single
    standalone beat.
- **Fallback thread skeleton (when `format: thread`):**
  1. **Post 1 (Hook):** Must stand on its own if nobody clicks into the
     thread. No `1/5` prefix unless the list genuinely needs numbering; no
     "🧵👇". No URL in Post 1 (keeps the opener clean and avoids link-post
     throttling).
  2. **Posts 2 to N-1 (Beats):** One idea per post — the mistake, the
     mechanism, the concrete example, the yardstick figure.
  3. **Final post (Takeaway + link):** Land the moral or question, followed
     by `https://luchini.nyc/posts/<slug>`.
- **Formatting:** Short sentences, plain prose, zero hashtags.

### Threads (disabled by default)

> **Status:** Turned off by default for now — active social distribution starts
> with LinkedIn and X only. Do not draft or publish Threads copy unless
> explicitly requested. The guidelines below are kept for when Threads is
> turned back on.

- **Hard limit:** 500 UTF-8 bytes per post (be mindful of curly quotes or em
  dashes, which take 3 bytes each).
- **Register:** Slightly warmer and more conversational than LinkedIn — closer
  to talking to a friend across a table.
- **Choose the format per post:**
  - **Single post** (300–450 bytes) with `link_attachment` set to
    `https://luchini.nyc/posts/<slug>`.
  - **2–3 post chain** (`THREADS_CREATE_POST` + `THREADS_CREATE_REPLY`) when
    a story needs a beat before the punchline, attaching the link on the
    final post.
- **Topic tag:** Optional single `topic_tag` (1–50 chars, no periods or `&`,
  e.g. `software engineering`, `leadership`, `management`). Never stuff
  inline `#hashtags` into the body.

---

## Reposts (2007–2010 posts updated in 2026)

When distributing a republished post (`updated:` in frontmatter), the time
gap *is* the hook. Lead with the "I wrote this in 2009 — and here is what
happened since" contrast:

- Open with what the problem looked like then vs. now.
- Pair one vivid detail from the original post with one dated 2025–2026 fact
  from the updated section.
- Mention plainly that it's an updated piece from the archive — honesty fits
  his voice and earns trust.

---

## Two-wave cadence

A post shouldn't vanish after launch morning:

- **Wave 1 (Launch day):** Primary angle across enabled platforms (LinkedIn
  and X by default; Threads currently turned off).
  Publish *after* the post is live on `https://luchini.nyc/posts/<slug>`
  (scheduled posts go live at `00:00 UTC`; morning US Eastern, e.g. 09:00 ET,
  is a safe default).
- **Wave 2 (Optional, +7 to +14 days):** A distinct second angle from the
  *same* article — a different anecdote, a contrarian point buried in the
  middle, or one yardstick figure unpacked on its own. Draft it in the same
  `docs/social/YYYY-MM-DD-slug.md` file while the post is fresh so you can
  publish it later with zero extra writing.

---

## Worked example

Source post: *Disconnect urgency from importance* (`2009-10-09`, updated 2026).

**Rejected (generic social AI voice):**
> 🚀 Are you trapped in urgency culture?
>
> In today's fast-paced world, leaders face relentless notifications.
>
> Here are 3 key takeaways from my latest blog post:
> 1️⃣ Stop reacting to Slack
> 2️⃣ Use the Eisenhower matrix
> 3️⃣ Protect deep work
>
> Read the full article here 👇 [link]
> What's your #1 productivity tip? Drop it in the comments! #leadership #productivity #management

*Why it fails: announcement framing, bro-etry spacing, emoji bullets, summary
listicle, hashtag cloud, engagement-bait close, zero person in the room.*

**In his voice (LinkedIn draft):**
> In 2009, an urgent request arrived by being summoned to your boss's office.
> Today it arrives as a red badge: Slack, Teams, a phone that never stops.
>
> The factory of urgency has been industrialized.
>
> Back when I first wrote about separating urgency from importance, it felt
> like a personal time-management quirk. Seventeen years later, behavioral
> science gave it a name — the "mere urgency effect" — and confirmed what
> most of us feel by Wednesday afternoon: given a choice between a small,
> trivial task with a ticking clock and a bigger task that actually matters,
> we pick the ticking clock almost every time.
>
> I still fall for it myself. An unread badge feels like a debt; an important
> piece of architecture can always wait until tomorrow.
>
> Until tomorrow never comes.
>
> I dusted off that 2009 post and updated it with what changed (and what
> stubbornly didn't). Full piece:
> https://luchini.nyc/posts/disconnect-urgency-from-importance
>
> What is the last "urgent" thing you dropped everything for that you can't
> even remember a week later?

*Why it works: concrete then/now in the first two lines, coined phrase, real
evidence without hype, admitted fallibility, short punch lines, honest link,
one genuine closing question.*

---

## Pre-publish checklist

Voice:

- [ ] Reads as a standalone piece — never "I just published a new blog post"
- [ ] First two lines earn attention with a scene, contrast, or concrete fact
- [ ] Sounds like the author: first person, short paragraphs, at most 1–2
      phrasebook moves, zero anti-slop tropes
- [ ] Every claim, number, and personal detail is grounded in the post or
      research note (nothing invented)
- [ ] Single closing move (real question or clean takeaway, no bait)

Mechanics & safety:

- [ ] X posts are each ≤ 280 chars (URLs counted as 23 chars)
- [ ] LinkedIn post is ≤ 3,000 chars (target 100–160 words / ~600–1,000 chars;
      default `linkMode: first_comment`)
- [ ] *(When Threads is enabled)* Threads posts are each ≤ 500 UTF-8 bytes;
      `topic_tag` (if used) has no periods or `&`
- [ ] Target URL `https://luchini.nyc/posts/<slug>` is live (HTTP 200) before
      publishing
- [ ] Draft is explicitly approved by the author before any publish call
