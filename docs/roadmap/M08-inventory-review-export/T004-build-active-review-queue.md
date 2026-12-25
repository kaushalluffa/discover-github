# M08-T004 — Build active review queue

[M08 overview](README.md) · Requires [M08-T003](T003-build-cli-listing.md)

## Files

- `discovery-engine/src/database/review.ts`

## Expected result

```text
getReviewQueue(query: InventoryQuery): Promise<InventoryPage>
```

## Steps

1. Join latest review/default pending
2. Exclude handled records from default
3. Allow explicit historical filter
4. Never change original discovery time.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Approved/excluded removed.
- [ ] Pending/reopened appears.
- [ ] List still includes excluded when requested.

**Next** [M08-T005 — Implement review transitions](T005-implement-review-transitions.md)
