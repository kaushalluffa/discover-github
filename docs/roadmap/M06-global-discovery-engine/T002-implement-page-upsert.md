# M06-T002 — Implement page upsert

[M06 overview](README.md)

## Read first

[PostgreSQL INSERT and ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html) — Which columns should stay untouched when a repository appears a second time?

## Files to create or modify

- **Create** `discovery-engine/src/database/inventory.ts`

## Expected result

```text
upsertPage(tx: PoolClient, rows: InventoryInput[]): Promise<PageCounts>
```

## Steps

1. Use parameterized batch insert ON CONFLICT github_id
2. Update listing-owned fields only
3. Preserve first discovered date and review
4. Reject private records
5. Handle null metadata without stale overwrite.

**Next** [M06-T003 — Implement checkpoint storage](T003-implement-checkpoint-storage.md)
