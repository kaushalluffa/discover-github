# M13-T001 — Define URL search schema

[M13 overview](README.md) · Requires [M12-T008](../M12-website-foundation/T008-test-framework-build-and-responsive-shell.md)

## Files

- `discover-github/src/lib/catalogue-search.ts`

## Expected result

```text
parseSearch(raw: unknown): CatalogueSearch
```

## Steps

1. Validate q, language, topic, minStars, maxStars, sort, order, page, pageSize
2. Default stars desc, page=1, size=24 (proposed)
3. Max size 100
4. Clamp or reject invalid values consistently.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Invalid page and sort normalized.
- [ ] Zero minStars valid.
- [ ] Unknown parameters handled.

## Coding notes

Example validated URL: `/repos?language=TypeScript&sort=stars&order=desc&page=2`. Define defaults q="", sort=stars, order=desc, page=1, pageSize=24, language/topic unset. Parse numeric strings strictly; reject unsafe values, nonfinite numbers, minStars > maxStars and page beyond bounded maximum. For malformed URLs, use one documented policy: canonical defaults or explicit invalid-filter status. Do not silently turn unknown into 0. Check browser navigation with URL state as source of truth.

**Next** [M13-T002 — Define public query contract](T002-define-public-query-contract.md)
