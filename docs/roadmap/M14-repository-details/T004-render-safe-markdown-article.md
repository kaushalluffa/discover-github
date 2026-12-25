# M14-T004 — Render safe Markdown article

[M14 overview](README.md) · Requires [M14-T003](T003-build-detail-page.md)

## Files

- `discover-github/src/components/article.tsx`

## Expected result

```text
Article({ markdown })
```

## Steps

1. Install maintained Markdown renderer
2. Disable raw HTML, sanitize links/images, restrict protocols
3. No content execution
4. Use semantic headings and code styles.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Script and javascript links inert.
- [ ] Markdown sample readable.
- [ ] Article optional.

**Next** [M14-T005 — Add navigation and sharing metadata](T005-add-navigation-and-sharing-metadata.md)
