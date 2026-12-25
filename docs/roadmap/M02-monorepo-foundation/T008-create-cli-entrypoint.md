# M02-T008 — Implement the existing CLI entrypoint

[M02 overview](README.md)

## Read first

[Commander quick start](https://github.com/tj/commander.js#quick-start) — Follow a flag from `program.option()` through `parse()` to `opts()`. What should `--help` do?

## Files to create or modify

- **Modify** `discovery-engine/cli.ts`
- **Modify** `discovery-engine/package.json`

## Expected result

Build on the existing Commander program. Aim for a `main(argv: string[]): Promise<number>` that returns the exit code.

## Steps

1. Keep the existing `dev` script. Add a `cli` script for `tsx cli.ts` and use Commander to parse arguments.
2. Add help and version output. Route future commands to src/commands/ and set process.exitCode for failures.

## Commands

```bash
pnpm --dir discovery-engine run cli --help
```

## Troubleshooting

Check the script path relative to discovery-engine and look for credential checks during module import.

**Next** [Start local Supabase](../M03-local-supabase/README.md)
