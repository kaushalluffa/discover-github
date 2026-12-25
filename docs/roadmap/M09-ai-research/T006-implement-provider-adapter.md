# M09-T006 — Implement provider adapter

[M09 overview](README.md) · Requires [M09-T005](T005-write-prompt-and-trust-rules.md)

## Files

- `discovery-engine/src/research/provider.ts`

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
6. Fake adapter for tests.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Fake adapter success/timeout/invalid response tested.
- [ ] No automatic paid call.

**Next** [M09-T007 — Persist research results](T007-persist-research-results.md)
