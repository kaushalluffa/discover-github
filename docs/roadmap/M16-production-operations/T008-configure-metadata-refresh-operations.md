# M16-T008 — Configure metadata refresh operations

[M16 overview](README.md) · Requires [M16-T007](T007-execute-first-selective-publication.md)

## Files

- `docs/runbooks/refresh.md`

## Expected result

```text
manual refresh schedule
```

## Steps

1. Define manual cadence and quota budgets
2. Use enrich detail then publish sync for existing published records
3. Monitor stale/unavailable
4. Do not auto-publish new repos.

## Commands

Run the M11 metadata sync checks against a local published fixture using `pnpm --dir discovery-engine run test`. Compare the before and after metadata, article revision and saved IDs. Require approval for any production sync.

## Checks

- [ ] Sample sync updates stats, preserves content and saved data.
- [ ] Failures logged.

**Next** [M16-T009 — Add monitoring and logs](T009-add-monitoring-and-logs.md)
