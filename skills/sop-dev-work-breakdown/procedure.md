# sop-dev-work-breakdown → procedure

## Steps

1. **Read project context** — `PROJECT_CONTEXT.md` + approved ADD. Extract: in-scope features, out-of-scope items, data model, endpoints, routes, stack constraints.
2. **Define Foundation block** — everything that must exist before any feature work. Adapt to the actual stack from PROJECT_CONTEXT.md (do not assume a specific framework). Typically: infra/provisioning, reverse-proxy/routing, base backend scaffold, base frontend scaffold, database baseline + seed, deployment process. Mark each with an owner (backend / frontend / devops / shared). Foundation is always on the critical path.
3. **Identify features from scope** — list every discrete user-facing capability. Each must be independently deliverable + testable.
4. **Break each feature into layer tasks** — only layers that apply: **DB** (migration/seed), **API** (endpoints), **Admin/Client UI** (views/components), **Public** (SSR/static pages). Assign owner (`backend`/`frontend`). Mark **blocked by** and **blocks**.
5. **Identify critical path** — longest sequence of dependent tasks. Within a feature: DB → API → [UI | Public]. Across features: shared-DB features serialise, independent features parallelise. Mark each task `critical` or `parallel`.
6. **Produce parallelism map** — what backend and frontend can do simultaneously; earliest point frontend can start feature work (Foundation done + DB done + API contract agreed).
7. **Produce the WBD** — compile into the template below; review against PROJECT_CONTEXT.md scope (nothing missing, nothing out-of-scope).

## Output: WBD template

```
# WBD: [Project Name]

## Foundation
| Task | Owner | Blocks |
|------|-------|--------|
| … | backend/frontend/devops | … |

## Features
### [Feature Name]
| Layer | Task | Owner | Blocked by | Blocks |
|-------|------|-------|------------|--------|
| DB | Migration: [table] | backend | Foundation | API tasks |
| API | [METHOD] /api/... | backend | DB migration | UI, Public |
| UI | [View] — [desc] | frontend | API | — |
| Public | [Page] — [desc] | backend | DB migration | — |
*Repeat per feature.*

## Critical Path
[Foundation → feature DB → API → (UI | Public) …]  Mark [CRITICAL] on the longest chain.

## Parallelism Map
| Phase | Backend | Frontend |
|-------|---------|----------|
| … | … | … |
```

## Definition of done

- [ ] Foundation block defined with all prerequisites.
- [ ] Every feature broken into vertical slices.
- [ ] Each task has one owner + explicit blocked-by/blocks.
- [ ] Critical path identified.
- [ ] Parallelism map produced.
- [ ] Nothing outside scope appears.
