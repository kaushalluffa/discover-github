# M04-T001 — Design canonical repository identity

[M04 overview](README.md)

## Read first

[PostgreSQL integer ranges](https://www.postgresql.org/docs/current/datatype-numeric.html) — Compare the largest `bigint` with JavaScript’s `Number.MAX_SAFE_INTEGER`. Where could an ID lose digits?

## Files to create or modify

- **Optional notes** `docs/contracts/database.md`
- **Create** `discovery-engine/src/shared/repository.ts`

## Expected result

```text
type GithubId = string
```

## Steps

1. Represent GitHub numeric IDs as decimal strings in JS and bigint in Postgres
2. Validate safe integer parsing or lossless JSON
3. URLs and full_name mutable
4. Missing stats nullable.

**Next** [M04-T002 — Create private inventory table](T002-create-private-inventory-table.md)
