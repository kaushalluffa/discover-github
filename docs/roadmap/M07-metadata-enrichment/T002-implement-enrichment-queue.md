# M07-T002 — Implement enrichment queue

[M07 overview](README.md) · Requires [M07-T001](T001-define-enrichment-priority.md)

## Files

- `supabase/local/008_enrichment_queue.sql`
- `discovery-engine/src/database/enrichment-queue.ts`

## Expected result

```text
claimEnrichment(limit: number): Promise<QueueItem[]>
```

## Steps

1. Store pending/running/retry/done/failed with type, attempt count and next retry
2. Unique active repo/type
3. Claim with row lock
4. Recover stale claims.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Duplicate requests dedupe.
- [ ] Concurrent claims disjoint.

**Next** [M07-T003 — Persist detail metadata](T003-persist-detail-metadata.md)
