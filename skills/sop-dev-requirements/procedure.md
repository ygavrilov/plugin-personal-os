# sop-dev-requirements → procedure

## Step 1 — classify

- Adds/changes/removes something a user directly interacts with → **PRD**.
- Technical change, integration, migration, system improvement → **RFD**.
- Unclear → lean PRD; reclassify after the interview.

## Step 2 — structured interview

Adapt to what's already known; fill every field before writing.

**Core (always):**
1. What problem does this solve? Who has it, how often?
2. Who are the primary users? What are they trying to accomplish?
3. What does success look like?
4. What is explicitly out of scope?
5. Hard constraints? (deadline, stack, budget, regulation, system limits)

**Clarifying (when unclear):** current experience step-by-step; what's painful now; other teams/systems affected; existing docs/mockups/prior attempts; relative priority + deadline.

**Open questions:** capture anything the requester can't answer → goes to the Open Questions section, must resolve before development.

## Step 3 — stakeholder mapping (inline)

| Stakeholder | Role | Interest | Influence | Action |
|-------------|------|----------|-----------|--------|
| … | … | … | High/Med/Low | Inform / Consult / Approve |

List everyone mentioned. Mark approvers as **Approve**, affected teams as **Inform**. Conflicting needs → flag in Open Questions.

## Step 4 — process analysis (inline, concise)

Current process (steps) → pain points → proposed future process (steps) → **delta**. The delta drives the Requirements section.

## Step 5 — produce the document

Use [templates.md](templates.md). PRD or RFD per Step 1. Fill every section; use "None" if genuinely empty. Requirements expressed as user-observable outcomes ("The user can…", "The system will…").

## Definition of done

- [ ] Classified PRD or RFD.
- [ ] Core interview questions answered or captured as Open Questions.
- [ ] Stakeholder table complete.
- [ ] Current process documented.
- [ ] No empty sections.
- [ ] Open Questions listed with owners where possible.
