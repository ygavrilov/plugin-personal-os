# sop-schedule — Procedure

## 0. Read config
Read the **## Config** section of the workspace `CLAUDE.md` first. It supplies:
- `mcp_ical_present` (y/n) — whether a calendar MCP is available.
- The calendar names (primary calendar, any read-only reference calendars).
- The work-rhythm values (work-hour start, anchor meeting, calls window, no-go hours).
- Optional daily-schedule slots.
- The user timezone.

If any value is missing, fall back to the generic defaults noted below and flag the gap in the report.

## 1. Parse the task
Extract: what to schedule, duration (default 1h if unspecified), any fixed time/deadline/person.

## 2. Calendar availability gate (MANDATORY)
- **If `mcp_ical_present = n`** (or no calendar MCP tool is available): DEGRADE GRACEFULLY.
  Do NOT attempt to create an event. Instead:
  1. Pick the slot per the rules below (so the user still gets a recommendation).
  2. Record the chosen day/time in the task file (or the relevant weekly plan) as a noted schedule line, not a calendar event.
  3. Report: "Calendar MCP absent — no event created. Recommended slot noted in <file>." Stop here.
- **If `mcp_ical_present = y`:** continue to step 3.

## 3. Load calendar context
- list_events on each read-only reference calendar named in Config for the target day(s).
- list_events on the primary calendar named in Config for the target day(s) — existing commitments.

## 4. Pick a slot (respect config rules)
Apply the work-rhythm + slot rules from the Config section. General principles when Config is sparse:
- If the task has a fixed time → use it.
- Else match task type to a free slot:
  - Deep/focus/private work → a quiet morning or post-commitment slot.
  - Meetings/calls → inside the configured calls window; keep the anchor meeting clear.
  - Respect any no-go hours.
- Never double-book a reference-calendar block (e.g. recurring commitments marked read-only).

## 5. Create the event
create_event on the primary calendar named in Config: title, start, end, notes (source/context).
- **Timezone (MANDATORY):** Use the user timezone from Config. The calendar MCP interprets the naive datetime passed to create_event as the user's local time and converts to UTC for storage itself. Pass the intended LOCAL wall-clock time directly (e.g. 09:00 for a 9 AM event). NEVER manually convert to UTC — doing so creates events offset by the UTC delta.

## 6. Report
One line: title, day, time. If no suitable slot found, say so and why — do not force-book.
