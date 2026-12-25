# M03-T004 — Verify local Auth

[M03 overview](README.md) · Requires [M03-T003](T003-configure-local-db-connection.md)

## Files

- `docs/local-setup.md`

## Expected result

```text
local test identity
```

## Steps

1. Use Studio/Auth or local test signup
2. Inspect mail catcher
3. Keep test user separate from real user accounts
4. Document expected URLs.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Check command flags against the pinned version:
./discovery-engine/node_modules/.bin/supabase --help
```

## Checks

- [ ] Test sign-up/sign-in verified locally.
- [ ] No production credentials.

**Next** [M03-T005 — Create migration smoke test](T005-create-migration-smoke-test.md)
