# M11-T001 — Specify publication manifest

[M11 overview](README.md)

## Read first

[RFC 8785 on canonical JSON](https://www.rfc-editor.org/rfc/rfc8785.html) — Read section 3.2.3. Why should two objects with identical fields in different orders produce the same manifest hash?

## Files to create or modify

- **Create** `discovery-engine/src/shared/publish.ts`
- **Optional notes** `docs/contracts/publication.md`

## Expected result

```text
PublishManifestSchema
```

## Steps

1. Allowlist stable ID, name/owner, public URLs, current metadata, approved curated description, optional reviewed summary/article revision
2. Forbid raw local table copies
3. Version manifest and hash canonical JSON.

**Next** [M11-T002 — Build local readiness validation](T002-build-local-readiness-validation.md)
