# M06-T008 — Handle shutdown and rate limits

[M06 overview](README.md)

## Read first

[Node.js signal events](https://nodejs.org/api/process.html#signal-events) — What changes when you register a handler for Ctrl+C during a database write?

## Files to create or modify

- **Create** `discovery-engine/src/discovery/shutdown.ts`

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

**Next** [M06-T009 — Implement status and progress](T009-implement-status-and-progress.md)
