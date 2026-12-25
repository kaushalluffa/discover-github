# M08-T006 — Implement exclusion and restore

[M08 overview](README.md)

## Read first

[PostgreSQL INSERT](https://www.postgresql.org/docs/current/sql-insert.html) — Read ON CONFLICT. Which fields should a repeated discovery leave alone so excluded repos stay excluded?

## Files to create or modify

- **Create** `discovery-engine/src/commands/exclude.ts`

## Expected result

```text
repos exclude --id ID --reason TEXT; repos reopen --id ID
```

## Steps

1. Retain inventory and review history, never delete
2. Prevent automatic discovery from reopening
3. Explicit restore only.

**Next** [M08-T007 — Implement notes](T007-implement-notes.md)
