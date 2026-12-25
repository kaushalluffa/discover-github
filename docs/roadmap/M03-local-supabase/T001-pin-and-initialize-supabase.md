# M03-T001 — Pin and initialize Supabase

[M03 overview](README.md) · Requires [M02-T010](../M02-monorepo-foundation/T010-establish-first-commit.md)

## Files

- `discovery-engine/package.json`
- `supabase/config.*`

## Expected result

```text
local CLI dependency
```

## Steps

1. Pin the approved Supabase CLI version in discovery-engine. Run its binary from the repository root to keep supabase/ there.
2. ./discovery-engine/node_modules/.bin/supabase init
3. Review generated config (filename varies by major)
4. Keep project ID gitrend.

## Commands

```bash
pnpm --dir discovery-engine add -D -E supabase@VERSION  # replace VERSION with approved pin
./discovery-engine/node_modules/.bin/supabase --version
./discovery-engine/node_modules/.bin/supabase db push --help
./discovery-engine/node_modules/.bin/supabase init
```

## Checks

- [ ] Config generated and CLI version matches M01.

**Next** [M03-T002 — Start local services](T002-start-local-services.md)
