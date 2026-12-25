# M01-T005 — Select the Supabase CLI version

[M01 overview](README.md) · Requires [M01-T004](T004-verify-docker-daemon.md)

## Files

- `docs/environment.md`

## Expected result

```text
Exact CLI release and compatibility evidence
```

## Steps

1. Check release requirements against ADR-002 and the Docker audit.
2. Record a specific pin and document expected local and remote targeting behavior.
3. Schedule a version and help check after M03 installs the CLI in discovery-engine.
4. Do not link prod.

## Commands

```bash
git status --short -- docs/environment.md
# M03 only, after installation
./discovery-engine/node_modules/.bin/supabase --version
./discovery-engine/node_modules/.bin/supabase db push --help
```

## Checks

- [ ] Version and remote flag semantics documented.

**Next** [M01-T006 — Configure editor and terminal](T006-configure-editor-and-terminal.md)
