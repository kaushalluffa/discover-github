# M09-T002 — Define research schema

[M09 overview](README.md)

## Read first

[Zod object schemas](https://zod.dev/api#objects) — Which fields should accept an explicit unknown value, and which must always have evidence?

## Files to create or modify

- **Create** `discovery-engine/src/shared/research.ts`

## Expected result

```text
ResearchResultSchema
```

## Steps

1. Use Zod for purpose, audience, problem, features, technical evidence, use cases, caveats, content ideas and source links
2. Allow unknown rather than speculation
3. Constrain lengths.

## Coding notes

Example output schema shape (not model output to trust blindly):

```json
{"purpose":"A CLI for local indexing","features":[{"claim":"Imports JSON","evidenceIds":["readme:1"]}],"uncertainties":["No speed figures supplied"],"contentIdeas":["Show a small import demo"]}
```

Evidence IDs must originate in the exact input bundle. Do not permit the model to invent URLs. Validate empty/missing fields, length bounds and arrays of supported evidence IDs.

**Next** [M09-T003 — Build explicit selection command](T003-build-explicit-selection-command.md)
