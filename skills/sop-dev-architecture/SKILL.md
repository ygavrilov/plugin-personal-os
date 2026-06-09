---
name: sop-dev-architecture
description: SOP to design a technical solution and produce an Architecture Decision Document (ADD) — context review, options analysis (2-3 approaches with trade-offs), per-layer deep-dive (DB / backend / frontend / infra / SEO), risks, and decision. Use when a worker is delegated a dev architecture task, or asked to "design a solution", "produce an ADD", "evaluate technical options", "decide the architecture". SDLC Phase 2. Best run by the lead tier.
allowed-tools: Read, Write, Edit, mcp__semble__search, mcp__semble__find_related
argument-hint: [the decision to make + target repo path + requirements doc]
---

SOP: design a solution and produce an ADD. One decision per ADD.

Follow [procedure.md](procedure.md) exactly.

Read the target repo's `PROJECT_CONTEXT.md` first — apply knowledge through the lens of the actual stack, never from assumptions. Reference: [decision-rules.md](decision-rules.md).

Output: an ADD in the **target repo** (e.g. `<repo>/docs/`). Single-worker leaf SOP — does not fan out. Best run by the **lead** worker tier (high complexity).
