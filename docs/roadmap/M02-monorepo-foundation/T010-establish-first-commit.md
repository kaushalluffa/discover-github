# M02-T010 — Verify the foundation

[M02 overview](README.md) · Requires [M02-T009](T009-add-root-scripts-and-ci-checks.md)

## Files

- `README.md`
- `docs/contracts/module-boundaries.md`

## Expected result

A fresh checkout can reproduce the M02 checks.

## Steps

1. Document installation, CLI help, web development commands and roadmap navigation.
2. Repeat the milestone checks from a clean checkout and review the scoped foundation diff.
3. Record the results and include only reviewed changes in the foundation commit.

## Commands

```bash
git diff --check
git status --short
git diff --cached --stat
```

## Checks

- [ ] Both packages install independently and CLI help runs.
- [ ] No private data, generated output or unrelated files are included.

## Troubleshooting

Check for missing source files or dependencies resolved outside a package.

**Next** [M03-T001 — Pin and initialize Supabase](../M03-local-supabase/T001-pin-and-initialize-supabase.md)
