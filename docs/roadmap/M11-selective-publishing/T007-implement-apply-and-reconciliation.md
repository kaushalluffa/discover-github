# M11-T007 — Implement apply and reconciliation

[M11 overview](README.md) · Requires [M11-T006](T006-implement-production-transaction.md)

## Files

- `discovery-engine/src/publishing/apply.ts`

## Expected result

```text
applyApproved(batchId: string, target: PublishTarget): Promise<ApplyResult>
```

## Steps

1. Revalidate frozen approval, require typed target confirmation, compute idempotency key
2. Write remote transaction then record local receipt
3. If ack lost query receipt to reconcile.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Simulate remote commit then local crash.
- [ ] Retry finds receipt.
- [ ] No extra repo.

## Coding notes

Two databases cannot share a normal single PostgreSQL transaction. Treat target receipt as authoritative on ambiguous acknowledgements. Local attempt -> remote transaction -> local success. If process dies after remote commit, query target receipt by operation ID; if matching fingerprint, write local success and stop; if missing, safely retry frozen manifest. Do not generate a new operation ID on each retry. Compare target project ref before any write.

**Next** [M11-T008 — Implement batch reports](T008-implement-batch-reports.md)
