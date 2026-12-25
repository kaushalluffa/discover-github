# M06-T009 — Implement status and progress

[M06 overview](README.md)

## Read first

[PostgreSQL joins](https://www.postgresql.org/docs/current/queries-table-expressions.html) — Which join keeps a new job visible before its first checkpoint exists?

## Files to create or modify

- **Create** `discovery-engine/src/commands/discover-status.ts`

## Expected result

```text
discover status
```

## Steps

1. Read job and checkpoint
2. Display pages, inserted/updated, remaining quota, next cursor, time, stop reason
3. Avoid COUNT(*) every page.

## Commands

```bash
pnpm --dir discovery-engine run cli discover status
```

**Next** [M06-T010 — Implement incremental and reconciliation](T010-implement-incremental-and-reconciliation.md)
