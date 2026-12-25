# M05-T003 — Implement response validation

[M05 overview](README.md) · Requires [M05-T002](T002-implement-http-configuration.md)

## Files

- `discovery-engine/src/github/schemas.ts`

## Expected result

```text
parseListing(input: unknown): ListingRepository[]
```

## Steps

1. Validate required IDs and public flag, optional fields, reject unsafe IDs
2. Use Zod or equivalent
3. Record invalid page error, do not silently skip entries.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Malformed required field throws, optional absence accepted.
- [ ] Invalid payload never advances checkpoint.

**Next** [M05-T004 — Parse pagination Link header](T004-parse-pagination-link-header.md)
