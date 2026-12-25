# M01-T007 — Create scoped GitHub token

[M01 overview](README.md) · Requires [M01-T006](T006-configure-editor-and-terminal.md)

## Files

- `docs/credentials.md`

## Expected result

```text
GITHUB_TOKEN
```

## Steps

1. Create token with minimum public repository metadata permissions
2. Store in password manager
3. Verify token expiry
4. Do not paste into chat or shell history.

## Commands

```bash
git status --short -- docs/credentials.md
# Verify token expiry privately in the password manager.
```

## Checks

- [ ] Token available privately.
- [ ] Rotation procedure and 401 response handling documented.

**Next** [M01-T008 — Document environment gate](T008-document-environment-gate.md)
