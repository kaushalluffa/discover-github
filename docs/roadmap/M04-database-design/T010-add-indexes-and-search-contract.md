# M04-T010 — Add indexes and search contract

[M04 overview](README.md) · Requires [M04-T009](T009-create-saved-data-migration.md)

## Files

- `supabase/migrations/<timestamp>_indexes.sql`
- `supabase/local/006_indexes.sql`

## Expected result

```text
stable sort stars DESC NULLS LAST, github_id DESC
```

## Steps

1. Add B-tree for publication/date/stars, language and stable tie-break
2. GIN topics/search if measured
3. Index review queue
4. Use EXPLAIN on synthetic rows.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Expected queries bounded and indexed at scale.
- [ ] Deterministic ties.

**Next** [M04-T011 — Configure grants and RLS](T011-configure-grants-and-rls.md)
