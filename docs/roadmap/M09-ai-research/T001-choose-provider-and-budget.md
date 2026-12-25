# M09-T001 — Choose provider and budget

[M09 overview](README.md) · Requires [M08-T010](../M08-inventory-review-export/T010-wire-export-options-and-audit.md)

## Files

- `docs/decisions/ADR-006-ai.md`

## Expected result

```text
AIConfig = { model, maxInput, maxOutput, maxCost }
```

## Steps

1. Compare provider structured output, pricing, data handling and model availability at implementation
2. Choose API or manual adapter
3. Set per-run cap and consent
4. No calls on discovery.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Decision and budget documented.
- [ ] Missing AI key disables research only.

**Next** [M09-T002 — Define research schema](T002-define-research-schema.md)
