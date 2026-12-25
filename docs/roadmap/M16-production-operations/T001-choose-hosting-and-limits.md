# M16-T001 — Choose hosting and limits

[M16 overview](README.md)

## Read first

[Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/) — Which CPU, memory and request limits matter when rendering a catalogue page?

## Files to create or modify

- **Optional notes** `docs/roadmap/04-TECHNICAL-DECISIONS.md`

## Expected result

```text
deployment plan
```

## Steps

1. Evaluate the existing Cloudflare Workers integration first. Compare the cost and limits with what you need.
2. Choose host and domain
3. Set a monthly spending limit.

## Commands

```bash
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run build
```

**Next** [M16-T002 — Create hosted Supabase project](T002-create-hosted-supabase-project.md)
