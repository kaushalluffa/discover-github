# M03-T008 — Prove restore and guarded reset

[M03 overview](README.md) · Requires [M03-T007](T007-create-backup-strategy.md)

## Files

- `scripts/restore-local.sh`
- `docs/runbooks/local-recovery.md`

## Expected result

```text
restoreLocal(archive,target)
```

## Steps

1. Restore test backup into disposable local DB
2. Compare counts and sample rows
3. Document ./discovery-engine/node_modules/.bin/supabase db reset destroys data
4. Perform only on disposable stack before real inventory.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Check command flags against the pinned version:
./discovery-engine/node_modules/.bin/supabase --help
```

## Checks

- [ ] Restored sample matches.
- [ ] Remote target check refuses.
- [ ] No valuable data reset.

**Next** [M03-T009 — Verify stop/start persistence](T009-verify-stop-start-persistence.md)
