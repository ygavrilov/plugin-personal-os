# Setup Wizard — Procedure

All paths are workspace-relative (the user's Personal OS workspace = cwd) unless
prefixed with `${CLAUDE_PLUGIN_ROOT}` (plugin-internal templates).

## Step 0 — Ensure CLAUDE.md exists

1. If `CLAUDE.md` does not exist in the workspace, copy it from
   `${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md.template`:
   `cp "${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md.template" CLAUDE.md`
2. Read `CLAUDE.md` and locate the **## Config** section. This section is the only
   thing the wizard edits in `CLAUDE.md`.

## Step 1 — Detect state (decide first-run vs re-run)

Read the current values under **## Config**. Treat a value as "unset" when it is
`TBD`, empty, or a placeholder comment. Build a per-group status:

| Group | Fields |
| ----- | ------ |
| identity | Name, Role/title, Employer/org, Timezone, Primary working language |
| work-rhythm | Work-hour start, Anchor meeting, Calls window, No-go hours |
| daily-slots | the optional slot table |
| calendars | `mcp_ical_present`, Primary calendar, Read-only reference calendars |

If all groups are set → say "Config already complete" and offer to reconfigure a
specific group; otherwise proceed with only the unset groups (but always allow the
user to revisit any group).

If the argument names a group (e.g. `reconfigure calendars`), jump straight to it.

## Step 2 — Grouped interview

One group at a time. For each group: show the current value (if any), ask the
group's questions in one message, wait for the answer. Accept "skip" (leave as-is)
and "done" (stop interviewing, proceed to scaffold with what's collected).

### Group A — Identity
Ask: name, role/title, employer or org, timezone (IANA, e.g. `Europe/Berlin`),
primary working language (default English).

### Group B — Work rhythm
Ask: when the work day starts; the anchor meeting (a recurring fixed point to keep
clear, e.g. a daily standup — or "none"); the calls window (when meetings are
acceptable); any no-go hours.

### Group C — Daily schedule slots (optional)
Ask: "Do you want to model recurring daily slots (e.g. a morning focus slot, a
commute, a gym block)? If so, list each slot, the condition it applies under, and
what it's best for. Otherwise say skip." Fill the table or leave it empty.

### Group D — Calendars
Ask:
1. "Is a calendar MCP server configured in this environment? (y/n)" → set
   `mcp_ical_present`. If unsure, default `n`.
2. If `y`: the primary calendar name (where new events are created); any
   read-only reference calendars (read but never written).
3. If `n`: note that scheduling will degrade gracefully — `sop-schedule` and
   `sop-plan` will recommend slots and record them in the task/plan rather than
   creating calendar events.

### Framework dimensions — DEFERRED (do not ask)
Tell the user: "Your benefit dimensions and weights are set during your first
quarterly or weekly planning session (run `sop-plan` later). I'm leaving that part
of the config as TBD for now."

## Step 3 — Write config into CLAUDE.md (in place)

For each collected value, edit the corresponding line/row inside the **## Config**
section of `CLAUDE.md`, replacing `TBD`/placeholder with the user's value. Do NOT
touch anything outside the Config section. Leave the Framework dimensions
subsection as its deferred placeholder.

## Step 4 — Lay down framework.md

If `framework.md` does not exist in the workspace, copy it from template:
`cp "${CLAUDE_PLUGIN_ROOT}/templates/framework.md.template" framework.md`
If it already exists, leave it untouched (idempotent).

## Step 5 — Scaffold the workspace (create only what is missing)

Create these only if absent — never overwrite existing files:

1. `wiki/` with:
   - `wiki/SCHEMA.md` ← copy from `${CLAUDE_PLUGIN_ROOT}/templates/wiki-SCHEMA.md.template` (only if missing)
   - `wiki/index.md` ← empty catalog stub (only if missing)
   - `wiki/log.md` ← empty log stub (only if missing)
   - `wiki/pages/sources/`, `wiki/pages/concepts/`, `wiki/pages/entities/`, `wiki/pages/topics/` (mkdir -p)
2. `tasks/` with:
   - `tasks/open/`, `tasks/in-progress/`, `tasks/done/`, `tasks/cancelled/` (mkdir -p)
   - `tasks/_template.md` ← copy from `${CLAUDE_PLUGIN_ROOT}/templates/task-template.md.template` (only if missing)
   - `tasks/INDEX.md` ← empty index stub (only if missing)
3. `weeks/` (mkdir -p)
4. `drafts/` (mkdir -p)
5. `research/` (mkdir -p)
6. `inbox.md` ← empty file (only if missing)
7. `raw/` (mkdir -p)

Suggested stub contents:
- `wiki/index.md`: a header `# Wiki Index` plus the four empty sections (Sources, Concepts, Entities, Topics).
- `wiki/log.md`: a header `# Wiki Log`.
- `tasks/INDEX.md`: a header `# Task Index` with empty Summary/Open/In progress/Recently closed sections.
- `inbox.md`: a header `# Inbox`.

Use a guarded shell pattern, e.g.:
```
mkdir -p wiki/pages/sources wiki/pages/concepts wiki/pages/entities wiki/pages/topics \
         tasks/open tasks/in-progress tasks/done tasks/cancelled weeks drafts research raw
[ -f wiki/SCHEMA.md ]   || cp "${CLAUDE_PLUGIN_ROOT}/templates/wiki-SCHEMA.md.template" wiki/SCHEMA.md
[ -f tasks/_template.md ] || cp "${CLAUDE_PLUGIN_ROOT}/templates/task-template.md.template" tasks/_template.md
```
(Write the index/log/inbox stubs with the Write tool only when the file is absent.)

## Step 6 — Permissions

Invoke the `setup-skill-permissions` skill via the Skill tool to regenerate the
workspace `.claude/settings.json` allowlist from the plugin's skill set.

## Step 7 — Summary (numbered)

Echo a numbered summary:
1. Config groups written (identity / work-rhythm / daily-slots / calendars), with
   which were set vs skipped.
2. `mcp_ical_present` value and what it means for scheduling.
3. framework.md status (created / already present) + reminder that dimensions are
   set during the first planning session.
4. Folders/files scaffolded (and which were already present).
5. Permissions regenerated.
6. Suggested next step: run `sop-plan` (quarterly or weekly) to establish benefit
   dimensions and weights, then start capturing tasks.
