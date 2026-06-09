---
name: sop-plan
description: >-
  SOP that owns the full personal-os planning and review lifecycle. One skill,
  four sub-procedures the invoker selects at runtime: WEEKLY-REVIEW (retrospect
  the week, score against the framework, write weeks/W[N]-[YEAR]-review.md, then
  plan next week + create calendar events), WEEKLY-PLAN (standalone next-week
  plan → weeks/W[N]-[YEAR]-plan.md + calendar events), QUARTERLY-REVIEW
  (retrospect the quarter, re-weight dimensions, recalibrate scores → update
  Q[N]-[YEAR].md or write a review section), and QUARTERLY-PLAN (brain-dump
  options, score each via the framework, rank, commit → write Q[N]-[YEAR].md).
  Use when a worker is delegated any planning or review task, or the user says
  "weekly review", "do my review", "review the week", "plan next week", "weekly
  plan", "quarterly review", "quarterly plan", or "plan Q[N]". Agent-agnostic:
  this SOP is the single authority for all weekly and quarterly planning files.
allowed-tools: Read, Write, Edit, Bash(find *), mcp__mcp-ical__list_calendars, mcp__mcp-ical__create_event
argument-hint: [weekly-review|weekly-plan|quarterly-review|quarterly-plan] [details]
---

SOP for the personal-os planning lifecycle. Pick exactly one sub-procedure based on the delegated work, then follow that file exactly.

## Select the sub-procedure

| Want | Sub-procedure | File |
|------|---------------|------|
| Retrospect the week, score vs framework, write the review, then plan + schedule next week | **weekly-review** | [weekly-review.md](weekly-review.md) |
| Plan next week standalone (no review), write the plan, create calendar events | **weekly-plan** | [weekly-plan.md](weekly-plan.md) |
| Retrospect the quarter, re-weight dims, recalibrate, update the quarterly file | **quarterly-review** | [quarterly-review.md](quarterly-review.md) |
| Brain-dump options, score, rank, commit, write the quarterly file | **quarterly-plan** | [quarterly-plan.md](quarterly-plan.md) |

If the delegated task names a sub-procedure, use it. Otherwise infer from intent:
"review the week" → **weekly-review**; "plan next week" with no review → **weekly-plan**;
"quarterly review" → **quarterly-review**; "quarterly plan" / "plan Q[N]" → **quarterly-plan**.

`weekly-review` ends by running the **weekly-plan** procedure (plan + calendar) as its final phase.
`quarterly-review` may transition into **quarterly-plan** if the user is ready to set up the next quarter.

## Canonical rules (apply to every sub-procedure)

**Scoring.** Rate each action 0–3 per dimension. `score = Σ(weight × rating)`. Max = `3 × Σ(weights)`.
Apply the priority matrix first: *low self-benefit → ignore regardless of score.*

**Dimension weights.** Read the dimensions and their weights from `framework.md` (the authoritative source), which in turn references the **## Config** section of the workspace `CLAUDE.md`. Dimensions are established during the user's first quarterly/weekly planning session — if none are defined yet, run that planning first.

**Week number.** Derive the current ISO week number from today's date (Monday = start of week).

**Conversation style.** One step at a time — wait for user input between steps. Stay in the user's current mode (caveman stays caveman). Skip any step on "skip"; wrap up gracefully on "done". If the user supplies info upfront (e.g. their fixed commitments for the week), don't re-ask for it.

**Output files use full proper English** — they are documents, not chat.

## Repo paths

- Framework / weights: `framework.md`
- Current quarter: `Q[N]-[YEAR].md`
- Weekly reviews: `weeks/W[N]-[YEAR]-review.md`
- Weekly plans: `weeks/W[N]-[YEAR]-plan.md`
- Quarterly file: `Q[N]-[YEAR].md`
- Session context: `CLAUDE.md`

Find the most recent weekly file with `find weeks -name 'W*-review.md'` / `find weeks -name 'W*-plan.md'`.

## Worked examples

See [examples.md](examples.md) for one worked example per sub-procedure.
