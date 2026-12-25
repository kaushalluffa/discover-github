# M02-T008 — Implement the existing CLI entrypoint

[M02 overview](README.md) · Requires [M02-T007](T007-define-environment-validation.md)

## Files

- `discovery-engine/cli.ts`
- `discovery-engine/package.json`
- `discovery-engine/test/cli.test.ts`

## Expected result

Implement main(argv: string[]): Promise<number> in the existing empty CLI file.

## Steps

1. Wire the cli script to tsx cli.ts and parse arguments with Node parseArgs or a reviewed parser.
2. Add help and version output. Route future commands to src/commands/ and set process.exitCode for failures.
3. Test help and invalid arguments without credentials.

## Commands

```bash
pnpm --dir discovery-engine run cli --help
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Help exits zero without configuration.
- [ ] Unknown commands exit nonzero and report usage.

## Troubleshooting

Check the script path relative to discovery-engine and look for credential checks during module import.

**Next** [M02-T009 — Run package checks in CI](T009-add-root-scripts-and-ci-checks.md)
