# M04-T009 — Create saved data migration

[M04 overview](README.md) · Requires [M04-T008](T008-create-public-article-migration.md)

## Files

- `supabase/migrations/<timestamp>_saved.sql`

## Expected result

```text
public.saved_repositories
```

## Steps

1. Composite PK user_id/repository_id, FK auth.users and public repo
2. Created_at
3. User deletion cascades saves
4. Withdrawal preserves bookmark row.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Duplicate save prevented.
- [ ] Deletion cascade verified in fixture.

**Next** [M04-T010 — Add indexes and search contract](T010-add-indexes-and-search-contract.md)
