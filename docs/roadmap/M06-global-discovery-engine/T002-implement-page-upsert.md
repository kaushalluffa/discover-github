# M06-T002 — Implement page upsert

[M06 overview](README.md) · Requires [M06-T001](T001-normalize-listing-records.md)

## Files

- `discovery-engine/src/database/inventory.ts`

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

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Repeat page inserts no duplicates.
- [ ] Review notes and stats preserved.

**Next** [M06-T003 — Implement checkpoint storage](T003-implement-checkpoint-storage.md)
