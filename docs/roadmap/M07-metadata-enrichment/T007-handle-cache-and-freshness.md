# M07-T007 — Handle cache and freshness

[M07 overview](README.md)

## Read first

[GitHub conditional requests](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api#use-conditional-requests-if-appropriate) — Which header lets you reuse a saved response when GitHub returns 304?

## Files to create or modify

- **Create** `discovery-engine/src/enrichment/refresh.ts`

## Expected result

```text
needsRefresh(last: Date | null, ttlMs: number): boolean
```

## Steps

1. Use TTL and ETag conditional GET where supported
2. Handle 304 without deleting stored values
3. Record checked_at separately
4. Set published refresh priority.

**Next** [M07-T008 — Handle unavailable repositories](T008-handle-unavailable-repositories.md)
