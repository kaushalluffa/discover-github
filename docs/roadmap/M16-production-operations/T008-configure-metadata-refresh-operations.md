# M16-T008 — Configure metadata refresh operations

[M16 overview](README.md)

## Read first

[GitHub REST best practices](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api) — When can a refresh reuse a cached response, and when should the job pause?

## Files to create or modify

- **Optional notes** `docs/runbooks/refresh.md`

## Expected result

```text
manual refresh schedule
```

## Steps

1. Define manual cadence and quota budgets
2. Use enrich detail then publish sync for existing published records
3. Monitor stale/unavailable
4. Do not auto-publish new repos.

**Next** [M16-T009 — Add monitoring and logs](T009-add-monitoring-and-logs.md)
