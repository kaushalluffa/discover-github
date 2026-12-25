# M11-T010 — Implement withdrawal

[M11 overview](README.md) · Requires [M11-T009](T009-implement-metadata-only-synchronization.md)

## Files

- `discovery-engine/src/publishing/withdraw.ts`

## Expected result

```text
publish withdraw --id ID --target staging
```

## Steps

1. Set withdrawn_at and related visibility
2. Preserve IDs/bookmarks/audit
3. Explicit confirmation and republish policy
4. No hard delete.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Public read hides repo and article.
- [ ] Bookmark record preserved but UI hides or labels unavailable.

**Next** [M11-T011 — Test publication gateway](T011-test-publication-gateway.md)
