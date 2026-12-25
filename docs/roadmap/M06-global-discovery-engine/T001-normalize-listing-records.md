# M06-T001 — Normalize listing records

[M06 overview](README.md) · Requires [M05-T010](../M05-github-api-client/T010-test-client-edge-cases.md), [M04-T001](../M04-database-design/T001-design-canonical-repository-identity.md), [M05-T003](../M05-github-api-client/T003-implement-response-validation.md)

## Files

- `discovery-engine/src/discovery/normalize.ts`

## Expected result

```text
normalizeListing(row: ListingRepository): InventoryInput
```

## Steps

1. Map snake_case GitHub fields
2. Allow nullable stars
3. Do not fabricate stats from description or default 0
4. Keep source provenance
5. Never overwrite richer metadata with absent fields.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Zero retained, unknown null, enrichment survives listing replay.

## Coding notes

Example listing fixture:

```json
{"id":101,"name":"tool","full_name":"dev/tool","private":false,"description":null,"html_url":"https://github.com/dev/tool"}
```

Expected normalized ID is "101", stars are null, description is null. A subsequent detail response with stargazers_count=0 yields stars=0. A later sparse listing replay must not erase that zero. Pick distinct TypeScript types for listing and detail and do not cast one to the other.

**Next** [M06-T002 — Implement page upsert](T002-implement-page-upsert.md)
