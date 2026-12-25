# M01-T004 — Verify Docker daemon

[M01 overview](README.md) · Requires [M01-T003](T003-verify-git-identity.md)

## Files

- `docs/environment.md`

## Expected result

```text
Docker health
```

## Steps

1. Run docker version, docker compose version, docker info
2. Use docker run --rm hello-world if network available
3. Check Docker Desktop memory/disk limits.

## Commands

```bash
docker version
docker compose version
docker info
docker run --rm hello-world
```

## Checks

- [ ] Daemon reachable and test container exits zero.

**Next** [M01-T005 — Select the Supabase CLI version](T005-verify-supabase-cli-version.md)
