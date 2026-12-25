# M09-T008 — Implement human review and rerun

[M09 overview](README.md) · Requires [M09-T007](T007-persist-research-results.md)

## Files

- `discovery-engine/src/commands/research-review.ts`

## Expected result

```text
research review --id RUN_ID --approve
```

## Steps

1. Show summary and evidence
2. Mark reviewed or reject
3. Require explicit force for changed/same-source regeneration
4. Preserve previous revisions.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Review approval does not publish.
- [ ] Forced rerun creates new version.

**Next** [M09-T009 — Test cost and failure gates](T009-test-cost-and-failure-gates.md)
