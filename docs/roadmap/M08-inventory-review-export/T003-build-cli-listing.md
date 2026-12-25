# M08-T003 — Build CLI listing

[M08 overview](README.md)

## Read first

[CLI Guidelines on output](https://clig.dev/#output) — Compare a table for people with JSON for scripts. How will each show an unknown star count?

## Files to create or modify

- **Create** `discovery-engine/src/commands/repos.ts`

## Expected result

```text
repos list --sort stars --limit 25
```

## Steps

1. Format compact table or JSON
2. Truncate columns without losing ID
3. Show unknown stars as unknown
4. Print cursor/filter summary.

**Next** [M08-T004 — Build active review queue](T004-build-active-review-queue.md)
