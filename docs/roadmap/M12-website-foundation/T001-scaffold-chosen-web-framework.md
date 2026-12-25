# M12-T001 — Run the existing TanStack Start app

[M12 overview](README.md)

## Read first

[TanStack Start setup](https://tanstack.com/start/latest/docs/framework/react/build-from-scratch) — Trace the starter from Vite to the router and root route. Which pieces already exist here?

## Files to create or modify

- **Review** `discover-github/package.json`
- **Managed by pnpm** `discover-github/pnpm-lock.yaml`
- **Review** `discover-github/vite.config.ts`
- **Review** `discover-github/wrangler.jsonc`
- **Review** `discover-github/src/router.tsx`
- **Review** `discover-github/src/routes/`

## Expected result

```text
discover-github/ → Vite + TanStack Start + React + TypeScript
```

## Steps

1. Read `discover-github/AGENTS.md` and locate the router, file routes and Cloudflare Vite plugin.
2. Use the app’s own pnpm lockfile. Keep the CLI independent and preserve the generated route tree through the existing build.
3. Open the local URL printed by Vite.

## Commands

```bash
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run dev
```

**Next** [M12-T002 — Extend Tailwind and shadcn](T002-configure-tailwind-and-shadcn.md)
