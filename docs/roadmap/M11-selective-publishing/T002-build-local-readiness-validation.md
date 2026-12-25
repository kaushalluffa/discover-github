# M11-T002 — Build local readiness validation

[M11 overview](README.md)

## Read first

[Zod refinements](https://zod.dev/api) — How would you report an unapproved article while still allowing a repo with no article?

## Files to create or modify

- **Create** `discovery-engine/src/publishing/validate.ts`

## Expected result

```text
validateCandidate(id: GithubId): Promise<ValidationResult>
```

## Steps

1. Require approved review, verified public and fresh detail, required card fields, safe URLs
2. Article optional but approved exact revision if included
3. Reject stale or excluded.

**Next** [M11-T003 — Build preview and dry run](T003-build-preview-and-dry-run.md)
