# sop-task → work → reference: check against DoD

How to verify a task's outcome against its definition of done. Used by the CHECK step (6) of [work-cycle.md](work-cycle.md).

CHECK is adversarial by design: assume the work is *not* done until each DoD item is proven. The checker should be someone other than the doer where possible (a lead-tier worker), and must not take "it's done" on faith.

## Procedure

1. Pull the DoD ([dod.md](dod.md)) the task was committed to in step 2 — not a remembered or improvised version.
2. For **each DoD item**, find the **evidence**: the file, link, command output, artifact, or observation that proves it. No evidence → fail, regardless of claims.
3. Record a verdict line per item:
   - `PASS — <item> · evidence: <link/path/observation>`
   - `FAIL — <item> · gap: <what is missing or wrong>`
4. The task passes only if **every** item is PASS. One FAIL means the cycle loops back (DECIDE, step 7 of the cycle).

## What counts as evidence

- A file at the expected path with the expected content (read it, don't assume).
- A wiki page link the synthesized result actually cites.
- A command output / test result.
- A sent or drafted artifact at its known location.

## What does NOT count

- "The worker said it's done."
- The work *description* matching the task (that's effort, not outcome).
- A plausible-sounding summary with no link or artifact behind it.

## Output

A per-item verdict list and an overall result (**met** / **gaps**). If gaps, name exactly which steps must re-run so PA can target the loop — do not just say "not done".
