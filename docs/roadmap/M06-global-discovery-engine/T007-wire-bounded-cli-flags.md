# M06-T007 — Wire bounded CLI flags

[M06 overview](README.md) · Requires [M06-T006](T006-implement-discovery-loop.md)

## Files

- `discovery-engine/src/commands/discover.ts`

## Expected result

```text
discover run --max-pages N --max-requests N --max-minutes N
```

## Steps

1. Parse positive bounded integers
2. Defaults from config
3. Show current cursor and estimated request budget
4. Expose --resume as equivalent continuation
5. Reject unlimited default runs.

## Commands

```bash
pnpm --dir discovery-engine run cli discover run --max-pages 2 --max-requests 2 --max-minutes 5
```

## Checks

- [ ] pnpm --dir discovery-engine run cli discover run --max-pages 2 stops at 2.
- [ ] Invalid flags fail.

**Next** [M06-T008 — Handle shutdown and rate limits](T008-handle-shutdown-and-rate-limits.md)
