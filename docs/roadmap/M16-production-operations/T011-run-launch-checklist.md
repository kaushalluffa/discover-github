# M16-T011 — Run launch checklist

[M16 overview](README.md) · Requires [M16-T010](T010-verify-backups-and-rollback.md)

## Files

- `docs/runbooks/launch.md`
- `discover-github/e2e/smoke.spec.ts`

## Expected result

```text
release gate
```

## Steps

1. Run frozen installs and package checks for the engine and website. Run browser tests against local fixtures before approved production smoke checks.
2. Verify RLS, mobile, public browse, auth/save, one publish, withdrawal, error states, backup and domain
3. Record release commit.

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

- [ ] All required checks green or launch blocked.
- [ ] Document known limitations.

**Next** [M17-T001 — Schedule incremental discovery](../M17-future-enhancements/T001-schedule-incremental-discovery.md)
