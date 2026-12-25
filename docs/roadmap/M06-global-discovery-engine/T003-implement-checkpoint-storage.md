# M06-T003 — Implement checkpoint storage

[M06 overview](README.md)

## Read first

[GitHub’s since parameter](https://docs.github.com/en/rest/repos/repos#list-public-repositories) — What should the next run remember when the final response has no next link?

## Files to create or modify

- **Create** `discovery-engine/src/database/checkpoints.ts`

## Expected result

```text
loadCheckpoint(stream: string): Promise<Checkpoint>
```

## Steps

1. Store next URL/cursor, highwater and last success
2. Initial URL /repositories?since=0
3. Compare cursor monotonically
4. Store terminal observation without losing last seen ID.

**Next** [M06-T004 — Implement atomic page transaction](T004-implement-atomic-page-transaction.md)
