# M14 — Repository Details
**Status:** Not started  
**Purpose:** Render stable repo details with optional safe editorial content and sharing metadata.  
**Prerequisite:** [M13 complete](../M13-public-catalogue/README.md)

## Ordered tasks

- [ ] [M14-T001 — Define stable detail route](T001-define-stable-detail-route.md)
- [ ] [M14-T002 — Implement public detail fetch](T002-implement-public-detail-fetch.md)
- [ ] [M14-T003 — Build detail page](T003-build-detail-page.md)
- [ ] [M14-T004 — Render safe Markdown article](T004-render-safe-markdown-article.md)
- [ ] [M14-T005 — Add navigation and sharing metadata](T005-add-navigation-and-sharing-metadata.md)
- [ ] [M14-T006 — Test detail and editorial display](T006-test-detail-and-editorial-display.md)

## Common issues

- Inspect URL state, network response and RLS using the current user role; reproduce at a narrow viewport if layout-related. Never use a service-role key to bypass UI access issues.

## Verification commands

```bash
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github exec playwright test
```

Return to [master progress](../01-PROGRESS.md).
Next: [M15](../M15-authentication-saved/README.md)
