# M09-T009 — Test cost and failure gates

[M09 overview](README.md) · Requires [M09-T008](T008-implement-human-review-and-rerun.md)

## Files

- `discovery-engine/test/research.test.ts`

## Expected result

```text
mock provider suite
```

## Steps

1. Test no selection, excluded, missing README, injection-like text, invalid output, cost cap, provider failure, retry, cancellation
2. Perform tiny live run only with explicit consent.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Mock suite passes.
- [ ] AI usage never triggered by discover/enrich/list.

**Next** [M10-T001 — Define editorial contract](../M10-editorial-workflow/T001-define-editorial-contract.md)
