# M17-T001 — Schedule incremental discovery

[M17 overview](README.md)

## Read first

[Apple launchd guide (archived)](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html) — Compare a user agent with a system daemon for a job on your Mac.

## Files to create or modify

- **Optional notes** `docs/experiments/scheduling.md`
- **Create** `scripts/run-discovery.sh`

## Expected result

```text
launchd bounded job
```

## Steps

1. When promoted, create macOS launchd schedule with explicit budget, lock, logs and missed-run strategy
2. Dry-run locally
3. Never require Mac uptime for website.

**Next** [M17-T002 — Track star growth history](T002-track-star-growth-history.md)
