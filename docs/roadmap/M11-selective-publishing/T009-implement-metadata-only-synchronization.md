# M11-T009 — Implement metadata-only synchronization

[M11 overview](README.md) · Requires [M11-T008](T008-implement-batch-reports.md)

## Files

- `discovery-engine/src/publishing/sync.ts`

## Expected result

```text
publish sync --id ID --target staging
```

## Steps

1. Require already-published and verified public
2. Update GitHub-owned fields only with freshness guard
3. Preserve article, editorial text and published_at
4. Preview first.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] New stars update.
- [ ] Original article and saves unchanged.
- [ ] Stale metadata rejected.

**Next** [M11-T010 — Implement withdrawal](T010-implement-withdrawal.md)
