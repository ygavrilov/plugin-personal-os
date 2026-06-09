---
name: sop-dev-implement
description: SOP to implement a single Work Breakdown task / vertical slice against a repo — read context, locate the code, make the change following the project's existing conventions, run the build/tests locally, and update PROGRESS.md. Use when a worker is delegated a dev implementation task, or asked to "implement this slice", "build this feature task", "write the code for X". SDLC Phase 5 (per-task execution). Tier by task complexity. Stack-agnostic.
allowed-tools: Read, Write, Edit, Bash, mcp__semble__search, mcp__semble__find_related
argument-hint: [target repo path + the WBD task to implement]
---

SOP: implement one WBD task / vertical slice.

Follow [procedure.md](procedure.md) exactly.

This is a **single leaf task a worker runs and returns** — it implements ONE slice, not a whole feature. PA owns sequencing across slices (it dispatches them in critical-path order per `workflow-deliver-feature`). A worker never self-dispatches the next slice.

Read `PROJECT_CONTEXT.md` first. Follow the project's existing conventions — do not impose new patterns. PROGRESS.md update rules: [progress-tracker.md](progress-tracker.md).

Tier by complexity: low → junior, med → senior, high → lead.
