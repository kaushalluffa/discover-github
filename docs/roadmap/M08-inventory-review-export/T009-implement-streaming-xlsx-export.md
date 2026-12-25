# M08-T009 — Implement streaming XLSX export

[M08 overview](README.md)

## Read first

[ExcelJS streaming writer](https://github.com/exceljs/exceljs#streaming-xlsx) — When can you release a row from memory, and what must you commit before closing the file?

## Files to create or modify

- **Create** `discovery-engine/src/export/xlsx.ts`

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
```

## Coding notes

Use ExcelJS streaming WorkbookWriter and commit individual rows, then worksheet and workbook. Avoid holding all rows in memory.  Default hard limit is 1,048,575 data rows per sheet if one header row is used. Store descriptions and URL text as string cells; never set a formula from input fields. Handle leading =,+,-,@ defensively when exporting text, including downstream CSV conversion.

**Next** [M08-T010 — Wire export options and audit](T010-wire-export-options-and-audit.md)
