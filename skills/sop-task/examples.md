# sop-task — Worked examples

One example per sub-procedure. Dates illustrative.

## capture

**Delegated:** "capture: ping manager about next-quarter allocation"

1. Parse → `ping manager about next-quarter allocation`.
2. No date given → today `2026-06-02`.
3. Append to `inbox.md`: `- [2026-06-02] ping manager about next-quarter allocation`.
4. Report: `Captured: ping manager about next-quarter allocation (inbox.md).`

## create

**Delegated:** "create a task: draft the project onboarding runbook, due Fri."

1. Parse → work: draft project onboarding runbook; outcome: shareable runbook; due: 2026-06-05; source: session.
2. Id → `find tasks -name 'tsk-2026-06-02-*.md'` → none → `tsk-2026-06-02-001`.
3. `cp tasks/_template.md tasks/open/tsk-2026-06-02-001.md`.
4. Frontmatter: title "Draft project onboarding runbook", created/updated now, source session, created_by pa, due 2026-06-05, status open.
5. Score: rate the task 0–3 on each configured dimension and compute `Σ(weight × rating)` → assign a band. (Example assumes dimensions were set during the user's first planning session.)
6. Cross-refs: link current week and the relevant framework dimensions; mirror to "Context one click away"; exec_sop null. (Wiki context is gathered later, when the task is worked.)
7. Body: What this is + success criteria; first Updates line `- 2026-06-02 14:10 (pa) — created`.
8. Run reindex.
9. Report: `tsk-2026-06-02-001 "Draft project onboarding runbook" → tasks/open/tsk-2026-06-02-001.md, P9.5 (next), exec_sop none.`

## update (work-start / pickup)

**Delegated:** "start tsk-2026-06-02-001" (picked up by senior-worker).

1. Locate → `find tasks -name 'tsk-2026-06-02-001.md'` → `tasks/open/...`.
2. PICKUP open → in-progress: `mv` to `tasks/in-progress/`, set `status: in-progress`. (Wiki context is gathered in the work cycle, not here.)
3. Stamp: bump `updated`, append a line naming WHO picked it up: `- 2026-06-02 14:30 (senior-worker) — picked up; moved open → in-progress. Now being worked on by senior-worker.`
4. Verify: file in `in-progress/`, status `in-progress`. ✓
5. Run reindex.
6. Report: `tsk-2026-06-02-001 → in-progress.`

## update (close)

**Delegated:** "close tsk-2026-05-28-002, shipped the document."

1. Locate → `find tasks -name 'tsk-2026-05-28-002.md'` → `tasks/in-progress/...`.
2. CLOSE (done): `mv` to `tasks/done/`, set `status: done`, fill `## Outcome` with "Document shipped to stakeholder."
3. Stamp: bump `updated`, append `- 2026-06-02 15:00 (pa) — closed: shipped the document`.
4. Verify: file in `done/`, status `done`. ✓
5. Run reindex.
6. Report: `tsk-2026-05-28-002 → done. Closed: shipped the document.`

## work (the execution cycle)

**Delegated:** "work tsk-2026-06-02-001" (already in `tasks/in-progress/`).

0. PICKUP GATE [worker]: task is already `in-progress`, so the gate is satisfied — proceed. (If it were still `open`, the first action would be the pickup transition above, before any work.)
1. CONTEXT [worker]: query wiki "Draft project onboarding runbook" → short report citing the project entity page + onboarding topic page + one source, each with its exact link. Merge into `linked_*` arrays, mirror to "Context one click away", note in Updates.
2. DoD [worker]: write into the task — runbook file exists at agreed path; covers access-request → first-standup; each step names system + owner; links the two wiki pages.
3. DECOMPOSE [worker, lead]: not atomic — three separable parts. (a) collect access-request steps — *low*; (b) synthesize the full ordered flow from sources — *med*; (c) decide runbook structure + assemble — *high*. Mini-DoDs + deps (a→b→c) written into the task.
4. EXECUTE [PA]: PA dispatches (a) to a junior, (b) to a senior, (c) to a lead, each with the CONTEXT report + that step's DoD. Sequential (deps). Workers do not self-dispatch.
5. SYNTHESIZE [worker]: update the task with per-step outputs + link to the produced runbook file.
6. CHECK [worker, lead]: verify vs DoD — `PASS — file exists · evidence: <path>`, `PASS — covers all steps`, `PASS — systems+owners named`, `FAIL — wiki links missing`.
7. DECIDE [PA]: one gap → loop EXECUTE→CHECK on step (c) to add the links; re-CHECK all PASS → hand back / close via **update**.
8. Report: `tsk-2026-06-02-001 — DoD met after 1 loop; steps low/med/high; artifact: project-onboarding-runbook.md; next: close.`

## reindex (standalone)

**Delegated:** "rebuild the task index" (e.g. after a manual file move).

1. Scan all four status folders.
2. Read frontmatter from each file.
3. Overwrite `tasks/INDEX.md` with Summary, Open, In progress, By assignee, Recently closed, footer.
4. Report: `Index rebuilt: 7 open, 2 in progress (1 blocked), 3 done this month, 0 cancelled.`
