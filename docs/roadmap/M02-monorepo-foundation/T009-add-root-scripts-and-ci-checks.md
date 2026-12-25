# M02-T009 — Run package checks in CI

[M02 overview](README.md) · Requires [M02-T008](T008-create-cli-entrypoint.md)

## Files

- `.github/workflows/check.yml`

## Expected result

Verify both packages from a clean checkout.

## Steps

1. Use pinned Node and pnpm versions. Run each package in a separate CI job with its own lockfile cache.
2. Exclude live credentials, publishing and deployment from these jobs.
3. Add web type and browser tests when their scripts land in M12.

## Commands

```bash
pnpm --dir discovery-engine install --frozen-lockfile
pnpm --dir discovery-engine run typecheck
pnpm --dir discovery-engine run lint
pnpm --dir discovery-engine run format:check
pnpm --dir discovery-engine run test
pnpm --dir discovery-engine run cli --help
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github run build
```

## Checks

- [ ] Both installs and all checks pass.
- [ ] A failure in either job fails the overall check.

## Troubleshooting

Reproduce a failing job with its pinned versions and frozen lockfile.

**Next** [M02-T010 — Verify the foundation](T010-establish-first-commit.md)
