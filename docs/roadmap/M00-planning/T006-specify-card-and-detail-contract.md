# M00-T006 — Specify card and detail contract

[M00 overview](README.md) · Requires [M00-T005](T005-define-discovery-scope-and-budget.md)

## Files

- `docs/contracts/catalogue.md`

## Expected result

```text
RepositoryCard, RepositoryDetail
```

## Steps

1. Specify owner, name, URL, description, stars, forks, language, topics, timestamps, license, optional article
2. Choose stable ID-based slug
3. Define null and stale display.

## Commands

```bash
git status --short --untracked-files=all -- docs/contracts/catalogue.md
git diff -- docs/contracts/catalogue.md
```

## Checks

- [ ] Example card for zero stars and unknown stars.
- [ ] Article absent still valid.

**Next** [M00-T007 — Define workflow states](T007-define-workflow-states.md)
