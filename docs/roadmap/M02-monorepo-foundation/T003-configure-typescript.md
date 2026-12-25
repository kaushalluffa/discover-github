# M02-T003 — Configure TypeScript

[M02 overview](README.md)

## Read first

[TypeScript configuration](https://www.typescriptlang.org/tsconfig/) — Compare strict, noEmit and include with the checks you want for cli.ts.

## Files to create or modify

- **Create** `discovery-engine/tsconfig.json`

## Expected result

The CLI uses strict NodeNext resolution. The web package retains its bundler configuration.

## Steps

1. Check the installed TypeScript, tsx and Node types against your chosen versions.
2. Enable strict, noUncheckedIndexedAccess, NodeNext module and resolution settings, and noEmit. Include cli.ts and src/.

## Commands

```bash
pnpm --dir discovery-engine list typescript @types/node tsx
```

## Troubleshooting

Inspect include patterns if the compiler skips cli.ts.

**Next** [M02-T004 — Define engine module boundaries](T004-set-workspace-exports.md)
