# M01-T003 — Verify Git identity

[M01 overview](README.md) · Requires [M01-T002](T002-verify-node-and-npm.md)

## Files

- `docs/environment.md`

## Expected result

```text
git configuration
```

## Steps

1. Run git --version and git config --get user.name / user.email
2. Verify GitHub SSH or HTTPS access via chosen method without revealing tokens.

## Commands

```bash
git --version
git config --get user.name
git config --get user.email
```

## Checks

- [ ] Git identity and remote access work.
- [ ] Private secret not in notes.

**Next** [M01-T004 — Verify Docker daemon](T004-verify-docker-daemon.md)
