# M12-T007 — Define card component contract

[M12 overview](README.md)

## Read first

[shadcn/ui Card](https://ui.shadcn.com/docs/components/card) — Which parts of the card can disappear when a repo has no description or language?

## Files to create or modify

- **Create** `discover-github/src/components/repository-card.tsx`

## Expected result

```text
RepositoryCard({ repo, saved, onSave })
```

## Steps

1. Use shadcn Card with name/full_name, description, stars/forks/language/topic tags and links
2. Show unknown stats explicitly
3. Avoid clickable nesting
4. Responsive truncation.

**Next** [Browse the catalogue](../M13-public-catalogue/README.md)
