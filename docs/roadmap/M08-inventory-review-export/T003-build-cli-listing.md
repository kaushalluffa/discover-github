# M08-T003 — Build CLI listing

[M08 overview](README.md) · Requires [M08-T002](T002-build-inventory-query.md)

## Files

- `discovery-engine/src/commands/repos.ts`

## Expected result

```text
repos list --sort stars --limit 25
```

## Steps

1. Format compact table or JSON
2. Truncate columns without losing ID
3. Show unknown stars as unknown
4. Print cursor/filter summary.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Output includes IDs and correct order.
- [ ] Empty list returns success.

**Next** [M08-T004 — Build active review queue](T004-build-active-review-queue.md)
