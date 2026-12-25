# M10-T001 — Define editorial contract

[M10 overview](README.md)

## Read first

[CommonMark on raw HTML](https://spec.commonmark.org/0.31.2/#raw-html) — Which Markdown inputs could introduce HTML into an article?

## Files to create or modify

- **Optional notes** `docs/contracts/articles.md`
- **Create** `discovery-engine/src/shared/article.ts`

## Expected result

```text
ArticleDraftSchema
```

## Steps

1. Choose Markdown without raw HTML
2. Required title/slug/body only if article exists
3. Support draft/review/approved history
4. Define length and link validation.

**Next** [M10-T002 — Create private draft command](T002-create-private-draft-command.md)
