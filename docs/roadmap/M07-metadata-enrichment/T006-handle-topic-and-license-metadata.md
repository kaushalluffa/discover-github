# M07-T006 — Handle topic and license metadata

[M07 overview](README.md) · Requires [M07-T005](T005-fetch-language-breakdown.md)

## Files

- `discovery-engine/src/github/metadata.ts`

## Expected result

```text
normalizeTopicsAndLicense(detail: Detail): MetadataExtras
```

## Steps

1. Use detail topics if present
2. Optional endpoint only when needed
3. Normalize unique topics, distinguish missing license vs known SPDX
4. No inference from repo popularity.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Missing license remains unknown.
- [ ] Duplicate topics dedupe.

**Next** [M07-T007 — Handle cache and freshness](T007-handle-cache-and-freshness.md)
