# M13-T002 — Define public query contract

[M13 overview](README.md) · Requires [M13-T001](T001-define-url-search-schema.md), [M04-T011](../M04-database-design/T011-configure-grants-and-rls.md), [M12-T005](../M12-website-foundation/T005-build-supabase-clients.md)

## Files

- `discover-github/src/lib/catalogue.ts`

## Expected result

```text
listPublished(query: CatalogueSearch): Promise<CataloguePage>
```

## Steps

1. Use the public Supabase client and the projection documented in `docs/contracts/catalogue.md`. Keep web queries independent of `discovery-engine/`.
2. Select only card projection
3. Filter withdrawn rows with RLS as enforcement
4. Parameter-safe text search via RPC or escaped supported filter
5. Stable sort tie-break ID.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Anon reads published only.
- [ ] Hidden rows absent.
- [ ] Injection string treated as text.

**Next** [M13-T003 — Implement search and facets](T003-implement-search-and-facets.md)
