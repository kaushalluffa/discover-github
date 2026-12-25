# M05-T003 — Implement response validation

[M05 overview](README.md)

## Read first

[Zod validation](https://zod.dev/basics) — How can `safeParse` tell you which record in a page failed validation?

## Files to create or modify

- **Create** `discovery-engine/src/github/schemas.ts`

## Expected result

```text
parseListing(input: unknown): ListingRepository[]
```

## Steps

1. Validate required IDs and public flag, optional fields, reject unsafe IDs
2. Use Zod or equivalent
3. Record invalid page error, do not silently skip entries.

**Next** [M05-T004 — Parse pagination Link header](T004-parse-pagination-link-header.md)
