# M07-T007 — Handle cache and freshness

[M07 overview](README.md) · Requires [M07-T006](T006-handle-topic-and-license-metadata.md)

## Files

- `discovery-engine/src/enrichment/refresh.ts`

## Expected result

```text
needsRefresh(last: Date | null, ttlMs: number): boolean
```

## Steps

1. Use TTL and ETag conditional GET where supported
2. Handle 304 without deleting stored values
3. Record checked_at separately
4. Set published refresh priority.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] 304 retains previous body and updates checked_at.
- [ ] Stale rows queued.

**Next** [M07-T008 — Handle unavailable repositories](T008-handle-unavailable-repositories.md)
