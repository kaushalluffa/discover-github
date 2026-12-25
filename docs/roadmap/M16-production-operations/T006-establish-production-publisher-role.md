# M16-T006 — Establish production publisher role

[M16 overview](README.md)

## Read first

[Supabase Postgres roles](https://supabase.com/docs/guides/database/postgres/roles) — Which permissions let the publisher update approved repos while keeping saved lists private?

## Files to create or modify

- **Generate, then edit** `supabase/migrations/<timestamp>_publisher_grants.sql`
- **Optional notes** `docs/runbooks/publishing.md`

## Expected result

```text
least privilege publisher
```

## Steps

1. Grant only required public tables/receipt functions to publisher role or restricted RPC
2. No auth/saves write grants
3. Use server-only direct credential

**Next** [M16-T007 — Execute first selective publication](T007-execute-first-selective-publication.md)
