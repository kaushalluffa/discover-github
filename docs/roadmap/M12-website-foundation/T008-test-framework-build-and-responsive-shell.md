# M12-T008 — Test framework build and responsive shell

[M12 overview](README.md) · Requires [M12-T007](T007-define-card-component-contract.md)

## Files

- `discover-github/playwright.config.ts`
- `discover-github/test/shell.test.tsx`
- `discover-github/e2e/shell.spec.ts`

## Expected result

```text
component and browser suite
```

## Steps

1. Reuse the M12-T001 unit test setup. Install Playwright in the web app and configure a local web server for browser tests.
2. Install Playwright browsers from the web package.
3. Test mobile/tablet/desktop, dark theme, loading/empty/error
4. Run the package-local build, unit tests and browser tests in CI.

## Commands

```bash
pnpm --dir discover-github add -D @playwright/test
pnpm --dir discover-github exec playwright install
pnpm --dir discover-github run build
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github exec playwright test
```

## Checks

- [ ] Web build and tests pass.
- [ ] No horizontal scroll at narrow viewport.

**Next** [M13-T001 — Define URL search schema](../M13-public-catalogue/T001-define-url-search-schema.md)
