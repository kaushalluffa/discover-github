# M04-T006 — Create local editorial and publication staging

[M04 overview](README.md)

## Read first

[PostgreSQL keys and constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) — How would a publication refer to the exact revision that was approved?

## Files to create or modify

- **Create** `supabase/local/005_publication.sql`

## Expected result

```text
research.articles, approvals, publication_attempts
```

## Steps

1. Separate draft and approved revision
2. Approved manifest hash, batch IDs, target ref, status, production receipt
3. Preserve logs and article history.

**Next** [M04-T007 — Create public catalogue migration](T007-create-public-catalogue-migration.md)
