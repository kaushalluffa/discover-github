# M16-T009 — Add monitoring and logs

[M16 overview](README.md)

## Read first

[Cloudflare Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) — If you use Workers, how would you trace a failed request without logging session data?

## Files to create or modify

- **Create** `discovery-engine/src/logging.ts`
- **Optional notes** `docs/runbooks/monitoring.md`

## Expected result

```text
structured log fields
```

## Steps

1. Record run ID, counters, latency, errors and rate limits
2. Redact keys and notes
3. Website error reporting with privacy-safe context
4. Define alerts for stalled jobs and failures.

**Next** [Ideas for later](../M17-future-enhancements/README.md)
