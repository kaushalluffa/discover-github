# M05-T001 — Document API contracts

[M05 overview](README.md) · Requires [M04-T013](../M04-database-design/T013-verify-schema-and-backup-gate.md), [M00-T005](../M00-planning/T005-define-discovery-scope-and-budget.md)

## Files

- `docs/contracts/github.md`
- `discovery-engine/test/github/fixtures/list-page.json`

## Expected result

```text
ListingRepository vs DetailedRepository
```

## Steps

1. Review official /repositories and /repositories/{id} or /repos/{owner}/{repo} docs
2. Capture sanitized tiny live response
3. List fields actually present
4. Explicitly distinguish listing from detail stats.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Fixture contains only observed fields.
- [ ] Absent stats map to null.
- [ ] Docs cite API version.

**Next** [M05-T002 — Implement HTTP configuration](T002-implement-http-configuration.md)
