# M04-T008 — Create public article migration

[M04 overview](README.md) · Requires [M04-T007](T007-create-public-catalogue-migration.md)

## Files

- `supabase/migrations/<timestamp>_articles.sql`

## Expected result

```text
public.repository_articles
```

## Steps

1. Use repo FK, unique slug, title, Markdown body, published revision, published_at/withdrawn_at
2. Optional relation
3. Keep drafts local.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Repo without article valid.
- [ ] Orphan relation denied.

**Next** [M04-T009 — Create saved data migration](T009-create-saved-data-migration.md)
