# M06-T005 — Implement job locking

[M06 overview](README.md) · Requires [M06-T004](T004-implement-atomic-page-transaction.md)

## Files

- `discovery-engine/src/database/jobs.ts`

## Expected result

```text
withStreamLock<T>(stream: string, run: () => Promise<T>): Promise<T>
```

## Steps

1. Use dedicated connection advisory lock or lease with ownership
2. Reject concurrent same-stream runners
3. Release in finally
4. Record stale job recovery.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Second worker refuses.
- [ ] Crash/restart can recover.
- [ ] No duplicate cursor updates.

**Next** [M06-T006 — Implement discovery loop](T006-implement-discovery-loop.md)
