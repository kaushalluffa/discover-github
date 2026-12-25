# M10-T001 — Define editorial contract

[M10 overview](README.md) · Requires [M09-T009](../M09-ai-research/T009-test-cost-and-failure-gates.md)

## Files

- `docs/contracts/articles.md`
- `discovery-engine/src/shared/article.ts`

## Expected result

```text
ArticleDraftSchema
```

## Steps

1. Choose Markdown without raw HTML
2. Required title/slug/body only if article exists
3. Support draft/review/approved history
4. Define length and link validation.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Repo without article passes publish readiness.
- [ ] Empty article cannot be approved.

**Next** [M10-T002 — Create private draft command](T002-create-private-draft-command.md)
