# M14-T003 — Build detail page

[M14 overview](README.md)

## Read first

[React conditional rendering](https://react.dev/learn/conditional-rendering) — Decide what the page should show when a license, summary or star count is missing.

## Files to create or modify

- **Create** `discover-github/src/routes/repos/$slug.tsx`

## Expected result

```text
RepositoryDetailPage({ repo })
```

## Steps

1. Show description, source links, language/topics/license, stars/forks, last sync, optional approved summary
2. Distinguish GitHub vs editorial metadata.

**Next** [M14-T004 — Render safe Markdown article](T004-render-safe-markdown-article.md)
