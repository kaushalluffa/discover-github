# M09-T007 — Persist research results

[M09 overview](README.md)

## Read first

[PostgreSQL JSON types](https://www.postgresql.org/docs/current/datatype-json.html) — Which parts of a research run belong in searchable columns, and which can stay in the JSON result?

## Files to create or modify

- **Create** `discovery-engine/src/database/research.ts`

## Expected result

```text
saveResearch(runId: string, result: ResearchResult): Promise<void>
```

## Steps

1. Validate result and referenced IDs
2. Store provider/model, prompt version, source hash, usage, status
3. Keep drafts private
4. Never mutate article or publication.

**Next** [M09-T008 — Implement human review and rerun](T008-implement-human-review-and-rerun.md)
