# M08-T007 — Implement notes

[M08 overview](README.md) · Requires [M08-T006](T006-implement-exclusion-and-restore.md)

## Files

- `discovery-engine/src/commands/notes.ts`

## Expected result

```text
repos note --id ID --text TEXT
```

## Steps

1. Parameterize insert, limit note size
2. Private only
3. Show timestamps
4. Allow export only if explicitly requested.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Special characters preserved.
- [ ] No public payload includes notes.

**Next** [M08-T008 — Implement inventory stats](T008-implement-inventory-stats.md)
