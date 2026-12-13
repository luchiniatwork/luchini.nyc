# Social Distribution Drafts

Social posts for `luchini.nyc` articles: one file per blog post, named after
the post file (`YYYY-MM-DD-slug.md`) so the blog post in
`resources/templates/md/posts/`, its research note in `docs/research/`, and
its social drafts here stay paired 1:1.

These files are created and published through the `luchini-social-distribution`
skill (`../../.agents/skills/luchini-social-distribution/`), following the
voice and platform rules in `../writing-style/social-playbook.md`.

## Lifecycle

Each file carries a YAML frontmatter block tracking approval and delivery:

- `draft` — freshly drafted; never publish in this state.
- `approved` — reviewed and approved by the author; ready to publish once the
  target blog post URL returns HTTP 200.
- `partial` — at least one platform published, others still pending or failed.
  Inspect the `published` block before retrying; already-published platforms
  are skipped automatically.
- `published` — all enabled Wave 1 platforms have been posted and recorded.

## File template

Active platforms default to **LinkedIn** and **X**. **Threads** is kept turned
off by default (`enabled: false`) — omit Threads draft sections unless
explicitly enabled for a post.

Use this template for every new file in `docs/social/YYYY-MM-DD-slug.md`:

```markdown
---
post: resources/templates/md/posts/YYYY-MM-DD-slug.md
url: https://luchini.nyc/posts/slug
targetDate: YYYY-MM-DD
status: draft # draft | approved | partial | published
platforms:
  linkedin:
    enabled: true
    linkMode: first_comment # first_comment (default) | inline
  x:
    enabled: true
    format: single # single (default: standalone post + link reply) | thread (rare fallback)
  threads:
    enabled: false # disabled by default for now
    format: single # single | chain
    topicTag: "" # optional, 1-50 chars, no periods or &
published:
  linkedin: null
  x: null
  threads: null
  wave2: null
---

# Social: <Post Title>

- **Angle (Wave 1):** <1-sentence summary of the hook and lesson>
- **Angle (Wave 2, optional):** <distinct second angle for +7 to +14 days>

## LinkedIn

<100-160 words, 3-4 short paragraphs, standalone story/contrast, URL-free when linkMode is first_comment>

### LinkedIn first comment

Full post: https://luchini.nyc/posts/slug

## X

### Post 1

<Standalone hook/takeaway <= 280 chars; no URL>

### Post 2

Full post: https://luchini.nyc/posts/slug

<!-- Fallback only when format: thread (rare): expand Posts 1..N-1 with beats and put the URL in Post N -->
<!-- Threads is disabled by default; add a ## Threads section only when platforms.threads.enabled is true -->

## Wave 2 (optional, +7 to +14 days)

### LinkedIn (Wave 2)

<100-160 words; second angle from the same post>

#### LinkedIn first comment (Wave 2)

Full piece: https://luchini.nyc/posts/slug

### X (Wave 2)

#### Post 1

<Single standalone post <= 280 chars; no URL>

#### Post 2

Full piece: https://luchini.nyc/posts/slug

<!-- Add ### Threads (Wave 2) only when platforms.threads.enabled is true -->

## Publish log

<!-- Populated automatically when published via Composio -->
- Not yet published.
```

## Recording published posts

When a platform publishes via Composio, record its result in both frontmatter
(`published.<platform>`) and `## Publish log`, for example:

```yaml
published:
  linkedin:
    id: "urn:li:share:7123456789012345678"
    url: "https://www.linkedin.com/feed/update/urn:li:share:7123456789012345678"
    publishedAt: "2026-10-05T13:00:00Z"
  x:
    ids: ["1900000000000000001", "1900000000000000002", "1900000000000000003"]
    url: "https://x.com/i/web/status/1900000000000000001"
    publishedAt: "2026-10-05T13:01:12Z"
  threads: null # when enabled: { ids: [...], url: "https://www.threads.net/t/...", publishedAt: "..." }
```

Keeping IDs in git makes retries safe and gives a permanent distribution
history alongside each post.
