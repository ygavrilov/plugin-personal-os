# sop-task → work → reference: definition of done

How to write a definition of done (DoD) for a task or a step. Used by the DoD step (2) of [work-cycle.md](work-cycle.md), and verified by [check.md](check.md).

A DoD is the **contract** that says when work is finished. It is not a description of the work — it is the set of conditions that must hold *after* the work, each one observable by someone who did not do the work.

## Criteria for a good DoD

- **Observable.** Each item is something you can point at: a file exists, a test passes, a message was sent, a value matches. Avoid "improved", "handled", "looked at".
- **Binary.** Each item is true or false — no partial credit, no judgement call.
- **Complete.** If every item is true, the task is genuinely done. No implicit leftover work.
- **Minimal.** No criteria beyond what the task actually requires. Don't gold-plate the contract.
- **Attributable to evidence.** For each item, name what proves it: a link, an artifact, a command output, a file path.

## Anti-patterns

- "Task is done" — circular, not observable.
- "Code is clean / well-written" — not binary.
- "Stakeholders are happy" — not verifiable by the worker.
- Restating the task verb ("draft the runbook") instead of the end state ("runbook exists at `<path>`, covers steps X/Y/Z, reviewed by no one required").

## Examples

**Task:** Draft the project onboarding runbook.
DoD:
- A file exists at `tasks/.../project-onboarding-runbook.md` (or the agreed location).
- It documents each onboarding step from access request through first standup.
- Each step names the responsible system and the owner.
- It links the relevant wiki project entity + onboarding topic pages.

**Step (within a decomposed task):** Collect the current access-request steps.
DoD:
- A list of the access-request steps in order, each with the system it targets.
- Sourced from the wiki context report or a named raw source (link included).

## How it feeds CHECK

Every DoD item maps 1:1 to a verdict line in [check.md](check.md). If you cannot imagine the pass/fail check for an item, the item is not observable yet — rewrite it.
