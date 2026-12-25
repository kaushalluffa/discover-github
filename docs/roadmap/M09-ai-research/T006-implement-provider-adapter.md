# M09-T006 — Implement provider adapter

[M09 overview](README.md)

## Read first

[AWS on timeouts and retries](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — When could retrying a timed-out request charge you twice?

## Files to create or modify

- **Create** `discovery-engine/src/research/provider.ts`

## Expected result

```text
generate(input: Prompt, signal: AbortSignal): Promise<ProviderResult>
```

## Steps

1. Use selected official SDK or fetch
2. Pin model/config
3. Timeout and bounded retry
4. Cap output
5. Parse usage and errors

**Next** [M09-T007 — Persist research results](T007-persist-research-results.md)
