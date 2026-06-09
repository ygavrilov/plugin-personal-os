# Sub-procedure: weekly-plan

Plan next week and create the calendar events. Runs standalone, or as the final
phase of **weekly-review**. Two collection questions max — don't over-collect.

## Step 0 — Load context (silent; skip if arriving from weekly-review)

Read silently:
- The current `Q[N]-[YEAR].md` — active quarterly priorities and current priority order
- Most recent `weeks/W*-plan.md` — last week's structure for reference
- Most recent `weeks/W*-review.md` — carry-forwards to include

Derive the target plan week number (next week's ISO number when run after a review).

## Step 1 — Collect inputs

Ask: "What's on for next week? Fixed events, calls, deadlines? What are you
carrying forward?" Wait.

## Step 2 — Fixed daily commitments

If the Config section defines recurring daily commitments (e.g. training, school
runs) that shift the day's available slots, ask: "Any fixed daily commitments
this week that change your available slots?" (determines which daily slots are
free and calendar start times). Wait.

If the user already supplied either answer upfront, skip that question.

## Step 3 — Write the plan file

Write to `weeks/W[N]-[YEAR]-plan.md`. Follow [file-formats.md](file-formats.md)
§ Weekly plan file exactly. Then say: "Plan written. Creating calendar events now."

## Step 4 — Create calendar events

Follow [calendar.md](calendar.md) exactly: honor the `mcp_ical_present` gate,
confirm the configured primary calendar exists, create one event per scheduled
item (in parallel), apply the configured timing rules, set reminders, add context notes.

After all events created, confirm with a table (event name + datetime), then: "Week's set."
