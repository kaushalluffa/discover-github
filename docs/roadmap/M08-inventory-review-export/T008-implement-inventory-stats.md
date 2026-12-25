# M08-T008 — Implement inventory stats

[M08 overview](README.md) · Requires [M08-T007](T007-implement-notes.md)

## Files

- `discovery-engine/src/commands/stats.ts`

## Expected result

```text
repos stats
```

## Steps

1. Count by review, star-known coverage, language, stale metadata, per job
2. Expensive counts on demand
3. Show measured date.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Totals reconcile with fixtures.
- [ ] Unknown separate from zero.

**Next** [M08-T009 — Implement streaming XLSX export](T009-implement-streaming-xlsx-export.md)
