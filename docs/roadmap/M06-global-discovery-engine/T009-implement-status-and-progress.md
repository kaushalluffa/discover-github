# M06-T009 — Implement status and progress

[M06 overview](README.md) · Requires [M06-T008](T008-handle-shutdown-and-rate-limits.md)

## Files

- `discovery-engine/src/commands/discover-status.ts`

## Expected result

```text
discover status
```

## Steps

1. Read job and checkpoint
2. Display pages, inserted/updated, remaining quota, next cursor, time, stop reason
3. Avoid COUNT(*) every page.

## Commands

```bash
pnpm --dir discovery-engine run cli discover status
```

## Checks

- [ ] Empty DB status clear.
- [ ] Completed/stopped jobs distinguishable.

**Next** [M06-T010 — Implement incremental and reconciliation](T010-implement-incremental-and-reconciliation.md)
