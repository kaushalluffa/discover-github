# M02-T004 — Define engine module boundaries

[M02 overview](README.md) · Requires [M02-T003](T003-configure-typescript.md)

## Files

- `docs/contracts/module-boundaries.md`

## Expected result

The public schema and documented projections connect the projects.

## Steps

1. Map engine commands to discovery-engine/src/commands/, API access to src/github/, private persistence to src/database/ and pure helpers to src/shared/. Add each folder with its first implementation.
2. Map public queries to discover-github/src/lib/. Describe how both packages will check public data fixtures against docs/contracts/.
3. Review imports for dependencies on sibling source files.

## Commands

```bash
pnpm --dir discovery-engine run typecheck
git status --short -- docs/contracts
```

## Checks

- [ ] The contract maps each responsibility to its owner.
- [ ] Neither package imports its sibling’s implementation.

## Troubleshooting

Specify shared fields in a public fixture before adding a dependency across packages.

**Next** [M02-T005 — Add lint and format tooling](T005-add-lint-and-format-tooling.md)
