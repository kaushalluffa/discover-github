# M03 — Local Supabase
**Status:** Not started  
**Purpose:** Run a persistent local PostgreSQL/Auth stack and prove recovery before ingestion.  
**Prerequisite:** [M02 complete](../M02-monorepo-foundation/README.md)

## Ordered tasks

- [ ] [M03-T001 — Pin and initialize Supabase](T001-pin-and-initialize-supabase.md)
- [ ] [M03-T002 — Start local services](T002-start-local-services.md)
- [ ] [M03-T003 — Configure local DB connection](T003-configure-local-db-connection.md)
- [ ] [M03-T004 — Verify local Auth](T004-verify-local-auth.md)
- [ ] [M03-T005 — Create migration smoke test](T005-create-migration-smoke-test.md)
- [ ] [M03-T006 — Plan private-schema provisioning](T006-plan-private-schema-provisioning.md)
- [ ] [M03-T007 — Create backup strategy](T007-create-backup-strategy.md)
- [ ] [M03-T008 — Prove restore and guarded reset](T008-prove-restore-and-guarded-reset.md)
- [ ] [M03-T009 — Verify stop/start persistence](T009-verify-stop-start-persistence.md)

## Common issues

- If a migration or connection fails, check local target/ports, migration order and SQL error position. Never solve a local issue using a remote reset.
- Run SQL assertions in a disposable local database or the local database test suite. Test both the permitted operation and the denied/rollback case in a transaction; restore the fixture afterwards.

## Verification commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Check command flags against the pinned version:
./discovery-engine/node_modules/.bin/supabase --help
```

Return to [master progress](../01-PROGRESS.md).
Next: [M04](../M04-database-design/README.md)
