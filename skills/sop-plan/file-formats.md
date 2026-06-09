# Weekly file formats

Authoritative templates and rules for the weekly artifact files. N = ISO week
number, YEAR = 4-digit year. Match the established repo style (W17 review, W18 plan).

---

## Weekly review file

Path: `weeks/W[N]-[YEAR]-review.md`

```markdown
# W[N] [YEAR] — Weekly Review

**Period:** [Mon date] – [Sun date], [YEAR]
**Reviewed:** [today's date]

## What Happened

[Group by quarterly priority area. Each area = ### heading. Bullet points under each.
Be specific — include scores, names, people, meeting outcomes.]

## Score vs Framework

| Action | Last week's progress |
|--------|---------------------|
| [quarterly item 1] | [Active / Partial / None — one-line note] |
| [quarterly item 2] | ... |

## Wins
- [concrete win]
- [concrete win]

## Misses
- [item]: [one-line note — acceptable? why?]

## Carry Forward to W[N+1]
- [ ] [specific actionable task]
- [ ] [specific actionable task]
```

### Rules

- Group What Happened by quarterly priority area — each area gets a `###` heading.
- Be specific: scores, names, people, meeting outcomes.
- Score vs Framework: every active quarterly item gets a row.
- Wins: 3–5 concrete bullets — not vague.
- Misses: items with zero progress; note if acceptable per the priority matrix.
- Carry Forward: specific and actionable — "complete B2 self-assessment form",
  not "work on B2".
- New priority shifts or items discovered during the week → add a `## Priority Updates` section.
- Mid-week captures from daily notes → append as `## Mid-Week Captures` (never modify existing sections).

---

## Weekly plan file

Path: `weeks/W[N]-[YEAR]-plan.md`

```markdown
# W[N] [YEAR] — Weekly Plan

**Period:** [Mon date] – [Sun date], [YEAR]
**Created:** [today's date]

## Focus This Week (Quarterly Priority Order)

| # | Priority | Time Block | Notes |
|---|----------|------------|-------|
| 1 | [item] | [Nx 1hr / daily Xmin] | [note] |
| 2 | [item] | ... | ... |

## Specific Scheduled Items

| Item | Duration | When | Status |
|------|----------|------|--------|
| [event/task] | [duration] | [day or TBD] | [ ] |

[Optional: ## [Work Stream Name] — for an initiative with 3+ sub-tasks]

## Definition of Good Week

- [quarterly item]: [concrete success criterion]
- [quarterly item]: [concrete success criterion]
```

### Rules

- Focus table follows quarterly priority order — highest priority first.
- Time blocks must be concrete: "2× 1hr", not "some time".
- Specific Scheduled Items: everything with a fixed slot or deadline.
- Externally-owned work events (e.g. items in a separate work calendar) still get a row — they need calendar reminders.
- Definition of Good Week: one measurable criterion per active quarterly item.
- Optional work-stream section: use when an initiative has 3+ sub-tasks.
- Carry-forwards from last review → appear in both the Focus table and Specific Scheduled Items.
