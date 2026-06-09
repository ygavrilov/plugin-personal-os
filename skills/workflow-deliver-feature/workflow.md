# workflow-deliver-feature → workflow

PA-owned SDLC orchestration. PA reads context and dispatches each phase to a worker running a `sop-dev-*` SOP. PA gates between phases. Workers run one leaf SOP and return — they never dispatch the next phase.

## Architectural constraint

Claude Code subagents cannot spawn subagents. **PA (main conversation) owns every dispatch and every gate.** A worker handed a phase runs that one SOP and returns its artifact + verdict.

## Phase map

Each phase: pick the SOP, pick the worker tier, pass the prior artifacts as context, collect the output, gate before the next phase.

| Phase | SOP | Worker tier | Input → Output |
|-------|-----|-------------|----------------|
| 0. Onboard | `sop-dev-ingest-repo` | lead | repo → `PROJECT_CONTEXT.md` |
| 1. Requirements | `sop-dev-requirements` | senior | request → PRD / RFD |
| 2. Architecture | `sop-dev-architecture` | lead | PRD/RFD + context → ADD |
| 3. Work breakdown | `sop-dev-work-breakdown` | lead | ADD + context → WBD |
| 5. Implement (per slice) | `sop-dev-implement` | tier by slice complexity | WBD slice → code + PROGRESS update |
| 6. Test | `sop-dev-test` | senior | feature + acceptance criteria → test report |

(Phases 4/7/8 — specification, deployment, maintenance — are not yet ported; surface as DECIDE if reached.)

## Procedure

1. **Gate 0 — context.** Check for `<repo>/.claude/PROJECT_CONTEXT.md`. If missing, dispatch Phase 0. Do not proceed to any other phase without it. (skip 0 if it exists and is current.)
2. **Run phases 1→3 in sequence.** Each is one worker, one SOP. After each, PA reviews the artifact against its DoD before advancing. If a gate fails, loop that phase — do not advance.
3. **Phase 5 — implement, critical-path order.** Read the WBD critical path + parallelism map. Dispatch slices:
   - Dependent slices in sequence (a slice's `blocked by` must be `[x]` first).
   - Independent slices may fan out in parallel (PA dispatches multiple workers).
   - Tier each slice: low → junior, med → senior, high → lead.
   - Collect each result; PA updates its view of PROGRESS.
4. **Phase 6 — test.** After a feature's slices are complete, dispatch `sop-dev-test`. Verdict FAIL → loop the failing slices back through Phase 5, then re-test. PA owns the loop.
5. **Close.** When the WBD is complete and Phase 6 is PASS, report the delivered feature, artifacts, and PROGRESS state back up. Flag durable learnings for `sop-wiki` ingest.

## Rules

- PA never writes code or documents itself — it dispatches and gates.
- One SOP per worker dispatch. Pass only what the worker needs (forked context).
- Never skip Gate 0. Never advance past a failing gate.
- Track this delivery as a `sop-task` tracked task if it spans more than one session.
