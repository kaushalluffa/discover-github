# M11-T002 — Build local readiness validation

[M11 overview](README.md) · Requires [M11-T001](T001-specify-publication-manifest.md)

## Files

- `discovery-engine/src/publishing/validate.ts`

## Expected result

```text
validateCandidate(id: GithubId): Promise<ValidationResult>
```

## Steps

1. Require approved review, verified public and fresh detail, required card fields, safe URLs
2. Article optional but approved exact revision if included
3. Reject stale or excluded.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Unapproved/private invalid.
- [ ] No-article valid.
- [ ] Unknown optional fields explicit.

**Next** [M11-T003 — Build preview and dry run](T003-build-preview-and-dry-run.md)
