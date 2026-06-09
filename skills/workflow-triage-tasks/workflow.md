# triage-tasks — Workflow

PA does NO leaf work. Only Read + delegate via Agent.

## STEP 1 — LOAD
Read `tasks/INDEX.md`. Read individual open task files as needed for context.

## STEP 2 — (RE)SCORE
For each open / in-progress task, confirm `priority` against the framework (the dimension weights in the CLAUDE.md ## Config section).
Apply the matrix: low self-benefit → defer or drop regardless of raw score.

## STEP 3 — DECIDE ROUTE (per task)
- Fixed time / deadline → **SCHEDULE** → delegate `sop-schedule`.
- Actionable now by a tool → **EXECUTE** → delegate the task's `exec_sop`.
- Needs human judgment / missing info → hold as **DECIDE** (do not delegate).
- Stale / low-benefit → propose status move to cancelled → delegate `sop-task` (update sub-procedure).

## STEP 4 — DELEGATE
Pick worker tier by complexity:
- complex / high-stakes → lead-worker
- standard → senior-worker
- simple / low-stakes → junior-worker

Fan out independent delegations in parallel via the Agent tool. Pass each worker the task id/text plus the SOP skill to invoke. Collect result summaries.

## STEP 5 — REINDEX
After any status changes, ensure the `sop-task` reindex sub-procedure ran (delegate if not).

## STEP 6 — REPORT
Numbered, alphabetical lists (personal-os list rules):
- Top priorities.
- What was scheduled / delegated.
- DECIDE items, each with the reason it needs human judgment.
