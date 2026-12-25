# M10-T006 — Test editorial lifecycle

[M10 overview](README.md) · Requires [M10-T005](T005-approve-exact-article-revision.md)

## Files

- `discovery-engine/test/articles.test.ts`

## Expected result

```text
article lifecycle suite
```

## Steps

1. Create repo with no article, draft, preview, approve, edit, withdraw article
2. Confirm metadata refresh doesn't overwrite human content.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] All states and preservation checked.
- [ ] No production writes.

**Next** [M11-T001 — Specify publication manifest](../M11-selective-publishing/T001-specify-publication-manifest.md)
