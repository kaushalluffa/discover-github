# M05-T009 — Add health and usage CLI

[M05 overview](README.md) · Requires [M05-T008](T008-add-repository-detail-endpoints.md)

## Files

- `discovery-engine/src/commands/github.ts`

## Expected result

```text
github health
```

## Steps

1. Wire command to small authenticated request
2. Display status, resource quota, reset UTC and budget
3. Redact authorization
4. Live smoke optional.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] pnpm --dir discovery-engine run cli github health reports values or actionable token error.

**Next** [M05-T010 — Test client edge cases](T010-test-client-edge-cases.md)
