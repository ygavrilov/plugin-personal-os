---
name: workflow-deliver-feature
description: PA orchestrator for end-to-end software delivery. Runs a feature/project through the SDLC by fanning out to workers running the sop-dev-* leaf SOPs in critical-path order — ingest-repo → requirements → architecture → work-breakdown → implement (per slice) → test. PA owns all fan-out and the gate between phases; workers never self-dispatch. Use when the user wants to "build a feature", "develop X", "deliver this project", "run the SDLC", or hands a dev project to personal-os.
allowed-tools: Read, Agent
argument-hint: [the feature/project to deliver + target repo path]
---

PA software-delivery orchestrator. PA does NO leaf work — only Read + delegate via Agent.

Follow [workflow.md](workflow.md) exactly.

Hard constraint: **workers cannot spawn workers — PA owns all fan-out.** Each phase is dispatched to a worker running a `sop-dev-*` SOP; PA gates between phases and collects results.
