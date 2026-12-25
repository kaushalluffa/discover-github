# M02-T002 — Initialize the discovery engine package

[M02 overview](README.md) · Requires [M02-T001](T001-initialize-git-project.md)

## Files

- `discovery-engine/package.json`
- `discovery-engine/pnpm-lock.yaml`

## Expected result

Each package owns its manifest, dependencies and lockfile.

## Steps

1. Create a private ESM manifest around the existing cli.ts. Use the Node and pnpm versions from ADR-002.
2. Generate the engine lockfile. Preserve discover-github/pnpm-workspace.yaml and its build permissions.
3. Check each install independently. Keep package manager configuration inside each project.

## Commands

```bash
pnpm --dir discovery-engine install
pnpm --dir discovery-engine install --frozen-lockfile
pnpm --dir discover-github install --frozen-lockfile
git status --short
```

## Checks

- [ ] Both frozen installs succeed.
- [ ] The web manifest and lockfile remain unchanged and no root lockfile appears.

## Troubleshooting

Inspect the working directory and pnpm version before considering lockfile changes.

**Next** [M02-T003 — Configure TypeScript](T003-configure-typescript.md)
