# M03-T007 — Create backup strategy

[M03 overview](README.md) · Requires [M03-T006](T006-plan-private-schema-provisioning.md)

## Files

- `scripts/backup-local.sh`
- `docs/runbooks/local-recovery.md`

## Expected result

```text
backupLocal(path)
```

## Steps

1. Use pg_dump custom format on the disposable smoke schema now and on private research schemas/publication logs after M04
2. Keep backups gitignored and encrypted as appropriate
3. Record version, timestamp, sha256
4. Include disk and retention policy.

## Commands

```bash
pg_dump --version
pg_restore --version
# After verifying loopback DSN, use a private backup directory.
pg_dump "$LOCAL_DATABASE_URL" -Fc -n research -f backup.dump  # after M04; for this drill use the disposable smoke schema instead
pg_restore --list backup.dump
```

## Checks

- [ ] Pg_restore --list reads backup.
- [ ] Archive checksum verified.

**Next** [M03-T008 — Prove restore and guarded reset](T008-prove-restore-and-guarded-reset.md)
