# M08-T009 — Implement streaming XLSX export

[M08 overview](README.md) · Requires [M08-T008](T008-implement-inventory-stats.md)

## Files

- `discovery-engine/src/export/xlsx.ts`

## Expected result

```text
exportInventory(query: InventoryQuery, path: string): Promise<ExportResult>
```

## Steps

1. Install exceljs
2. Stream rows with stable pagination
3. Enforce Excel 1048576 rows per sheet including header
4. Split sheets or files
5. Neutralize formula-like untrusted strings
6. No private notes by default.

## Commands

```bash
pnpm --dir discovery-engine add exceljs
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Export zero/null correctly.
- [ ] Formula text inert.
- [ ] Row rollover tested with tiny synthetic cap.

## Coding notes

Use ExcelJS streaming WorkbookWriter and commit individual rows, then worksheet and workbook. Avoid holding all rows in memory. For split-sheet test, inject configured maxDataRows=2 and export 5 rows; expected data counts 2,2,1. Default hard limit is 1,048,575 data rows per sheet if one header row is used. Store descriptions and URL text as string cells; never set a formula from input fields. Handle leading =,+,-,@ defensively when exporting text, including downstream CSV conversion. Verify workbook readback, not only file existence.

**Next** [M08-T010 — Wire export options and audit](T010-wire-export-options-and-audit.md)
