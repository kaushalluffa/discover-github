# M08-T006 — Implement exclusion and restore

[M08 overview](README.md) · Requires [M08-T005](T005-implement-review-transitions.md)

## Files

- `discovery-engine/src/commands/exclude.ts`

## Expected result

```text
repos exclude --id ID --reason TEXT; repos reopen --id ID
```

## Steps

1. Retain inventory and review history, never delete
2. Prevent automatic discovery from reopening
3. Explicit restore only.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Replay does not resurrect excluded.
- [ ] Reopen adds audit entry.

**Next** [M08-T007 — Implement notes](T007-implement-notes.md)
