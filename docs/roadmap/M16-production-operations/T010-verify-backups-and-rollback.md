# M16-T010 — Verify backups and rollback

[M16 overview](README.md) · Requires [M16-T009](T009-add-monitoring-and-logs.md)

## Files

- `docs/runbooks/recovery.md`

## Expected result

```text
recovery drill
```

## Steps

1. Review hosted backup/PITR availability and export policy
2. Restore into isolated environment, not prod
3. Record local private backup
4. Rollback app deployment or forward migration
5. Do not destructive reset.

## Commands

Restore a reviewed backup into an isolated target. Compare counts, ownership and saved relationships, measure elapsed time and data loss, and record the rollback drill in the runbook.

## Checks

- [ ] Restore drill verifies counts and ownership.
- [ ] RPO/RTO targets stated.
- [ ] Saved data preserved.

**Next** [M16-T011 — Run launch checklist](T011-run-launch-checklist.md)
