# M02-T006 — Add test runner

[M02 overview](README.md) · Requires [M02-T005](T005-add-lint-and-format-tooling.md)

## Files

- `discovery-engine/vitest.config.ts`
- `discovery-engine/test/smoke.test.ts`
- `discovery-engine/package.json`
- `discovery-engine/pnpm-lock.yaml`

## Expected result

The engine test script runs Vitest once. test:watch starts watch mode.

## Steps

1. Install Vitest and configure Node tests under test/.
2. Add a smoke assertion, check an intentional failure and restore the passing fixture.
3. Keep the default unit suite independent of the network, database and production credentials.

## Commands

```bash
pnpm --dir discovery-engine add -D vitest
pnpm --dir discovery-engine run test
```

## Checks

- [ ] The passing smoke test exits zero.
- [ ] A failing fixture exits nonzero.

## Troubleshooting

Check test discovery from the engine directory.

**Next** [M02-T007 — Define environment validation](T007-define-environment-validation.md)
