# M00-T001 — Define MVP boundaries

[M00 overview](README.md)

## Files

- `docs/product-scope.md`

## Expected result

```text
MVP / later / excluded
```

## Steps

1. List local CLI and public catalogue journeys
2. Require zero-star discovery, selective publication, optional articles and private saved lists
3. Move unrelated ideas to later.

## Commands

```bash
git status --short --untracked-files=all -- docs/product-scope.md
git diff -- docs/product-scope.md
```

## Checks

- [ ] Each confirmed requirement has a release and owner.
- [ ] No SQLite or Python.

**Next** [M00-T002 — Clarify publication authority](T002-clarify-publication-authority.md)
