# M10-T005 — Approve exact article revision

[M10 overview](README.md) · Requires [M10-T004](T004-implement-claims-and-link-review.md), [M09-T008](../M09-ai-research/T008-implement-human-review-and-rerun.md)

## Files

- `discovery-engine/src/database/editorial.ts`

## Expected result

```text
approveArticle(id: string, revision: number): Promise<Approval>
```

## Steps

1. Store approved revision hash
2. Editor changes create new draft, never mutate approved copy
3. Explicit withdrawal independent of repo.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Edit after approval requires reapprove.
- [ ] Approved artifact can reproduce exact payload.

**Next** [M10-T006 — Test editorial lifecycle](T006-test-editorial-lifecycle.md)
