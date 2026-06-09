# Sub-procedure: weekly-review

Conversational retrospective of the week + scoring + review file, then it rolls
straight into the **weekly-plan** procedure to plan and schedule next week.

One step at a time — wait for user input between steps.

## Step 0 — Load context (silent)

Read silently:
1. `framework.md` — scoring formula, matrix, weights
2. The current `Q[N]-[YEAR].md` — active quarterly priorities, scores, decisions
3. Most recent `weeks/W*-review.md` — carry-forwards
4. Most recent `weeks/W*-plan.md` — this week's commitments

Derive the current ISO week number N (Monday = start of week).

## Step 1 — Orient

Print a short header:

```
--- W[N] Review | [Mon date] – [Sun date] ---
Q2 priority order: [numbered list from Q2 file]
```

Then say: "Let's start with carry-forwards from last week."

## Step 2 — Carry-forwards

List each `[ ]` item from the previous review's "## Carry Forward" section as a
checkbox. Ask: "Quick status on each — done, partial, or dropped?" Wait.

## Step 3 — What happened

Ask: "What happened this week? Walk me through it — wins, progress on Q2 items,
anything unexpected." Listen. One follow-up max if something is worth capturing
(e.g. "Did you get an exam score?"). Don't probe exhaustively. Wait.

## Step 4 — Score vs framework

For each active Q2 item, ask for a quick progress rating: **active** (real
progress), **partial** (some movement), or **none** (zero). Present as a short
list; user responds inline. Wait.

## Step 5 — Wins & misses

Draft a wins list and a misses list from what you've learned. Present:
"Here's how I'd summarize wins and misses — correct anything:"
- **Wins:** 3–5 concrete bullets
- **Misses:** items with zero progress — note if acceptable per the matrix

Wait for confirmation/corrections.

## Step 6 — Write the review file

Write to `weeks/W[N]-[YEAR]-review.md`. Follow [file-formats.md](file-formats.md)
§ Weekly review file exactly. Confirm: "Review file written. Ready to plan next week?"

## Step 7 — Plan next week

Run the **weekly-plan** sub-procedure ([weekly-plan.md](weekly-plan.md)) from its
Step 1. Context is already loaded — do not re-read. Carry-forwards collected in
Step 2 feed directly into the plan's Focus table and Specific Scheduled Items.

If the user says "done" before this point, wrap up gracefully without planning.
