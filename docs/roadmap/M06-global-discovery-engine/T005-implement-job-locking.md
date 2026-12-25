# M06-T005 — Implement job locking

[M06 overview](README.md)

## Read first

[PostgreSQL advisory locks](https://www.postgresql.org/docs/current/explicit-locking.html#ADVISORY-LOCKS) — Compare session and transaction locks. Which lasts across several page commits?

## Files to create or modify

- **Create** `discovery-engine/src/database/jobs.ts`

## Expected result

```text
withStreamLock<T>(stream: string, run: () => Promise<T>): Promise<T>
```

## Steps

1. Use dedicated connection advisory lock or lease with ownership
2. Reject concurrent same-stream runners
3. Release in finally
4. Record stale job recovery.

**Next** [M06-T006 — Implement discovery loop](T006-implement-discovery-loop.md)
