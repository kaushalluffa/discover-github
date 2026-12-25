# M06-T004 — Implement atomic page transaction

[M06 overview](README.md) · Requires [M06-T003](T003-implement-checkpoint-storage.md), [M04-T003](../M04-database-design/T003-create-discovery-state-tables.md)

## Files

- `discovery-engine/src/database/commit-page.ts`

## Expected result

```text
commitPage(page: Page, expectedCursor: string): Promise<PageCounts>
```

## Steps

1. BEGIN
2. Verify expected checkpoint under lock
3. Upsert rows
4. Update checkpoint and counters in same transaction
5. COMMIT
6. ROLLBACK on any error.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Inject error after upsert and before commit: both rows and cursor unchanged.

## Coding notes

Keep one checked-out pg client for the entire transaction. Network requests happen **before** BEGIN; do not hold DB locks while waiting for GitHub.

```ts
const tx = await pool.connect()
try {
  await tx.query('BEGIN')
  await assertExpectedCursor(tx, stream, expectedCursor)
  const counts = await upsertPage(tx, page.rows)
  await advanceCheckpoint(tx, stream, page.nextUrl, counts)
  await tx.query('COMMIT')
  return counts
} catch (error) {
  await tx.query('ROLLBACK')
  throw error
} finally {
  tx.release()
}
```

Function names are proposed; use the earlier contracts. For the integration test, seed cursor 100, page IDs 101 and 102 and next=102. Inject an exception immediately after upsert: expected row count and cursor remain unchanged. Repeat without failure: both inserted, checkpoint moves to 102. Retrying with expected cursor 100 fails CAS; no duplicates. Re-read the database before attempting a new run if the commit acknowledgement was lost.

**Next** [M06-T005 — Implement job locking](T005-implement-job-locking.md)
