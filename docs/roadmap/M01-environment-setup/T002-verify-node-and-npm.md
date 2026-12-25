# M01-T002 — Verify Node and pnpm

[M01 overview](README.md) · Requires [M01-T001](T001-audit-macos-and-disk.md)

## Files

- `docs/environment.md`
- `.nvmrc`

## Expected result

```text
node version pin
```

## Steps

1. Run node -v, pnpm -v, which node
2. Pick approved supported LTS
3. If nvm available use nvm install and nvm use with chosen version.

## Commands

```bash
node -v
pnpm -v
which node
```

## Checks

- [ ] Versions match ADR-002.
- [ ] The pnpm version matches ADR-002.

**Next** [M01-T003 — Verify Git identity](T003-verify-git-identity.md)
