# M09-T007 — Persist research results

[M09 overview](README.md) · Requires [M09-T006](T006-implement-provider-adapter.md)

## Files

- `discovery-engine/src/database/research.ts`

## Expected result

```text
saveResearch(runId: string, result: ResearchResult): Promise<void>
```

## Steps

1. Validate result and referenced IDs
2. Store provider/model, prompt version, source hash, usage, status
3. Keep drafts private
4. Never mutate article or publication.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Invalid evidence rejected.
- [ ] Same input avoids duplicate paid run.

**Next** [M09-T008 — Implement human review and rerun](T008-implement-human-review-and-rerun.md)
