# M08-T005 — Implement review transitions

[M08 overview](README.md) · Requires [M08-T004](T004-build-active-review-queue.md)

## Files

- `discovery-engine/src/commands/review.ts`

## Expected result

```text
repos review --id ID --status approved
```

## Steps

1. Use transition matrix M00
2. Validate ID and status
3. Require reason for rejection/exclusion
4. Record actor/time
5. Publishing state independent.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Invalid transition fails.
- [ ] Metadata refresh preserves state.

**Next** [M08-T006 — Implement exclusion and restore](T006-implement-exclusion-and-restore.md)
