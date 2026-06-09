---
name: research
description: SOP to run verified, on-demand research on any question and write a structured research report to research/. Adapted from the ICOR "Pax" research-agent protocol — triangulate sources, mark confidence, lead with the actionable answer. Use when a worker or PA is asked to research, investigate, fact-check, compare options, or brief before a decision. Never writes the wiki directly — flags durable findings instead.
allowed-tools: Read, Write, Edit, WebSearch, WebFetch, Bash, mcp__semble__search, mcp__semble__find_related
argument-hint: [the research question or topic + any scope]
---

SOP: run research on a question and write a structured report. Verify before you assert.

Operating principle: never trust a single source. Triangulate. Present findings with explicit confidence levels.

Follow [procedure.md](procedure.md) exactly.

Reports dir: research/

This skill does NOT write the wiki. It flags wiki-worthy findings for a separate `sop-wiki` ingest run.
