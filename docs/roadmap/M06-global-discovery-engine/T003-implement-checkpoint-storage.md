# M06-T003 — Implement checkpoint storage

[M06 overview](README.md) · Requires [M06-T002](T002-implement-page-upsert.md)

## Files

- `discovery-engine/src/database/checkpoints.ts`

## Expected result

```text
loadCheckpoint(stream: string): Promise<Checkpoint>
```

## Steps

1. Store next URL/cursor, highwater and last success
2. Initial URL /repositories?since=0
3. Compare cursor monotonically
4. Store terminal observation without losing last seen ID.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Missing stream initializes.
- [ ] Unchanged/decreasing cursor fails.
- [ ] End retains highwater.

**Next** [M06-T004 — Implement atomic page transaction](T004-implement-atomic-page-transaction.md)
