# M05-T007 — Implement request scheduler

[M05 overview](README.md)

## Read first

[GitHub request pacing](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api) — Why should discovery and metadata requests share one queue?

## Files to create or modify

- **Create** `discovery-engine/src/github/scheduler.ts`

## Expected result

```text
schedule<T>(work: () => Promise<T>, signal: AbortSignal): Promise<T>
```

## Steps

1. Start sequential
2. Cap requests, minutes and pace
3. Reserve quota for interactive work
4. Stop on threshold or cancel while waiting
5. Never bypass restrictions.

**Next** [M05-T008 — Add repository detail endpoints](T008-add-repository-detail-endpoints.md)
