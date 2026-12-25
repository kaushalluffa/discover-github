# M16-T003 — Review and deploy shared migrations

[M16 overview](README.md) · Requires [M16-T002](T002-create-hosted-supabase-project.md), [M04-T013](../M04-database-design/T013-verify-schema-and-backup-gate.md), [M11-T011](../M11-selective-publishing/T011-test-publication-gateway.md)

## Files

- `docs/runbooks/migrations.md`

## Expected result

```text
remote migration gate
```

## Steps

1. Check ./discovery-engine/node_modules/.bin/supabase --version and db push --help
2. ./discovery-engine/node_modules/.bin/supabase link --project-ref REF
3. For v3 ./discovery-engine/node_modules/.bin/supabase db push --remote --dry-run then --remote after confirming
4. For v2 use pinned docs/linked target
5. Never reset remote
6. Ensure private SQL excluded.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase --version
./discovery-engine/node_modules/.bin/supabase link --project-ref REF  # replace REF and verify target
./discovery-engine/node_modules/.bin/supabase db push --help
# v3: review explicit remote dry run; apply only when approved.
./discovery-engine/node_modules/.bin/supabase db push --remote --dry-run
# ./discovery-engine/node_modules/.bin/supabase db push --remote  # intentional gated action, never run on wrong target
```

## Checks

- [ ] Dry run list matches shared DDL.
- [ ] Migrations applied only to expected ref.
- [ ] RLS tests pass.

## Coding notes

For the pinned CLI v3, explicitly use --remote for linked project push, including dry run. For v2 consult the pinned CLI semantics (linked is often default). Check terminal output for the intended ref and list of migration filenames. Stop if anything under supabase/local appears or if migration drops/rewrites user data without an approved plan. On a shared migration introducing publisher privileges, review permissions and run a second gated migration only after M16-T006. Never use db reset --remote or --linked.

**Next** [M16-T004 — Configure production Auth and secrets](T004-configure-production-auth-and-secrets.md)
