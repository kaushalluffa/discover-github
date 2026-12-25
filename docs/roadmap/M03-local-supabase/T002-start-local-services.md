# M03-T002 — Start local services

[M03 overview](README.md) · Requires [M03-T001](T001-pin-and-initialize-supabase.md)

## Files

- `docs/local-setup.md`

## Expected result

```text
Supabase local stack
```

## Steps

1. Run ./discovery-engine/node_modules/.bin/supabase start and ./discovery-engine/node_modules/.bin/supabase status
2. Record nonsecret API/Studio/database ports
3. Open Studio
4. Confirm Docker containers healthy.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase start
./discovery-engine/node_modules/.bin/supabase status
```

## Checks

- [ ] Studio loads.
- [ ] Status lists database and Auth.

**Next** [M03-T003 — Configure local DB connection](T003-configure-local-db-connection.md)
