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

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
npm test -- --run
npx playwright test
```

Return to [master progress](../01-PROGRESS.md).
Next: [M15](../M15-authentication-saved/README.md)
