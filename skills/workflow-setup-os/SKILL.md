---
name: workflow-setup-os
description: First-run (and re-run) setup wizard for Personal OS. Detects missing or partial config in the workspace CLAUDE.md ## Config section, runs a grouped interview (identity, work rhythm, optional daily slots, calendars + mcp_ical y/n), writes the answers into the Config section in place, copies framework.md from template, scaffolds the workspace (wiki/, tasks/, weeks/, drafts/, research/, inbox.md), and runs setup-skill-permissions. Idempotent — re-running offers per-group keep/change and never destroys user data. Invoke when the user says "set up personal os", "setup wizard", "first run", "onboard me", "configure personal os", or after installing the plugin into a fresh workspace.
allowed-tools: Read, Write, Edit, Bash, Skill, Glob
argument-hint: [optional — "reconfigure <group>" to jump straight to a group]
---

# Personal OS — Setup Wizard

PA-orchestrated first-run wizard. It personalizes a freshly-installed Personal OS:
fills the **## Config** section of the workspace `CLAUDE.md`, lays down
`framework.md` from template, and scaffolds the empty workspace folders. It is
**idempotent** — safe to re-run; it never overwrites user data.

Follow [wizard.md](wizard.md) exactly.

## Key rules

1. **Config lives in CLAUDE.md.** There is no separate config file. The wizard
   edits the **## Config** section of the workspace `CLAUDE.md` in place. If the
   workspace has no `CLAUDE.md`, copy it from
   `${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md.template` first.
2. **Dimensions are deferred.** Do NOT ask for framework dimensions or weights.
   They are established later during the user's first quarterly/weekly planning
   session via `sop-plan`. The wizard leaves that Config subsection as TBD and
   says so.
3. **Idempotent.** On re-run, for each group show the current value and offer
   keep / change. Never wipe existing user content. Never recreate a folder that
   already has user files; only create what is missing.
4. **Graceful calendar handling.** Ask `mcp_ical_present` (y/n). If `n`, record it
   so `sop-schedule` and `sop-plan` degrade gracefully (note schedules in
   tasks/plans instead of creating events).

## Templates (plugin-internal)

- `${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md.template`
- `${CLAUDE_PLUGIN_ROOT}/templates/framework.md.template`
- `${CLAUDE_PLUGIN_ROOT}/templates/wiki-SCHEMA.md.template`
- `${CLAUDE_PLUGIN_ROOT}/templates/task-template.md.template`
