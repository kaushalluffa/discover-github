# M04-T007 — Create public catalogue migration

[M04 overview](README.md)

## Read first

[Choosing what Supabase exposes](https://supabase.com/docs/guides/api/securing-your-api) — Which fields belong in the public catalogue, and which should stay on your Mac?

## Files to create or modify

- **Generate, then edit** `supabase/migrations/<timestamp>_catalogue.sql`

## Expected result

```text
public.repositories
```

## Steps

1. Use github_id bigint unique and stable id-based slug
2. Card fields, metadata source timestamps, published_at/withdrawn_at
3. Curated description separate
4. Store only allowlisted public values.

**Next** [M04-T008 — Create public article migration](T008-create-public-article-migration.md)
