# M16-T009 — Add monitoring and logs

[M16 overview](README.md) · Requires [M16-T008](T008-configure-metadata-refresh-operations.md)

## Files

- `discovery-engine/src/logging.ts`
- `docs/runbooks/monitoring.md`

## Expected result

```text
structured log fields
```

## Steps

1. Record run ID, counters, latency, errors and rate limits
2. Redact keys and notes
3. Website error reporting with privacy-safe context
4. Define alerts for stalled jobs and failures.

## Commands

```bash
pnpm --dir discovery-engine install --frozen-lockfile
pnpm --dir discovery-engine run lint
pnpm --dir discovery-engine run typecheck
pnpm --dir discovery-engine run test
pnpm --dir discovery-engine run cli --help
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github exec tsc --noEmit
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github run build
pnpm --dir discover-github exec playwright test
```

## Checks

- [ ] Synthetic failure visible.
- [ ] No secrets in logs.
- [ ] Documented investigation steps.

**Next** [M16-T010 — Verify backups and rollback](T010-verify-backups-and-rollback.md)
