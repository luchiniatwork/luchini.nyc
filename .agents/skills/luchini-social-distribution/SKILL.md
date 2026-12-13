---
name: luchini-social-distribution
description: Draft, review, and publish social posts (LinkedIn and X; Threads currently disabled by default) for luchini.nyc blog posts in the author's voice via Composio MCP. Use when turning a finished, scheduled, or republished blog post into social copy, revising drafts in docs/social/, or publishing approved social posts to LinkedIn or X (and Threads only when explicitly enabled).
---

# Luchini social distribution

Companion skill to `luchini-writing-research` (fact base) and
`luchini-writing-style` (blog voice and drafting). This skill owns taking a
finished `luchini.nyc` post and turning it into platform-native social posts
for LinkedIn and X (Threads is currently disabled by default) — then
publishing approved drafts through the Composio MCP server.

## When this applies

- Drafting social copy for a finished, scheduled, or republished post in
  `resources/templates/md/posts/`
- Editing or polishing social drafts in `docs/social/`
- Drafting a Wave 2 follow-up angle (+7 to +14 days) for an already-published
  post
- Publishing an approved social draft to LinkedIn and/or X via Composio (and
  Threads only when explicitly enabled)

Do NOT rewrite the blog post itself under this skill — hand edits back to
`luchini-writing-style`. And never invent biographical facts, statistics, or
quotes: every detail must come from the post, its `docs/research/` note, or
the author.

## Hard safety rules (non-negotiable)

1. **Approval gate:** Drafting *always* writes `status: draft` and stops for
   author review. Never call any Composio publish tool unless the file is
   `status: approved` (or the author explicitly approves the exact final text
   in the current turn) **and** explicitly asks to publish.
2. **Live URL gate:** Before publishing to *any* platform, verify that
   `https://luchini.nyc/posts/<slug>` returns **HTTP 200** (e.g., via
   `curl -sSI` or `fetch_content`). Never share a 404 — remember that
   scheduled future-dated posts stay 404 in production until `00:00 UTC` on
   their date.
3. **Idempotency gate:** Before calling a platform publish tool, inspect the
   frontmatter `published:` block in `docs/social/YYYY-MM-DD-slug.md`. Skip
   any platform that already has a recorded post ID/URL unless the author
   explicitly asks to publish a separate wave (e.g., `wave2`).
4. **Fail-loud on partial runs:** If a thread or multi-platform publish fails
   midway, immediately record what succeeded in `published:` (setting
   `status: partial`), stop, and report the exact failure — never blindly
   retry from Post 1 and create duplicates.
5. **Auth transparency:** LinkedIn OAuth tokens (and Threads, when enabled)
   expire every ~60 days. If a Composio toolkit is disconnected or expired,
   call `COMPOSIO_MANAGE_CONNECTIONS` (`action: "add"`) and return the
   formatted auth link to the author. Never fabricate success.

## Where social drafts live

Durable files in `docs/social/`, one file per blog post, named after the post
file: `docs/social/YYYY-MM-DD-slug.md`. See `docs/social/README.md` for the
canonical YAML frontmatter and section template.

## Reference documents

Read before drafting (paths relative to the repository root):

- `docs/writing-style/social-playbook.md` — **primary guide**: standalone
  rule, voice compression, anti-slop ban list, platform specs, repost angle,
  worked example, and pre-publish checklist.
- `docs/social/README.md` — lifecycle states, draft template, and publish-log
  format.
- `docs/writing-style/voice-and-tone.md` and `docs/writing-style/phrasebook.md`
  — consult when tuning voice or picking 1–2 signature moves (never more on
  social).

## Workflow 1 — Drafting social posts

1. **Read the source material.** Read the target post in
   `resources/templates/md/posts/YYYY-MM-DD-slug.md` in full, plus its paired
   research note in `docs/research/YYYY-MM-DD-slug.md` if one exists. Note
   the slug, `date`, `updated` (if repost), `cover` (if present), and `draft`
   state.
2. **Read `docs/writing-style/social-playbook.md`.**
3. **Pick two angles:**
   - **Wave 1 (Launch):** The strongest standalone story, contrast, or
     yardstick detail. For republished posts (`updated:`), lead with the
     "written in YYYY, updated in 2026" contrast.
   - **Wave 2 (Optional, +7 to +14 days):** A distinct second angle from the
     same post (a secondary anecdote, contrarian counterpoint, or concrete
     data point).
4. **Draft all enabled platforms** into `docs/social/YYYY-MM-DD-slug.md`
   using the template in `docs/social/README.md`, with `status: draft`:
   - **LinkedIn:** 100–160 words (~600–1,000 chars, max 3,000) — 3–4 short
     paragraphs, one sharp contrast or story, one punch line (do not cram
     every beat of the essay into the feed). Strong hook in the first ~210
     chars (before "...see more"). Single closing move. Default `linkMode` is
     `first_comment` (keep the main post URL-free and place the link in
     `### LinkedIn first comment`; use `inline` only when requested).
   - **X:** Default to `format: single` — one standalone, URL-free post
     followed by one short reply underneath with the link (`Full post:
     https://luchini.nyc/posts/<slug>`). Reserve a longer thread (3–5 posts,
     `format: thread`) strictly as a fallback in the rare case when a post
     genuinely has too much going on for a single standalone beat.
   - **Threads (disabled by default):** Leave `platforms.threads.enabled: false`
     and omit Threads copy unless the author explicitly asks to enable Threads.
     When explicitly enabled: single conversational post with `link_attachment`,
     or a 2–3 post chain with link on the final post, plus optional single
     `topicTag` (no periods or `&`).
5. **Verify hard length limits mechanically** (do not eyeball):
   - Every X post: **≤ 280 characters** (counting any `https://...` URL as
     **23 characters** via `t.co`).
   - LinkedIn commentary: **≤ 3,000 characters**.
   - Every Threads post (when enabled): **≤ 500 UTF-8 bytes**
     (`Buffer.byteLength(text, "utf8")`).
6. **Run the anti-slop & voice checklist** from
   `docs/writing-style/social-playbook.md` (no announcement openers, no
   bro-etry, no emoji bullets/🧵👇, no hashtag clouds, no engagement bait).
7. **Present the draft** to the author with character/byte counts and ask for
   edits or approval. Do not publish yet.

## Workflow 2 — Publishing via Composio MCP

Run only when the author explicitly asks to publish an approved draft (Wave 1
or Wave 2, all platforms or a subset).

### Step 1: Pre-flight checks

1. Read `docs/social/YYYY-MM-DD-slug.md` and confirm:
   - Approval is explicit (`status: approved`, or explicit author sign-off in
     this turn — flip `status: approved` before publishing).
   - Which enabled platforms (`platforms.<platform>.enabled: true`) are still
     unpublished (`published.<platform>` is `null`, or
     `published.wave2.<platform>` for Wave 2). Skip any platform with
     `enabled: false` (including `threads` by default) unless the author
     explicitly asks to enable and publish it.
   - Character/byte limits pass for every post about to be sent.
2. Check that `https://luchini.nyc/posts/<slug>` returns HTTP 200:
   ```bash
   curl -sSI -o /dev/null -w "%{http_code}\n" "https://luchini.nyc/posts/<slug>"
   ```
   If it does not return `200`, **stop** and tell the author (likely still
   `draft: true`, not promoted to `prod`, or future-dated and not yet live).

### Step 2: Check Composio connections and live schemas

1. Start a Composio session via `COMPOSIO_SEARCH_TOOLS` (with
   `session: { generate_id: true }`) for only the platforms being published,
   or check active accounts via `COMPOSIO_MANAGE_CONNECTIONS`
   (`action: "list"`) for toolkits `linkedin` and `twitter` (only include
   `threads` when explicitly enabled).
2. If any required toolkit has no active connection, call
   `COMPOSIO_MANAGE_CONNECTIONS` (`action: "add"`) for the missing toolkit(s)
   and present the markdown OAuth link(s) to the author. Wait until the
   author confirms and `action: "list"` shows active before publishing.
3. Always load the current input schemas with `COMPOSIO_GET_TOOL_SCHEMAS`
   before calling `COMPOSIO_MULTI_EXECUTE_TOOL` so arguments strictly match
   the live schema.

### Step 3: Publish per platform

Execute only the requested, unpublished platforms:

- **LinkedIn (`linkedin`):**
  1. Call `LINKEDIN_GET_MY_INFO` to retrieve the authenticated member ID and
     build the author URN (`urn:li:person:<id>`).
  2. Call `LINKEDIN_CREATE_LINKED_IN_POST` with `author`, `commentary`,
     `visibility: "PUBLIC"`, and `lifecycleState: "PUBLISHED"` (or
     `LINKEDIN_CREATE_ARTICLE_OR_URL_SHARE` if a native URL share card is
     requested; attach `images` if using a cover image).
  3. If `linkMode: first_comment`: call `LINKEDIN_CREATE_COMMENT_ON_POST`
     with `actor` = author URN, `object` = returned post URN, `target_urn` =
     returned post URN, and `message: { text: "<first comment text>" }`.

- **X (`twitter`):**
  1. Publish Post 1 via `TWITTER_CREATION_OF_A_POST` with `text`. Capture
     the returned tweet ID (`id_1`).
  2. For each subsequent post `k` in a thread, call
     `TWITTER_CREATION_OF_A_POST` **sequentially** with `text` and
     `reply_in_reply_to_tweet_id: id_{k-1}`.
  3. If post `k` fails, immediately save `ids: [id_1, ..., id_{k-1}]` in
     `docs/social/YYYY-MM-DD-slug.md` (`status: partial`) and stop so the
     remaining posts can be resumed without duplicating earlier ones.

- **Threads (`threads` — disabled by default; run only when `platforms.threads.enabled: true` and explicitly requested):**
  1. Publish Post 1 via `THREADS_CREATE_POST` with `media_type: "TEXT"`,
     `user_id: "me"`, `text`, optional `topic_tag` (when non-empty), and
     `link_attachment` (for single-post format; omit on Post 1 if chaining).
     For an image post, use `media_type: "IMAGE"` with a public `image_url`
     and `alt_text`.
  2. For a multi-post chain, call `THREADS_CREATE_REPLY` **sequentially**
     with `media_type: "TEXT"`, `user_id: "me"`, `reply_to_id` = previous
     post ID, `reply_source: "owned"`, `text`, and `link_attachment` on the
     final post.

### Step 4: Record results and report

1. Update `docs/social/YYYY-MM-DD-slug.md` immediately:
   - Populate `published.<platform>` with `id` / `ids`, `url`, and UTC
     `publishedAt`.
   - Set `status: published` if all enabled Wave 1 platforms are recorded, or
     `status: partial` if any enabled platform remains unpublished or failed.
   - Append a one-line entry per published platform under `## Publish log`.
2. Report the live links (and any failures or partial state) cleanly to the
   author.

## Companion skills

- **Pre-writing research:** `luchini-writing-research`
  (`../luchini-writing-research/SKILL.md`) — notes in `docs/research/`.
- **Blog drafting & voice:** `luchini-writing-style`
  (`../luchini-writing-style/SKILL.md`) — posts in
  `resources/templates/md/posts/`.
