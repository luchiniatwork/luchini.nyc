# Research: Pave the Road, or Graduate the Rogue Tool

- Planned post: `2027-02-08-pave-the-road-or-graduate-the-rogue-tool` (companion Part 2 split from `2026-12-28-celebrate-but-capture`, targeted for 6 weeks later — Monday, 2027-02-08; NextView Panel Series)
- Archetype guess: **Lesson / Argument** (stakes → proactive paved-road guardrails → reactive rogue-tool-to-MCP graduation → synthesis & exit question)
- Status: draft created (`resources/templates/md/posts/2027-02-08-pave-the-road-or-graduate-the-rogue-tool.md`, `draft: true`)
- Started: 2026-12-28 (split from `docs/research/2026-12-28-celebrate-but-capture.md`)

## Research questions

1. **Shadow AI & sensitive-data breach economics:** What is the real-world unit cost of ungoverned shadow AI and medical/PII exposure? (Series standing rule: every scale metric must have a unit and a cost attached.)
2. **Paved roads / golden paths as security-by-default:** What primary engineering precedent explains building prototypes on shared platform foundations rather than relying on manual security checklists?
3. **Shadow IT governance after discovery:** What empirical research shows how healthy organizations route discovered unsanctioned tools instead of defaulting to a binary ban?
4. **MCP authorization vs. browser-cookie scraping:** What primary spec explains why graduating a cookie-stealing script into an official MCP server fixes the cross-tenant failure mode?

## Findings

### Personal & panel assets (anonymized per Tiago's 2026-12-22 review)

- **Proactive guardrails (our approach):** Prototype on top of the platform's own foundations (`"Copy the foundations of the platform, and let's build on top of it."`), plus automated PII checkers along the path inspecting for customer and plaintiff PII and medical information before anything leaves a controlled sandbox.
- **Reactive graduation (fellow panelist's story — panelist, company, and tool nickname all anonymized per 2026-12-22 review):** An unsanctioned internal tool with a playful pop-culture nickname borrowed the employee's browser session cookie to automate requests across customer accounts. When someone switched accounts mid-workflow, a customer PDF landed in another customer's dashboard. The founder killed the tool immediately, then used it as the specification and eval benchmark for their first official MCP server.

### Shadow AI & healthcare breach economics — unit + cost discipline (Q1)

- **IBM / Ponemon 2025 Cost of a Data Breach Report** (600 breached organizations globally, March 2024–February 2025; released July 30, 2025):
  - Organizations with high shadow AI usage paid **$670,000 more per breach** on top of the **$4.44 million** global average ($10.22 million U.S. average).
  - Shadow AI incidents compromised **personally identifiable information (PII) in 65% of cases** (vs. 53% global average).
  - **13%** reported breaches of AI models or applications; **97%** of those lacked proper AI access controls.
  - **Healthcare breaches** remained the costliest industry at **$7.42 million per breach** and **279 days** (9 months) to detect and contain.
  - Source: [IBM Newsroom](https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls) (primary press release, July 30, 2025).
- **IBM / Ponemon 2026 Cost of a Data Breach Report** (602 breached organizations globally, March 2025–February 2026; released July 29, 2026):
  - Breaches targeting AI models or applications rose from 13% to **more than 20%** of studied organizations, led by compromised APIs/applications/plug-ins (27%) and cloud misconfigurations affecting AI workloads (27%). Global average breach cost rose to **$4.99 million** ($6.0M for AI-enabled malicious breaches).
  - Source: [IBM Newsroom](https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average) (primary press release, July 29, 2026).

### Paved roads & golden paths (Q2)

- **Netflix's "Wall-E" gateway** (Sept 13, 2021): Collapsed the internet-facing security checklist into one boolean question (`"Will you use Wall-E?"`), baking SSO, WAF, DDoS protection, security headers, and logging into a shared gateway and *"hitching the security wagon to developer productivity."* Teams went from `git init` to an authenticated, production-ready app in **under 10 minutes**, saving days or weeks of security review per application. — [Netflix TechBlog](https://netflixtechblog.com/the-show-must-go-on-securing-netflix-studios-at-scale-19b801c86479).
- **Spotify's "Golden Path"** (Aug 17, 2020): *"The 'opinionated and supported' path to 'build something'"*, built to replace *"rumour-driven development."* — [Spotify Engineering](https://engineering.atspotify.com/2020/08/how-we-use-golden-paths-to-solve-fragmentation-in-our-software-ecosystem).

### Empirical shadow IT governance (Q3)

- **Fürstenau, Rothe & Sandner (*Business & Information Systems Engineering*, 2020/2021):** Analyzed **27 real-world shadow IT systems** after discovery and identified four outcomes — **phase-out, replacement, continuing as an IT-managed system, or continuing as a business-managed system** — showing shadow tools are real sources of innovation that expose blind spots in central systems. — [Springer / BISE, DOI 10.1007/s12599-020-00635-2](https://link.springer.com/article/10.1007/s12599-020-00635-2).

### MCP Authorization Specification (Q4)

- **Model Context Protocol Authorization Specification** (July 28, 2026): Defines protected MCP servers as **OAuth 2.1 resource servers** with explicit access-token validation and RFC 8707 audience binding — replacing ambient browser cookies with scoped authorization boundaries. — [modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization).

## Yardstick candidates

- **$670,000 extra per breach** for high shadow AI — roughly the annual cost of two or three senior engineers, gone in one preventable incident.
- **$7.42 million per healthcare breach and 279 days** — nine full months from leak to containment.
- **Under 10 minutes from `git init` to an authenticated app** on Netflix's Wall-E paved road, saving days or weeks per application.

## Disagreements and caveats

- Keep all personal/panel anonymization decisions from 2026-12-22 intact (no naming of the fellow founder, company, or the rogue tool's nickname).
- Before scheduling for Feb 2027, verify that `/posts/celebrate-but-capture` link text still matches the live Part 1 post and consider drafting Wave 1/Wave 2 social copy in `docs/social/2027-02-08-pave-the-road-or-graduate-the-rogue-tool.md`.

## Personal-evidence asks for the author

- Confirm title/slug (`Pave the road, or graduate the rogue tool`), publish date (`2027-02-08`), and whether you want any additional concrete detail on the PII checkers before promoting from `draft: true` to scheduled.

## Open questions

- None blocking while in `draft: true`.

## Handoff summary (fill last)

- **Thesis the evidence supports:** Once bottom-up AI prototyping is normalized, security cannot rely on wiki policies or checklists — organizations either pave a fast, guardrailed road proactively (platform foundations + automated PII checkers) or graduate rogue tools reactively when reality bites (turning a cookie-stealing script into an official MCP server's spec and eval). Both succeed by retiring the unsafe shortcut while keeping the demand signal.
- **Best facts (with links):** IBM 2025 ($670K shadow AI surcharge, 65% PII, 97% no access controls, $7.42M / 279d healthcare), IBM 2026 (>20% AI-targeted breaches), Netflix Wall-E (<10 min paved road), Fürstenau et al. BISE (27 shadow IT systems), MCP OAuth 2.1 Authorization spec.
- **Yardstick candidates:** $670K/breach (~2–3 senior engineers/year), 279 days (~9 months), <10 minutes vs. days/weeks of review.
- **Still missing:** Final review and social draft creation closer to `2027-02-08`.
