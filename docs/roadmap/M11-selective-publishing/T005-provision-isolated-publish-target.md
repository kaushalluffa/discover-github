# M11-T005 — Provision isolated publish target

[M11 overview](README.md) · Requires [M11-T004](T004-implement-explicit-batch-approval.md)

## Files

- `docs/runbooks/publishing.md`
- `discovery-engine/src/publishing/target.ts`

## Expected result

```text
resolveTarget(env: Config, target: string): PublishTarget
```

## Steps

1. Use disposable second local Postgres/Supabase target first
2. Production project only configured at M16
3. Check exact expected project ref, environment and DSN
4. Separate least-privileged publisher credentials.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Local discovery cannot target hosted.
- [ ] Staging and production ref mismatch refused.

**Next** [M11-T006 — Implement production transaction](T006-implement-production-transaction.md)
