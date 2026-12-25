# M02-T001 — Check the existing repository and ignore rules

[M02 overview](README.md) · Requires [M01-T008](../M01-environment-setup/T008-document-environment-gate.md)

## Files

- `README.md`
- `.gitignore`

## Expected result

One repository contains the two projects and the roadmap.

## Steps

1. Confirm the Git root and preserve the scaffold and existing CLI file.
2. Link docs/roadmap/00-START-HERE.md from the root README.
3. Ignore dependencies, build output, local environment files, logs, backups and exports. Allow sanitized .env.example files.

## Commands

```bash
git rev-parse --show-toplevel
git status --short
git check-ignore discovery-engine/.env discover-github/.env discovery-engine/node_modules/example
```

## Checks

- [ ] The root resolves to git-trend and the README links to the roadmap.
- [ ] The ignore check prints all three samples and both lockfiles can be tracked.

## Troubleshooting

Use git check-ignore -v on individual paths to identify the applicable rule.

**Next** [M02-T002 — Initialize the discovery engine package](T002-initialize-npm-workspaces.md)
