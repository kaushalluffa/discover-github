# M03-T003 — Configure local DB connection

[M03 overview](README.md) · Requires [M03-T002](T002-start-local-services.md)

## Files

- `discovery-engine/.env.example`
- `discovery-engine/src/database/local.ts`

## Expected result

```text
getLocalPool(config: Config): Pool
```

## Steps

1. Install pg and @types/pg
2. Use local connection string from CLI status
3. Enforce loopback in discovery config
4. Do not expose DB credentials to web.

## Commands

```bash
pnpm --dir discovery-engine add pg
pnpm --dir discovery-engine add -D @types/pg
# Use psql with a local-only DSN supplied from private env:
psql "$LOCAL_DATABASE_URL" -c "select current_database(), current_user;"
```

## Checks

- [ ] SELECT current_database() via Node succeeds.
- [ ] Remote URL rejected by local connector.

**Next** [M03-T004 — Verify local Auth](T004-verify-local-auth.md)
