# M04-T006 — Create local editorial and publication staging

[M04 overview](README.md) · Requires [M04-T005](T005-create-research-and-enrichment-tables.md)

## Files

- `supabase/local/005_publication.sql`

## Expected result

```text
research.articles, approvals, publication_attempts
```

## Steps

1. Separate draft and approved revision
2. Approved manifest hash, batch IDs, target ref, status, production receipt
3. Preserve logs and article history.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Edited draft invalidates approval.
- [ ] Historical attempts retained.

**Next** [M04-T007 — Create public catalogue migration](T007-create-public-catalogue-migration.md)
