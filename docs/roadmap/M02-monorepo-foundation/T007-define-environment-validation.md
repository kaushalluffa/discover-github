# M02-T007 — Define environment validation

[M02 overview](README.md) · Requires [M02-T006](T006-add-test-runner.md)

## Files

- `discovery-engine/src/config.ts`
- `discovery-engine/.env.example`
- `discovery-engine/test/config.test.ts`
- `discovery-engine/package.json`
- `discovery-engine/pnpm-lock.yaml`

## Expected result

Validate settings only for the selected command.

## Steps

1. Define Zod schemas for LOCAL_DATABASE_URL, GITHUB_TOKEN and request limits. Document loading local settings with sanitized examples.
2. Isolate the optional AI key and require PROD_DATABASE_URL and expected project reference only for gated production operations.
3. Test redaction and missing configuration with synthetic inputs.

## Commands

```bash
pnpm --dir discovery-engine add zod
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Missing variables are reported by name without values.
- [ ] Help requires no credentials and local commands never require production access.

## Troubleshooting

Inspect schema selection without printing environment values.

**Next** [M02-T008 — Implement the existing CLI entrypoint](T008-create-cli-entrypoint.md)
