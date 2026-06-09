# Procedure — setup-skill-permissions

Paths:
- Skills root: `${CLAUDE_PLUGIN_ROOT}/skills/`
- Project settings: `.claude/settings.json`

Scope guard: operate ONLY on the project `settings.json` above. Never read, modify, or reference the user/global `~/.claude/settings.json`.

## Steps

1. **Find skills.** Recursively find all skill definition files under the skills root.
   - When run inside the installed plugin, the skills root is `${CLAUDE_PLUGIN_ROOT}/skills/`:
     `find "${CLAUDE_PLUGIN_ROOT}/skills" -iname 'SKILL.md' -o -iname 'skill.md'`
   - When run in a workspace that has its own local `.claude/skills/` directory, also scan it:
     `find .claude/skills -iname 'SKILL.md' -o -iname 'skill.md'`

2. **Parse `allowed-tools`.** For each `SKILL.md`, read its YAML frontmatter and extract the `allowed-tools` field. The value is a comma-separated list of tool permission strings, e.g.:
   `Read, Write, Edit, Bash(find *), mcp__mcp-ical__create_event`
   Split on commas and trim surrounding whitespace from each entry. A skill with no `allowed-tools` field contributes nothing.

3. **Merge.** Collect every entry from every skill into one set, deduplicate exact matches, and sort alphabetically (case-sensitive ASCII sort is fine).

4. **Read existing settings.** Read the project `settings.json`. If it does not exist, treat it as `{}`. Set `permissions.allow` to the merged sorted list from step 3. Preserve any existing `permissions.deny`, `permissions.ask`, and every other top-level key untouched — replace ONLY `permissions.allow`. If `permissions` is absent, create it.

5. **Write.** Write `settings.json` back as valid JSON with 2-space indentation and a trailing newline.

6. **Report.** State: number of skills scanned, number of unique permissions, and the final `allow` list.
