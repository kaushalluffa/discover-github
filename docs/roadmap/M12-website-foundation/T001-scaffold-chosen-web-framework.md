# M12-T001 — Verify the existing TanStack Start app

[M12 overview](README.md) · Requires [M11-T011](../M11-selective-publishing/T011-test-publication-gateway.md), [M00-T004](../M00-planning/T004-compare-website-frameworks.md)

## Files

- `discover-github/package.json`
- `discover-github/pnpm-lock.yaml`
- `discover-github/vite.config.ts` and `discover-github/wrangler.jsonc`
- `discover-github/src/router.tsx` and `discover-github/src/routes/`
- `discover-github/test/` and `discover-github/vitest.config.ts`

## Expected result

```text
discover-github/ → Vite + TanStack Start + React + TypeScript
```

## Steps

1. Read ADR-003 and `discover-github/AGENTS.md`. Verify the existing starter, package scripts, Biome, file routes and Cloudflare Vite plugin in place.
2. Use the app’s own pnpm lockfile. Keep the CLI independent and preserve the generated route tree through the existing build.
3. Check for the web test runner. Add Vitest, a DOM environment and React Testing Library locally if missing. Configure unit tests separately from Playwright and cover a starter render before replacing it.
4. Record the local URL and baseline build results. Leave production deployment for M16.

## Commands

```bash
pnpm --dir discover-github install --frozen-lockfile
# If missing, add the test dependencies before writing the first test.
pnpm --dir discover-github add -D vitest jsdom @testing-library/react @testing-library/dom
pnpm --dir discover-github run build
pnpm --dir discover-github exec tsc --noEmit
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github run dev
```

## Checks

- [ ] pnpm --dir discover-github run dev loads.
- [ ] Build succeeds.
- [ ] The web package uses its own pnpm lockfile and builds without engine files or credentials.

**Next** [M12-T002 — Extend Tailwind and shadcn](T002-configure-tailwind-and-shadcn.md)
