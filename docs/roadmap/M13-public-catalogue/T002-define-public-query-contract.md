# M13-T002 — Define public query contract

[M13 overview](README.md)

## Read first

[Supabase select](https://supabase.com/docs/reference/javascript/select) — List the columns a public card needs. Which fields can you leave out?

## Files to create or modify

- **Create** `discover-github/src/lib/catalogue.ts`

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

**Next** [M13-T003 — Implement search and facets](T003-implement-search-and-facets.md)
