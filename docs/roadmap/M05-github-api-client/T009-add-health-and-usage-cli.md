# M05-T009 — Add health and usage CLI

[M05 overview](README.md)

## Read first

[GitHub rate limit status](https://docs.github.com/en/rest/rate-limit/rate-limit#get-rate-limit-status-for-the-authenticated-user) — Which values would you display for the core and search quotas?

## Files to create or modify

- **Create** `discovery-engine/src/commands/github.ts`

## Expected result

```text
github health
```

## Steps

1. Wire command to small authenticated request
2. Display status, resource quota, reset UTC and budget
3. Redact authorization

**Next** [Find repos and resume downloads](../M06-global-discovery-engine/README.md)
