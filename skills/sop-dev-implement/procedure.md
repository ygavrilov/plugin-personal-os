# sop-dev-implement → procedure

Implements exactly ONE WBD task / vertical slice. Returns when that slice is done + verified locally.

## Steps

1. **Load context** — read `PROJECT_CONTEXT.md` (stack, key paths, build/test commands, constraints). Read the WBD task definition (what, owner, blocked-by, blocks).
2. **Locate the code** — use semble to find the relevant files/patterns before editing. `semble search "<concept>" <repo>`; `Read` only when a chunk lacks context.
3. **Implement** — make the change. Follow the project's existing conventions (naming, layering, response shape) — match what's there, do not introduce new patterns. KISS: smallest change that satisfies the task DoD.
4. **Build + test locally** — run the project's build and test commands from PROJECT_CONTEXT.md. Fix until green. If migrations are involved, run them and confirm no error.
5. **Update PROGRESS.md** — advance this task's status per [progress-tracker.md](progress-tracker.md).
6. **Report** — return changed files, build/test result, and any new blockers to PA.

## Rules

- One slice only. Do NOT pick up the next slice — PA dispatches it.
- No regressions to previously completed tasks.
- semble before grep.
- If the task can't be done as specified (missing dep, contract mismatch), stop and report the blocker — do not improvise scope.
- Durable, repo-independent learnings (a reusable pattern, a gotcha) → flag to PA for `sop-wiki` ingest.

## Definition of done

- [ ] Task matches its WBD definition.
- [ ] Follows existing project conventions.
- [ ] Build passes; tests for the touched area pass; migrations (if any) run clean.
- [ ] No regression in previously completed tasks.
- [ ] PROGRESS.md updated.
