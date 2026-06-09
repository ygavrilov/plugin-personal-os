---
name: sop-dev-ingest-repo
description: SOP to onboard an existing codebase into personal-os — analyze a repo across technology / architecture / standards / state and produce a populated PROJECT_CONTEXT.md in the target project's .claude/. Use when a worker is delegated a dev task against a project that has no PROJECT_CONTEXT.md yet, or asked to "ingest a repo", "onboard a codebase", "analyze this project". Mandatory prerequisite before any other dev SOP runs against a repo.
allowed-tools: Read, Write, Edit, Bash, mcp__semble__search, mcp__semble__find_related
argument-hint: [absolute path to the target repo]
---

SOP: analyze an existing repo and produce a populated `PROJECT_CONTEXT.md`. Derive everything from the codebase — no prior context exists.

Follow [procedure.md](procedure.md) exactly.

Output: `<repo>/.claude/PROJECT_CONTEXT.md` following the schema in [project-context-schema.md](project-context-schema.md).

This SOP is the **mandatory first step** before any other `sop-dev-*` runs against a repo. If `PROJECT_CONTEXT.md` is missing, run this first.

semble before grep — semantic search is the primary exploration tool; fall back to Grep only for exact-string matches.
