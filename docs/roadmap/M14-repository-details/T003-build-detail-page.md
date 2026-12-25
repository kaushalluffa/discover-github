# M14-T003 — Build detail page

[M14 overview](README.md) · Requires [M14-T002](T002-implement-public-detail-fetch.md)

## Files

- `discover-github/src/routes/repos/$slug.tsx`

## Expected result

```text
RepositoryDetailPage({ repo })
```

## Steps

1. Show description, source links, language/topics/license, stars/forks, last sync, optional approved summary
2. Distinguish GitHub vs editorial metadata.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Unknown fields labeled.
- [ ] Valid original GitHub link.
- [ ] No article placeholder needed.

**Next** [M14-T004 — Render safe Markdown article](T004-render-safe-markdown-article.md)
