# M02-T007 — Define environment validation

[M02 overview](README.md)

## Read first

[Zod basics](https://zod.dev/basics) — How would you report a missing setting without printing its value?

## Files to create or modify

- **Create** `discovery-engine/src/config.ts`
- **Create** `discovery-engine/.env.example`
- **Modify** `discovery-engine/package.json`
- **Managed by pnpm** `discovery-engine/pnpm-lock.yaml`

## Expected result

Validate settings only for the selected command.

## Steps

1. Define Zod schemas for LOCAL_DATABASE_URL, GITHUB_TOKEN and request limits. Document loading local settings with sanitized examples.
2. Isolate the optional AI key and require PROD_DATABASE_URL and expected project reference only for gated production operations.

## Commands

```bash
pnpm --dir discovery-engine add zod
```

## Troubleshooting

Inspect schema selection without printing environment values.

**Next** [M02-T008 — Implement the existing CLI entrypoint](T008-create-cli-entrypoint.md)
