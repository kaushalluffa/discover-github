# M09-T002 — Define research schema

[M09 overview](README.md) · Requires [M09-T001](T001-choose-provider-and-budget.md)

## Files

- `discovery-engine/src/shared/research.ts`

## Expected result

```text
ResearchResultSchema
```

## Steps

1. Use Zod for purpose, audience, problem, features, technical evidence, use cases, caveats, content ideas and source links
2. Allow unknown rather than speculation
3. Constrain lengths.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Invalid JSON and unsupported evidence IDs rejected.
- [ ] Valid missing optional section accepted.

## Coding notes

Example output schema shape (not model output to trust blindly):

```json
{"purpose":"A CLI for local indexing","features":[{"claim":"Imports JSON","evidenceIds":["readme:1"]}],"uncertainties":["No benchmark supplied"],"contentIdeas":["Show a small import demo"]}
```

Evidence IDs must originate in the exact input bundle. Do not permit the model to invent URLs. Validate empty/missing fields, length bounds and arrays of supported evidence IDs.

**Next** [M09-T003 — Build explicit selection command](T003-build-explicit-selection-command.md)
