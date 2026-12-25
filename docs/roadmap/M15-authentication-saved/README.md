# M15 — Authentication Saved
**Status:** Not started  
**Purpose:** Add Supabase Auth sessions and strictly user-owned saved repositories.  
**Prerequisite:** [M14 complete](../M14-repository-details/README.md)

## Ordered tasks

- [ ] [M15-T001 — Implement sign-in method](T001-implement-sign-in-method.md)
- [ ] [M15-T002 — Implement auth callback and sign-out](T002-implement-auth-callback-and-sign-out.md)
- [ ] [M15-T003 — Implement server session guard](T003-implement-server-session-guard.md)
- [ ] [M15-T004 — Verify saved table policies](T004-verify-saved-table-policies.md)
- [ ] [M15-T005 — Implement save/unsave data calls](T005-implement-save-unsave-data-calls.md)
- [ ] [M15-T006 — Add save buttons and state](T006-add-save-buttons-and-state.md)
- [ ] [M15-T007 — Build saved page](T007-build-saved-page.md)
- [ ] [M15-T008 — Test account isolation E2E](T008-test-account-isolation-e2e.md)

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
Next: [M16](../M16-production-operations/README.md)
