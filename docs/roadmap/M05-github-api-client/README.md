# M05 — Github Api Client
**Status:** Not started  
**Purpose:** Build reusable REST client with response validation, bounded retries and request budgets.  
**Prerequisite:** [M04 complete](../M04-database-design/README.md)

## Ordered tasks

- [ ] [M05-T001 — Document API contracts](T001-document-api-contracts.md)
- [ ] [M05-T002 — Implement HTTP configuration](T002-implement-http-configuration.md)
- [ ] [M05-T003 — Implement response validation](T003-implement-response-validation.md)
- [ ] [M05-T004 — Parse pagination Link header](T004-parse-pagination-link-header.md)
- [ ] [M05-T005 — Track API rate limits](T005-track-api-rate-limits.md)
- [ ] [M05-T006 — Classify failures and retries](T006-classify-failures-and-retries.md)
- [ ] [M05-T007 — Implement request scheduler](T007-implement-request-scheduler.md)
- [ ] [M05-T008 — Add repository detail endpoints](T008-add-repository-detail-endpoints.md)
- [ ] [M05-T009 — Add health and usage CLI](T009-add-health-and-usage-cli.md)
- [ ] [M05-T010 — Test client edge cases](T010-test-client-edge-cases.md)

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
# Once the health command is implemented:
npm run cli -- github health
```

Return to [master progress](../01-PROGRESS.md).
Next: [M06](../M06-global-discovery-engine/README.md)
