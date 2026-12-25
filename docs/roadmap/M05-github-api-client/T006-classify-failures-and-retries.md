# M05-T006 — Classify failures and retries

[M05 overview](README.md) · Requires [M05-T005](T005-track-api-rate-limits.md)

## Files

- `discovery-engine/src/github/retry.ts`

## Expected result

```text
retryDecision(status: number, state: RateState): RetryDecision
```

## Steps

1. Handle 401 permanent
2. 403 secondary vs permissions
3. 429 retry
4. 5xx/timeouts bounded
5. Honor Retry-After or reset, minimum secondary delay, jitter and cancellation.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Mock clock verifies wait, max attempts and nonretryable 404.
- [ ] No busy loop.

## Coding notes

Use an injected clock and sleeper. Example cases:

| HTTP/condition | Expected |
|---|---|
| 401 | fail, prompt operator to check token |
| 403 with remaining=0 | wait until reset (if within run budget), otherwise pause |
| 429 with Retry-After: 30 | wait at least 30 seconds |
| 403 permission denied with quota remaining | fail, no endless retries |
| 503 then 200 | exponential backoff then success, bounded attempts |
| cancellation during wait | stop immediately without issuing next request |

When a secondary-limit response has no Retry-After and nonzero primary quota, follow GitHub's documented minimum wait and backoff; do not immediately retry. Always check the run's remaining time before sleeping.

**Next** [M05-T007 — Implement request scheduler](T007-implement-request-scheduler.md)
