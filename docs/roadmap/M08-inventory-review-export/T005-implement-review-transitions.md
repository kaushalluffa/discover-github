# M08-T005 — Implement review transitions

[M08 overview](README.md)

## Read first

[PostgreSQL UPDATE](https://www.postgresql.org/docs/current/sql-update.html) — How can a WHERE condition prevent two reviewers from changing the same pending item?

## Files to create or modify

- **Create** `discovery-engine/src/commands/review.ts`

## Expected result

```text
repos review --id ID --status approved
```

## Steps

1. Allow pending → reviewing → approved or excluded. Reopen an excluded repo explicitly.
2. Validate ID and status
3. Require reason for rejection/exclusion
4. Record actor/time
5. Publishing state independent.

**Next** [M08-T006 — Implement exclusion and restore](T006-implement-exclusion-and-restore.md)
