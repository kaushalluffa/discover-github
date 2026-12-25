# M01-T006 — Configure editor and terminal

[M01 overview](README.md) · Requires [M01-T005](T005-verify-supabase-cli-version.md)

## Files

- `.vscode/extensions.json`
- `docs/environment.md`

## Expected result

```text
editor setup
```

## Steps

1. Use editor workspace settings
2. Review discover-github/.vscode and use Biome for web files
3. Verify shell with echo "$SHELL"
4. Avoid personal absolute paths in tracked settings.

## Commands

```bash
echo "$SHELL"
```

## Checks

- [ ] New developer can open workspace and use terminal.

**Next** [M01-T007 — Create scoped GitHub token](T007-create-scoped-github-token.md)
