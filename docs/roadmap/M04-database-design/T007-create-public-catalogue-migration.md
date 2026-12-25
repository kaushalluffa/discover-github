# M04-T007 — Create public catalogue migration

[M04 overview](README.md) · Requires [M04-T006](T006-create-local-editorial-and-publication-staging.md)

## Files

- `supabase/migrations/<timestamp>_catalogue.sql`

## Expected result

```text
public.repositories
```

## Steps

1. Use github_id bigint unique and stable id-based slug
2. Card fields, metadata source timestamps, published_at/withdrawn_at
3. Curated description separate
4. Store only allowlisted public values.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Unique GitHub ID and slug.
- [ ] Hidden rows available only to privileged role.

**Next** [M04-T008 — Create public article migration](T008-create-public-article-migration.md)
