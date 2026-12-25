# M02-T005 — Add lint and format tooling

[M02 overview](README.md) · Requires [M02-T004](T004-set-workspace-exports.md)

## Files

- `discovery-engine/biome.json`
- `discovery-engine/package.json`
- `discovery-engine/pnpm-lock.yaml`

## Expected result

Use Biome for package-local lint and format checks.

## Steps

1. Review discover-github/biome.json and select rules compatible with Node.
2. Configure engine lint and format:check scripts to check authored files without writing changes. Exclude generated output.
3. Add a deliberate lint violation, verify the failure and remove it.

## Commands

```bash
pnpm --dir discovery-engine add -D @biomejs/biome
pnpm --dir discovery-engine run lint
pnpm --dir discovery-engine run format:check
pnpm --dir discover-github run lint
```

## Checks

- [ ] The deliberate violation fails lint.
- [ ] Both packages pass lint independently.

## Troubleshooting

Inspect Biome include rules if generated files appear.

**Next** [M02-T006 — Add test runner](T006-add-test-runner.md)
