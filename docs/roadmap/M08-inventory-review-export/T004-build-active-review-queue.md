# M08-T004 — Build active review queue

[M08 overview](README.md)

## Read first

[PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html) — Study DISTINCT ON and ORDER BY. How would you find the latest review and still include repos with no review?

## Files to create or modify

- **Create** `discovery-engine/src/database/review.ts`

## Expected result

```text
getReviewQueue(query: InventoryQuery): Promise<InventoryPage>
```

## Steps

1. Join latest review/default pending
2. Exclude handled records from default
3. Allow explicit historical filter
4. Never change original discovery time.

**Next** [M08-T005 — Implement review transitions](T005-implement-review-transitions.md)
