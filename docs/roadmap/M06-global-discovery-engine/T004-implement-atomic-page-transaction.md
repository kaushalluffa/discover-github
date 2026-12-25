# M06-T004 — Implement atomic page transaction

[M06 overview](README.md)

## Read first

[Transactions with node-postgres](https://node-postgres.com/features/transactions) — Why must the repository writes and checkpoint update use the same database client?

## Files to create or modify

- **Create** `discovery-engine/src/database/commit-page.ts`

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

**Next** [M06-T005 — Implement job locking](T005-implement-job-locking.md)
