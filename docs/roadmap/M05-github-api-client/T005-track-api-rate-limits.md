# M05-T005 — Track API rate limits

[M05 overview](README.md) · Requires [M05-T004](T004-parse-pagination-link-header.md)

## Files

- `discovery-engine/src/github/rate-limit.ts`

## Expected result

```text
parseRateLimit(headers: Headers): RateState
```

## Steps

1. Read limit/remaining/reset/resource and Retry-After
2. Parse epoch seconds carefully
3. Budgets shared across discovery and enrichment
4. Preserve last observed headers.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Reset converted correctly.
- [ ] Missing headers handled.
- [ ] Quota displayed without token.

**Next** [M05-T006 — Classify failures and retries](T006-classify-failures-and-retries.md)
