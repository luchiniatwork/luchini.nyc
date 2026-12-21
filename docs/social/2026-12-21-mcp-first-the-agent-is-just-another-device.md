---
post: resources/templates/md/posts/2026-12-21-mcp-first-the-agent-is-just-another-device.md
url: https://luchini.nyc/posts/mcp-first-the-agent-is-just-another-device
targetDate: 2026-12-21
status: published
platforms:
  linkedin:
    enabled: true
    linkMode: first_comment
  x:
    enabled: true
    format: single
  threads:
    enabled: false
    format: single
    topicTag: ""
published:
  linkedin:
    id: "urn:li:share:7540757270863790080"
    commentId: "7540757319383678976"
    url: "https://www.linkedin.com/feed/update/urn:li:share:7540757270863790080"
    publishedAt: "2026-12-21T12:37:14Z"
  x:
    ids: ["2134991679480381539", "2134991682311430495"]
    url: "https://x.com/tiagoluchini/status/2134991679480381539"
    publishedAt: "2026-12-21T12:37:37Z"
  threads: null
  wave2: null
---

# Social: MCP-first: the agent is just another device

- **Angle (Wave 1):** Full functional coverage is a no-brainer, yet parity of capability is not a 1:1 mirror of your UI or REST API — why bragging about 100+ tools and reusing abstract API entities hurts models, and how treating the AI agent as another device (one with its own "mind" and opinions) leads to "MCP-first."
- **Angle (Wave 2, optional):** The dogfooding forcing function ("rewrite the dashboard using only the MCP"), paired with how modern teams actually escape 1:1 tool dumps — progressive discovery via Agent Skills, chaining via Code Mode, and deep-link human confirmations for destructive actions.

## LinkedIn

"Your MCP should be able to do everything your dashboard can."

To me, that is a no-brainer. Yet parity of capability is not a 1:1 mirror of your UI or REST API. Some players in our industry launch MCPs bragging about 100-plus tools, even after Anthropic measured 58 tools eating roughly 55,000 tokens before anyone types "hello" — about the length of The Great Gatsby.

We hit the flip side ourselves on semantic navigation. Our systems reuse abstract processing units across domains — case, plaintiff, document, and more. That works fine for an internal API, yet models burned extra cycles decoding those abstractions until we gave our MCP semantically explicit interfaces.

Desktop, Mobile, iPad, Watch — now add "AI Agent," except this device has its own "mind" and opinions.

When your team specs the next feature, are you bolting an agent on later — or building MCP-first?

### LinkedIn first comment

Full post: https://luchini.nyc/posts/mcp-first-the-agent-is-just-another-device

## X

### Post 1

"Your MCP should be able to do everything your dashboard can."

No-brainer on coverage — wrong as a 1:1 API mirror.

Desktop, Mobile, iPad, Watch: now add "AI Agent," except this device has its own "mind" and opinions.

The winners won't ship 200 tools. They'll build MCP-first.

### Post 2

Full post: https://luchini.nyc/posts/mcp-first-the-agent-is-just-another-device

## Wave 2 (optional, +7 to +14 days)

### LinkedIn (Wave 2)

In an architecture conversation recently, an engineer on my team floated an idea that sounded crazy for two seconds and brilliant the second after: rewrite the dashboard using only the MCP.

You do not need to rebuild your frontend to steal that forcing function. Run one real workflow end-to-end through your MCP without touching the browser, and every awkward abstraction jumps out immediately.

That pressure is why the tool layer is evolving fast — lean MCPs for live access, Agent Skills for progressive discovery (~100 tokens at startup), Code Mode for chaining calls in a sandbox without bouncing 10,000-row payloads through the model, and deep links back to a confirmation screen when a human should click the red button.

Constraint was the gift behind "mobile-first." The same discipline is how we get to "MCP-first."

#### LinkedIn first comment (Wave 2)

Full piece: https://luchini.nyc/posts/mcp-first-the-agent-is-just-another-device

### X (Wave 2)

#### Post 1

An engineer on my team floated an idea that sounded crazy for two seconds and brilliant the next: rewrite the dashboard using only the MCP.

Run one workflow without the browser. Wherever the agent chains nine calls and guesses parameters, you found an MCP-design bug.

#### Post 2

Full piece: https://luchini.nyc/posts/mcp-first-the-agent-is-just-another-device

## Publish log

- 2026-12-21T12:37:14Z — Wave 1 LinkedIn post published: `urn:li:share:7540757270863790080` (https://www.linkedin.com/feed/update/urn:li:share:7540757270863790080); first comment `7540757319383678976` added at 2026-12-21T12:37:25Z.
- 2026-12-21T12:37:37Z — Wave 1 X post published: `2134991679480381539` (https://x.com/tiagoluchini/status/2134991679480381539); link reply `2134991682311430495` posted at 2026-12-21T12:37:38Z (https://x.com/tiagoluchini/status/2134991682311430495).
- Threads: skipped (`threads.enabled: false`).
