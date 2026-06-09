---
name: sop-dev-requirements
description: SOP to turn a plain-language dev request into a structured requirements document (PRD for user-facing features, RFD for technical changes) via a structured interview, stakeholder mapping, and process analysis. Use when a worker is delegated a dev requirements task, or asked to "gather requirements", "write a PRD", "write an RFD", "scope this feature". SDLC Phase 1.
allowed-tools: Read, Write, Edit
argument-hint: [the request to turn into a PRD/RFD + target repo path]
---

SOP: turn a request into a PRD or RFD.

Follow [procedure.md](procedure.md) exactly.

Templates: [templates.md](templates.md) (PRD + RFD).

Output goes into the **target repo** (e.g. `<repo>/docs/` or `<repo>/.claude/`), not the personal-os wiki. This is a single-worker leaf SOP — it does not fan out.
