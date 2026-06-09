# sop-task → update

Update an existing task: status move, block/unblock, re-score, or close.

**Invariant:** frontmatter `status` must always equal the folder the file lives in. Never let them disagree.

## State model (authoritative)
Every task is in exactly one state, mirrored by its folder:

| State | Folder | Meaning |
|-------|--------|---------|
| `open` | `tasks/open/` | Newly captured. **NOT being worked on.** Nobody has picked it up. |
| `in-progress` | `tasks/in-progress/` | Picked up; actively being worked by a named worker/tier. |
| `done` | `tasks/done/` | Completed — DoD met, `## Outcome` filled. |
| `cancelled` | `tasks/cancelled/` | Dropped — `## Outcome` records why. |

**Allowed transitions — enforced, no exceptions:**
- `open → in-progress` (pickup)
- `in-progress → done` (close)
- `in-progress → open` (defer / put back)
- `open → cancelled` and `in-progress → cancelled`

**Forbidden:** `open → done`. A task can NEVER jump straight from `open` to `done`; it MUST pass through `in-progress`. If you are about to close a task that is still `open`, stop and run the pickup transition first (move to `in-progress`, log it), then close. Closing work that was never visibly in progress is a defect.

**Every transition requires an Updates-log entry** (step 3) — no silent moves.

## 1. Locate the task
Find the file by id across `tasks/**`:
`find tasks -name '<id>.md'`.

## 2. Apply the requested change
Exactly one of:

### a. STATUS MOVE
Move the file between folders with `mv` and set frontmatter `status` to match the new folder. Honour the state model above — only allowed transitions; never `open → done`.

**Work-start / PICKUP (open → in-progress).** This is the mandatory FIRST action when any worker picks up an `open` task, **before doing any of the task's work**:
1. `mv` the file from `tasks/open/` to `tasks/in-progress/`.
2. Set frontmatter `status: in-progress` and bump `updated`.
3. Append an Updates line naming WHO picked it up (worker / tier) and the timestamp — e.g. `- YYYY-MM-DD HH:MM (<worker/tier>) — picked up; moved open → in-progress. Now being worked on by <worker/tier>.`

Gathering wiki context for the task happens afterwards, in the **work** cycle's CONTEXT step ([work-cycle.md](work-cycle.md)), not here.

### b. BLOCK / UNBLOCK
- BLOCK: set `blocked_reason` + `blocked_by` (blocker task id). Status stays; note the block in Updates.
- UNBLOCK: clear both fields.

### c. RE-SCORE
Recompute `priority` and `priority_band` when scope changes (same scoring as the **create** sub-procedure, [create.md](create.md) step 5).

### d. CLOSE
Status `done` or `cancelled`:
- **Guard:** closing to `done` is only valid from `in-progress`. If the task is still `open`, run the PICKUP transition first (2a) — never `open → done`.
- Move the file to that folder, set `status`.
- Fill the `## Outcome` section: what shipped (done) or why cancelled.

## 3. Always stamp the change
- Bump `updated` to ISO now (`YYYY-MM-DDTHH:MM:SSZ`).
- Append an Updates line: `- YYYY-MM-DD HH:MM (<actor>) — <what changed>`.

## 4. Verify invariant
Frontmatter `status` must equal the folder the file now sits in.

## 5. Rebuild index
Run the **reindex** sub-procedure ([reindex.md](reindex.md)) now. Do not skip it.

## 6. Report
Return: id, new status, what changed.
