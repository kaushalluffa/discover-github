# M05-T005 — Track API rate limits

[M05 overview](README.md)

## Read first

[GitHub rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) — Which headers tell you how many requests remain and when the quota resets?

## Files to create or modify

- **Create** `discovery-engine/src/github/rate-limit.ts`

## Expected result

```text
parseRateLimit(headers: Headers): RateState
```

## Steps

1. Read limit/remaining/reset/resource and Retry-After
2. Parse epoch seconds carefully
3. Budgets shared across discovery and enrichment
4. Preserve last observed headers.

**Next** [M05-T006 — Classify failures and retries](T006-classify-failures-and-retries.md)
