# M08-T007 — Implement notes

[M08 overview](README.md)

## Read first

[node-postgres parameterized queries](https://node-postgres.com/features/queries) — How would you store a note containing quotes and line breaks without changing the SQL?

## Files to create or modify

- **Create** `discovery-engine/src/commands/notes.ts`

## Expected result

```text
repos note --id ID --text TEXT
```

## Steps

1. Parameterize insert, limit note size
2. Private only
3. Show timestamps
4. Allow export only if explicitly requested.

**Next** [M08-T008 — Implement inventory stats](T008-implement-inventory-stats.md)
