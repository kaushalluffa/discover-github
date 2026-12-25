# M09-T008 — Implement human review and rerun

[M09 overview](README.md)

## Read first

[OpenAI’s safety practices](https://platform.openai.com/docs/guides/safety-best-practices) — Read the human oversight section. What source material would you show beside each claim?

## Files to create or modify

- **Create** `discovery-engine/src/commands/research-review.ts`

## Expected result

```text
research review --id RUN_ID --approve
```

## Steps

1. Show summary and evidence
2. Mark reviewed or reject
3. Require explicit force for changed/same-source regeneration
4. Preserve previous revisions.

**Next** [Write optional articles](../M10-editorial-workflow/README.md)
