# sop-task → work

The execution cycle for a tracked task: take a task already in `tasks/` and drive it to a DoD-verified outcome.

**This file is an orchestration map, not a single-actor script.** Each step is tagged with who runs it:
- **[worker executes]** — a leaf procedure a single worker performs and reports back.
- **[PA orchestrates]** — only the main conversation (PA) can do this; it fans out to workers.

**Architectural constraint:** Claude Code subagents cannot spawn other subagents — workers have no Agent tool. Therefore the fan-out in EXECUTE (step 4) and the looping DECIDE (step 7) are owned by PA. A worker handed this cycle runs the worker-tagged leaf steps and returns; it does NOT try to dispatch other workers.

## 0. PICKUP GATE — [worker executes, FIRST, before any work]
Before CONTEXT or any other step, the task MUST be `in-progress`. A task in `open` has not been picked up — you may not work it while it sits in `open`.

If the task is still `open`, your **first action** — before reading context, before any work — is the PICKUP transition from the **update** sub-procedure ([update.md](update.md) → STATUS MOVE / PICKUP):
1. `mv` the file `tasks/open/ → tasks/in-progress/`.
2. Set `status: in-progress`, bump `updated`.
3. Append an Updates line naming WHO picked it up (worker / tier) + timestamp.

Only once the task is in `tasks/in-progress/` with `status: in-progress` do you proceed to step 1. Never run this cycle against an `open` task, and never close a task that never passed through `in-progress` (`open → done` is forbidden — see [update.md](update.md) state model).

## 1. CONTEXT — [worker executes]
Query the wiki for everything relevant to this task. Use the `sop-wiki` query sub-procedure with the task's title + "## What this is" as the question.
- Produce a **short report**: only wiki-sourced facts, each with the **exact wiki page link** it came from. No outside knowledge, no speculation.
- Attach the report to the task: merge surfaced pages into `linked_wiki_concepts` / `linked_wiki_entities` / `linked_wiki_topics` / `linked_sources`, mirror into the "Context one click away" bullets, and record the context summary in the task body. Note the refresh in Updates.

## 2. DoD — [worker executes]
Formulate the **definition of done** for the task. See [dod.md](dod.md) for how to write a good one.
- Write the DoD into the task file (under "## Success criteria" or a dedicated "## Definition of done" block).
- The DoD is the contract the CHECK step (6) verifies against — make every criterion observable.

## 3. DECOMPOSE — [worker executes, lead tier]
Break the task into ordered steps; estimate **complexity per step** (low / med / high) using the rubric in [decompose.md](decompose.md).
- Write the step list + per-step complexity + per-step DoD into the task body.

**ATOMIC GATE.** If the task is atomic — a single worker can do it in one pass with no real sequence of dependent steps — do NOT decompose or fan out. Execute it directly here and skip to SYNTHESIZE (5). Do not run the heavy loop on trivial work.

## 4. EXECUTE — [PA orchestrates]
PA dispatches each step to a worker, tiered by the step's complexity:
- low → junior worker
- med → senior worker
- high → lead worker

Each dispatch carries: the CONTEXT report (step 1), that step's DoD (step 3), and any artifacts from prior steps. Steps with dependencies run in sequence; independent steps may fan out in parallel.

**Workers cannot self-dispatch.** A worker executing a step does its leaf work and returns — it never spawns sub-steps. PA owns this fan-out and collects every step result.

## 5. SYNTHESIZE — [worker executes]
Update the task file with the combined results: outcomes per step, links to artifacts produced, and any wiki/page references. Keep the task file the single source of truth for what was done.

## 6. CHECK — [worker executes, lead tier]
Verify the outcome against the DoD from step 2. See [check.md](check.md) for how to verify.
- Produce a pass/fail verdict per DoD criterion, with evidence (link / artifact / observation).
- Record the verdict in Updates.

## 7. DECIDE — [PA orchestrates]
- **DoD fully met** → the cycle is done. Hand back to PA / proceed to close the task via the **update** close procedure ([update.md](update.md)).
- **Gaps remain** → loop back to EXECUTE (4) for the failing steps, re-running SYNTHESIZE (5) and CHECK (6). PA owns the loop; workers cannot re-trigger themselves.

## Report
Return: task id, DoD verdict (met / gaps), steps run with tiers, artifacts produced, and next action (close vs loop).
