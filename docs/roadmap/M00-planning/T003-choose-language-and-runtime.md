# M00-T003 — Pin Node and pnpm for TypeScript

[M00 overview](README.md) · Requires [M00-T002](T002-clarify-publication-authority.md)

## Files

- `docs/decisions/ADR-002-runtime.md`

## Expected result

```text
TypeScript in both packages. Node.js runs the Mac CLI and web build tools.
```

## Steps

1. Review the existing web manifest, pnpm lockfile and engine requirements.
2. Select a compatible Node LTS and pnpm version for development and CI.
3. Record exact versions and independent lockfiles for discover-github and discovery-engine.

## Commands

```bash
git status --short --untracked-files=all -- docs/decisions/ADR-002-runtime.md
git diff -- docs/decisions/ADR-002-runtime.md
```

## Checks

- [ ] Version and language pinned.
- [ ] The web deployment runtime is tracked separately from the Node CLI.

**Next** [M00-T004 — Document the TanStack Start architecture](T004-compare-website-frameworks.md)
