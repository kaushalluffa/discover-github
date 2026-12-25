# M01-T001 — Audit macOS and disk

[M01 overview](README.md) · Requires [M00-T009](../M00-planning/T009-approve-blueprint-and-freeze-mvp.md)

## Files

- `docs/environment.md`

## Expected result

```text
shell audit
```

## Steps

1. Run sw_vers, uname -m, df -h .
2. Record CPU and available disk
3. Reserve local crawl storage and Docker image space.

## Commands

```bash
sw_vers
uname -m
df -h .
```

## Checks

- [ ] Mac architecture and free disk recorded.
- [ ] Insufficient disk flagged.

**Next** [M01-T002 — Verify Node and pnpm](T002-verify-node-and-npm.md)
