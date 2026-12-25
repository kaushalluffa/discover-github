# M16 — Production Operations
**Status:** Not started  
**Purpose:** Deploy safely with reviewed migrations, production publication and operational recovery.  
**Prerequisite:** [M15 complete](../M15-authentication-saved/README.md)

## Ordered tasks

- [ ] [M16-T001 — Choose hosting and limits](T001-choose-hosting-and-limits.md)
- [ ] [M16-T002 — Create hosted Supabase project](T002-create-hosted-supabase-project.md)
- [ ] [M16-T003 — Review and deploy shared migrations](T003-review-and-deploy-shared-migrations.md)
- [ ] [M16-T004 — Configure production Auth and secrets](T004-configure-production-auth-and-secrets.md)
- [ ] [M16-T005 — Deploy website](T005-deploy-website.md)
- [ ] [M16-T006 — Establish production publisher role](T006-establish-production-publisher-role.md)
- [ ] [M16-T007 — Execute first selective publication](T007-execute-first-selective-publication.md)
- [ ] [M16-T008 — Configure metadata refresh operations](T008-configure-metadata-refresh-operations.md)
- [ ] [M16-T009 — Add monitoring and logs](T009-add-monitoring-and-logs.md)
- [ ] [M16-T010 — Verify backups and rollback](T010-verify-backups-and-rollback.md)
- [ ] [M16-T011 — Run launch checklist](T011-run-launch-checklist.md)

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
npm ci
npm run lint
npm run typecheck
npm test
npm run build
```

Return to [master progress](../01-PROGRESS.md).
Next: [M17](../M17-future-enhancements/README.md)
