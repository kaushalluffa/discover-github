# M06-T008 — Handle shutdown and rate limits

[M06 overview](README.md) · Requires [M06-T007](T007-wire-bounded-cli-flags.md)

## Files

- `discovery-engine/src/discovery/shutdown.ts`

## Expected result

```text
installShutdown(controller: AbortController): () => void
```

## Steps

1. Handle SIGINT/SIGTERM
2. Stop requesting pages
3. Finish or roll back transaction
4. Respect quota reset
5. Record stopped/rate_limited/failed without leaking secrets.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Kill during mock fetch and during transaction.
- [ ] Committed state resumes correctly.

**Next** [M06-T009 — Implement status and progress](T009-implement-status-and-progress.md)
