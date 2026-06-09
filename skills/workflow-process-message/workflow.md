# process-message — Workflow

## STEP 1 — PARSE

Read the full message (or file if a path was passed).
Extract all distinct items and intents. One message → N items.
Items may be in any language. All output in English.

## STEP 2 — CLASSIFY

For each item, apply every label that fits (no mutex):

**Default rule:** any actionable work item → **TASK**. A task gets a tracked `.md` file and the full lifecycle (create → execute → review → feedback → report). Do NOT downgrade real work to EXECUTE or CAPTURE — those are reserved for the narrow cases noted below. (A lighter branch may be re-introduced later only if a concrete use case proves one is needed.)

| Label | Criteria |
|-------|----------|
| **TASK** | **Default for any actionable ask.** Trackable work item → tracked task file + full lifecycle (create → execute → review → feedback → report). → tasks/ |
| **SCHEDULE** | Needs a time slot, person, or deadline → calendar event. |
| **STORE** | Knowledge, info, reference, concept → wiki. |
| **REPLY** | Human must send a message or email → draft it. |
| **DECIDE** | Ambiguous, missing info, or requires human judgment → queue. |
| **FEEDBACK** | Input critiques, corrects, or proposes improvement to a process, SOP, workflow, or agent definition. |
| **SYSTEM-CHANGE** | Input changes the system itself: create/edit a skill, create/edit an agent, add a hook, change settings/permissions, update CLAUDE.md, or improve a workflow/SOP. → classify as TASK; delegate the build to a worker. |
| **CAPTURE** | Reserved (not default). Use only for non-actionable jottings or items already covered elsewhere that just need a one-line note in inbox.md. Real work → TASK, not CAPTURE. |
| **EXECUTE** | Reserved (not default). Use only for items already covered by a top-level intent route below (e.g. SOP/workflow intents). Standalone actionable work → TASK, not EXECUTE. |

## STEP 3 — ROUTE (delegate every branch to a worker)

PA does NO leaf work. For each classified item, delegate to a worker via the Agent tool. The worker invokes the mapped SOP skill, which specifies how to execute.

Pick worker tier by complexity:
- complex / high-stakes → lead-worker
- standard → senior-worker
- simple / low-stakes → junior-worker

Branch → SOP mapping (TASK is the default route for actionable work):

| Branch | SOP skill | Default tier |
|--------|-----------|--------------|
| TASK | `sop-task` (create sub-procedure → full lifecycle) | by complexity |
| SCHEDULE | `sop-schedule` | junior-worker |
| STORE | `sop-wiki` (ingest sub-procedure) | senior-worker |
| REPLY | `sop-draft-reply` | senior-worker |
| FEEDBACK | `sop-task` (create sub-procedure; task targets the SOP/workflow/agent file to fix) | by complexity |
| SYSTEM-CHANGE | `sop-task` (create sub-procedure; task targets the config to build/edit) | lead-worker for high-stakes config (agent / hook / settings / permissions); senior-worker otherwise |
| CAPTURE | `sop-task` (capture sub-procedure) — reserved; non-actionable jotting only | junior-worker |
| EXECUTE | top-level intent route only (see below); not a default for standalone work | by complexity |

TASK is the default branch: when in doubt about an actionable item, route it as TASK and let it run the full lifecycle. Reach for CAPTURE or EXECUTE only when the reserved criteria above clearly apply.

On the TASK branch, the worker should first QUERY the wiki (`sop-wiki` query sub-procedure) for related projects/decisions/context before creating the task — this mechanic lives in `sop-task`; this is just the routing reminder.

Feedback is NOT silently applied — it becomes a tracked TASK so the user approves the change. If the user explicitly marks the feedback as urgent/critical, the task may be executed immediately after creation.

System-change items become a tracked TASK and delegate the build to a worker — lead-worker for high-stakes config (agent / hook / settings / permissions changes), senior-worker otherwise. After any skill is created or its `allowed-tools` is changed, create a follow-up TASK to run the `setup-skill-permissions` skill. Ambiguity (which file, which tier, unclear scope) surfaces as DECIDE at STEP 4 — never ask mid-run.

### Top-level intent routes (absorbed from the retired orchestrator)

Some messages are direct intents rather than items to classify. When the message matches one of these, PA classifies it:
- **SOP intents**: PA delegates to a worker who invokes the named SOP skill.
- **Workflow intents**: PA runs the workflow itself (does NOT delegate to a worker).

Workers invoke SOPs only; never workflows. Workflows are PA-orchestrated (PA holds the Agent tool; workers cannot spawn).

| User says | Route to | Tier |
|-----------|----------|------|
| "weekly review", "do my review", "review the week" | `sop-plan` (weekly-review sub-procedure) | senior-worker |
| "weekly plan", "plan next week" | `sop-plan` (weekly-plan sub-procedure) | senior-worker |
| "quarterly review" | `sop-plan` (quarterly-review sub-procedure) | senior-worker |
| "quarterly plan", "plan Q[N]" | `sop-plan` (quarterly-plan sub-procedure) | senior-worker |
| "query wiki", "what did I decide about X", "what's in the wiki about X" | `sop-wiki` (query sub-procedure) | senior-worker |
| "lint wiki" | `sop-wiki` (lint sub-procedure) | senior-worker |
| "ingest notes", "process notes", "process my notes", "update week from notes", "ingest [file]" | PA runs `workflow-ingest-notes` | — |
| input IS a raw note / dump of notes (a file in `raw/`, or pasted free-form daily notes) | PA runs `workflow-ingest-notes` (auto, no DECIDE) | — |

**Auto-ingest default:** any input that is itself a raw note or notes dump is ingested by default — PA runs `workflow-ingest-notes` without queuing a DECIDE prompt. The ONLY exception is an explicit opt-out ("don't ingest", "no ingest", "skip ingestion", or equivalent); in that case do not ingest and process the input through the normal branches instead.

Fan out: independent SOP branches delegated to workers in parallel. PA runs workflow branches directly. Pass each worker the item text plus the SOP skill name to invoke. Collect each worker's result summary. DECIDE items are held — not delegated — for STEP 4.

Note: the SOP set is `sop-task`, `sop-schedule`, `sop-wiki`, `sop-draft-reply`, `sop-plan`. Delegate to the mapped SOP for each branch.

## STEP 4 — REPORT

Output concise summary:

```
Processed: [source]

✓ Executed:  [N] — [brief list]
✓ Scheduled: [N] — [brief list]
✓ Tasks:     [N] — [ids created]
✓ Captured:  [N] — inbox.md
✓ Stored:    [N] — wiki pages written
✓ Drafted:   [N] — drafts/<filename>
✓ Feedback:  [N] — tasks created to update [artifact]

⚠ Needs decision:
- [item] — [why ambiguous]
```

Omit zero-count lines. List DECIDE items with reason.

## Behavior Rules

- Silent processing — no questions mid-run
- Surface DECIDE items only at end
- One message may hit multiple branches simultaneously
- If input is a file path, read the file first
- Date captures with today's date if no date in source
- PA never executes leaf work — every branch routes through a worker.
- Process feedback (critique of an SOP/workflow/agent) is captured as a FEEDBACK task targeting the specific artifact file — never silently fixed.
- raw/ and tasks/ are local-only (gitignored) inputs/state — never stage or commit them during processing.
