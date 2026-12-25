# M09-T003 — Build explicit selection command

[M09 overview](README.md)

## Read first

[Command Line Interface Guidelines](https://clig.dev/) — Read the section on dangerous actions. How should a paid command behave when it cannot ask for confirmation?

## Files to create or modify

- **Create** `discovery-engine/src/commands/research.ts`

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

**Next** [M09-T004 — Prepare evidence bundle](T004-prepare-evidence-bundle.md)
