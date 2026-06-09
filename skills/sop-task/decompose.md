# sop-task → work → reference: decompose + complexity rubric

How to break a task into steps and rate each step's complexity. Used by the DECOMPOSE step (3) of [work-cycle.md](work-cycle.md). PA uses the complexity band to pick the worker tier in EXECUTE (step 4).

## How to decompose

1. Start from the DoD ([dod.md](dod.md)). Work backwards: what must be true for each DoD item to hold?
2. Cut the task at **natural seams** — points where the output of one piece is the input to the next, or where a different skill/SOP takes over.
3. Each step should have **one clear output** and its **own mini-DoD** (one or two observable criteria).
4. Mark **dependencies**: which steps must finish before others can start. Independent steps can run in parallel; dependent steps run in sequence.
5. Keep it shallow. Prefer 2–6 steps. If you need more, a step is probably itself a task — but do NOT recurse into sub-fan-out (workers can't self-dispatch); flag it for PA instead.

## ATOMIC GATE

Before decomposing, ask: *can one worker finish this in a single pass with no dependent sequence?* If yes, it is **atomic** — skip decomposition and fan-out entirely, execute directly. Decomposition is overhead; only pay it when the task genuinely has separable, tiered, or parallelizable parts.

## Complexity rubric

Rate each step independently. PA maps the band to a worker tier.

| Band | Worker tier | What it looks like |
|------|-------------|--------------------|
| **low** | junior | Mechanical, well-specified, single tool or file. No judgement. Output is obvious if you follow the instruction. |
| **med** | senior | Requires synthesis or a small decision: combining several sources, choosing a format, applying an existing SOP to a new case. One domain. |
| **high** | lead | Ambiguous, cross-cutting, or design-level: defining an approach, reconciling conflicting inputs, work whose own DoD is fuzzy and must be sharpened first. |

### Concrete examples

- **low** — "Append the collected steps to the runbook file in the agreed format." / "Run sop-schedule to book the slot." / "Rename and move files per a given mapping."
- **med** — "Synthesize the access-request flow from three wiki sources into one ordered list." / "Draft a client reply from the message + context (via sop-draft-reply)." / "Re-score a task whose scope changed."
- **high** — "Design the onboarding runbook's structure and decide what belongs in it." / "Reconcile two wiki pages that contradict on a process and decide the canonical version." / "Define the DoD for an under-specified task before it can be worked."

## Output of this step

A step list written into the task body, each line carrying: order, the step, its complexity band, its mini-DoD, and its dependencies. This is exactly what PA reads to dispatch EXECUTE.
