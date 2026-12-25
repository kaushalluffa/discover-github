# M00-T004 — Document the TanStack Start architecture

[M00 overview](README.md) · Requires [M00-T003](T003-choose-language-and-runtime.md)

## Files

- `docs/decisions/ADR-003-framework.md`

## Expected result

```text
TanStack Start, TanStack Router, React, Vite and Tailwind in discover-github/
```

## Steps

1. Inspect discover-github/src/router.tsx, src/routes/, src/env.ts, components.json and vite.config.ts.
2. Map URL search validation, loaders, SSR and request-scoped Supabase sessions to existing routes. Keep publisher credentials in the engine.
3. Record Cloudflare as configured in wrangler.jsonc. Leave the hosting decision to M16.

## Commands

```bash
git status --short --untracked-files=all -- docs/decisions/ADR-003-framework.md
git diff -- docs/decisions/ADR-003-framework.md
```

## Checks

- [ ] ADR-003 distinguishes existing routes from planned product features and identifies refresh, history and session isolation tests for M12–M15.
- [ ] Hosting and auth path documented.

**Next** [M00-T005 — Define discovery scope and budget](T005-define-discovery-scope-and-budget.md)
