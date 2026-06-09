---
name: workflow-process-message
description: PA message processing protocol. Classify any incoming message into actions, route all branches in parallel. Use when processing any message, note, request, or input that needs to be acted on, stored, scheduled, or replied to.
when_to_use: Invoke when PA receives any input. Also invoke for "process this", "handle this", "what do I do with this".
allowed-tools: Read, Agent
argument-hint: [message or filename]
---

PA message processing protocol. Single entry point for all inputs.

Follow [workflow.md](workflow.md) exactly.

Wiki root: `wiki/`
Wiki SOP: `${CLAUDE_PLUGIN_ROOT}/skills/sop-wiki/SKILL.md`
Inbox: `inbox.md`
Drafts: `drafts/`
