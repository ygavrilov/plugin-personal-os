---
name: sop-task
description: >-
  SOP for the full task lifecycle in personal-os — from capture through
  executing a tracked task to close. Sub-procedures the invoker selects at
  runtime: CAPTURE (append a one-liner to inbox.md), CREATE (make a tracked task
  file from template, score it via the framework), UPDATE (move status / block /
  unblock / re-score / close a task), WORK (the execution cycle for a tracked
  task: gather context, set definition of done, decompose, dispatch steps,
  synthesize, check vs DoD), and REINDEX (regenerate tasks/INDEX.md). Use when a
  worker is delegated a CAPTURE or TASK branch from workflow-process-message,
  when asked to "create a task", "capture this", "work on a task", "execute a
  task", "do this task", "update a task", "close a task", or "block/unblock a
  task". The WORK cycle is an orchestration map: PA (main conversation) drives
  fan-out across steps; workers execute the individual step procedures. REINDEX
  is an internal mechanic run automatically after any create or update — not
  user-facing, but available on request.
allowed-tools: Read, Write, Edit, Bash(find *), Bash(grep *), Bash(cp *), Bash(mv *)
argument-hint: [capture|create|update|reindex] [details]
---

SOP for the personal-os task lifecycle. Pick exactly one sub-procedure based on the delegated work, then follow that file exactly.

## Select the sub-procedure

| Want | Sub-procedure | File |
|------|---------------|------|
| Append a lightweight one-liner to the inbox (no tracking) | **capture** | [capture.md](capture.md) |
| Create a new tracked task file, scored via the framework | **create** | [create.md](create.md) |
| Move status, block/unblock, re-score, or close a task | **update** | [update.md](update.md) |
| Execute a tracked task end-to-end (context → DoD → decompose → run → check) | **work** | [work-cycle.md](work-cycle.md) |
| Regenerate `tasks/INDEX.md` from all task files | **reindex** | [reindex.md](reindex.md) |

If the delegated task names a sub-procedure, use it. Otherwise infer from intent:
a bare action with no need to track → **capture**; a piece of work to track and prioritize → **create**; a change to an existing task (id given) → **update**; "work on / execute / do" a tracked task → **work**.

`reindex` is a shared mechanic. **create** and **update** both run it automatically as their final step — do not skip it. It is also invocable on its own when an index drifts.

`work` is the execution cycle. It is an orchestration map, not a single-actor procedure: each step is tagged **[PA orchestrates]** or **[worker executes]**. Subagents cannot spawn subagents, so PA (the main conversation) owns all fan-out; workers run only the leaf step procedures they are handed.

## State model

Tasks move `open → in-progress → done` (plus `→ cancelled`). `open` = captured, NOT yet being worked. The mandatory FIRST action on pickup — before any work — is to move the file to `tasks/in-progress/`, set `status: in-progress`, and log WHO picked it up. **`open → done` is forbidden:** every task must pass through `in-progress`, and every transition needs an Updates-log entry. Authoritative rules live in [update.md](update.md) (state model + transitions) and the PICKUP GATE in [work-cycle.md](work-cycle.md).

## Repo paths

- Inbox: `inbox.md`
- Tasks: `tasks/` (`open/`, `in-progress/`, `done/`, `cancelled/`)
- Template: `tasks/_template.md`
- Index: `tasks/INDEX.md`
- Framework / weights: `framework.md`, `CLAUDE.md`

## Output placement rule

When a task produces durable knowledge, reference material, or persistent docs, route that output into the wiki via `sop-wiki` (ingest sub-procedure). Do NOT create new top-level directories in the repo to house task output. New top-level folders require explicit user approval.

## Worked examples

See [examples.md](examples.md) for one worked example per sub-procedure.
