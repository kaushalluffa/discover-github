# M03-T009 — Verify stop/start persistence

[M03 overview](README.md) · Requires [M03-T008](T008-prove-restore-and-guarded-reset.md)

## Files

- `docs/local-setup.md`

## Expected result

```text
local service runbook
```

## Steps

1. Insert test row, ./discovery-engine/node_modules/.bin/supabase stop then start (no destructive flags)
2. Confirm row
3. Record recovery and troubleshooting steps.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase stop
./discovery-engine/node_modules/.bin/supabase start
./discovery-engine/node_modules/.bin/supabase status
```

## Checks

- [ ] Row survives.
- [ ] Restore instructions checked.

**Next** [M04-T001 — Design canonical repository identity](../M04-database-design/T001-design-canonical-repository-identity.md)
