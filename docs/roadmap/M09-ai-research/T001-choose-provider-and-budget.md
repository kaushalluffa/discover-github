# M09-T001 — Choose provider and budget

[M09 overview](README.md)

## Read first

[OpenAI’s cost guide](https://platform.openai.com/docs/guides/cost-optimization) — Use this provider as an example. How would you estimate the maximum cost of one README and one reply?

## Files to create or modify

- **Optional notes** `docs/roadmap/04-TECHNICAL-DECISIONS.md`

## Expected result

```text
AIConfig = { model, maxInput, maxOutput, maxCost }
```

## Steps

1. Compare provider structured output, pricing, data handling and model availability at implementation
2. Choose API or manual adapter
3. Set per-run cap and consent
4. No calls on discovery.

**Next** [M09-T002 — Define research schema](T002-define-research-schema.md)
