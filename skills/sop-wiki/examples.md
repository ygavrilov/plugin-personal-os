# sop-wiki — Worked Examples

One worked example per sub-procedure. sop-wiki owns the mechanics directly — run
the SKILL.md Bootstrap (SCHEMA.md + index.md) before any sub-procedure. Names and
facts below are illustrative only.

---

## ingest — Inline knowledge from a message (needs staging)

**Delegated task:** STORE — "Vendor confirmed API access is provisioned through a
service account, not per-user SSO. Credentials come from the platform team, not the
helpdesk."

**Step 1 — Parse:** Durable reference fact, inline, no existing file.

**Step 2 — Stage:** Write verbatim to `raw/api-access-provisioning.md`:
```
# API access provisioning

Vendor confirmed API access is provisioned through a service account, not
per-user SSO. Credentials come from the platform team, not the helpdesk.
```

**Step 3 — Ingest:** Read the source. Write `pages/sources/api-access-provisioning.md`,
update the `acme-vendor` entity page and the `access-provisioning` concept page,
link source→topic and concept→source, update `index.md`, append `log.md`. Silent
(batch) unless the caller asked to discuss takeaways.

**Step 4 — Report:**
> Stored API access-provisioning fact. Source: `raw/api-access-provisioning.md`.
> Touched: source page + `acme-vendor` entity + `access-provisioning` concept; index + log updated.

> Variant: knowledge already at a path → skip staging, ingest that path.

---

## query — Related context for task breakdown

**Delegated task:** QUERY — "Before I break down the vendor onboarding task, what
related projects, decisions, or concepts already exist in the wiki?"

**Step 1 — Frame:** Question = "What do we know about vendor onboarding, and what
prior decisions or related work connect to it?"

**Step 2 — Answer:** Use `index.md` to find pages, read them in full, synthesize.

**Step 3 — Report:**
> Related context for vendor onboarding (from wiki):
> - `entities/acme-vendor.md` — vendor; onboarding owned by the platform team.
> - `topics/onboarding.md` — links a prior decision to standardize the service-account access flow.
> - `concepts/access-provisioning.md` — service account, not SSO.
> No existing subtask breakdown found — safe to author a new one.

---

## lint — Consistency check

**Delegated task:** LINT — "Run a health check on the wiki."

**Step 1 — Scan:** Read all pages under `wiki/pages/`, collect issues, append the
`log.md` health-check line.

**Step 2 — Report:**
> Wiki lint results:
> - Contradictions: none.
> - Orphans: `concepts/legacy-sso.md` has no inbound links.
> - Missing pages: "platform-team handoff" mentioned in 3 sources, no concept page.
> - Stale: `entities/acme-vendor.md` access claim flagged `<!-- stale -->`.
> - Suggested follow-ups: ingest the latest vendor email; query the onboarding timeline.
> Log appended.

---

## Anti-patterns (do NOT do these)

- Skipping the `index.md` update or `log.md` append on an ingest.
- Writing a page without frontmatter, or with a non-`kebab-case` filename.
- Answering a query from outside knowledge instead of wiki pages.
- Fixing issues during a lint (lint reports; ingest/edit fixes).
- Rewriting or summarizing a source before ingest — pass it through faithfully.
- Editing or overwriting an existing file in `raw/`.
