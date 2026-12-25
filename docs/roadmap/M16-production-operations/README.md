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

## Common issues

- Stop on target/permission mismatch. Compare manifest hash and receipt before retrying; never reset production or grant broad privileges to bypass an error.
- Run SQL assertions in a disposable local database or the local database test suite. Test both the permitted operation and the denied/rollback case in a transaction; restore the fixture afterwards.

## Verification commands

```bash
pnpm --dir discovery-engine install --frozen-lockfile
pnpm --dir discovery-engine run lint
pnpm --dir discovery-engine run typecheck
pnpm --dir discovery-engine run test
pnpm --dir discovery-engine run cli --help
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github exec tsc --noEmit
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github run build
pnpm --dir discover-github exec playwright test
```

Return to [master progress](../01-PROGRESS.md).
Next: [M17](../M17-future-enhancements/README.md)
