# Final cleanup and follow-ups

Come back here when the features you want are built. Start locally before putting real data or accounts online.

- [ ] **Clean up both packages.** Use [Biome](https://biomejs.dev/guides/getting-started/) for linting and formatting. Exclude generated files. Review changes and run TypeScript checks.
- [ ] **Add tests.** Use [Vitest](https://vitest.dev/guide/) for CLI commands and web components. Add [Playwright](https://playwright.dev/docs/intro) for browser flows. Use local data and simulated GitHub and AI responses.
- [ ] **Follow one repo through the app.** Stop and resume discovery, publish it twice, refresh its stars, save it and withdraw it. Look for duplicates, lost drafts or private fields showing up online.
- [ ] **Check privacy and recovery.** Use two accounts to check private saves. Restore a backup into a disposable database. Keep production separate.
- [ ] **Automate the checks you want to keep.** Add [CI](https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-nodejs) once the local commands work.
- [ ] **Finish the release.** Review hosting limits, redirects and backups before [launch](M16-production-operations/README.md). After deployment, open the public site with the Mac offline.

[Detailed checks, file paths and commands by feature](09-FEATURE-CHECKS.md) · [Back to building](00-START-HERE.md)
