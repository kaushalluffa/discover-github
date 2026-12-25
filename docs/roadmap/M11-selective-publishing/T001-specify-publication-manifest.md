# M11-T001 — Specify publication manifest

[M11 overview](README.md) · Requires [M10-T006](../M10-editorial-workflow/T006-test-editorial-lifecycle.md), [M04-T006](../M04-database-design/T006-create-local-editorial-and-publication-staging.md), [M10-T005](../M10-editorial-workflow/T005-approve-exact-article-revision.md)

## Files

- `discovery-engine/src/shared/publish.ts`
- `docs/contracts/publication.md`

## Expected result

```text
PublishManifestSchema
```

## Steps

1. Allowlist stable ID, name/owner, public URLs, current metadata, approved curated description, optional reviewed summary/article revision
2. Forbid raw local table copies
3. Version manifest and hash canonical JSON.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Private keys and notes absent.
- [ ] Deterministic hash.
- [ ] Unexpected fields rejected.

**Next** [M11-T002 — Build local readiness validation](T002-build-local-readiness-validation.md)
