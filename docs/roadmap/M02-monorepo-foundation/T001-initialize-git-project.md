# M02-T001 — Check the existing repository and ignore rules

[M02 overview](README.md)

## Read first

[Git ignore rules](https://git-scm.com/docs/gitignore) — Why might Git still track a file after you add an ignore rule?

## Files to create or modify

- **Create** `README.md`
- **Create** `.gitignore`

## Expected result

One repository contains the two projects and the roadmap.

## Steps

1. Confirm the Git root and preserve the scaffold and existing CLI file.
2. Link docs/roadmap/00-START-HERE.md from the root README.
3. Ignore dependencies, build output, local environment files, logs, backups and exports. Allow sanitized .env.example files.

## Commands

```bash
git rev-parse --show-toplevel

git check-ignore discovery-engine/.env discover-github/.env discovery-engine/node_modules/example
```

## Troubleshooting

Use git check-ignore -v on individual paths to identify the applicable rule.

**Next** [M02-T002 — Check the discovery engine package](T002-initialize-npm-workspaces.md)
