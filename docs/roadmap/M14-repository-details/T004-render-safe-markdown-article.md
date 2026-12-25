# M14-T004 — Render safe Markdown article

[M14 overview](README.md)

## Read first

[react-markdown security notes](https://github.com/remarkjs/react-markdown) — Read the Security section. How could plugins or custom links make untrusted Markdown unsafe?

## Files to create or modify

- **Create** `discover-github/src/components/article.tsx`

## Expected result

```text
Article({ markdown })
```

## Steps

1. Install maintained Markdown renderer
2. Disable raw HTML, sanitize links/images, restrict protocols
3. No content execution
4. Use semantic headings and code styles.

**Next** [M14-T005 — Add navigation and sharing metadata](T005-add-navigation-and-sharing-metadata.md)
