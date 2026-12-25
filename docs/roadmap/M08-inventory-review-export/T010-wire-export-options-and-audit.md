# M08-T010 — Wire export options and audit

[M08 overview](README.md) · Requires [M08-T009](T009-implement-streaming-xlsx-export.md)

## Files

- `discovery-engine/src/commands/export.ts`
- `discovery-engine/test/export.test.ts`

## Expected result

```text
repos export --out PATH --limit N
```

## Steps

1. Support all/filtered/selected IDs, progress, manifest query/row counts
2. No overwrite without confirm
3. Test workbook readback and large streaming memory.

## Commands

```bash
pnpm --dir discovery-engine run cli repos export --out exports/sample.xlsx --limit 100
```

## Checks

- [ ] Workbook opens.
- [ ] Row count matches query.
- [ ] Target path safe.
- [ ] Interrupted file clearly incomplete.

**Next** [M09-T001 — Choose provider and budget](../M09-ai-research/T001-choose-provider-and-budget.md)
