# M07-T002 — Implement enrichment queue

[M07 overview](README.md)

## Read first

[PostgreSQL locking clauses](https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE) — Why is `SKIP LOCKED` useful when two workers try to claim the same job?

## Files to create or modify

- **Create** `supabase/local/008_enrichment_queue.sql`
- **Create** `discovery-engine/src/database/enrichment-queue.ts`

## Expected result

```text
claimEnrichment(limit: number): Promise<QueueItem[]>
```

## Steps

1. Store pending/running/retry/done/failed with type, attempt count and next retry
2. Unique active repo/type
3. Claim with row lock
4. Recover stale claims.

**Next** [M07-T003 — Persist detail metadata](T003-persist-detail-metadata.md)
