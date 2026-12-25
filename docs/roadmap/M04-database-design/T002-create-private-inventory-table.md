# M04-T002 — Create private inventory table

[M04 overview](README.md) · Requires [M04-T001](T001-design-canonical-repository-identity.md)

## Files

- `supabase/local/001_inventory.sql`

## Expected result

```text
research.repositories
```

## Steps

1. Create private schema and bigint primary key
2. Name, owner, full_name, URLs, nullable metadata fields, discovered_at, last_seen_at, metadata_synced_at
3. Check counts >=0
4. Avoid raw JSON unless justified.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Duplicate ID rejected.
- [ ] Nullable stars distinct from 0.
- [ ] Negative count rejected.

## Coding notes

Start with a migration containing a shape like this, then expand using the agreed field contract:

```sql
create schema if not exists research;
create table research.repositories (
  github_id bigint primary key,
  full_name text not null,
  html_url text not null,
  stars bigint check (stars >= 0),
  discovered_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  metadata_synced_at timestamptz
);
```

A null check passes for unknown stars. Do not default stars to zero. Add an explicit source timestamp for detail fields and avoid writing them from sparse listing payloads. Use decimal strings for IDs at the JS/SQL boundary. Test inserts (ID 101, stars null), (ID 102, stars 0), duplicate 101 and stars -1; only the first two should persist.

**Next** [M04-T003 — Create discovery state tables](T003-create-discovery-state-tables.md)
