# M04-T010 — Add indexes and search contract

[M04 overview](README.md)

## Read first

[PostgreSQL multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html) — How does column order affect an index for filtering by language and sorting by stars?

## Files to create or modify

- **Generate, then edit** `supabase/migrations/<timestamp>_indexes.sql`
- **Create** `supabase/local/006_indexes.sql`

## Expected result

```text
stable sort stars DESC NULLS LAST, github_id DESC
```

## Steps

1. Add B-tree for publication/date/stars, language and stable tie-break
2. GIN topics/search if measured
3. Index review queue
4. Use EXPLAIN on synthetic rows.

**Next** [M04-T011 — Configure grants and RLS](T011-configure-grants-and-rls.md)
