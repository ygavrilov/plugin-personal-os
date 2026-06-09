---
name: sop-schedule
description: SOP for scheduling a task onto the calendar. Finds a free slot respecting the user's configured work-rhythm and daily-slot rules, then creates the event. Degrades gracefully when no calendar MCP is present. Use when a worker is delegated a SCHEDULE task.
allowed-tools: Read, mcp__mcp-ical__create_event, mcp__mcp-ical__list_events, mcp__mcp-ical__list_calendars
argument-hint: [task to schedule]
---

SOP: schedule a task onto the calendar.

Follow [procedure.md](procedure.md) exactly.

Calendars are config-driven — read the **## Config** section of the workspace `CLAUDE.md` for the primary calendar (where new events are created) and any read-only reference calendars. If `mcp_ical_present = n`, the procedure degrades gracefully: it recommends a slot and notes it in the task/plan instead of creating an event.
