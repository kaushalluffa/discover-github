# M12 — Website Foundation
**Status:** Not started  
**Purpose:** Set up approved React framework and responsive dark-only components without exposing credentials.  
**Prerequisite:** [M11 complete](../M11-selective-publishing/README.md)

## Ordered tasks

- [ ] [M12-T001 — Scaffold chosen web framework](T001-scaffold-chosen-web-framework.md)
- [ ] [M12-T002 — Configure Tailwind and shadcn](T002-configure-tailwind-and-shadcn.md)
- [ ] [M12-T003 — Build shared responsive layout](T003-build-shared-responsive-layout.md)
- [ ] [M12-T004 — Define web environment validation](T004-define-web-environment-validation.md)
- [ ] [M12-T005 — Build Supabase clients](T005-build-supabase-clients.md)
- [ ] [M12-T006 — Create basic routes and states](T006-create-basic-routes-and-states.md)
- [ ] [M12-T007 — Define card component contract](T007-define-card-component-contract.md)
- [ ] [M12-T008 — Test framework build and responsive shell](T008-test-framework-build-and-responsive-shell.md)

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
npm run dev -w apps/web
# Once configured:
npm run build -w apps/web
```

Return to [master progress](../01-PROGRESS.md).
Next: [M13](../M13-public-catalogue/README.md)
