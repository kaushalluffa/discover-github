# M11-T005 — Provision isolated publish target

[M11 overview](README.md)

## Read first

[PostgreSQL privileges](https://www.postgresql.org/docs/current/ddl-priv.html) — What is the smallest set of table permissions a publisher needs to write a repo and its receipt?

## Files to create or modify

- **Optional notes** `docs/runbooks/publishing.md`
- **Create** `discovery-engine/src/publishing/target.ts`

## Expected result

```text
resolveTarget(env: Config, target: string): PublishTarget
```

## Steps

1. Use disposable second local Postgres/Supabase target first
2. Production project only configured at M16
3. Check exact expected project ref, environment and DSN
4. Separate least-privileged publisher credentials.

**Next** [M11-T006 — Implement production transaction](T006-implement-production-transaction.md)
