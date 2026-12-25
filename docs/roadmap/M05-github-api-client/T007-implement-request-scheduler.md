# M05-T007 — Implement request scheduler

[M05 overview](README.md) · Requires [M05-T006](T006-classify-failures-and-retries.md)

## Files

- `discovery-engine/src/github/scheduler.ts`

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

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Fake clock proves request cap and cancellation.
- [ ] No parallel burst.

**Next** [M05-T008 — Add repository detail endpoints](T008-add-repository-detail-endpoints.md)
