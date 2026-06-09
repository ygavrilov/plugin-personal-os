# Creating calendar events from a weekly plan

## Config gate

Read the **## Config** section of the workspace `CLAUDE.md` first. If
`mcp_ical_present = n` (or no calendar MCP tool is available), DO NOT create
events — instead record each scheduled item as a noted line in the weekly plan
file and tell the user the calendar step was skipped. Continue below only when a
calendar MCP is present.

## Calendar

Always use the **primary calendar** named in the Config section. Confirm it
exists via `mcp__mcp-ical__list_calendars` before creating events. Never write to
any calendar Config marks as read-only reference.

## What to create

One event per scheduled item from the plan:
- Focus blocks (deep-work sessions tied to current priorities)
- Fixed commitments (kickoffs, syncs, presentations, calls)
- Externally-owned events (e.g. items that live in a separate work calendar) —
  still add a personal calendar block as a reminder

## Timing rules

Apply the work-rhythm and optional daily-slot rules from the Config section. If
the user has daily slots defined (e.g. morning focus slot, calls window),
place each item in the slot that matches its type. When Config is sparse:
- Deep/focus work → a quiet morning or post-commitment slot.
- Calls/meetings → inside the configured calls window; keep the anchor meeting clear.
- Respect any no-go hours.

## Reminders

- Standard: `alarms_minutes_offsets: [15]`
- Presentations, reports, stakeholder calls: `alarms_minutes_offsets: [30]`

## Event notes

Add context to each event:
- Focus blocks: what to accomplish, specific deliverable
- Meetings/calls: agenda items to clarify, preparation needed
- Kickoffs: questions to ask about scope, deliverables, timeline

## Execution

Create all events in parallel. After all created, confirm with a table:
event name + datetime.

## Note

Some calendar MCPs (including mcp-ical) have no delete tool — the user must
delete calendar events manually.
