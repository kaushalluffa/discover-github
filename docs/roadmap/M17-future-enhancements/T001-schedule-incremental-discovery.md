# M17-T001 — Schedule incremental discovery

[M17 overview](README.md) · Requires [M16-T011](../M16-production-operations/T011-run-launch-checklist.md)

## Files

- `docs/experiments/scheduling.md`
- `scripts/run-discovery.sh`

## Expected result

```text
launchd bounded job
```

## Steps

1. When promoted, create macOS launchd schedule with explicit budget, lock, logs and missed-run strategy
2. Dry-run locally
3. Never require Mac uptime for website.

## Commands

```bash
# No command is required until this optional task is promoted.
# Use a disposable local environment for experiments.
```

## Checks

- [ ] Overlap refuses.
- [ ] Stopped job resumes.
- [ ] User opts into schedule.

**Next** [M17-T002 — Track star growth history](T002-track-star-growth-history.md)
