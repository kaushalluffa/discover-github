# M02-T002 — Check the discovery engine package

[M02 overview](README.md)

## Read first

[pnpm install](https://pnpm.io/cli/install) — When should a frozen lockfile cause an install to fail?

## Files to create or modify

- **Review** `discovery-engine/package.json`
- **Managed by pnpm** `discovery-engine/pnpm-lock.yaml`

## Expected result

Each package owns its manifest, dependencies and lockfile.

## Steps

1. Review the existing ESM package and its pnpm pin. Mark the package private if it will only run locally.
2. Keep the existing engine lockfile. Let pnpm update it when dependencies change. Preserve discover-github/pnpm-workspace.yaml and its build permissions.
3. Check each install independently. Keep package manager configuration inside each project.

**Next** [M02-T003 — Configure TypeScript](T003-configure-typescript.md)
