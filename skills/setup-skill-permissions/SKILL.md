---
name: setup-skill-permissions
description: Scan every project skill's allowed-tools frontmatter and write a merged, deduplicated, sorted allowlist into the project .claude/settings.json, so all skill tool permissions are enabled by default with no per-session prompts. Use when the user says "setup skill permissions", "regenerate permissions", "update settings allowlist", or invokes /setup-skill-permissions. Re-run after any skill is created or its allowed-tools changes.
argument-hint: (no args)
allowed-tools: Read, Write, Bash(find *), Bash(grep *)
---

Regenerate the project permission allowlist from all skills' `allowed-tools`.

Follow [procedure.md](procedure.md) exactly.

Scope: project `.claude/settings.json` ONLY. Never touch the user/global `~/.claude/settings.json`.

Re-run this skill whenever a skill is added or its `allowed-tools` changes.
