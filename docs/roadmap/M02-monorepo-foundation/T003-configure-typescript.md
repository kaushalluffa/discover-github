# M02-T003 — Configure TypeScript

[M02 overview](README.md) · Requires [M02-T002](T002-initialize-npm-workspaces.md)

## Files

- `discovery-engine/tsconfig.json`
- `discovery-engine/package.json`
- `discovery-engine/pnpm-lock.yaml`

## Expected result

The CLI uses strict NodeNext resolution. The web package retains its bundler configuration.

## Steps

1. Add TypeScript, tsx and Node types compatible with ADR-002.
2. Enable strict, noUncheckedIndexedAccess, NodeNext module and resolution settings, and noEmit. Include cli.ts, src/ and test/.
3. Add a typecheck script running tsc. Verify a temporary type error, then remove the fixture.

## Commands

```bash
pnpm --dir discovery-engine add -D typescript @types/node tsx
pnpm --dir discovery-engine run typecheck
```

## Checks

- [ ] The incompatible assignment fails typecheck.
- [ ] The clean engine passes without changing web aliases.

## Troubleshooting

Inspect include patterns if the compiler skips cli.ts.

**Next** [M02-T004 — Define engine module boundaries](T004-set-workspace-exports.md)
