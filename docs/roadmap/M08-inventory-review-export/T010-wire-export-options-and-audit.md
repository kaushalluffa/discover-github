# M08-T010 — Wire export options and audit

[M08 overview](README.md)

## Read first

[ExcelJS streaming reader](https://github.com/exceljs/exceljs#streaming-xlsx) — How could you count rows across sheets without loading the whole export into memory?

## Files to create or modify

- **Create** `discovery-engine/src/commands/export.ts`

## Expected result

```text
repos export --out PATH --limit N
```

## Steps

1. Support all/filtered/selected IDs, progress, manifest query/row counts
2. No overwrite without confirm

## Commands

```bash
pnpm --dir discovery-engine run cli repos export --out exports/sample.xlsx --limit 100
```

**Next** [Research selected repos](../M09-ai-research/README.md)
