# M09-T003 — Build explicit selection command

[M09 overview](README.md) · Requires [M09-T002](T002-define-research-schema.md), [M08-T005](../M08-inventory-review-export/T005-implement-review-transitions.md)

## Files

- `discovery-engine/src/commands/research.ts`

## Expected result

```text
research run --id ID --confirm
```

## Steps

1. Require ID and confirmation
2. Show estimated inputs and max cost
3. Reject excluded/private unless explicitly reopened
4. Create queued job keyed by source hash.

## Commands

```bash
# Mock adapter first; replace ID and use explicit confirmation only for approved provider.
pnpm --dir discovery-engine run cli research run --id ID --confirm
```

## Checks

- [ ] No selection means no provider call.
- [ ] Repeated selection reuses unchanged result unless force.

**Next** [M09-T004 — Prepare evidence bundle](T004-prepare-evidence-bundle.md)
