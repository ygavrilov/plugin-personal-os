# sop-dev-ingest-repo → procedure

Goal: produce a populated `<repo>/.claude/PROJECT_CONTEXT.md` for an existing project.

## Tools

Use **semble** as the primary exploration tool — 98% fewer tokens than grep+read.

```bash
semble search "authentication flow" <repo>
semble search "entry points routes controllers" <repo>
semble search "database migrations schema" <repo>
semble find-related src/Controller/UsersController.php 12 <repo>
```

Use `Read` only when a semble chunk lacks context. Use `Grep` only for exhaustive exact-string matches.

## Analysis dimensions

1. **Technology** — language(s) + versions, framework(s), key deps (`composer.json`/`package.json`/`requirements.txt`), infra (Docker, nginx, CI), database engine + ORM + migration tool.
2. **Architecture** — pattern (MVC, monolith, API+SPA, microservices), entry points, where business logic lives, frontend shape, API style.
3. **Standards** — directory structure, naming conventions, config/secrets pattern, testing approach.
4. **State** — phase (active/maintenance/legacy), health (recent commits, tests), known issues, deployment state.

## Steps

1. **Bootstrap** — read `README.md`, manifest files, `Makefile`, CI config.
2. **Map technology** — read manifests directly; record confirmed stack only.
3. **Search architecture** — semble: `"entry points request routing"`, `"service layer business logic"`, `"database models entities"`.
4. **Search standards** — semble: `"class naming conventions"`, `"configuration environment setup"`, `"test suite unit integration"`.
5. **Assess state** — `git log --oneline -20`, scan TODOs, check test presence.
6. **Confirm with user** — summarize findings in 5–7 bullets; ask to confirm before writing. **Mandatory.**
7. **Write PROJECT_CONTEXT.md** — confirmed findings only; follow [project-context-schema.md](project-context-schema.md).

## Rules

- Confirm before writing (step 6) — never write context unconfirmed.
- semble before grep.
- One-liners in the output file — no prose.
- Only confirmed tech; never speculative.
- Unclear dimension → list in Open Questions, do not guess.

## personal-os notes

- This is a **leaf SOP a single worker runs** — it does not fan out. The worker reports the produced PROJECT_CONTEXT.md path back to PA.
- Durable knowledge surfaced here that is repo-independent (e.g. a reusable pattern) → flag to PA for `sop-wiki` ingest. PROJECT_CONTEXT.md itself lives in the target repo, not in the personal-os wiki.
