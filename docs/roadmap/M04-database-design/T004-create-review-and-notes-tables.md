# M04-T004 — Create review and notes tables

[M04 overview](README.md) · Requires [M04-T003](T003-create-discovery-state-tables.md)

## Files

- `supabase/local/003_review.sql`

## Expected result

```text
research.reviews, notes
```

## Steps

1. Use FK github_id
2. Separate review status enum/check, reason, updated_at
3. Append note records
4. Define exclusion recovery and default pending without duplicated inventory.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Excluded status persists on metadata upsert.
- [ ] Orphan note rejected.

**Next** [M04-T005 — Create research and enrichment tables](T005-create-research-and-enrichment-tables.md)
