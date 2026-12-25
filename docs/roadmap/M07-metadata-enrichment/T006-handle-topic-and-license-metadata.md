# M07-T006 — Handle topic and license metadata

[M07 overview](README.md)

## Read first

[GitHub topics and license fields](https://docs.github.com/en/rest/repos/repos#get-a-repository) — Look at `topics` and `license`. How would you represent a missing license?

## Files to create or modify

- **Create** `discovery-engine/src/github/metadata.ts`

## Expected result

```text
normalizeTopicsAndLicense(detail: Detail): MetadataExtras
```

## Steps

1. Use detail topics if present
2. Optional endpoint only when needed
3. Normalize unique topics, distinguish missing license vs known SPDX
4. No inference from repo popularity.

**Next** [M07-T007 — Handle cache and freshness](T007-handle-cache-and-freshness.md)
